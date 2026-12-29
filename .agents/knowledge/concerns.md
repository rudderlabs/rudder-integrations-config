# Concerns

> Technical debt, TODOs, FIXMEs, security concerns, architectural issues.
> Append-only. Agent-authored sections may optionally carry an HTML-comment tag
> (e.g., `<!-- pr:<id> -->`) identifying the writer/PR/run; human-authored
> sections are conventionally left untouched by automated runs.
> Top-5–8 highest-signal items per category, not exhaustive.

## TODO/FIXME/XXX/HACK Density

<!-- RUD-2776 -->

- Destination-definition validation still contains deferred TODO rule blocks for cloud-only include/exclude key constraints; this can allow inconsistent configs until cleanup is complete (`src/validator/index.ts` TODO blocks near `destinationDefinitionRules`).
- `schemaGenerator.py` includes TODO-noted special-casing around regex behavior, indicating known design debt in field-level pattern handling (`scripts/schemaGenerator.py::generalize_regex_pattern`).
- Test fixtures include TODO-marked expected limitations (e.g., missing empty-string validation behavior), signaling known gaps in current rules (`test/data/validation/destinations/custify.json:17`).

## Security Concerns

<!-- RUD-2776 -->

- Deploy scripts can mutate remote control-plane data; safety depends on honoring dry-run defaults and avoiding `--no-dry-run` unless intended (`scripts/deployToDB.py::get_command_line_arguments`, `scripts/deployAccountsToDB.py::get_command_line_arguments`).
- When verbose deploy logging is enabled, `log_api_request` writes the full request body and an equivalent curl command verbatim to `deploy-debug.log`; in local runs `generate_curl_command` also emits the basic-auth credential in full (`--user "user:password"`) and only the `Auth:` line masks the password, while CI mode masks the credential entirely. So locally both request-payload secrets and the auth credential are persisted to that file in cleartext (`scripts/utils.py::log_api_request`, `scripts/utils.py::generate_curl_command`).
- Dynamic template evaluation in `generateConstants.js` uses `new Function`, which is acceptable for trusted local templates but is a code-execution boundary if template inputs become untrusted (`scripts/generateConstants.js::processTemplate`).

## Architectural Smells

<!-- RUD-2776 -->

- High operational coupling to filesystem conventions: many scripts assume canonical directory/file names, making structural refactors expensive (`scripts/preProcess.js`, `scripts/schemaGenerator.py`, `scripts/deployToDB.py`).
- Large monolithic Python scripts (`schemaGenerator.py`) mix CLI, diffing, and schema transformation logic, raising maintenance cost and increasing regression blast radius.
- Mixed-language toolchain (TS + JS + Python) increases onboarding and CI complexity, especially for contributors touching validation plus deployment utilities (`package.json`, `scripts/requirements.txt`).

## Stale Dependencies / Commented-Out Code Signals

<!-- RUD-2776 -->

- Commented-out validation rules in `src/validator/index.ts` indicate intentionally disabled guardrails; track re-enablement to prevent drift.
- The Babel config (`.babelrc`) actively uses proposal-form plugins (`@babel/plugin-proposal-class-properties` and siblings, `loose: true`), so they are referenced rather than leftover even though tests transform via SWC (`jest.config.js::transform`); the proposal-style names are superseded by the `transform-*` equivalents in modern Babel and could be modernized later (`.babelrc`, `package.json` devDependencies).
- Repository metadata still references legacy `rudder-config-schema` naming in package fields while repo is `rudder-integrations-config`; mismatch can create confusion in external tooling/docs (`package.json` name/homepage/repository).

## INT-6502 — Versioned Destination Schema and Backend Coupling Risk

- Destination-definition validation is rooted in `src/schemas/destinations/db-config-schema.json`, and broad tests (`test/validation.test.ts`) validate every root destination `db-config.json`. Only the authored top-level key `version` is added to that schema; `fallbackVersion` is no longer authored on disk (it is computed on the fly downstream), and the `versions` archive is deploy-payload-only and must NOT be added to it, since the validated on-disk file never carries it.
- The broad validation path covers root destination definitions, not nested `versions/<major>/` artifacts. Their shape is enforced at deploy time by `build_versions_archive`, which raises on an invalid `version`/`status` or a missing config/configSchema/uiConfig slice rather than emitting a partial entry; a JSON-schema validation path for nested on-disk files is still absent and should land when the first real `versions/<major>/` tree is authored.
- New destination archive fields emitted by this repository have a dependency boundary with `rudder-config-backend`; the `destination_definitions` columns (`version`/`versions`) must exist there before this deploy change runs against an environment, since the payload now always carries them. `fallbackVersion` is computed on the fly by `rudder-config-backend` and is no longer authored on disk or emitted in the deploy payload. Deploy ordering is CBE-columns-first, then these versioned definitions.

## INT-6593 — Dev Deployment Slack Secret Mapping Risk

- `.github/workflows/deploy-to-dev.yml` has been observed mapping `SLACK_BOT_TOKEN` as `$$ {{ secrets.SLACK_BOT_TOKEN }}` with an extra `$` and a space inside the expression.
- That malformed expression can prevent the dev deployment path from receiving the intended Slack token, which makes dev an unreliable signal when validating deployment Slack notification changes.

## SDK-5013 — Amplitude Shared SDK Template Condition Risk

- Reusing an Amplitude `sdkTemplate.fields` field for a newly added web `destConfig` key can also apply that field's conditions to mobile copies of the same config key, because SDK template fields are copied into per-source SDK groups based on `db-config.json` `config.destConfig.<sourceType>`.
- Source-specific web-only behavior may require a renderer-supported source filter or a separate UI field shape instead of relying only on a field-level condition.

## INT-6598 — Hidden Gate Billing Feature Confirmation

- During INT-6598, beta hidden definitions with unknown billing feature names were migrated to single-flag `hidden.gate` entries that preserve the existing Flagsmith flag and boolean value instead of inventing billing feature names.
- Only two migrated definitions had confirmed two-flag gates at the time of the change: `src/configurations/destinations/snowpipe_streaming/db-config.json` uses `AMP_snowpipe_streaming` with `SNOWFLAKE_STREAMING`, and `src/configurations/sources/facebook_lead_ads_native/db-config.json` uses `AMP_enable-fbla-source` with `FBLA_SOURCE`.
- Remaining migrated beta gates still need confirmed billing feature additions before the GA no-release behavior is fully complete.

## AI-1226 — Heap Schema Generator Baseline Drift

- Running `scripts/schemaGenerator.py destination -name heap` during AI-1226 succeeded but reported pre-existing Heap schema drift around `consentManagement`: the generator expected each source's consent-management item schema to include `required: ["provider"]` and also printed the generic `additionalProperties: false` recommendation.
- The AI-1226 `dataResidency` field was not part of that generator diff, so future Heap schema maintenance should distinguish this baseline `consentManagement` drift from new field changes.

## INT-6914 — HTTP Auth Conditional Schema Baseline

- HTTP destination `schema.json` has a pre-existing generated conditional shape where auth-specific `if.required` arrays reference the auth value (for example `required: ["bearerTokenAuth"]`) instead of the `auth` property. A scoped Bearer Token limit change should not be broadened into fixing all HTTP auth conditional enforcement unless schema-generator baseline drift is intentionally addressed.

## SDK-5266 — CleverTap Schema Generator Baseline Drift

- Running `python3 scripts/schemaGenerator.py destination -name clevertap` after adding CleverTap `iosSwift` device mode succeeds but reports pre-existing/intentional CleverTap generator drift: it recommends `additionalProperties: false`, expects generated `useNativeSDK` properties for legacy device sources `android`, `ios`, and `reactnative`, and expects `required: ["provider"]` under each `consentManagement.<source>.items`.
- The SDK-5266 change intentionally added only `useNativeSDK.properties.iosSwift`; future CleverTap schema maintenance should distinguish that Swift addition from unrelated generator-baseline normalization.

## INT-7040 — Braze Schema Generator Baseline Drift

- Running `scripts/run-schema-validation.sh src/configurations/destinations/braze/ui-config.json` can fail on the Braze HEAD baseline because `scripts/schemaGenerator.py destination -name braze` emits pre-existing warnings unrelated to UI-only ecommerce cleanup: the generator reports `usePlatformSpecificApiKeys`/`appKey`/platform API key fields and required-field insertions even though those fields are already modeled in conditional `allOf` branches, reports consent-management item `required` drift across source types, and prints the generic `additionalProperties: false` recommendation.
- When changing Braze UI field visibility only, such as removing the retired ecommerce recommended-events feature-flag conditions block from `useEcommerceRecommendedEvents`, distinguish this baseline generator drift from the scoped UI change.

## INT-6707 — HubSpot Schema Generator Compatibility Diff

- After removing `legacyApiKey` from HubSpot `ui-config.json` Authorization Type options while keeping it in `schema.json` for persisted-config compatibility, `python3 scripts/schemaGenerator.py destination -name hs` succeeds but recommends removing `legacyApiKey` from the `authorizationType` enum. That diff is intentional for INT-6707 and should not be applied unless legacy persisted HubSpot configs no longer need schema-valid rendering.
- The same HubSpot schema-generator run can also emit baseline/noisy output for `redirect`, `additionalProperties: false`, and consent-management `provider` requirements; distinguish those pre-existing generator recommendations from the scoped legacy API-key UI removal.

## INT-7155 — Google Ads Consent Schema Generator Drift

- During the Google Ads Form Builder V2 migration, task context claimed `consentManagement.web.items.required: ["provider"]` was already present, but the checkout's schema-generator output reported that nested required entry as missing.
- For changed Google Ads V2 UI/schema work, align the consent-management schema with the standard V2 `consentSettingsTemplate` and generator by retaining `items.required: ["provider"]`; removing it can leave a fatal changed-destination schema-generator warning.

## INT-7147 — DCM Floodlight Advertiser Secret Metadata Mismatch

<!-- session: 2026-09-15 -->

- Human review clarified that DCM Floodlight `advertiserId` should not be treated as a secret despite the pre-migration UI flag. Keep `src/configurations/destinations/dcm_floodlight/ui-config.json` `secret: false`, and keep `src/configurations/destinations/dcm_floodlight/db-config.json` without `advertiserId` in `secretKeys` or `excludeKeys`.

## INT-7182 — Cloud-Only SDK Template Runtime Assumption

- The webapp V2 configuration builder assumes `uiConfig.sdkTemplate` exists even for cloud-only destinations. Omitting it lets Everflow be created and connected but crashes the post-create Configuration page when downstream code reads the missing template fields' length; retain the canonical empty object with `fields: []`.

## ACT2-855 — BigQuery Source Schema Generator Incompatibility

- `npm run check:schema:source bigquery` crashes in `scripts/schemaGenerator.py::is_dest_field_dependent_on_source` with `KeyError: 'supportedSourceTypes'` when source UI fields use destination-style `preRequisites`; the source generator incorrectly assumes destination db-config shape for this field form, so this failure is a tooling incompatibility rather than evidence of a generated source-schema diff.

## INT-7234 — Microsoft Fabric Icon and Schema Generator Gaps

- The Microsoft Fabric destination currently omits `options.icon` because the webapp's published `@rudderlabs/icons@0.2.0` has Microsoft Clarity, SQL Server, and Teams assets but no confirmed Fabric asset. Do not invent `microsoft-fabric` or reuse `microsoft-sql-server`; coordinate an upstream Fabric icon before adding the metadata.

## INT-7247 — Rokt Rollout Metadata Confirmation

- The Rokt definition currently uses the proposed hide-when-false rollout flag `AMP_enable-rokt-destination` and `options.icon: "rokt"`, following repository naming conventions and the implementation contract.
- This repository cannot confirm Flagsmith flag provisioning or icon-library catalog existence. Treat both as external rollout checks; downstream icon verification owns catalog validation, and rollout owners must confirm the flag rather than silently substituting or removing it in repo-local code.

## ACT2-766 — ClickHouse Fixture Copies And Account Reference Gaps

<!-- session: 2026-10-01 -->

- The `$comment` in `test/data/validation/accounts/clickhouse-fields.json` lists the repositories that keep copies of this file. This repository owns the file. Copies in other repositories are not verifiable from here. Before an edit, check each listed repository for a copy and its pin, and re-copy after the edit.
- `configSchema.oneOf` in `src/configurations/sources/clickhouse/schema.json` accepts `rudderAccountId` together with other fields, except `password` and `config`. The `config` refusal keeps a nested `config` key from standing in for the account link. `configSchema.oneOf` in `src/configurations/sources/redshift/schema.json` refuses `password`, `roleARN`, `clusterIdentifier` and `region` beside `rudderAccountId`, but not `config`. Add that refusal in a follow-up change.

## RUD-3200 — BigQuery Stream Schema Generator Baseline Drift

- `npm run check:schema:destination bqstream_all_events` succeeds but reports pre-existing schema drift: top-level `additionalProperties: false` and `required: ["provider"]` in consent-management item schemas are missing from the generated expectation.
- This drift is unrelated to removing `options.hidden` for the destination's public-beta promotion; keep it separate from visibility-only changes unless schema normalization is explicitly in scope.

## RUD-3229 — Dynamic Data Select Schema Regex Preservation

<!-- session: 2026-10-07 -->

- Resolved during review: `scripts/schemaGenerator.py::generate_schema_for_dynamic_data_select` now carries a field's `regex` into the generated schema `pattern`, matching `textInput` behavior. Keep regexes in destination `ui-config.json` as the source of truth so both the UI and regenerated backend schema reject malformed free-typed dynamic-select values.

## INT-7257 — GAEC Schema Generator Baseline Drift

- `npm run check:schema:destination google_adwords_enhanced_conversions` exits successfully but reports pre-existing drift that would remove `required: ["provider"]` from each consent-management source's row schema; the same warning occurs against the unchanged baseline and should remain separate from scoped GAEC picker work.
- The schema generator has no handlers for `nestedSelect` or `dynamicMultiSelect` and emits informational `No schema generator function found` messages for those field types. Do not interpret those messages as evidence that their persisted schema contracts were generated or validated.

## INT-7258 — Nested Select Schema Generator Gap

- `npm run check:schema:destination google_adwords_remarketing_lists` reports that `nestedSelect` has no schema-generator function even though the command exits successfully. A hierarchy picker that writes already-defined flat delivery keys requires no destination-schema churn, but this warning should be distinguished from actual generated-schema drift.

## RUD-3351 — Rokt Schema Generator Baseline Drift

- Rokt schema validation reports pre-existing drift because `scripts/schemaGenerator.py` recommends deleting `configSchema.properties.rudderAccountId.pattern`; this linked-account warning is unrelated to the hand-maintained `eventsMapping` schema used by the redirect group. `npm run check:schema:destination rokt` can still exit successfully while printing the warning, and `scripts/run-schema-validation.sh src/configurations/destinations/rokt/ui-config.json` treats it as a failure, so distinguish this baseline from event-mapping changes.

## INT-7410 — TikTok Offline Schema Generator Baseline Drift

- `npm run check:schema:destination tiktok_ads_offline_events` can exit successfully while recommending pre-existing schema changes: top-level `additionalProperties: false` and `required: ["provider"]` in every supported source's `consentManagement` item schema.
- These warnings are unrelated to synchronized additions to the `eventsToStandard` UI options and schema enum; keep baseline normalization out of scoped additive event-option changes.

## INT-7367 — Custom Activation Schema Generator Incompatibility

- `npm run check:schema:destination custom_audience` cannot complete because `scripts/schemaGenerator.py::generate_schema_properties` encounters the bespoke `audienceDeliveryApiBuilder` field without a `configKey`, reports that no generator exists, and then raises `KeyError: 'configKey'` while checking default-config presence.
- Until the shared generator supports that field shape, use destination validation fixtures to cover Custom Activation schema changes rather than treating this generator failure as a schema regression.

## INT-7507 — MaxCompute Region/Endpoint Pair Is Not Enforced

- MaxCompute `ui-config.json` and generated `schema.json` validate `region` and `endpoint` shapes independently, but do not require their region labels to agree; for example, a `cn-hangzhou` region with a `cn-beijing` endpoint passes schema validation. JSON Schema draft-07 cannot compare arbitrary captured string fragments, and no verified finite MaxCompute region list was available to encode as conditional choices. Matched-pair enforcement needs a verified declarative region contract or downstream runtime/backend validation before release; do not invent a finite allowlist or destination-specific shared-generator exception.
- `src/configurations/destinations/maxcompute/schema.json` retains authored top-level `additionalProperties: false` to reject prohibited legacy warehouse keys; `scripts/schemaGenerator.py` excludes this property from its generated diffs, so regeneration alone does not establish the closed-object contract.
- The MaxCompute definition declares the hide-when-false `AMP_enable-maxcompute-destination` gate in `options.hidden.gate.flags`, but this repository does not provision a workspace-writable Flagsmith flag. Flag creation and downstream rollout require external confirmation.

## INT-7520 — HTTP V2 Schema Generator Baseline Drift

- HTTP v2's format-gated `maxBatchSize` is UI-required (hidden for FORM) but only conditionally required in `schema.json` for JSON and XML, so `scripts/run-schema-validation.sh` reports an expected required-field warning for HTTP. Do not make it top-level required to silence the warning; that would reject FORM configurations without a batch size.

## INT-7748 — Zendesk V1 Consent Schema Baseline Drift

- Zendesk v1 `src/configurations/destinations/zendesk/schema.json` intentionally leaves `consentManagement.<source>.items` without `required: ["provider"]`, allowing previously saved consent rows lacking a provider. The UI still requires provider as before. Schema generation recommends adding the nested requirement, but applying it would break saved-config validation; treat the pre-existing warning as baseline drift rather than changing the persisted contract or making the UI field optional.

## INT-7750 — Zendesk V2 Consent Generator Drift

- Earlier Zendesk v2 schema-generator drift came from allowing provider-less consent rows while the generator expected `consentManagement.<source>.items.required: ["provider"]`. Later reviewer direction, supported by a production audit of existing Zendesk consent rows, requires providers in v2 and rejects absent or blank providers; leave archived v1 unchanged. `scripts/run-schema-validation.sh` treats generator warnings as fatal, so keep v2 consent schema aligned with the standard generator rather than introducing a shared `requiredInSchema` switch.

## RUD-3572 — Pub/Sub Legacy Schema-Generator Release Gate

- `scripts/schemaGenerator.py` computes unconditional top-level `required` entries for Pub/Sub's required legacy UI fields in `defaultConfig`, ignoring unified `preRequisites`. After adding key/WIF field gating, it recommends requiring `credentials` and three WIF identifiers together, which would reject valid keyless WIF configurations. `scripts/run-schema-validation.sh` treats these warnings as fatal for changed UI; the wrapper is a release blocker requiring a general generator capability change, not a destination-specific exemption, weakened UI requiredness, or an unconditional schema update.
- Pub/Sub also has a pre-existing generator warning about missing `required: ["provider"]` in 13 consent-management source-row schemas. Distinguish that baseline drift from the new authentication required-list warning when resolving the release gate.

## INT-7943 — MoEngage Consent Schema Generator Baseline Drift

- `src/configurations/destinations/moengage/schema.json` previously omitted `required: ["provider"]` from legacy `consentManagement.<source>.items` for 13 source types, although `scripts/schemaGenerator.py` recommended it. The initial decision to leave consent rows unchanged to preserve saved-config compatibility was superseded by CI feedback.
- `npm run check:schema:destination moengage` can exit 0 while printing this warning, but `scripts/run-schema-validation.sh src/configurations/destinations/moengage/ui-config.json` fails on it even when `deduplicationKey` is aligned. The Tests workflow failed despite passing Jest; the corrective direction is to add `required: ["provider"]` to all 13 consent-management item schemas and ensure warning-free schema generation. This tightens legacy persisted-config validation, so account for that compatibility impact.
