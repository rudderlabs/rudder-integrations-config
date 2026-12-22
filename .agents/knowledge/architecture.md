# Architecture

> Component layout, internal relationships, data flow.
> Append-only. Agent-authored sections may optionally carry an HTML-comment tag
> (e.g., `<!-- pr:<id> -->`) identifying the writer/PR/run; human-authored
> sections are conventionally left untouched by automated runs.

## Config Data Model

<!-- RUD-2776 -->

- Integration definitions are filesystem-first: each integration lives under `src/configurations/{destinations|sources}/<name>/` with a `db-config.json`, `ui-config.json`, and `schema.json` triplet used by tooling and validation (e.g., `src/configurations/destinations/ga4_v2/`).
- Public validator exports are re-exported via `src/index.ts`, keeping consumer imports stable while implementation stays in `src/validator/index.ts` (`src/index.ts`, `src/validator/index.ts::validateConfig`).
- Runtime validation is split by concern: generic config schema checks via `validateConfig`, definition-level schema checks via `validateDestinationDefinitions` / `validateSourceDefinitions`, and account-definition checks via `validateAccountDefinitions` (`src/validator/index.ts:177`, `src/validator/index.ts:202`, `src/validator/index.ts:237`, `src/validator/index.ts:268`).

## Validation Flow

<!-- RUD-2776 -->

- Validator initialization compiles all integration `schema.json` files into an in-memory map keyed as `<type>___<name>` (`src/validator/index.ts::initAjvValidators`).
- Destination definitions have an extra policy layer beyond JSON Schema through `destinationDefinitionRules` and `applyAdditionalRulesValidation`, including secret/include key safety and connection-mode consistency (`src/validator/index.ts:30`, `src/validator/index.ts:144`, `src/validator/index.ts:232`).
- Test architecture mirrors the split: `test/validation.test.ts` verifies real repository integration configs while `test/validator/validator.test.ts` unit-tests validator behavior and rule edge cases (`test/validation.test.ts:200`, `test/validator/validator.test.ts:895`).

## Generation and Deployment Boundaries

<!-- RUD-2776 -->

- Generation scripts mutate repo artifacts from source configs: `scripts/preProcess.js` materializes `ui-config.json` from `.jt` templates and defaults, while `scripts/generateConstants.js` emits multi-language destination constants into `generated/` (`scripts/preProcess.js::main`, `scripts/generateConstants.js::generateFiles`).
- Schema maintenance is separated into a Python pipeline (`scripts/schemaGenerator.py`) with selectable update/check behavior, rather than being embedded in validator runtime (`scripts/schemaGenerator.py`, `package.json:37`).
- Control-plane mutation is isolated to deploy scripts with explicit dry-run/no-dry-run modes, reducing accidental writes during local workflows (`scripts/deployToDB.py::get_command_line_arguments`, `scripts/deployAccountsToDB.py::get_command_line_arguments`).

## Cross-cutting

<!-- RUD-2776 -->

- The repository enforces a config-as-data contract: filesystem definition triplets (`db-config.json`/`ui-config.json`/`schema.json`) feed both runtime validator compilation and deployment diff tooling, so shape drift impacts validation and control-plane updates together (`src/validator/index.ts::initAjvValidators`, `scripts/deployToDB.py::update_diff_db`, `src/configurations/destinations/ga4_v2/`).
- Security posture is layered rather than centralized: validator-level secret/include-key checks prevent client exposure, while deploy tooling relies on dry-run defaults and explicit no-dry-run opt-in to avoid accidental remote writes (`src/validator/index.ts:30`, `scripts/deployToDB.py::get_command_line_arguments`, `scripts/deployAccountsToDB.py::get_command_line_arguments`).
- Generation pipelines (`pre-process`, `generate:constants`) and strict CI test thresholds tie repo hygiene to script execution order; skipped generation can desync committed artifacts from source configs and break validation/test expectations (`package.json:30`, `package.json:43`, `package.json:44`, `jest.config.js:43`).
- Known technical debt is explicit in commented-out/ TODO validation rules, and the same risk is reflected in targeted rule tests; this signals deliberate temporary gaps rather than unobserved behavior (`src/validator/index.ts` TODO blocks, `test/validator/validator.test.ts:895`).

## INT-6540 — Rollback Deployment Ref Propagation

- Production rollback execution flows through `.github/workflows/rollback.yml` -> `.github/workflows/deploy-to-prod.yml` -> `.github/workflows/deploy.yml`.
- The deploy ref must be propagated from the rollback caller (`github.ref`) into `deploy-to-prod` and then into `deploy.yml` so rollback deploys the selected tag/branch instead of implicitly defaulting to `main`.
- Version/Slack metadata and deployed code should be derived from the same resolved ref to keep release reporting and actual deployed artifact aligned.

## INT-6502 — Destination Versions Archive Contract

- Destination deploy payload assembly in `scripts/deployToDB.py::update_diff_db` now includes a top-level `versions` object built from `<definition>/versions/<major>/`.
- `build_versions_archive` reads each archived major's triplet (`db-config.json`/`schema.json`/`ui-config.json`). On disk an archived major carries a flat `version` (major.minor string) plus sibling `status`/`retirementDate?`/`migrationDocsUrl?`, mirroring the root db-config; the assembled `versions[major]` entry renames `version` to `number` and carries `config`/`configSchema`/`uiConfig`. It raises on a missing/invalid `version`, an out-of-enum `status`, or a missing config/configSchema/uiConfig slice rather than emitting a partial entry.
- `versions` is a deploy-payload contract only: it is assembled at deploy time and is NOT part of the on-disk `db-config-schema.json`, which validates authored root `db-config.json` files (these carry `version` but never `fallbackVersion` or `versions`; `fallbackVersion` is computed on the fly downstream).
- When no `versions/` directory exists, payload construction sets `versions` to `{}` to allow jsondiff-driven clearing of previously persisted archive state.
- Current deploy file-loading behavior remains root-first (`db-config.json`/`ui-config.json`/`schema.json` at destination root), so nested version assets affect deployment only through explicit archive-building logic.

## INT-6597 — Hidden Gate Schema Contract

- `options.hidden` in both destination and source `db-config-schema.json` files is a 3-state union: boolean blanket hiding, a legacy `{ featureFlagName, featureFlagValue }` single-flag object, or `{ gate: { flags, condition } }` for one or more Flagsmith flags or billing features. `hidden.gate` uses hide-when semantics: the integration is hidden when the configured flag reduction matches. Gate flag items require `name` and boolean `value`, reject unknown properties, and flag arrays with at least two items require `condition`.

## INT-6593 — Deployment Notification Workflow Boundary

- Deployment Slack notifications are implemented in GitHub Actions workflows rather than application code.
- The reusable deployment workflow `.github/workflows/deploy.yml` owns the Slack notification behavior and declares workflow-call secrets `SLACK_BOT_TOKEN` and `SLACK_RELEASE_CHANNEL_ID`.
- Caller workflows pass those Slack secrets through deployment wrappers, including `.github/workflows/deploy-to-prod.yml`, `.github/workflows/deploy-to-staging.yml`, `.github/workflows/deploy-to-dev.yml`, and `.github/workflows/rollback.yml` via the production deploy wrapper.

## SDK-5013 — Amplitude Hand-Authored Config Triplet

- The Amplitude destination is hand-authored under `src/configurations/destinations/am/` as `db-config.json`, `ui-config.json`, and `schema.json`; there is no Amplitude `ui-config.jt` or `ui-default.json` generation flow, so destination setting changes belong directly in that JSON triplet.
- For Amplitude Browser SDK settings, `schema.json` owns configSchema booleans/defaults, `db-config.json` owns `includeKeys` and per-source `config.destConfig.<sourceType>` exposure, and `ui-config.json` owns dashboard grouping, visibility, defaults, and SDK-version conditions.
- Amplitude Browser SDK settings are sourced from `ui-config.json` `sdkTemplate.fields` and copied into per-source SDK groups according to the keys exposed in `db-config.json` `config.destConfig.<sourceType>`.

## INT-6598 — Account Visibility Schema Boundary

- Account definition visibility is authored under `displayOptions.hidden` and validated by `src/schemas/account/account-db-config-schema.json`, separately from source/destination visibility under `options.hidden`.
- After INT-6598, account `displayOptions.hidden` is intended to follow the same strict boolean-or-`hidden.gate` contract as source/destination definitions: gate flags require `name` and mandatory boolean `value`, reject extra flag properties, and require `gate.condition` when two or more flags are present.
- Legacy account hidden objects using `featureFlagName`/`featureFlagValue` should be treated as rejected by the tightened account schema.

## INT-6150 — Delta Lake Config Responsibilities

- Databricks Delta Lake destination configuration is owned by the canonical triplet under `src/configurations/destinations/deltalake/`: `ui-config.json` controls rendered fields, `db-config.json` `destConfig.defaultConfig` is the allowlist for persisted destination config keys, and `schema.json` validates storage-provider-specific config.
- For custom Azure Blob Delta Lake storage, hierarchical namespace behavior is modeled through the persisted `enableHierarchicalNamespace` config key; schema validation keeps `containerName` and `accountName` required in both HNS and non-HNS modes, while `accountKey`/SAS credentials remain required unless `enableHierarchicalNamespace` is explicitly `true`.

## AI-1226 — Heap Hand-Authored Configuration Boundary

- The Heap destination is a pure configuration bundle under `src/configurations/destinations/heap/` with only `db-config.json`, `ui-config.json`, and `schema.json`; there is no Heap `ui-config.jt`/`ui-default.json` generation path in this checkout.
- Heap destination setting changes such as `dataResidency` belong in that hand-authored triplet: `ui-config.json` controls the dashboard field, `schema.json` validates the persisted config value, and `db-config.json` `includeKeys` plus `config.destConfig.defaultConfig` expose it to runtime consumers.
- Runtime endpoint switching for Heap cloud mode is outside this repository; this repo supplies declarative integration metadata consumed by the transformer/control plane.

## AI-1339 — Release Draft Actor Gate Boundary

- The legacy manual draft-release and hotfix workflows were removed when releases moved to release-please on `main`.
- Keep `.github/workflows/validate-actor.yml` available because `rollback.yml` still uses it to authorize production rollbacks.

## SDK-5265 — CleverTap Android Kotlin Device-Mode Contract

- CleverTap Android Kotlin device-mode metadata is authored in the existing CleverTap destination triplet under `src/configurations/destinations/clevertap/` rather than as a separate integration directory.
- For SDK-5265, `db-config.json` exposes Android Kotlin with `supportedConnectionModes.androidKotlin` as `['cloud','device']`, `supportedMessageTypes.device.androidKotlin` as `['identify','track','screen']`, and `config.destConfig.androidKotlin` limited to `['useNativeSDK','connectionMode','consentManagement']`.
- `schema.json` owns the Android Kotlin `useNativeSDK` boolean shape for CleverTap, while credential include/exclude/secret handling remains unchanged.

## INT-7070 — OpenAI Ads Account-Backed Destination Boundary

- OpenAI Ads is a standalone account-backed destination under `src/configurations/destinations/openai_ads/`; credential field definitions live under `accounts/openai_ads_api_key/`.
- Account-backed credential metadata still participates in the generic destination/account validation boundary: OpenAI Ads account option/secret fields should be represented in destination `config.destConfig.defaultConfig`, and secret fields such as `apiKey` should be listed in `config.secretKeys`, rather than bypassing `scripts/validate_account_definitions.py` with a destination-specific exemption.

## INT-7182 — Everflow Account-Backed Destination Boundary

- Everflow is a hand-authored account-backed destination under `src/configurations/destinations/everflow/`, with its Everflow Postback account definition under `accounts/everflow_postback/`.
- The destination is cloud-only and Track-only, remains beta and hidden behind the `AMP_enable-everflow-destination` gate, and intentionally has no device-mode `includeKeys`, `redirectGroups`, event mapping, event filtering, or API configuration surface.
- All three account fields must be mirrored in destination `config.destConfig.defaultConfig`; omitting one causes workspace-config filtering to drop it before runtime consumers receive the destination config.
- Later webapp review superseded the initial no-`sdkTemplate` decision: even cloud-only Everflow needs the canonical empty `uiConfig.sdkTemplate` object with `fields: []`, because the V2 configuration builder assumes the object exists when opening a saved destination's Configuration page.

## INT-7247 — Rokt Account Endpoint Boundary

- Rokt is account-backed under `src/configurations/destinations/rokt/`, with API credentials and the mParticle Events API endpoint defined under `accounts/rokt_api_key/`.
- Later review superseded both the fixed four-host allowlist and the generic arbitrary-host shape: `apiEndpoint` accepts HTTPS endpoints whose hostname is exactly `mparticle.com` or a subdomain ending in `.mparticle.com`, keeping future mParticle subdomains forward-compatible without permitting unrelated domains.
- Endpoint validation rejects lookalike/non-mParticle domains, userinfo, query strings, fragments, ports, and paths; at most one trailing slash is permitted.

## RUD-3296 — Rokt Fixed mParticle Endpoint Boundary

- RUD-3296 supersedes the older Rokt `apiEndpoint` account contract: `src/configurations/destinations/rokt/accounts/rokt_api_key/` no longer collects or validates `options.apiEndpoint`.
- Rokt accounts now carry only the option credential `serverToServerKey` and the secret credential `serverToServerSecret`; destination `config.destConfig.defaultConfig` mirrors those fields plus `rudderAccountId`.
- The mParticle Events API base URL is transformer-owned and fixed to `https://inbound.mparticle.com/s2s`, with delivery to `/v2/bulkevents`; do not reintroduce a customer-authored endpoint in integrations-config.

## ACT2-766 — ClickHouse Reverse ETL Source Behind A Flag

<!-- session: 2026-10-01 -->

- The ClickHouse reverse ETL source is two definitions: the source in `src/configurations/sources/clickhouse/` and the account in `src/configurations/sources/clickhouse/accounts/SOURCE_CLICKHOUSE/`. `src/configurations/sources/clickhouse/db-config.json` links the account through `config.supportedAccountDefinitions.rudderAccountId: ["SOURCE_CLICKHOUSE"]`. Credentials belong in the account. The source stores a `rudderAccountId` reference. `src/configurations/sources/clickhouse/schema.json` still accepts a configuration without an account reference.
- Both definitions hide behind the flag `AMP_enable-clickhouse-retl-source`. `src/configurations/sources/clickhouse/db-config.json` declares it at `options.hidden.gate`. `src/configurations/sources/clickhouse/accounts/SOURCE_CLICKHOUSE/db-config.json` declares it at `displayOptions.hidden.gate`. Keep both gates on the same flag name.
- `src/configurations/sources/clickhouse/db-config.json` sets `options.syncBehaviours` to `["mirror"]` and sets `options.isSqlModelSupported`, `options.isAudienceSupported` and `options.isDataGraphSupported` to `false`.
- The current form fields in `src/configurations/sources/clickhouse/ui-config.json` (`uiConfig[].fields[].value`) are `host`, `port`, `database`, `user` and `password`. The sync keeps its working tables in a `_rudderstack` database the customer creates (owner decision D33), so the form has no field for it. The form has no `secure`, `skipVerify` or `caCertificate` input.

## ACT2-1534 — MaxCompute Reverse ETL Source Behind A Flag

<!-- session: 2026-11-18 -->

- The MaxCompute reverse ETL source is two definitions, like ClickHouse's: the source in `src/configurations/sources/maxcompute/` and the account in `src/configurations/sources/maxcompute/accounts/SOURCE_MAXCOMPUTE/`. The source links the account through `config.supportedAccountDefinitions.rudderAccountId: ["SOURCE_MAXCOMPUTE"]` and normally references it through `rudderAccountId`. `src/configurations/sources/maxcompute/schema.json` still accepts a configuration without that reference, as ClickHouse's does, but refuses `accessKeySecret` or `config` beside it.
- Both definitions hide behind `AMP_enable-maxcompute-retl-source`: the source at `options.hidden.gate`, the account at `displayOptions.hidden.gate`. Keep both on the same flag name.
- Sync modes over SQL models: `options.syncBehaviours: ["upsert", "mirror", "full"]` (v1 was upsert only; mirror and full came with ACT2-1702), `isSqlModelSupported: true`, `supportsSyncSettings: true`. The account is AccessKey only (`endpoint`, `project`, `accessKeyId`, optional `rudderSchema`; secret `accessKeySecret`). The destination accounts are not reused because they require `ossRoleArn`; the AccessKey patterns match `destination_maxcompute_access_key`.
- `SOURCE_MAXCOMPUTE/schema.json` has no `combinedSchema` on purpose: config-backend stamps a single-mode account only when its definition has none (`secretStamp.ts` fails closed otherwise).

## SecretKeys Synchronization Boundary

- Secret-key change detection compares only canonical root files at `src/configurations/destinations/<destination>/db-config.json`. Nested account definitions are excluded because their secrets are mirrored into root `config.secretKeys`, and archived `versions/*/db-config.json` files belong to a separate deploy-payload contract.
- Secret-path manifest derivation is owned by rudder-transformer.

## INT-7367 — Custom Activation Account-Backed Authentication

- Custom Activation supports Basic Auth, Bearer Token, and API Key through three account definitions under `src/configurations/destinations/custom_audience/accounts/`; the destination links them through `config.supportedAccountDefinitions.rudderAccountId`, and `rudderAccountId` plus `authenticationEnabled` belong in `config.destConfig.defaultConfig`.
- When `authenticationEnabled` is explicitly `true`, `schema.json` requires a non-empty linked `rudderAccountId`; `false` does not require an account reference.
- Custom Activation follows the mirrored account-field pattern (fields declared in defaultConfig/secretKeys, like FB Custom Audience); its transformer reads credentials from deliveryAccount, which the preview also relies on.

## INT-7453 — HTTP Destination Version and Builder Boundary

- HTTP v2 is the current triplet at `src/configurations/destinations/http/`; the former root v1 triplet is preserved under `versions/1/` with `status: supported`. `scripts/deployToDB.py` reads root files as current and `versions/*` as archives, so placing v2 only under `versions/2/` would leave v1 current.
- HTTP v2's `ui-config.json` uses an `httpRequestBuilder` custom field for the JSONata body, URL, headers, query parameters, and preview. The persisted `schema.json` hand-maintains builder-owned request-field validation because `scripts/schemaGenerator.py` cannot traverse custom builder fields; JSONata syntax validation belongs to the parse endpoint, not JSON Schema.
- HTTP v2 supports JSON body format only, retaining the JSON default and the existing API URL, authentication, method, consent, and request-field keys. Archived v1 preserves XML/FORM and `xmlRootKey` for existing destinations.
- HTTP v2 validates any supplied `maxBatchSize` at the top level of `configSchema.properties` against the 1–5000 range, while `allOf.then.required` requires it only when `isBatchingEnabled` is true. This rejects out-of-range dormant values at save time without duplicating the property schema inside the conditional.
- In HTTP v2 `ui-config.json`, both `isBatchingEnabled` and the 1–5000 `maxBatchSize` field are gated by `enable-http-v2-batch-size`; the size field additionally depends on the batching toggle. Gate both controls together so users cannot enable batching while the required size field is hidden.

## INT-7462 — Archived Major Options in Deployment

- `scripts/deployToDB.py::build_versions_archive` copies the full `options` object from an archived major's `versions/<major>/db-config.json` into its deploy-payload archive entry only when that archived file declares `options`. It neither inherits root `options` nor synthesizes an empty object: an ungated archived major must remain available when the current major is gated, and authored metadata such as `isBeta` must survive alongside `hidden`.

## INT-7519 — HTTP Major-Version Authentication Boundary

- HTTP v1's definition triplet is archived intact under `src/configurations/destinations/http/versions/1/`; the current root triplet is v2 and uses linked accounts for authentication. The v2 request shape (JSONata `requestBodyTemplate`, `supportedMessageTypes`, `maxBatchSize`) comes from INT-7453; INT-7519 only replaces its inline auth fields with the account picker.
- In HTTP v2 `schema.json`, `authenticationEnabled` is an explicitly required boolean (default `false`), and `true` conditionally requires `rudderAccountId`. Reject the six legacy inline auth keys (`auth`, `username`, `password`, `bearerToken`, `apiKeyName`, `apiKeyValue`) with an explicit top-level `not`/`anyOf` rule: closing the entire HTTP config object with `additionalProperties: false` also rejects legitimate existing request and mapping keys. Keep the archived v1 schema unchanged.
- HTTP v2 still mirrors every account field (`username`, `password`, `bearerToken`, `apiKeyName`, `apiKeyValue`) in `defaultConfig` and the secrets in `secretKeys`: config-backend flat-merges non-OAuth account options/secrets into the destination config sent to rudder-server and filters it by `defaultConfig`; `deliveryAccount` is only consumed for OAuth. The v2 schema rule rejects these keys only in the persisted destination config.
- The current HTTP major requires `provider` in consent-management rows to align with schema generation; the archived v1 consent schema remains unchanged.

## INT-7507 — MaxCompute Event-Stream Source Boundary

- `src/configurations/destinations/maxcompute/` uses Microsoft Fabric's 13 event-stream source types in cloud mode, rather than the bootstrap warehouse source type. `warehouse` denotes the destination category here, not reverse-ETL source support; consent-management metadata covers each supported event-stream source.

## INT-7424 — Custom Activation OAuth Account Boundary

- Custom Activation links two additional account definitions through `src/configurations/destinations/custom_audience/db-config.json` `config.supportedAccountDefinitions.rudderAccountId`: `DESTINATION_CUSTOM_AUDIENCE_OAUTH_CLIENT_CREDENTIALS` uses `authenticationType: "machine_oauth"`, `refreshOAuthToken: true`, and no `uiConfig.isOAuth`; `DESTINATION_CUSTOM_AUDIENCE_OAUTH_AUTH_CODE` uses `authenticationType: "oauth"`, `refreshOAuthToken: true`, and `uiConfig.isOAuth`. Each has its own account-definition Flagsmith visibility gate.
- Both flows keep OAuth options and user-supplied `clientSecret` in their account definitions rather than mirroring credentials into destination `config.destConfig.defaultConfig`, `config.secretKeys`, or persisted destination `schema.json`. The client secret is a required account `secretFields`/`secretSchema` field; tokens are platform-written.
- In both new account `schema.json` files, keep options and secret schemas open so rudder-auth can distinguish and reject `clientSecret` supplied in options. Account form order is controlled by each account `ui-config.json` `uiConfig.form.fields` array, not destination `ui-config.json`.
- The keyless `audienceDeliveryApiBuilder` in the destination's Initial setup is a display/composite field; its `baseUrl`/actions/headers persisted schema is maintained in the destination `schema.json`, not generated as one property from the UI control.

## INT-7542 — HTTP V2 Override Validation Ownership

- HTTP v2 `eventOverrides` in `src/configurations/destinations/http/schema.json` has an array-level `maxItems: 20` group cap; group-aware cross-group duplicate-event errors belong to config-backend's HTTP custom validator, not a destination-specific branch of the shared integrations-config validator. Do not manufacture group-specific errors for the array cap in this repository.
- Keep the HTTP v2 top-level config schema open to existing request and mapping keys when adding override validation; closing it to enforce the override shape would reject valid saved configurations.

## INT-7750 — Zendesk Versioned OAuth Config Boundary

- Zendesk's archived `src/configurations/destinations/zendesk/versions/1/` triplet preserves the existing v1 definition, including provider-less legacy consent rows; its archived `db-config.json` declares `status: supported`. The current root triplet is v2 and replaces destination-form `email`, `apiToken`, and `domain` with a required `rudderAccountId` referring to the Zendesk OAuth account.
- The closed v2 root `schema.json` retains the other v1 persisted settings and their validation, including `sourceName`, the four existing toggles, `connectionMode`, `consentManagement`, `oneTrustCookieCategories`, and `ketchConsentPurposes`. Later review superseded the provider-less v2 consent assumption: v2 requires `provider` in each consent row, while the archived v1 schema still accepts provider-less rows. Do not allow old inline auth fields in v2 solely to accommodate migration; the external v1→v2 migration must supply the account reference while preserving the other settings.
- Gate both the current v2 destination at `options.hidden.gate` and its Zendesk OAuth account at `displayOptions.hidden.gate` with `AMP_enable-zendesk-v2-destination` using a hide-when-false flag. Leave the archived v1 definition ungated so existing v1 availability is independent of the v2 rollout.

## INT-7863 — Salesforce Bulk Upload OAuth Account Migration Boundary

- `SALESFORCE_BULK_UPLOAD` links both `DESTINATION_SALESFORCE_BULK_UPLOAD_OAUTH` and the new `DESTINATION_SALESFORCE_BULK_UPLOAD_OAUTH_V2` through `src/configurations/destinations/salesforce_bulk_upload/db-config.json` `config.supportedAccountDefinitions.rudderAccountId`. Keep V1 available while existing destinations migrate; do not change the root destination `schema.json` or credential filtering just to add the account type.
- The new account definition lives under `src/configurations/destinations/salesforce_bulk_upload/accounts/salesforce_bulk_upload_oauth_v2/`. Its initial `optionFields` include `environment` but not `instance_url`; moving `instance_url` into account options is reserved for INT-7860/INT-7861, not part of this account-type addition.

## INT-7804 — Everflow Advertiser Account Option

- The optional Everflow Postback `advertiserId` is an account option under `src/configurations/destinations/everflow/accounts/everflow_postback/`, declared in the account `db-config.json` `optionFields`, validated in its `schema.json`, and rendered in its `ui-config.json`. Mirror it in destination `db-config.json` `config.destConfig.defaultConfig` for workspace filtering; do not add it as an inline field to the closed destination `schema.json`.
- Validate `advertiserId` as a string with account-schema pattern `^[0-9]{0,100}$`, without making it required: digit strings retain leading zeros, and the empty string lets users clear the optional value. Account validation cases belong in `test/data/validation/accounts/everflow-postback.json` and use the existing AJV account test helper in `test/validation.test.ts` rather than a destination-specific production validator.
