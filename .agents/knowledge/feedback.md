# Feedback

> Human direction, preferences, corrections, or review guidance.
> Append-only. Agent-authored sections may optionally carry an HTML-comment tag
> (e.g., `<!-- pr:<id> -->`) identifying the writer/PR/run; human-authored
> sections are conventionally left untouched by automated runs.

## INT-6707 — HubSpot Auth UI Simplification

- Product clarified that HubSpot authorization deprecation should remove the auth-type selector entirely when Private Apps is the only supported option; the UI should not show a one-option `authorizationType` singleSelect.
- Supported HubSpot configs should rely on the `accessToken` credential field only, and legacy API-key config should not remain as a visible UI field.

## INT-7040 — Braze Schema Drift Review Guidance

- Reviewer guidance for Braze schema-generator baseline drift: do not describe `usePlatformSpecificApiKeys`, `appKey`, `androidApiKey`, `iOSApiKey`, or `webApiKey` as missing from `src/configurations/destinations/braze/schema.json`; those fields are already present under conditional `allOf` branches.
- Treat generator warnings about those API-key fields as generator/root-schema expectation drift, not absent schema fields, when separating baseline noise from scoped Braze UI-only cleanup.

## INT-7017 — ClickHouse JSON Paths Review Guidance

- Reviewer guidance for the ClickHouse `jsonPaths` UI field: use the concise footer note `Stored as native JSON columns, which require ClickHouse 25.3 or newer.` instead of longer linked help text.
- Final reviewer guidance for ClickHouse `jsonPaths` UI copy: label the field `JSON columns` without `(Optional)`, keep the helper text path-oriented because the input value is paths, and reserve `native JSON columns` wording for ClickHouse storage behavior.
- Use a CSV-style placeholder such as `e.g: testMap.nestedMap,testMap.testProperties` for the ClickHouse `jsonPaths` UI field.

## INT-7014 — CustomerIO User Mapping UI Copy

- CustomerIO `userIdIdentifierType` UI copy should describe the setting generically as how RudderStack `userId` is sent to Customer.io when API Version is v2.
- Do not mention internal implementation terms such as record event or VDM v2, and do not imply this setting affects record-event API behavior.
- CustomerIO `apiVersion` and `userIdIdentifierType` dashboard copy should scope these settings to cloud-mode delivery and avoid implying they affect Customer.io SDK/device-mode behavior.
- For the newer `userIdMapping` field name, keep the same customer-facing copy rule: describe how RudderStack `userId` is sent to Customer.io when API Version is v2, avoid internal terms such as record event or VDM v2, and scope both `apiVersion` and `userIdMapping` to cloud-mode delivery rather than SDK/device-mode behavior.

## INT-7070 — OpenAI Ads Account Metadata Review Guidance

- Reviewer guidance corrected the OpenAI Ads account-backed credential approach: do not add a destination-specific exemption in `scripts/validate_account_definitions.py`; satisfy the generic account coverage validator through destination metadata instead.
- For OpenAI Ads, account option/secret fields should be represented in destination `config.destConfig.defaultConfig`, and secret account fields such as `apiKey` should also be listed in `config.secretKeys`.
- Do not add non-device fields such as `rudderAccountId` to destination `config.includeKeys`; optional account UI credential fields should explicitly set `optional: true`.
- For OpenAI Ads web device mode, include the linked-account `pixelId` in destination `config.includeKeys` so it passes both workspace-config filtering and the device-mode allowlist for browser SDK initialization.
- Reviewer guidance clarified that OpenAI Ads should not support `warehouse`; keep it absent from supported source types, supported connection modes, destination config source entries, and generated schema branches.
- Optional OpenAI Ads text fields that can be cleared in the UI must accept the empty string in both `ui-config.json` regexes and generated `schema.json` patterns; for `defaultCurrency`, use `^$|^[A-Z]{3}$` rather than a non-empty-only currency regex.
- OpenAI Ads `eventMapping[].deduplicationKey` is optional and must allow an empty string when cleared; keep the UI regex and generated schema pattern as `^$|^[A-Za-z_][A-Za-z0-9_]*(\.[A-Za-z_][A-Za-z0-9_]*)*$`, while still rejecting JSONPath, brackets, wildcards, filters, numeric index segments, and malformed dot paths.

## AI-1394 — GCS Datalake JSON Paths Review Guidance

- For GCS Datalake `jsonPaths`, use a plain catch-all regex/schema pattern (`^(.*)$`) for literal JSON path strings; do not copy Snowflake's explicit dynamic-config `{{...||...}}` or `env.*` alternatives unless a reviewer asks for that support.
- Reviewer guidance for the GCS Datalake `jsonPaths` UI field: label it `JSON columns`, use label note `Specify required JSON paths in dot notation separated by commas`, and use placeholder `e.g: testMap.nestedMap,testMap.testProperties`.

## INT-7102 — OpenAI Ads Event Filtering Review Guidance

- Reviewer clarified that OpenAI Ads event-filtering config should be destination-wide for delivery, but the dashboard event-filtering UI group should remain client-side/web-device-only and use `eventFilteringOption` without a `.web` prerequisite key.
- Do not expose the OpenAI Ads dashboard event-filtering controls for cloud-mode connections unless product explicitly changes the UI scope.
- For OpenAI Ads event-filtering schema/config changes, rely on existing `test/data/validation/destinations/openai_ads.json` fixture cases for accepted/rejected config shape coverage; do not add duplicate one-off assertions in `test/validation.test.ts` for the same behavior.

## INT-7147 — DCM Floodlight V2 Consent Review Guidance

- Reviewer guidance for DCM Floodlight V2 form-builder migration: keep the consent `provider` row field required like the standard V2 consent template.
- Do not preserve provider-less consent rows by making `provider` optional or by keeping an empty string in the generated provider enum unless product explicitly asks for legacy compatibility.
- Later review-fix guidance for DCM Floodlight superseded the stricter provider requirement for this migration: keep consent provider rows backward-compatible (non-required, with the empty string still in the provider enum) unless product explicitly approves a validation tightening.
- Reviewer guidance for Form Builder V2 migrations with event mappings: place the `Event mapping` collapsible immediately after `Initial setup`, before `Configuration settings`; for DCM Floodlight this ordering move is layout-only and should not force `redirectGroups`, `schema.json`, or validation-fixture changes.

## INT-7144 — Google Ads Offline Conversions Mapping Layout

- Reviewer guidance for `src/configurations/destinations/google_adwords_offline_conversions/ui-config.json`: keep the three mapping fields behind a single Form Builder V2 `redirect` screen using tabs.
- Put `eventsToConversionsNamesMapping` and `eventsToOfflineConversionsTypeMapping` in the first tab, put `customVariables` in the second tab, and preserve the existing persisted mapping config keys.
- Latest reviewer direction for `loginCustomerId` supersedes the earlier optional-only note: enforce `loginCustomerId` through conditional schema validation when `subAccount` is true, while avoiding unconditional top-level required validation.
- Reviewer clarified the preferred `schema.json` shape: do not keep `loginCustomerId` in top-level `configSchema.properties`; define and validate it only inside the conditional `allOf` branch where `subAccount` is true.
- Reviewer clarified that the shared `scripts/schemaGenerator.py` required-field change is not needed for this migration; keep the `loginCustomerId` rule in the destination schema instead.

## INT-7150 — OpenAI Ads Conditional UI Cleanup Guidance

- Reviewer guidance confirmed `includeWhenConditional` should not be preserved or reintroduced in `scripts/schemaGenerator.py` unless a new ui-config field actually needs it; after INT-7150, conditionally visible dynamic custom form fields are emitted only inside conditional `if`/`then` schema and omitted from unconditional item properties.

## INT-7154 — Salesforce OAuth Account Naming Guidance

- Reviewer clarified the customer-facing Salesforce OAuth account card names: v2 External Client App should be named `OAuth (External Client App)` and legacy Connected App should be named `OAuth (Connected App - Legacy)`.
- The legacy Salesforce OAuth account `displayOptions.deprecationLabel` should use the exact spaced option wording: `Create a new account using the 'OAuth (ECA)' option.`
- The Salesforce OAuth v2 account `uiConfig.description` should use the exact wording `Grant access using the latest Salesforce External Client App (ECA)`.

## INT-7155 — Consent Provider Ordering Guidance

- When adding the standard Form Builder V2 `consentSettingsTemplate`, preserve the provider option order from `scripts/template-ui-config.json`: Custom, iubenda, Ketch, OneTrust. Keep the generated consent-provider schema enum in the same order for consistent dashboard presentation and schema output.
- The Google Ads team later superseded the original PRD ordering during review: in `src/configurations/destinations/googleads/ui-config.json`, place `Event mapping` immediately after `Initial setup` and before `Configuration settings`.

## INT-7182 — Everflow Review Artifact Guidance

- Do not commit Everflow browser E2E screenshots, recordings, or run reports under `e2e-artifacts`; those generated review artifacts should be removed from the configuration PR.
- Omit an `Other settings` section from Everflow `ui-config.json` when its groups array is empty; retain only sections backed by actual fields or templates.

## ACT2-855 — BigQuery Source WIF UI Review Guidance

- In legacy RETL source account forms, use the unified `preRequisites` object for both feature flags and field conditions; do not mix it with `preRequisiteField` or `preRequisiteFeatureFlag`.
- When a key-auth field must remain visible while WIF is feature-gated off, express the visibility rule as `authMethod == serviceAccountKey OR feature flag is falsy/missing`. In the unified `preRequisites.featureFlags` shape, omit `value`; an explicit `value: false` does not match a missing flag.
- Keep an authentication selector's help text neutral. Put WIF setup and security guidance on a WIF-only field with the same `authMethod == workloadIdentityFederation` and enabled-feature-flag prerequisites, so key-auth users never see irrelevant federation instructions.
- Keep BigQuery WIF target-service-account validation byte-for-byte aligned between the source UI, the WIF branch of `combinedSchema`, and the `rudder-sources` runtime allow-list. The accepted runtime forms include IAM service accounts with domain-scoped projects, Compute Engine default service accounts, and App Engine service accounts.

## INT-7234 — Microsoft Fabric Form Builder V2 Review Guidance

- Reviewer-verified webapp behavior requires optional immutable fields that users must set during destination creation to live in `baseTemplate[0].sections[2].groups[0]` under Initial setup. Do not move such a field only to Configuration settings to silence schema generation: the create wizard omits it there and the edit view subsequently renders it read-only.
- Form Builder V2 `singleSelect` options support per-option `featureFlag` metadata. For Microsoft Fabric sync frequency, gate the `5`, `10`, and `15` minute options with `AMP_enable-high-granularity-wh-syncs`.
- Do not carry legacy warehouse compatibility fields `underscoreDivideNumbers` or `allowUsersContextTraits` into Microsoft Fabric's `db-config.json` `defaultConfig`, persisted schema, validation fixtures, or shared backward-compatibility registration. Its closed destination schema should reject both fields.
- Do not model Microsoft Fabric's fixed SQL port `1433` as customer configuration: omit `port` from `config.destConfig.defaultConfig`, Form Builder UI, persisted schema, and valid fixtures, and retain negative fixture coverage showing that the closed schema rejects a submitted `port` as an additional property.
- Default Microsoft Fabric `cleanupObjectStorageFiles` to `true` in both `ui-config.json` and `schema.json`, so successful syncs clean up staged OneLake files by default.
- Reviewer direction superseded the earlier optional-namespace interpretation: Microsoft Fabric `namespace` is required at creation time. Mark it required in UI and schema, reject empty values with a `{1,64}` pattern, and include it in all positive validation fixtures.
- Microsoft Fabric `host` must be a DNS-style hostname ending exactly in `.fabric.microsoft.com`. Keep the UI regex and generated schema pattern identical, and retain a negative fixture for hosts with other suffixes.
- Keep `test/validation.test.ts` focused on framework-level and parameterized cross-destination behavior; Microsoft Fabric-specific validation belongs in `test/data/validation/destinations/microsoft_fabric.json` or another dedicated test surface, not one-off shared-suite assertions.

## INT-7247 — Rokt Endpoint Review Guidance

- Reviewer guidance rejected enumerating the current mParticle regional hosts for Rokt `apiEndpoint`; accept HTTPS endpoints on `mparticle.com` and any `.mparticle.com` subdomain so future mParticle subdomains do not require a schema release.
- Do not broaden this into generic endpoint validation: reject lookalike/non-mParticle domains, userinfo, query strings, fragments, ports, and paths, while permitting at most one trailing slash.

## RUD-3296 — Rokt Endpoint Removal Guidance

- Reviewer direction for RUD-3296 supersedes the older Rokt endpoint-review guidance: Rokt no longer asks customers for `options.apiEndpoint` and integrations-config should not preserve account UI, account schema, destination `defaultConfig`, or tests for that field.
- The Rokt account keeps only `serverToServerKey` and `serverToServerSecret`; the transformer uses the fixed mParticle Events API base URL `https://inbound.mparticle.com/s2s` and appends its bulk-events path.

## ACT2-766 — ClickHouse Source Review Guidance

<!-- session: 2026-10-01 -->

- The `configSchema.oneOf` account branch in `src/configurations/sources/clickhouse/schema.json` must refuse a nested `config` key beside `rudderAccountId` (`"not": {"anyOf": [{"required": ["password"]}, {"required": ["config"]}]}`). The probe `{rudderAccountId: "acc", config: {password: "x"}}` must be invalid.
- The `regexErrorMessage` of `database` and `user` in `src/configurations/sources/clickhouse/ui-config.json` must name the leading-digit restriction. "Use letters, digits and underscores only" is wrong for a pattern that also refuses a leading digit.
- Do not add plan ids such as `IC5` to test titles in `test/validation.test.ts`. A reader of this repository cannot resolve them. Name what the test checks.
- Owner direction: the ClickHouse source is new and hidden by `options.hidden.gate` in `src/configurations/sources/clickhouse/db-config.json`, so rollback is turning the flag off. Do not add rollback workflows, rehearsals, staged rollback runbooks or inventories of hidden entries for this source.
- Owner direction: the ClickHouse source supports mirror mode with record events only (`options.syncBehaviours` in `src/configurations/sources/clickhouse/db-config.json`). Do not add `full` or `upsert` behaviours. Creating this source through the webapp or the public API is out of scope for the first release.

## RUD-3229 — Dynamic Data Select Schema Generation Guidance

<!-- session: 2026-10-07 -->

- Reviewer direction requires `scripts/schemaGenerator.py::generate_schema_for_dynamic_data_select` to emit a declared UI field `regex` as the generated schema `pattern`. Preserve backend validation through the shared generator and its component fixture rather than hand-maintaining patterns in an individual destination's `schema.json`.

## INT-7268 — Staging Deployment Trigger

<!-- session: 2026-10-08 -->

- Reviewer direction requires `.github/workflows/deploy-to-staging.yml` to deploy staging after every push/merge to `main`, using the pushed commit SHA. Do not gate privileged staging deployments on a pull-request branch-name prefix.

## RUD-3252 — Knowledge Ledger Durability

- Keep `.agents/knowledge/*.md` focused on durable repository rules under topic-based headings; omit temporary rollout or merge-sequencing instructions, and avoid duplicating exact workflow identifiers whose authoritative source is the workflow itself.

## ACT2-1015 — HubSpot Audience Account Id Schema

<!-- session: 2026-10-15 -->

- `scripts/schemaGenerator.py::generate_schema_for_account_management_input` emits only `{"type": "string"}` and does not read a ui-config `regex`. A hand-written `pattern` on `rudderAccountId` makes `scripts/run-schema-validation.sh` fail, because that script treats any generator `UserWarning` as fatal.
- For `src/configurations/destinations/hs_audience/schema.json`, keep `rudderAccountId` as `{"type": "string"}` with no `pattern`. Do not restore `^.{1,100}$` and do not change the shared generator for this destination. Empty and over-100-character account ids are valid in `test/data/validation/destinations/hs_audience.json`.
- The HubSpot Audience Service Key in `src/configurations/destinations/hs_audience/accounts/hs_audience_api_key/schema.json` uses `^(?=.{1,500}$).*\S.*$`: at most 500 characters, and at least one non-whitespace character. The account option title in that account's `ui-config.json` is "Service Key"; the definition name stays `DESTINATION_HS_AUDIENCE_API_KEY`.

## INT-7367 — Custom Activation Validation Review Guidance

- Retain required-field validation in the Custom Activation account schemas, but rely on AJV's default missing-property messages. Do not add object-level `errorMessage.required` maps or broaden the shared account meta-schema solely for friendlier destination-specific messages.
- Likewise, keep the standard `rudderAccountId` pattern without a property-level custom `errorMessage`; peer account-backed destinations rely on AJV's default pattern error.
- Do not add destination-specific `test/validation.test.ts` cases solely to execute straightforward 1–200 or 1–500 credential bounds. Reserve focused shared-suite account tests for complex or security-sensitive behavior.

## INT-7259 — GAOC Account Picker Copy Guidance

- Keep the Google Ads Offline Conversions `customerId` nested account picker note aligned with the shared GAEC and GARL picker guidance: customers may select a manager or descendant account; selecting a top-level account clears the login customer ID, while selecting a descendant uses the top-level account as the login customer ID.

## SDK-7362 — SRI Fields Compatible With Current Webapp

- With hashes in `destConfig.web` and their URL keys still in `defaultConfig`, legacy form fields cannot reliably check flat URL prerequisites across form groups. Keep Appcues, GTM, Post Affiliate Pro and PostHog hash inputs optional and visible without URL prerequisites, and keep Matomo gated only on `matomoVersion=premise`. Rockerbox's form-builder `customDomain.web` URL prerequisite remains valid.
- Do not set `allowEnvironmentVariableReference` on the SRI integrity fields; they validate literal SHA-384 hashes.
- Do not set `clearValueWhenHidden` on legacy `value`-keyed SRI fields in Appcues, GTM, Matomo, Post Affiliate Pro, or PostHog. Retain it on supported form-builder fields. These choices avoid requiring companion webapp or config-backend changes.
- Later reviewer direction removed the pre-filled GA4 and Google Ads `sdkBaseUrl` defaults as part of the SRI field rollout; do not restore the earlier `https://www.googletagmanager.com` defaults from the original ticket.
- For each displayed integrity field, use the exact note: `Optional. Subresource Integrity (SRI) SHA384 hash of the script at the specified URL. The browser blocks the script if it doesn't match. You can enter up to 5 hashes separated by spaces, for example the old and new hash while you update the script. The host must allow CORS.` Append `We recommend also setting the hash field so that we can verify its integrity.` to each existing URL note (adding a preceding full stop if absent), and add a `Learn more` link to the load-js-sdk `vendorSdkVersionPolicy` section after each note. Label hash fields "<URL field> SRI hash"; Adobe Analytics uses "Core SDK's SRI hash" and "Heartbeat SDK's SRI hash". GA4 V2 has no displayed URL or hash field.
- Do not change the shared `scripts/run-schema-validation.sh` warning policy to accommodate schema-generator drift in SRI destinations; a repo-wide validation-policy change needs independent review. Keep unrelated baseline drift separate from SRI definition changes. In particular, leave Adobe Analytics consent-ID UI regexes and schema patterns as they were before the hash change; do not add generated `required: ["provider"]` to legacy consent rows or make Post Affiliate Pro `url` required, since that would reject existing saved configurations.
- For older webapps that render a plain text field, the field-level SRI `regexErrorMessage` must explain the `sha384-<hash>` format and the one-to-five-hash, single-space-separated rule; a count-only message also appears for wrong algorithms or missing prefixes and misleads users. The whole-field regex enforces separation. Keep the separate `chips.regexErrorMessage` (`Invalid hash. Enter a sha384 hash (sha384-<hash>).`) focused on an invalid single hash in the pill-style editor.
- With the webapp's pill-style editor, configure the ten displayed SHA-384 integrity inputs across nine destination `ui-config.json` files with a single-token SHA-384 chip regex, chip-specific error copy, and 15-character chip display truncation. Preserve the existing whole-field one-to-five-hash regex and persisted `db-config.json`/`schema.json` storage shape; keep this UI/copy change narrowly scoped.

## INT-7750 — Zendesk V2 Consent Review Guidance

- Latest reviewer direction supersedes the earlier provider-less v2 compatibility assumption: keep `consentSettingsTemplate.rowFields.provider` required in the Zendesk v2 form and allow the standard schema generator to emit `items.required: ["provider"]` for each source's v2 consent rows. Production review found that existing Zendesk consent rows all have providers; the archived v1 definition remains unchanged.
- V2 validation fixtures should reject both omitted and explicitly blank consent providers. Do not add `requiredInSchema` to the shared `scripts/schemaGenerator.py`, `CONVENTIONS.md`, or fixtures; `npm run check:schema:destination zendesk` should emit no consent-provider drift warning.

## INT-7775 — Salesforce OAuth Deprecation Banner Review Guidance

- In the legacy Salesforce OAuth account definition's banner, describe the current inability to re-authorize and say retirement is scheduled for 28 Feb 2027; do not claim the account stops working on that date, because the planned retirement may move.
- Do not instruct customers to delete the legacy account in banner copy: the webapp already blocks deletion while a destination uses it.
