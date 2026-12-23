# Conventions

> Coding conventions and naming schemes — things a linter can't catch.
> Append-only. Agent-authored sections may optionally carry an HTML-comment tag
> (e.g., `<!-- pr:<id> -->`) identifying the writer/PR/run; human-authored
> sections are conventionally left untouched by automated runs.

## Directory and Naming Shape

<!-- RUD-2776 -->

- Integration folder naming is typically snake_case under `src/configurations/{destinations|sources}/`, with some legacy exceptions (e.g., `src/configurations/destinations/ga4_v2/`, `src/configurations/destinations/spotifyPixel/`); each folder carries canonical config filenames (`db-config.json`, `ui-config.json`, `schema.json`).
- Generated SDK constants are language-suffixed files under `generated/` and must align with templates under `templates/*.template` (`scripts/generateConstants.js:9`, `templates/`).
- Repo-local automation skills live under `.claude/skills/` and are discovery artifacts, not normal edit targets for integration changes (`.claude/skills/migrate-to-accounts-framework/SKILL.md`).

## Validation Contract Conventions

<!-- RUD-2776 -->

- Destination/source/account definition validations are expected to resolve `true` on valid configs and throw on invalid configs; tests use this contract consistently (`test/validation.test.ts:200`, `test/validation.test.ts:341`, `test/validation.test.ts:401`).
- Secret handling convention is explicit: if a key appears in `includeKeys`, it must also appear in `excludeKeys` when the key is secret (`src/validator/index.ts:30`, `test/validator/validator.test.ts:895`).
- Device/hybrid support implies `includeKeys` presence in destination definition config (`src/validator/index.ts:65`).

## Change Workflow Norms

<!-- RUD-2776 -->

- Pre-commit flow expects preprocessing and tests before staged-linting (`package.json:30`).
- Commit messages must follow Conventional Commits (`commitlint.config.js` extends `@commitlint/config-conventional`); the local `commit-msg` hook runs commitlint. CI checks only the PR title (`.github/workflows/check-pr-title.yml`), and the squash merge uses that title as the commit title (SEC-784 removed the commitlint workflow). Record future occurrences in `mistakes.md`.
- Schema lifecycle is CLI-driven with separate check/update scripts for sources and destinations (`package.json:33`, `package.json:37`, `scripts/schemaGenerator.py`).
- Display-name integrity is guarded by dedicated scripts, including staged-only mode (`package.json:45`, `package.json:46`).

## RUD-2776 — Knowledge Bootstrap Invariants

- Initial knowledge bootstrap for this repository is expected to create exactly seven files under `.agents/knowledge`: `architecture.md`, `patterns.md`, `conventions.md`, `stack.md`, `entry-points.md`, `concerns.md`, and `mistakes.md`.
- During first bootstrap, `mistakes.md` remains template-only and should not receive synthetic incident entries.

## RUD-2776 — Generated UI Config Edit Discipline

- For destinations using custom mappings, `ui-config.json` is a generated artifact derived from `ui-config.jt` and `ui-default.json` through pre-process flow.
- To avoid regeneration drift, behavior changes should be made in the template/default inputs when applicable, not only in generated `ui-config.json`.

## INT-6524 — Feature-Flag Rename Scope

- Destination visibility gating for Custom Audience is configured in `src/configurations/destinations/custom_audience/db-config.json` at `options.hidden.gate.flags[].name`; when renaming that key, keep the repo change localized to the definition file if repo-wide search confirms no other in-repo references.
- For this class of definition-key rename, validate scope with targeted string search across `src/`, `generated/`, and `test/` before expanding into generator or test changes.

## INT-6529 — Klaviyo Definition Edit Scope

- Klaviyo destination config is maintained as a hand-authored JSON triplet under `src/configurations/destinations/klaviyo/` (`db-config.json`, `ui-config.json`, `schema.json`) rather than the template-driven `ui-config.jt` + `ui-default.json` flow used by some other destinations.
- For Klaviyo changes, treat `ui-config.json` and `schema.json` as a synchronized pair for `apiVersion` enum/default behavior; updating only one side creates control-plane/UI-vs-schema drift and downstream validation failures.
- Klaviyo destination validation fixtures are maintained in `test/data/validation/destinations/klaviyo.json`; any new version-path support should add or update fixture coverage there.

## INT-6594 — Hidden-Only GA Rollback Semantics

- For Facebook Lead Ads native GA rollback work, restoring hidden-only behavior means re-adding the feature-flagged `options.hidden` object in `src/configurations/sources/facebook_lead_ads_native/db-config.json` while leaving `options.isBeta` absent.
- Do not conflate `facebook_lead_ads_native` with the separate `facebook_lead_ads` source; the latter can remain hidden and beta while native visibility is controlled independently.

## INT-6604 — Destination Config Flag Schema Gate

- Destination definition metadata flags under the `config` object in `src/configurations/destinations/<name>/db-config.json` are schema-gated by `src/schemas/destinations/db-config-schema.json`, where `config.additionalProperties` is false. When adding a new destination `config` flag such as `supportsVisualMapperV2`, add the matching schema property too, otherwise broad destination validation rejects the edited definitions.

## INT-6644 — Braze Prerequisite Coverage Alignment

- For Braze fields matching broad connection-mode coverage, keep `preRequisites.condition` as `or` and normalize `preRequisites.fields` to the 18 unique source/mode pairs: cloud for `cloud`, `web`, `android`, `androidKotlin`, `ios`, `iosSwift`, `flutter`, `reactnative`, `unity`, `amp`, `cordova`, `shopify`, and `warehouse`; hybrid for `web`, `android`, `androidKotlin`, `ios`, and `iosSwift`.
- During INT-6644, `enableSubscriptionGroupInGroupCall`, `enableNestedArrayOperations`, and `sendPurchaseEventWithExtraProperties` were aligned to that 18-pair coverage without adding `useEcommerceRecommendedEvents` when it was absent from the local checkout.

## INT-6696 — Destination Audience Support Schema Coupling

- Destination `config.isAudienceSupported` is authored in each destination's `src/configurations/destinations/<name>/db-config.json` and is schema-gated by `src/schemas/destinations/db-config-schema.json`; restoring or changing that flag requires keeping the destination configs and destination meta-schema aligned.
- Treat `config.isAudienceSupported` and `config.supportsVisualMapperV2` as a guarded combination: PR #2555 added a destination schema exclusion that rejects audience support when Visual Mapper V2 support is present/enabled, so reintroducing legacy audience support may require an intentional schema change, not only per-destination JSON edits.

## INT-6150 — Delta Lake Azure Blob Naming

- The Databricks Delta Lake Azure storage provider value is exactly `AZURE_BLOB`; do not use `AZUREBLOB` when wiring UI conditions, schema branches, or persisted config behavior.
- The Azure Blob hierarchical namespace toggle is named `enableHierarchicalNamespace`, defaults false in UI config, and is shown only when `bucketProvider` is `AZURE_BLOB` and `useRudderStorage` is false.

## AI-1226 — Heap Legacy UI Config Shape

- Heap `ui-config.json` uses the legacy array field shape, so new fields should follow that local style (`value`, option `name`, and `defaultOption`) instead of newer destinations' `configKey`/`label`/`default` shape.
- `scripts/schemaGenerator.py` recognizes old-format destination fields through `value` plus `defaultOption`; copying newer Mixpanel-style field keys literally into Heap can make generation/validation tooling miss the setting.

## SDK-5126 — Amplitude Browser SDK Default Sync

- Amplitude Browser SDK default changes must keep `src/configurations/destinations/am/schema.json` `configSchema.properties.sdkVersion.properties.web.default` and the `ui-config.json` SDK Version singleSelect default synchronized; after SDK-5126 both default to `2` while enum/options still allow both `1` and `2`.
- Treat Amplitude `sdkVersion.web` condition blocks as behavior gates, not automatic migration targets: SDK-5126 intentionally changed only new-destination defaults and stale UI copy, leaving existing conditional UI blocks keyed on `sdkVersion.web` unchanged so explicit stored values and v1 selection remain supported.

## SDK-5266 — CleverTap Swift Device Mode Contract

- CleverTap `destConfig.iosSwift` follows the established narrower Swift device-mode contract: include `useNativeSDK`, `connectionMode`, and `consentManagement`, but do not add legacy mobile `oneTrustCookieCategories` or `ketchConsentPurposes` unless the Swift plugin/control-plane contract explicitly consumes them.
- For CleverTap Swift device-mode parity, mirror the legacy mobile feature set only to the extent supported by existing Swift-enabled destination conventions; additional Tata Cliq-specific requirements should stay out until confirmed.
- For destination config changes under `src/configurations/destinations/<destination>/`, `.github/workflows/test.yml` passes changed files to `scripts/run-schema-validation.sh`; schema-generator warnings for the changed destination are fatal in that path, so run the targeted schema validation flow and commit required schema updates until warnings are cleared.

## INT-6914 — Destination Validation Fixture Coverage

- For destination config validation changes, prefer adding or updating the destination's JSON fixture under `test/data/validation/destinations/<destination>.json` instead of adding bespoke assertions to `test/validation.test.ts` when the existing fixture-driven destination validation loop already covers the behavior.

## INT-6916 — Warehouse Sync Granularity Flag

- Warehouse destination UI sync-frequency options for high-granularity intervals should use the existing Flagsmith flag `AMP_enable-high-granularity-wh-syncs`; the 10-minute option follows the same flag convention as the existing 5-minute and 15-minute options across the warehouse destination `ui-config.json` files unless product explicitly supplies a different flag.
- Warehouse destination schema/UI option changes such as `syncFrequency` should add validation fixture cases under `test/data/validation/destinations/<destination>.json` for each affected warehouse integration, so broad fixture-driven validation covers every destination directly rather than relying only on focused validator coverage.

## AI-1266 — S3 Datalake Time Window Layout Field Contract

- S3 Datalake `timeWindowLayout` is exposed as an immutable legacy-shape optional `singleSelect` in `src/configurations/destinations/s3_datalake/ui-config.json`; keep `required: false` even though the field has a `defaultOption`.
- The S3 Datalake "Default (YYYY/MM/DD/HH)" option and `defaultOption.value` should both use the empty string, and the field should be gated with `preRequisiteField: { "name": "useGlue", "selectedValue": true }` so it is shown only when AWS Glue registration is enabled.
- For S3 Datalake, `src/configurations/destinations/s3_datalake/schema.json` keeps `timeWindowLayout` as a loose string with `rs-immutable: true`; schema generation may warn that it would add enum/default details from the UI field, but AI-1266 intentionally avoided making the schema stricter than the requested contract.
- S3 Datalake destination UI/config additions such as `timeWindowLayout` should include focused coverage: add persisted config cases to `test/data/validation/destinations/s3_datalake.json` and assert the UI field contract in `test/validation.test.ts` when the UI shape is part of the change.

## SDK-5265 — CleverTap Kotlin Release-Coupling Discipline

- For CleverTap Android Kotlin device-mode exposure, keep the repository metadata change scoped to the initial legacy Android feature set and do not add speculative Tata Cliq requirements until product/SDK support is confirmed.
- Do not expose CleverTap Android Kotlin `oneTrustCookieCategories` or `ketchConsentPurposes` in `config.destConfig.androidKotlin` unless the Kotlin SDK explicitly supports or safely ignores those consent fields; SDK-5265 intentionally exposed only `useNativeSDK`, `connectionMode`, and `consentManagement`.
- Treat Kotlin runtime release validation as an external acceptance gate for this config repository: this repo can publish declarative metadata, but actual device-mode availability depends on the Kotlin SDK runtime integration.
- A complete CleverTap Android Kotlin device-mode release must include a new `CleverTapIntegration` in `rudder-sdk-kotlin` that mirrors the legacy `rudder-integration-clevertap-android` runtime behavior; config metadata enablement alone is not sufficient.

## INT-7017 — ClickHouse JSON Paths Field Gate

- ClickHouse `jsonPaths` UI exposure uses whole-field gating on the field's `preRequisites.featureFlags`, not the option-level `featureFlag` attribute; the option-level attribute is reserved for select options and should not be used for a whole `textInput` field.
- The chosen Flagsmith key for ClickHouse native JSON columns/json paths UI exposure is `AMP_enable-clickhouse-json-columns`, matching the user-facing "JSON columns" terminology and the warehouse-style `AMP_enable-*` flag naming convention.
- ClickHouse `jsonPaths` in `src/configurations/destinations/clickhouse/schema.json` should use a plain string pattern `.*`, not the generic env-var pattern `(^env[.].*)|.*`.
- For ClickHouse destination validation coverage in `test/data/validation/destinations/clickhouse.json`, add a new fixture case for new config behavior instead of modifying an existing fixture.
- ClickHouse `jsonPaths` UI examples and validation fixtures should use the single-path sample `testMap.nestedMap`, not the multi-path sample `testMap.nestedMap, testArray`.

## INT-6707 — HubSpot Legacy API Key Compatibility

- For HubSpot authorization deprecation, do not expose the `authorizationType` singleSelect in `src/configurations/destinations/hs/ui-config.json` when Private Apps is the only supported choice; supported configs should rely on the `accessToken` credential field instead of a one-option auth selector.
- Do not keep the legacy API-key config as a visible UI field in integrations config. Compatibility for persisted `authorizationType: legacyApiKey` destinations may remain in schema/db metadata outside the visible UI, while runtime rejection of that legacy value is owned by transformer.
- Keep HubSpot persisted legacy compatibility explicit when removing visible API-key auth: retaining schema enum/conditional validation, `db-config.json` default/secret metadata, and the legacy API Key field prerequisite can be intentional so existing saved destinations remain view/edit compatible until transformer rejects the legacy runtime path.
- Do not invent non-selectable/deprecated `singleSelect` option metadata in this repo unless the renderer contract is verified.

## INT-7014 — CustomerIO API Version Compatibility

- CustomerIO `apiVersion` must remain optional in `src/configurations/destinations/customerio/schema.json` (not in top-level `required`), so configs saved without it stay valid. Enforce `userIdIdentifierType` only through the conditional branch where `apiVersion` is explicitly `v2`.
- CustomerIO `apiVersion` defaults to `v1` in both `ui-config.json` and `schema.json`, keeping absent/undefined `apiVersion` equivalent to v1 for existing connections. Flipping the default to `v2` is deliberately deferred until after the config-be migration script has run: the validator uses ajv with `useDefaults: true` (`src/validator/index.ts`), so the default is _written into_ any config that omits `apiVersion`, and a `v2` default would silently upgrade every legacy connection the migration had not yet backfilled with an explicit `apiVersion: "v1"`. Such a connection would also validate as v2 without tripping the `allOf` guard, since the guard's `if` requires `apiVersion` to be present and an injected default does not satisfy it. Flip the default only once the migration has run and been verified.
- To keep schema-generator checks aligned with that optional persisted contract, mark the CustomerIO API Version UI field `required: false` and gate it behind `connectionModes.cloud == true`; this avoids generator attempts to add `apiVersion` to top-level schema `required` while keeping the selector in the Connection settings flow.
- Gate CustomerIO `userIdIdentifierType` UI visibility on both cloud mode and `apiVersion == v2`, because the v1/v2 selector controls cloud/router event-stream API behavior rather than device-mode SDK behavior.
- Do not add CustomerIO cloud-only `apiVersion` or `userIdIdentifierType` to `src/configurations/destinations/customerio/db-config.json` `config.includeKeys`; they should be validated and exposed through schema/UI/default config without being included for device-mode consumers.
- For the newer `userIdMapping` field name, keep the same cloud-only contract: `apiVersion` remains optional with `v1` defaults in schema/UI, `userIdMapping` is required only by the `apiVersion == v2` conditional, the UI fields are gated to cloud mode (with `userIdMapping` additionally gated on v2), and neither key belongs in `config.includeKeys` for device-mode consumers.

## INT-7070 — OpenAI Ads Feature-Flag and Credential Scope

- OpenAI Ads destination visibility uses the standard `options.hidden.gate.flags` hide-when-false pattern. The conventional placeholder Flagsmith key chosen for this destination is `AMP_enable-openai-ads-destination` when no product-specified flag name is available.
- For OpenAI Ads account-backed setup, keep credential field definitions under `src/configurations/destinations/openai_ads/accounts/openai_ads_api_key/`, but also mirror account option/secret fields into destination `config.destConfig.defaultConfig` as required by generic account coverage validation.
- List secret account fields such as `apiKey` in OpenAI Ads destination `config.secretKeys`, but do not add non-device account plumbing fields such as `rudderAccountId` to `config.includeKeys`.
- Include linked-account `pixelId` in OpenAI Ads destination `config.includeKeys` for web device mode; it must pass both `config.destConfig.defaultConfig` workspace filtering and the device-mode allowlist for browser SDK initialization.
- Optional OpenAI Ads account UI credential fields should explicitly set `optional: true`.
- OpenAI Ads should not list `warehouse` as a supported source type; keep warehouse absent from supported source types, supported connection modes, destination config source entries, and generated schema branches.
- OpenAI Ads optional text inputs that can be cleared should use regex/schema patterns that allow the empty string; `defaultCurrency` uses `^$|^[A-Z]{3}$` so clearing the optional field does not block destination saves.

## INT-7071 — CustomerIO v2 Default After Migration

- CustomerIO `apiVersion` now defaults to `v2` in both `src/configurations/destinations/customerio/ui-config.json` and `schema.json`; this supersedes the earlier INT-7014 deferral because existing destinations were migrated to explicitly save `apiVersion: "v1"` before the default flip.
- Keep `apiVersion` optional for CustomerIO so migrated legacy configs with explicit `apiVersion: "v1"` remain valid, while newly created configs that omit `apiVersion` are defaulted by AJV (`useDefaults: true`) to `"v2"`.
- Omitted-`apiVersion` validation fixtures should represent new v2-style configs and include `userIdIdentifierType`/`userIdMapping` as required by the v2 contract; legacy compatibility fixtures should be explicit `apiVersion: "v1"`, not raw omission.

## INT-7024 — ClickHouse JSON Columns Docs Link

- Warehouse `jsonPaths` UI documentation links should target each warehouse destination page's `#advanced-settings` anchor, where the JSON Columns setting is documented, rather than older configuration-section anchors or a standalone ClickHouse `#json-columns` anchor.
- Keep `footerURL.text` copy for warehouse `jsonPaths` / JSON Columns fields consistent across warehouse destination UI configs; use `Instructions for setting up the JSON columns` unless product explicitly requests different copy.
- Treat ClickHouse `jsonPaths` docs linking as a UI/footer documentation change only; runtime server-version enforcement and schema behavior remain outside this integrations-config change.

## INT-7092 — GAEC Adjustment Type GA Scope

- Google Ads Enhanced Conversions `adjustmentType` is generally available through `src/configurations/destinations/google_adwords_enhanced_conversions/ui-config.json`; do not reintroduce the removed UI `conditions` gate for `AMP_enable-gaec-adjustment-type`.
- Keep the existing GAEC `adjustmentType` default as `ENHANCEMENT` and options as `ENHANCEMENT`/`RESTATEMENT`; `schema.json` and `db-config.json` already expose the setting unconditionally and should not need changes for this GA rollout.

## INT-7102 — OpenAI Ads Event Filtering Scope

- OpenAI Ads event filtering is destination-wide, not web-device-only: keep `eventFilteringOption`, `whitelistedEvents`, and `blacklistedEvents` in `src/configurations/destinations/openai_ads/db-config.json` `config.destConfig.defaultConfig`, not `config.destConfig.web`.
- OpenAI Ads event-filtering schema and validation fixtures should use the flat top-level shape for those three keys, not the obsolete nested `{ web: ... }` shape.
- OpenAI Ads event-filtering UI prerequisites should reference `eventFilteringOption` without a `.web` qualifier, but the dashboard group is client-side only and should remain visible only for `connectionModes.webDevice`.

## INT-7117 — OpenAI Ads Beta Visibility Metadata

- OpenAI Ads remains a gated beta destination: keep `src/configurations/destinations/openai_ads/db-config.json` `options.isBeta: true` alongside the existing `options.hidden.gate` hide-when-false flag `AMP_enable-openai-ads-destination` so the webapp can show the Beta badge while feature gating the destination card.

## INT-7147 — DCM Floodlight V2 Migration Contract

- DCM Floodlight `advertiserId` is not treated as a secret in this V2 migration: keep `src/configurations/destinations/dcm_floodlight/ui-config.json` `secret: false`, and keep `src/configurations/destinations/dcm_floodlight/db-config.json` without `advertiserId` in `secretKeys` or `excludeKeys`.
- Keep DCM Floodlight `advertiserId` exposed as public web device-mode metadata through the existing `includeKeys` path, and preserve the original numeric-only UI regex `^([0-9]{0,100})$` unless product explicitly changes that field contract.
- Keep DCM Floodlight consent provider rows backward-compatible for this V2 migration: the `provider` row field remains non-required, `consentManagement.<source>.items` schemas should not gain `required: ["provider"]`, and the provider enum should continue allowing the empty string unless product explicitly approves validation tightening.
- Place DCM Floodlight `Event mapping` immediately after `Initial setup` in `uiConfig.baseTemplate`, before `Configuration settings`; treat that ordering as layout-only and do not change `redirectGroups`, `schema.json`, or validation fixtures just because of the reorder.

## INT-7144 — Google Ads Offline Conversions V2 Migration Compatibility

- For Google Ads Offline Conversions Form Builder V2 migrations, preserve existing `configKey` names and legacy regex/pattern compatibility for Customer ID, Login Customer ID, and mapping columns; these fields historically accepted `{{...}}`/`env.` dynamic-config values, so regex cleanup should be treated as a separate persisted-config compatibility change.
- Google Ads Offline Conversions is cloud-only in Form Builder V2: keep `sdkTemplate` empty, move consent UI into `consentSettingsTemplate`, and keep connection settings under Initial Setup while event mappings and conversion options live under Configuration Settings / Event settings.
- Keep `subAccount` in the Initial Setup / Connection Settings group with its `false` default, but preserve the legacy schema contract where it is not top-level required.
- Keep `loginCustomerId` visible only behind the `subAccount` prerequisite and enforce it with a destination-specific conditional schema branch when `subAccount` is true; do not make it unconditionally required at the top level and do not change shared schema-generator requiredness for this destination-specific rule.
- Keep `loginCustomerId` out of top-level `configSchema.properties`; define and validate it only inside the conditional `allOf` branch where `subAccount` is true.

## INT-7136 — Campaign Manager V2 Migration Compatibility

- For Campaign Manager 360 form-builder-v2 migration, keep existing persisted config keys and validation semantics intact: preserve the legacy `profileId` regex/pattern `(^\{\{.*\|\|(.*)\}\}$)|(^env[.].+)|^(.{1,50})$` rather than narrowing it during a UI-container migration, so saved templated/env values remain valid.
- Campaign Manager 360 consent-management schema should align with the standard V2 consent template by requiring `provider` on every consent row (`items.required: ["provider"]` under each consentManagement source branch); although this tightens validation for non-empty rows missing a provider, the UI already marks provider as required and uses it as the unique row key.

## INT-7150 — OpenAI Ads Event Mapping Column Contract

- OpenAI Ads `customEventName` belongs as the last column in `src/configurations/destinations/openai_ads/ui-config.json` `uiConfig.redirectGroups.customEventMapping.fields[0].columns`, after `deduplicationKey`; its `conditions` hide-on-`to == custom` block remains the visibility mechanism.
- Do not add `includeWhenConditional` back to this `redirectGroups` column: schema generation does not traverse `redirectGroups`, so the key is inert there, while it should not be treated as globally obsolete for `baseTemplate` fields.

## INT-7151 — OpenAI Ads Event Mapping Block Order

- OpenAI Ads `baseTemplate` UI ordering in `src/configurations/destinations/openai_ads/ui-config.json` should place `Event mapping` before `Configuration settings`, yielding `Initial setup` → `Event mapping` → `Configuration settings`.
- Treat this OpenAI Ads reorder as config-only and schema-neutral: do not change `schema.json`, validation fixtures, `redirectGroups`, `sdkTemplate`, or `consentSettingsTemplate` when only moving the block order.
- The webapp auto-expand index fix and `CONVENTIONS.md` wording updates are independent follow-ups; they are not blockers for shipping the OpenAI Ads config-only reorder.

## INT-7154 — Salesforce OAuth Account Type Visibility

- Salesforce OAuth v2 account type `DESTINATION_SALESFORCE_OAUTH_V2` is available by default; do not reintroduce the `AMP_enable-salesforce-oauth-v2-account` `displayOptions.hidden` gate when editing `src/configurations/destinations/salesforce_oauth/accounts/salesforce_oauth_v2/db-config.json`.
- The legacy Salesforce OAuth account type `DESTINATION_SALESFORCE_OAUTH` remains present for existing account compatibility but should be marked `displayOptions.deprecated: true`, with its deprecation tooltip directing new account creation to the v2 `OAuth (ECA)` option.
- Salesforce OAuth v2 account UI copy should use Salesforce's current `External Client App` terminology rather than `connected app`; its card name should be `OAuth (External Client App)` and its description should be `Grant access using the latest Salesforce External Client App (ECA)`. The legacy Connected App card name should be `OAuth (Connected App - Legacy)`, with description `Grant access using the legacy Salesforce Connected App`.

## INT-7155 — Google Ads V2 Form Builder Scope

- Google Ads (`src/configurations/destinations/googleads/`) is web device-mode only for this migration; keep `sdkTemplate.fields` empty after deleting the legacy `useNativeSDK` defaultCheckbox, and do not add SDK-template fields whose config keys are absent from `db-config.json` `config.destConfig.web`.
- Keep Google Ads client-side event filtering in Configuration settings / Other settings without adding a redundant `connectionMode.web == device` gate, because this destination has no cloud mode and the PRD/task explicitly made the group unconditional.
- Google Ads review direction supersedes the original PRD/task ordering: place Event mapping immediately after Initial setup, yielding `Initial setup` → `Event mapping` → `Configuration settings`, consistent with the generic V2 navigation order.
- Do not invent a visible Google Ads `dynamicRemarketing` field during the V2 migration: it is an existing orphan metadata/schema key with no V1 UI field, and adding new customer-visible fields is out of scope.

## ANA-134 — Event Filtering DestConfig Scope

- Destination event-filtering fields `eventFilteringOption`, `whitelistedEvents`, and `blacklistedEvents` must be listed in `config.destConfig.defaultConfig`, not in source-type arrays such as `config.destConfig.web`, `android`, or `cloud`; the destination-definition custom validator rejects those fields outside `defaultConfig`.

## INT-7182 — Everflow Postback Account Validation Contract

- Everflow `postbackUrl` must be an HTTP(S) URL with a DNS-style host, no query string or fragment, and case-insensitive rejection of unsafe localhost/ngrok host classes, including nested ngrok subdomains; its validation message should direct customers to trim the URL from `?` onward.
- For account URL schemas, reuse the shared HTTP/Webhook scheme, DNS-host, and port regex and adjust only the path suffix for integration-specific query/fragment rejection; encode length bounds in the regex rather than adding a redundant `maxLength`.
- Keep DNS-alias, redirect, rebinding, and egress SSRF enforcement out of the Everflow configuration schema; those runtime URL-safety protections belong to the transformer/delivery layer.
- Everflow `networkId` is not numeric-only: accept a plain string containing at least one non-whitespace character, capped at 200 characters.
- Everflow `verificationToken` is optional, clearable, secret, and capped at 200 characters.
- For destinations that are cloud-only across every source type, express the mode matrix in `supportedConnectionModes` without adding redundant per-source `connectionMode` entries to `config.destConfig`; omit an empty `Configuration settings` base-template section when it has no fields.
- Keep destination-specific schema cases in `test/data/validation/destinations/<destination>.json` and rely on the generic account-definition validators; do not add destination-specific test blocks to shared `test/validation.test.ts` infrastructure.

## session-2026-09-23 — Custom Audience GA: Removing A Hidden Gate

<!-- session: 2026-09-23 -->

- Taking a gated definition GA means deleting `options.hidden` (and `options.isBeta`, which only adds the Beta badge) from its `db-config.json`; `src/configurations/destinations/custom_audience/db-config.json` was made GA this way, leaving `options.createFlow` as the only key. `fb_custom_audience/db-config.json` (no `hidden`, no `isBeta`) is the GA reference shape.
- `options.hidden.gate` is enforced in two places, not only the catalog UI: rudder-webapp hides the definition in catalog/pickers (`src/components/directory/utils.ts::isResourceHidden`) and rudder-config-backend rejects destination CREATE with a 403 "is not available for your account" (`src/services/destination.service.ts` → `src/utils/resourceGate.ts::throwIfResourceGated`; update path is not gated). Removing the gate from the definition unblocks both; no backend code change is needed.
- The flag `AMP_enable-data-graph-audiences` gates `custom_audience`, `braze_audience` and `reddit_audience` definitions AND the webapp Data Graph Audiences product. Decision: to GA one destination, remove the gate from that one definition — never flip the Flagsmith flag globally, which would release all three destinations plus Data Graph Audiences.
- Removals propagate on deploy: `scripts/deployToDB.py::update_diff_db` sends the full file-built definition when `jsondiff` finds any change, and `options` is a whole nullable column, so deleted nested keys are dropped from the stored definition.

## ACT2-855 — BigQuery Source WIF Compatibility

- Keep separate BigQuery source UI fields bound to `project`: the key-mode field must preserve the legacy read-only `credentials.project_id` autofill and length-only regex, while the WIF-mode field is editable and accepts domain-scoped project IDs. Do not enable the WIF feature flag until rudder-webapp ACT2-870 makes autofill operate only on visible fields, or the hidden key-mode field will erase the WIF value.

## options.icon — definition → icon name (PR #2769)

<!-- pr:2769 -->

- Every source and destination definition names its logo in `options.icon`: a kebab-case icon name (`^[a-z0-9]+(-[a-z0-9]+)*$`) from the RudderStack Integration Icons Figma library, published as `@rudderlabs/icons` (rudderlabs/rudder-icons). The property is declared, optional, in both `src/schemas/{destinations,sources}/db-config-schema.json`; destinations' `options` is `additionalProperties: false`, so a new options key always needs the schema property first.
- Several definitions share one icon (`BRAZE` and `BRAZE_AUDIENCE` → `braze`; `FB`, `FB_CUSTOM_AUDIENCE` → `meta`); the icon name is independent of the definition name. `TEST_DESTINATION` deliberately has none.
- A NEW definition must set `options.icon` to an icon that exists in Figma / `@rudderlabs/icons` — add the artwork to the Figma library first (component name = icon name). rudder-icons' `make check` fails on a definition without `options.icon` (allowlist aside) and on an `options.icon` naming a missing icon; renaming or removing an icon is a breaking change there.
- Adding keys under `options` is safe for downstream readers (verified 2026-09-29): rudder-api `/v2/definitions/*` whitelists fields and never forwards `options` (rudder-control-plane `apps/rudder-api/src/services/definitions.ts` @ 1f60d07d92), config-backend stores/returns `options` as an untyped JSON column (rudder-config-backend `src/entities/destinationDefinition.ts:186` @ 181599a729), rudder-server decodes with lenient `encoding/json` (no `DisallowUnknownFields`, `backend-config/types.go` @ 52d2b551c0).

## INT-7234 — Microsoft Fabric Destination Configuration Contract

- Use the cross-repository definition identity `MICROSOFT_FABRIC` and the integrations-config directory `src/configurations/destinations/microsoft_fabric/`; changing either independently would break registration alignment with rudder-server.
- Microsoft Fabric `namespace` is required and immutable. Keep it in `baseTemplate[0].sections[2].groups[0]` under Initial setup so customers can supply it during creation; set the UI field `required: true`, include it in the schema required list, and reject empty values with a `{1,64}` pattern. Placing it only under Configuration settings makes it read-only before it can ever be authored.
- Expose the standard warehouse sync-frequency values `5`, `10`, `15`, `30`, `60`, `180`, `360`, `720`, and `1440` in the Microsoft Fabric Form Builder V2 selector. Add `featureFlag: AMP_enable-high-granularity-wh-syncs` to the `5`, `10`, and `15` minute options so destination enablement does not bypass the separate high-granularity rollout gate.

## RUD-3197 — OpenAI Ads Ungated Beta Visibility

- OpenAI Ads is universally visible but remains beta-badged: keep `src/configurations/destinations/openai_ads/db-config.json` `options.isBeta: true` and `options.icon: "openai"`, while omitting `options.hidden` entirely.
- Do not replace the removed `AMP_enable-openai-ads-destination` Flagsmith gate with a billing-feature gate; this rollout is not plan-gated.

## INT-7247 — Rokt Credential Validation

- Rokt account credentials `serverToServerKey` and `serverToServerSecret` must reject whitespace-only payloads as well as empty and over-limit values; use bounded non-blank patterns of the form `^(?=.{1,N}$).*\\S.*$` in the account schema.
- Keep explicit account-validation cases for whitespace-only Rokt credentials in `test/validation.test.ts`; required-field checks alone do not enforce meaningful credential content.

## INT-7269 — OpenAI Ads General Availability

- OpenAI Ads is generally available: keep `src/configurations/destinations/openai_ads/db-config.json` without `options.isBeta` and without `options.hidden`, while retaining `options.icon: "openai"` so the required non-empty `options` object remains valid.
- This supersedes the RUD-3197 beta-badge state. Represent GA by omitting `isBeta`, not by setting it to `false`.

## ACT2-766 — SOURCE_CLICKHOUSE Account Schema Rules

<!-- session: 2026-10-01 -->

- `optionsSchema.properties.host.maxLength` (253) in `src/configurations/sources/clickhouse/accounts/SOURCE_CLICKHOUSE/schema.json` is the only `maxLength` under `src/configurations/`. `CONVENTIONS.md` records it as the one exception, with a grep that expects `1`. A pattern cannot hold the 253-character total, because the patterns must stay RE2-safe and RE2 has no lookahead. Do not add other `maxLength` keys on the strength of this exception.
- `optionsSchema.properties.secure` is `const: true` and `optionsSchema.properties.skipVerify` is `const: false` in `src/configurations/sources/clickhouse/accounts/SOURCE_CLICKHOUSE/schema.json`. The product supports verified HTTPS only. Do not relax them to plain booleans. Do not add a `secure` checkbox or a CA certificate field to `src/configurations/sources/clickhouse/ui-config.json`.
- `optionsSchema.properties.host.pattern` in `src/configurations/sources/clickhouse/accounts/SOURCE_CLICKHOUSE/schema.json` accepts private and loopback addresses. `10.0.0.5`, `127.0.0.1` and `localhost` pass in `test/data/validation/accounts/clickhouse-fields.json`. Do not add private-range or IP-literal refusals to the catalog schema.
- `src/configurations/sources/clickhouse/accounts/SOURCE_CLICKHOUSE/schema.json` sets no `additionalProperties: false` on `optionsSchema` or `secretSchema`. Undeclared options and secrets stay valid. Tests in `test/validation.test.ts` ("the options schema accepts and keeps undeclared options", "the secret schema accepts and keeps an undeclared secret") pin this.
- Patterns in `src/configurations/sources/clickhouse/accounts/SOURCE_CLICKHOUSE/schema.json` and `src/configurations/sources/clickhouse/ui-config.json` must avoid lookaround, `\s` and `\p{}`, because ECMA-262 and Go RE2 read them differently. `test/validation.test.ts` screens the account schema string patterns with `RE2_UNSAFE_PATTERN`. Separate tests pin the UI string patterns and the port regex. The account schema, `src/configurations/sources/clickhouse/ui-config.json` and `test/data/validation/accounts/clickhouse-fields.json` must stay ASCII-only (`expectAsciiOnly`). Write non-ASCII characters in patterns and inputs as JSON `\u` escapes.
- The `regex` of the `host`, `database` and `user` fields in `src/configurations/sources/clickhouse/ui-config.json` equals the matching `optionsSchema.properties.<name>.pattern` in `src/configurations/sources/clickhouse/accounts/SOURCE_CLICKHOUSE/schema.json`. The `password` regex equals `secretSchema.properties.password.pattern`. Keep them identical on every change. The `port` regex has no schema twin, because the schema uses `minimum` and `maximum`. The form has no total-length bound for `host`; the schema adds it with `maxLength`.
- The `regexErrorMessage` of `database` and `user` in `src/configurations/sources/clickhouse/ui-config.json` is "Letters, digits, underscores; no leading digit". It states the leading-digit rule (`2024_events` fails) and omits the 128-character limit of the pattern. The `errorMessage` in `src/configurations/sources/clickhouse/accounts/SOURCE_CLICKHOUSE/schema.json` states the length limit. Tests in `test/validation.test.ts` pin the form texts.

## INT-7291 — Microsoft Fabric Copy-Only UI Contracts

- Microsoft Fabric workspace and Lakehouse `dynamicDataSelect` fields are presented as dropdowns. Keep their customer-facing placeholders and validation errors list-only, and do not mention pasting IDs.
- In `accounts/microsoft_fabric_service_principal/ui-config.json`, account field notes use the established string shape. When adding the Fabric tenant-settings documentation link, keep it in the string note rather than introducing destination-style rich note arrays unless account-modal renderer support is established.

## INT-7290 — Microsoft Fabric Namespace UI Copy

- Keep the Microsoft Fabric `namespace` field required, immutable, and non-empty in both UI metadata and the persisted schema. Remove the misleading `Defaults to the source name.` note rather than adding redundant copy; the field's purpose-focused `labelNote` is sufficient.
- Actual create-flow enforcement of the field's `required` and `regex` metadata belongs to `rudder-webapp`; do not weaken or otherwise change the existing backend namespace pattern to compensate for a webapp validation gap.

## RUD-3255 — HubSpot Service Key Credential Compatibility

- HubSpot Service Keys are an alternate bearer credential supplied through the existing `accessToken` field. Supporting them in integrations-config requires only helper-copy changes in `src/configurations/destinations/hs/ui-config.json`; keep the field's `configKey`, placeholder, regex, and `secret: true` metadata unchanged.
- Do not change the HubSpot destination's `schema.json` or `db-config.json` for Service Keys: their generic access-token validation and secret-handling contracts already support both private app tokens and service keys.

## RUD-3256 — Rokt Endpoint Path Compatibility

- Rokt account `apiEndpoint` accepts the `mparticle.com` apex or its subdomains with an optional path prefix, but path segments must reject exact `.` and `..` values so the account schema cannot admit traversal-like endpoints that the transformer rejects. Preserve config/runtime validation parity when changing this contract.
- Keep Rokt's existing subdomain-label compatibility class `[a-zA-Z0-9-]{1,63}` when adjusting the endpoint path pattern. Tightening leading or trailing hyphens is a separate persisted-config compatibility change, not part of optional-path support; the hostname must still remain anchored to the apex or subdomains of `mparticle.com`.

## INT-7259 — GAOC Account Picker and Mapping Lookup Contract

- Google Ads Offline Conversions account selection uses a required `nestedSelect` bound to `customerId`, backed by `getConfigData`, dependent on `rudderAccountId`, and configured with `allowNonLeafSelection: true`. Gate it with `AMP_enable-google-ads-customer-picker` while retaining inverse-gated manual `customerId`, `subAccount`, and conditional `loginCustomerId` fields.
- `eventsToConversionsNamesMapping` and `customVariables` use paired feature-gated variants with the same persisted `{from,to}` row shape: the enabled variants change only the `to` column to `dynamicDataSelect` backed by `getConversionActions` or `getCustomVariables`, while fallback variants retain the legacy `textInput`. Preserve the existing `to` label, regex, and scalar values across both variants; the `dynamicDataSelect` column has no placeholder because the webapp does not render one for it. Do not alter `eventsToOfflineConversionsTypeMapping` as part of this rollout.
- GAOC redirect-group mapping schemas are hand-maintained because `scripts/schemaGenerator.py` does not traverse `redirectGroups`. Schema checks can report unsupported `nestedSelect`/`redirect` shapes and unrelated baseline diffs; do not force-apply generated output, which can delete the mapping blocks that preserve scalar `to` values.
- Root-account configs remain compatible with both `loginCustomerId: ""` and an omitted `loginCustomerId` when `subAccount` is false; preserve the existing conditional login-customer validation rather than making the field unconditionally required.

## INT-7257 — GAEC Account and Conversion Picker Rollout

- Keep GAEC's manual `customerId`, `subAccount`, `loginCustomerId`, and legacy `listOfConversions` tag input behind the false branch of `AMP_enable-google-ads-customer-picker`, while the account `nestedSelect` and conversion `dynamicMultiSelect` use the true branch. Both variants must write the same delivery keys, and both conversion controls preserve `Array<{conversions:string}>` storage; retaining the legacy conversion field keeps flag-off cohorts able to edit conversions.
- GAEC `loginCustomerId` uses the legacy-compatible schema pattern `(^\{\{.*\|\|(.*)\}\}$)|(^env[.].+)|^(.{0,100})$`. The zero-length alternative is required because selecting a root account persists `loginCustomerId: ""` rather than deleting the key.
- Keep the inverse-gated manual GAEC `subAccount` checkbox marked `required: true`. It already defaults to false and is required by the persisted schema; dropping UI requiredness merely because the field has prerequisites causes schema generation to remove it from the required list and creates contract drift.

## RUD-3296 — Rokt Endpoint Ownership

- RUD-3296 supersedes the RUD-3256 endpoint-path guidance: do not add `apiEndpoint` to Rokt account `optionFields`, account `optionsSchema`, account UI fields, or destination `config.destConfig.defaultConfig`.
- Rokt account metadata should expose only `serverToServerKey` as an option field and `serverToServerSecret` as a secret field; stale stored `options.apiEndpoint` values are not an integrations-config authoring contract.
- Endpoint host/path validation for Rokt should not be hand-maintained in this repository because the transformer owns the fixed mParticle Events API base URL `https://inbound.mparticle.com/s2s`.

## INT-7258 — GARL Account Picker Exclusivity

- In Google Ads Remarketing Lists, the feature-flagged hierarchy picker and all three legacy account controls are mutually exclusive UI variants because they write the same persisted `customerId`, `subAccount`, and `loginCustomerId` keys. Gate the hierarchy `nestedSelect` on `AMP_enable-google-ads-customer-picker: true`, but omit `value` from that flag prerequisite on the legacy controls so the webapp treats the flag as falsy or missing; explicit `value: false` does not match a missing flag and can hide every Customer ID control.
- Preserve the legacy controls' existing field prerequisites and metadata inside their inverse gate; hiding only the old customer picker can leave duplicate controls that conflict with the hierarchy picker's patches.

## RUD-3351 — Rokt Event Mapping Layout

- Place Rokt's Form Builder V2 `Event mappings` block immediately after `Initial setup` and before `Configuration settings`. This task-specific ordering and its OpenAI Ads prior art take precedence over the general convention that mapping blocks appear last; the order is presentation-only and does not affect runtime behavior.

## INT-7367 — Custom Activation Credential Contracts

- Custom Activation reusable credentials reject all-whitespace values while enforcing their field bounds: use `^(?=.{1,200}$).*\S.*$` for `basicAuthUserName` and `apiKeyName`, and `^(?=.{1,500}$).*\S.*$` for `basicAuthPassword`, `bearerToken`, and `apiKeyValue`.
- None of the Basic Auth, Bearer Token, or API Key account cards is preferred; keep `uiConfig.recommended: false` for all three unless product explicitly chooses a recommended mechanism.
- Use the standard bounded linked-account reference pattern `^.{1,100}$` for Custom Activation `rudderAccountId` rather than an unbounded non-empty pattern.

## RUD-3387 — TikTok Offline Standard Event Contract

- TikTok Ads Offline Events must not expose `Lead` in the `eventsToStandard` UI options or schema enum; `Purchase`, the empty-string enum member, and the other supported standard events remain valid.
- Existing saved `eventsToStandard` mappings whose `to` value is `Lead` are intentionally not migrated or handled specially in integrations-config. Runtime mapping behavior belongs to rudder-transformer rather than this repository.

## INT-7419 — Destination Constants Workflow Safety

- Keep `.github/workflows/raise-pr-for-constants.yml` push-to-main only unless manual cross-repository writes and PR updates are explicitly desired; the optional `workflow_dispatch` trigger was intentionally omitted because every run performs real downstream mutations.
- The workflow's source checkout should use `persist-credentials: false`; subsequent cross-repository operations authenticate explicitly with the generated GitHub App token through `GH_TOKEN`, so retaining the checkout credential is unnecessary and violates least-privilege guidance.

## INT-7432 — OpenAI Ads Hashing Toggle

- OpenAI Ads `isHashRequired` is a destination-wide, default-true boolean carried through both `config.includeKeys` and `config.destConfig.defaultConfig`; keep the UI checkbox in Configuration settings / Event settings after `defaultActionSource`.
- Expose the setting for both cloud and web device-mode connections; transformer support lives in `rudder-transformer`, and device-mode support lives in the OpenAI Ads integration in `rudder-sdk-js`.
- Disabling hashing requires email, phone number, first name, last name, and user ID to be normalized and pre-hashed; when no user ID is present, RudderStack hashes the anonymous ID automatically. Customer documentation must describe that behavior for both cloud and web device mode.

## INT-7440 — BigQuery Stream All Events General Availability

- BigQuery Stream (All Events) is generally available: keep `src/configurations/destinations/bqstream_all_events/db-config.json` without `options.isBeta` and without adding a hidden gate, while retaining `options.disableLiveEvents: true` and `options.icon: "bigquery"`.
- Tier availability, documentation labels, and GA announcements are owned outside this repository; do not encode speculative rollout metadata or alter destination behavior for those follow-up concerns.

## RUD-3426 — Microsoft Fabric Public Beta Visibility

- Microsoft Fabric is a public beta: keep `src/configurations/destinations/microsoft_fabric/db-config.json` `options.isBeta: true` and its `options.icon`, but omit `options.hidden` entirely so the catalog does not require a workspace feature flag. Do not remove the Beta badge as if this were GA.
- This visibility change belongs only in the destination definition; the service-principal account and Fabric UI/persisted schema do not need changes for the public-beta promotion.

## RUD-3444 — Pushwoosh General Availability Metadata

- For Pushwoosh GA, `src/configurations/destinations/pushwoosh/db-config.json` retains `options.icon: "pushwoosh"`, sets `options.isBeta: false` explicitly, and omits `options.hidden` entirely. Follow this task's explicit `false` metadata contract rather than the omit-`isBeta` convention used for some other GA destinations; do not invert the old `AMP_enable-pushwoosh-destination` gate.
- The GA visibility change is confined to destination `options`; leave the Pushwoosh `config` object unchanged.

## RUD-3450 — Rokt Public Beta Visibility

- Rokt is a public beta: keep `src/configurations/destinations/rokt/db-config.json` `options.isBeta: true` and `options.icon: "rokt"`, but omit `options.hidden` so all workspaces can see the destination without `AMP_enable-rokt-destination`. Do not treat OpenAI Ads' later GA state (no `isBeta`) as the public-beta template.
- This visibility promotion changes only the root destination `options`; Rokt has no archived major definitions, and its account credentials and connection capabilities do not change.

## RUD-3495 — Rokt General Availability Metadata

- Supersedes RUD-3450's Rokt public-beta metadata: keep `src/configurations/destinations/rokt/db-config.json` `options.icon: "rokt"`, but omit `options.isBeta` rather than setting it to `false`; continue to omit `options.hidden`. This GA change is limited to the root destination options and does not change Rokt account credentials or cloud-mode configuration.

## RUD-3456 — Everflow Public Beta Visibility

- Everflow public beta uses `src/configurations/destinations/everflow/db-config.json` `options` with `isBeta: true` and `icon: "everflow"`, but no `hidden` gate. Keep the Beta badge while making the destination available without `AMP_enable-everflow-destination`; do not copy OpenAI Ads' later GA shape, which omits `isBeta`.
- Confine this visibility change to the root destination `options`; the persisted schema, account metadata, generated constants, and other destinations do not need changes.

## INT-7424 — Custom Activation OAuth Account Form Contract

- Both account forms put user-supplied `clientSecret` immediately after `clientId` and render optional `scopes` as a `tagField`, backed by an array of at most 50 strings matching `^[^\s,]{1,200}$`. Place `scopeSeparator` immediately after scopes, with space as the initial form selection and comma as the alternative. Only the Authorization Code form shows a display-only, keyless Redirect URI `copyField` after Authorization URL, with `value: "{{oauthRedirectUri}}"`; the account UI meta-schema requires `value` and forbids `key` on `copyField`, and requires `key` on other components.
- Optional account option schemas (`scopes`, `scopeSeparator`, `extraTokenParams`, `tokenAuthMethod`) must not carry JSON Schema defaults: AJV `useDefaults` during account Edit PATCH can insert omitted options and overwrite stored values when the patch is merged. Put initial selections in account `ui-config.json`; explicit empty scope arrays remain valid.
- Token URL hostname validation must reject localhost, its subdomains, and nested `ngrok.io` subdomains, without rejecting path text such as `/x.localhost`; Authorization URL is HTTPS-only, and Token URL rejects query strings and fragments. Customer-facing form copy should avoid naming individual OAuth providers. Flagsmith gates are metadata pointing at externally provisioned flags, not flags created by this repository.
- Keep destination-specific Custom Activation acceptance/rejection cases in `test/data/validation/destinations/custom_audience.json`, not bespoke blocks in shared `test/validation.test.ts`. Keep existing legacy destination schema fields until the separate account-management migration prerequisite is complete.

## INT-7520 — HTTP V2 XML and FORM Definition Rules

- HTTP v2 has no `xmlRootKey`: for XML the template's single top-level key is the root element, so the template alone defines the request shape. Do not add a root-key field back; v1 keeps its `xmlRootKey`, and v1→v2 migration must fold it into the generated template. Its one-key rule cannot be expressed in `schema.json` (the template is JSONata), so the transformer enforces it.
- HTTP v2 `maxBatchSize` is visible in the UI only when `format` is JSON or XML (UI `required: true`, no UI or schema default); the prerequisite hides it for FORM, so the webapp skips its required check there. In `schema.json`, only the hand-authored `allOf` conditional requires it for JSON and XML; do not make it top-level required, so FORM without a batch size remains valid. `scripts/schemaGenerator.py` derives the field property but not this conditional requirement.

## INT-7539 — Custom Activation OAuth Account Visibility

- Both Custom Activation OAuth accounts (`src/configurations/destinations/custom_audience/accounts/custom_audience_client_credentials/db-config.json` and `src/configurations/destinations/custom_audience/accounts/custom_audience_oauth_auth_code/db-config.json`) are available without workspace Flagsmith overrides. Keep their account definitions free of `displayOptions` visibility gates; removing the gates must not change authentication or credential metadata.

## INT-7540 — HTTP V2 Hidden Account Clearing

- On the current HTTP v2 `src/configurations/destinations/http/ui-config.json` `accountManagementInput` for `rudderAccountId`, keep the `authenticationEnabled` prerequisite and set `clearValueWhenHidden: true`. Visibility prerequisites alone do not remove saved values; the webapp owns omission of the hidden account ID and uses `hardUpdate` to unlink an existing account.
- Do not relax HTTP's persisted `schema.json` to accept an empty account ID or change `db-config.json` or archived `versions/1/` for this UI-only behavior. The field property does not alter generated schema validation; HTTP account validation remains in the existing schema.

## INT-7543 — HTTP V2 Conditional Account ID Validation

- Supersedes INT-7540's no-blank-schema guidance: in current HTTP v2 `src/configurations/destinations/http/schema.json`, the root `rudderAccountId` property permits an empty string but remains a string capped at 100 characters (`^.{0,100}$`). When `authenticationEnabled` is true, the existing `allOf` branch both requires the key and enforces a non-empty, at-most-100-character string (`^.{1,100}$`) in `then.properties.rudderAccountId`. Keep `type: "string"` alongside that branch-local `pattern`: config-backend's strict Ajv rejects a bare pattern at schema compilation. Archived v1 remains unchanged.
- A blank ID while authentication is off represents an unlinked account and overwrites the stored ID during config-backend's normal deep-merge update; omitting the key instead leaves the old ID in place. Keep validation coverage for auth-on blank rejection and auth-off blank acceptance.

## options.icon — artwork lives in rudder-icons, not Figma (rudderlabs/rudder-icons #22)

- Supersedes the Figma step in "options.icon — definition → icon name (PR #2769)": a NEW definition's `options.icon` must name an icon that exists as `icons/<name>.svg` in rudderlabs/rudder-icons. If it doesn't exist, add it there with one PR — `make add-icon NAME=<name> SVG=<vendor svg>` fits the official vendor SVG to the 24×24 frame and regenerates the package files; no Figma seat is needed. The Figma Integration Icons library is now a mirror that rudder-icons maintainers update occasionally; it does not feed the package.
- This repo still owns the name: `options.icon` is the only place a definition's icon is chosen. Either PR can merge first: rudder-icons' `make add-icon` re-pins this repo's `main`, so the icon's own PR picks up a merged definition; an icon added first is an `orphan` warning in rudder-icons until a definition names it.
- Users only see a new logo after a `@rudderlabs/icons` release and each UI's dependency bump (webapp, Lookout); until then the UI shows no logo for the definition.

## INT-7565 — Explicit HTTP V2 Message-Type Selection

- In the current HTTP v2 definition under `src/configurations/destinations/http/`, keep `supportedMessageTypes` required in both the Initial setup UI field and `configSchema.required`, with the existing `minItems: 1` constraint. An omitted key must fail validation rather than silently mean no filtering; leave the archived `versions/1/` definition unchanged.
- Keep the six HTTP v2 message types (`identify`, `track`, `page`, `screen`, `group`, `alias`) explicit in compatible validation fixtures and include a dedicated missing-key rejection case. A v1-to-v2 migration must supply all six to preserve the prior no-filter delivery behavior; that migration and form preselection are owned outside this repository. Do not add a schema default here, because it would silently populate persisted configs instead of requiring explicit selection.

## INT-7571 — Conditional Schema Error Wording

- For conditional destination validation (`if`/`then`), author an `errorMessage` on each branch that can fail (`then`, and `else` if present); `errorMessage.if` is not needed. The customer should see only the failing branch's message, never a raw `must match "then" schema` failure.

## INT-7748 — Zendesk V1 Form-Builder Compatibility

- Keep Zendesk v1's required `email`, secret `apiToken`, and `domain` in form-builder Initial setup. Place optional `sourceName` and the four default-false checkboxes in Configuration settings / Destination settings: the V2 schema generator makes unconditioned Initial setup keys in `defaultConfig` required even when their UI field says `required: false`.
- Preserve the legacy string regexes for Zendesk persisted fields and its cloud-only connection modes when migrating the form. Zendesk v1 retains destination-form token credentials; do not introduce account-picker fields into this version.
- In `ui-config.json` `consentSettingsTemplate`, represent `consents` with a `tagInput` using `tagKey: "consent"` to retain the saved array-of-`{consent: string}` shape; keep provider required in the UI as in the legacy form. In `schema.json`, omit `items.required` for legacy rows without a provider, but exclude the empty string from every provider enum so an explicitly blank provider is invalid.

## SDK-7362 — Script URL Integrity Field Contracts

- Keep all eleven optional `<urlKey>Integrity` SRI fields in `db-config.json` `includeKeys`. GA4, GA4 V2, Google Ads, and Adobe Analytics have form-builder `baseTemplate` hashes stored as flat strings in `destConfig.defaultConfig` and `schema.json`, beside their URL keys: web-scoping these hashes makes the webapp lose the saved value on reopen and overwrite it with `{}` on re-save. Rockerbox and the legacy-form destinations Appcues, GTM, Matomo, Post Affiliate Pro, and PostHog keep hashes in `destConfig.web`, with a root-level schema object containing a `web` string; leave URL keys in their existing sections. GA4 V2 keeps its hash definition-only because its URL has no visible UI field.
- Match UI `regex` and schema `pattern` for all SRI fields: `^$|^sha384-[A-Za-z0-9+/]{64}( sha384-[A-Za-z0-9+/]{64}){0,4}$`. This permits empty or one to five unpadded SHA-384 hashes separated by single spaces; do not introduce other algorithms, padding, base64url characters, or template/env alternatives.
- GA4 V2's `sdkBaseUrl` is absent from both `ui-config.json` and `ui-config.jt` despite existing in the destination definition/schema. Keep `sdkBaseUrlIntegrity` definition/schema-only rather than displaying an orphan hash input or exposing a previously hidden URL.
- For URL-dependent hash input visibility, Rockerbox's prerequisite must check `customDomain.web` with `exists: true`, not the parent object or a flat key. Legacy Appcues, GTM, Post Affiliate Pro and PostHog keep their hash field visible without a flat URL prerequisite after web scoping; Matomo retains only its `matomoVersion=premise` prerequisite (see SDK-7362 review guidance in `feedback.md`).
- GA4's `sdkBaseUrlIntegrity` UI uses one `baseTemplate` field with both a web device/hybrid `conditions` gate and a URL-existence `preRequisites` gate; preserve both on that field instead of duplicating the config key.

## INT-7750 — Zendesk OAuth Subdomain Validation

- In the Zendesk OAuth account `src/configurations/destinations/zendesk/accounts/` schema, validate the `subdomain` option as a single DNS label with `^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$`. Reject full `.zendesk.com` hosts, URLs, dots, whitespace, and leading or trailing hyphens; the account schema, not just the UI, owns this constraint.

## INT-7775 — Account Definition Deprecation Banner Copy

- `src/schemas/account/account-db-config-schema.json` requires non-empty string `displayOptions.deprecationLabel`, `deprecationBannerMessage`, and `deprecationBannerDescription` when `deprecated` is true. Nondeprecated accounts may omit all three. Do not assign schema defaults; reject missing, empty, or non-string deprecation copy on deprecated definitions.
- Legacy Salesforce OAuth (`src/configurations/destinations/salesforce_oauth/accounts/salesforce_oauth/db-config.json`) supplies banner copy naming 28 Feb 2027. Keep `displayOptions.deprecationLabel` separate: it is the account picker's disabled reason, while the other two fields are destination-view banner copy.

## RUD-3572 — Pub/Sub Key and WIF Form Compatibility

- In `src/configurations/destinations/googlepubsub/ui-config.json`, retain the legacy Credentials field's `required: true` while gating it with unified `preRequisites`: show it when `authMethod` is `serviceAccountKey` or the WIF feature flag is false/missing. A flag prerequisite without `value` handles the missing-flag fallback; the WIF selector and inputs require the enabled flag.
- In `src/configurations/destinations/googlepubsub/schema.json`, keep `credentials` as a root property but require it conditionally for explicit `serviceAccountKey` and omitted `authMethod`; require project number, pool ID and provider ID instead for WIF. Do not make credentials unconditionally required or add legacy `preRequisiteField` alongside unified `preRequisites` to appease schema generation: the former rejects keyless WIF, and the latter moves the credential property into generated conditionals.
- In `test/data/validation/destinations/googlepubsub.json`, retain distinct missing-credential cases for explicit key mode and omitted `authMethod` even though their validation errors match; they pin separate backward-compatibility branches. Test the prerequisite metadata shape as well as on/off visibility in the destination UI test in `test/validation.test.ts`.
- Pub/Sub's hand-maintained WIF `if`/`then`/`else` schema uses branch-local `errorMessage` strings; with this AJV configuration, missing-field validation still emits an additional raw `must match then/else schema` error. Fixture assertions should cover the complete emitted error array rather than removing the conditional validation.

## SFTP Source Public Beta Visibility

- SFTP source is a public beta: keep `src/configurations/sources/sftp/db-config.json` `options.isBeta: true` (and its other options), but omit `options.hidden` so all workspaces see the source without `AMP_enable-sftp-source`. Do not remove the Beta badge as if this were GA.

## RUD-3694 — MaxCompute Destination Public Beta Visibility

- MaxCompute destination public beta supersedes the earlier INT-7507 destination-gate state: keep `src/configurations/destinations/maxcompute/db-config.json` `options.isBeta: true` and `options.icon: "maxcompute"`, but omit `options.hidden` so destination availability no longer depends on `AMP_enable-maxcompute-destination`.
- Keep this destination visibility independent of the MaxCompute reverse-ETL source and its account, which remain gated on `AMP_enable-maxcompute-retl-source`; MaxCompute gate assertions in `test/validation.test.ts` concern that source/account, not the destination.

## INT-7822 — Warehouse GCS Staging Workload Identity Federation

- Postgres, Snowflake (`cloudProvider` = `GCP`), MSSQL, ClickHouse, Delta Lake and Azure Synapse expose `authMethod` and the `workloadIdentity*` fields only for GCS staging (`preRequisiteField` = provider + `useRudderStorage: false`, plus `authMethod` for the credential and WIF fields). The keys must stay exactly `authMethod` / `workloadIdentity*`: rudder-go-kit's GCS file manager reads them straight from the destination config.
- In each `schema.json`, the GCS staging block declares `authMethod` with `default: serviceAccountKey`, and the key-mode block that requires `credentials` comes after it in `allOf`. With `useDefaults: true` (config-backend and the test validator) the default is filled in first, so an existing GCS config without `authMethod` still requires credentials. Keep that ordering.
- `postgres`, `azure_synapse`, `clickhouse` and `deltalake` are in the schema generator's `EXCLUDED_DEST`, so their schemas are hand-maintained; the GCS auth blocks there mirror what the generator emits for `snowflake` and `mssql`. On `snowflake`/`mssql`, adopt the generator's output only for the pieces it warns about and keep hand-maintained properties: `-update` would also drop properties the generator does not know.

## INT-7863 — Salesforce Bulk Upload OAuth V2 Compatibility

- In `src/configurations/destinations/salesforce_bulk_upload/accounts/salesforce_bulk_upload_oauth_v2/{ui-config.json,schema.json}`, use the Salesforce OAuth V2 `environment` values `Production` and `Sandbox`; leave the legacy `salesforce_bulk_upload_oauth` lowercase `production`/`sandbox` values unchanged. The V2 rudder-auth implementation must consume the title-case values; confirm that cross-repository contract before deployment.
- In `salesforce_bulk_upload_oauth/db-config.json` deprecation copy, describe the legacy Connected App as scheduled for retirement on 28 Feb 2027 and direct customers to the External Client App account option. Do not claim V1 reauthorization is already blocked or tell customers to delete still-in-use accounts.
