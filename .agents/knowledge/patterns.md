# Patterns

> Recurring idioms specific to this repo (error handling, state management,
> retries, logging, DI, request lifecycle).
> Append-only. Agent-authored sections may optionally carry an HTML-comment tag
> (e.g., `<!-- pr:<id> -->`) identifying the writer/PR/run; human-authored
> sections are conventionally left untouched by automated runs.
> Where possible, include a `file:line` reference (or `file::symbol`) for each observed idiom.

## Validation and Error Surfacing

<!-- RUD-2776 -->

- Validation failures are normalized into JSON-stringified error arrays so callers/tests can assert deterministic messages (`src/validator/index.ts::validateConfig`, `src/validator/index.ts::validateDestinationDefinitions`).
- Generic config validation and definition-policy validation are layered: schema-first via AJV, then custom rule pass for destination safety constraints (`src/validator/index.ts:222`, `src/validator/index.ts:232`).
- Missing validator behavior is configurable through `throwErrorOnMissingValidations`, letting strict consumers fail fast while permissive flows continue (`src/validator/index.ts:177`).

## Script Orchestration Pattern

<!-- RUD-2776 -->

- Node scripts favor directory scans + per-item processing for mass integration operations (`scripts/preProcess.js::getDestinationNames`, `scripts/generateConstants.js::prepareDestinations`).
- Python deploy scripts use argument/environment fallback and produce summary-first reports, with optional verbose request logging (`scripts/deployToDB.py::get_command_line_arguments`, `scripts/deployAccountsToDB.py::print_summary`, `scripts/utils.py::log_api_request`).
- Schema generation intentionally excludes noisy diff paths to keep reviewable schema updates focused (`scripts/schemaGenerator.py::DIFF_EXCLUDE_PATHS`).

## State Management

<!-- RUD-2776 -->

- Validator state is cached in-process as a module-level `validators` map populated once by `init`, then reused for per-config validation calls (`src/validator/index.ts:21`, `src/validator/index.ts::initAjvValidators`).
- Deploy/update scripts compute in-memory diff reports (`jsondiff`) before deciding whether to call remote update/create APIs (`scripts/deployToDB.py::update_diff_db`, `scripts/deployAccountsToDB.py::update_account_db`).

## RUD-2776 — Documentation-Only Validation Scope

- No repo-local CI optimization currently skips tests for documentation-only changes; pull requests still run the standard `Tests` and `Code quality checks` workflows (`.github/workflows/test.yml`, `.github/workflows/verify.yml`).
- If a docs-only validation workflow is introduced later, document the criteria and workflow path here.

## INT-6529 — Versioned Destination Field Sync Pattern

- For destination fields exposed as UI selects and enforced in schema (for example Klaviyo `apiVersion`), changes should be made atomically across UI options and schema enum/defaults; treating these as a single change unit avoids publishing a UI option that backend schema validation rejects.
- When product requirements are explicitly unresolved (for example conditional non-empty consent rules for a specific API version), keep existing schema validation behavior unchanged and defer stricter conditional rules until approved, while preserving current safe defaults.

## INT-6540 — Resolve Ref by Trigger Context in Reusable Workflows

- In reusable workflow chains, add an explicit `deployment_ref` input for `workflow_call` paths because pull request context is not guaranteed.
- Resolve the effective ref once (caller-supplied for `workflow_call`; PR head SHA for merged release PR paths) and reuse that value consistently for checkout, version extraction, and downstream deploy inputs.

## INT-6502 — Import-Safe Python CLI Pattern

- For Python deploy tooling, keep argument parsing and runtime config initialization behind a `__main__`-only path so module imports remain side-effect free (importable without triggering CLI parsing).
- `scripts/deployToDB.py` follows this by delaying CLI/runtime initialization to `initialize_runtime_config()` at execution time, which preserves command-line behavior while keeping the module safe to import.

## INT-6593 — Deployment Slack Notification Gates

- In `.github/workflows/deploy.yml`, release-channel success Slack messages remain opt-in: they are gated by `inputs.notify == true`.
- Deployment failure alerts are intentionally broader: the failure alert gate is `failure()` and does not include `inputs.notify`, so internal responders are notified for every real deployment failure.
- Dry runs should suppress both success and failure Slack notifications; real deployment failures should notify internal channels even when optional release notifications are disabled.

## SDK-5013 — Amplitude Browser SDK Version Gating

- Amplitude `ui-config.json` gates the legacy "Save Referrer, URL Params, GCLID only once per session" field with a `conditions.expression` built from an `operator` (`AND`/`OR`) plus an `operands` array — each operand is `{ type: "configuration", key, value }`. There is no top-level `expression.type`; the `type: "configuration"` lives on the operands. This field ANDs `connectionMode.web == "device"` with `sdkVersion.web == 1`.
- Reuse that operand pattern (wrapped in the required `AND`/`OR` expression structure) for other Amplitude Browser SDK settings that need SDK-version-specific visibility.
- When extending an existing Amplitude config object to web, prefer adding a `web` boolean property to the existing object in `schema.json` and adding the same key to `db-config.json` `config.destConfig.web`, rather than introducing a parallel key.

## INT-7070 — OpenAI Ads Declarative Validation Pattern

- OpenAI Ads destination config stays within the repository's declarative JSON validation model: `src/configurations/destinations/openai_ads/schema.json` enforces flat destination-wide event-filtering fields, duplicate event mappings with `uniqueItemProperties: ["from"]`, and `customEventName` only when an event mapping's `to` value is `custom`.
- The OpenAI Ads `eventMapping.from` uniqueness rule only catches exact duplicate values. AJV keywords used in this repo do not provide trim/lowercase uniqueness for array item properties, so normalized lookup semantics should be handled outside the destination schema unless a broader custom validator path is introduced.
- OpenAI Ads is account-backed, but account option/secret fields are mirrored in destination metadata for generic account validation; avoid destination-specific validator exemptions and keep non-device account plumbing out of `config.includeKeys`.

## INT-7144 — Form Builder V2 Conditional Required Schema Pattern

- For Google Ads Offline Conversions, keep the `subAccount` to `loginCustomerId` requiredness rule scoped to the destination schema. Do not add a shared `scripts/schemaGenerator.py` workaround for this migration unless a broader Form Builder V2 generator change is explicitly requested.
- Form Builder V2 schema generation intentionally avoids adding Initial setup fields that have `preRequisites` to the top-level schema `required` array; conditional requiredness for hidden/gated fields should stay in destination-specific conditional schema branches instead of becoming unconditional required fields.

## INT-7155 — Google Ads Redirect Mapping Schema Preservation

- Google Ads V2 event mappings should live behind `uiConfig.redirectGroups`: `eventNameMappings` contains `eventMappingFromConfig`, `pageLoadConversionMapping` contains `pageLoadConversions` plus companion `defaultPageConversion` on the same screen, and `clickEventConversionMapping` contains `clickEventConversions`.
- `scripts/schemaGenerator.py` does not traverse `redirectGroups`, so generated-schema refreshes for Google Ads must preserve existing schema properties for redirect-only mapping keys manually, typically by using the skip-deletions flow and then classifying the retained diff.
- After moving Google Ads V1 prerequisite chains to V2 top-level optional properties, remove stale chain-specific conditional `allOf` branches for those fields instead of carrying dead V1 prerequisite schema forward.

## ANA-134 — Destination Definition Guardrails

- Destination-definition custom rules in `src/validator/index.ts` are the right layer for cross-key `db-config.json` constraints that the JSON Schema cannot express through `destConfig` pattern properties, such as forbidding event-filtering fields in non-`defaultConfig` source sections.
- `test/validator/validator.test.ts` should cover these custom rules with minimal destination definitions passed to `validateDestinationDefinitions()`, including positive cases for absent optional structures and negative cases that assert the offending field names and `destConfig.<section>` path in the error.

## ACT2-855 — Source Account Conditional Authentication

<!-- session: 2026-09-24 -->

- In account `combinedSchema` conditionals such as `src/configurations/sources/bigquery/accounts/SOURCE_BIGQUERY/schema.json`, put `required: ["authMethod"]` inside the `if.properties.options` branch. Without that nested requirement, JSON Schema treats a missing discriminator as a match and can route legacy accounts into the new authentication branch.
- Keep authentication-specific requiredness in `combinedSchema`, not the standalone `secretSchema`: keyed accounts require `secret.credentials`, while keyless WIF accounts require their non-secret federation identifiers under `options`.
- `combinedSchema` runs on config-backend account API Merge edits, not the webapp's initial account-save route. Because the webapp retains hidden values, let the WIF branch accept absent credentials or `credentials: ""`, while rejecting a non-empty service-account key when combined validation runs.
- BigQuery source UI uses two fields bound to the same `project` value. The service-account-key field preserves the legacy read-only `credentials.project_id` autofill, while the feature-gated WIF field is editable and accepts domain-scoped project IDs. Enabling WIF depends on rudder-webapp ACT2-870 so `WarehouseAccountForm.onChange` autofills only visible fields; otherwise the hidden key field can overwrite the typed WIF project with `''`.
- Gate the derived `serviceAccount` summary field to the service-account-key path so keyless WIF accounts are not blocked by a credential-derived display field.
- Keep `combinedSchema.options` open to additional properties because the BigQuery source UI can round-trip the derived, display-only `serviceAccount` value even though it is not an authored runtime account option.
- Keep authentication-specific regex constraints in the active `combinedSchema` branch rather than the standalone options schema, because legacy account paths may validate the standalone schema without regard to the selected authentication method.
- WIF setup copy must instruct customers to scope GCP trust to `assumed-role/data-plane-service-account/<workspaceID>`, not to the entire RudderStack AWS role.

## ACT2-766 — Shared Field Fixture Drives ClickHouse Tests

<!-- session: 2026-10-01 -->

- `test/data/validation/accounts/clickhouse-fields.json` is the owner copy of the ClickHouse account field cases (65 cases over `host`, `name` and `password`). `test/validation.test.ts` runs every case through AJV against `src/configurations/sources/clickhouse/accounts/SOURCE_CLICKHOUSE/schema.json`. Host, name and password cases check `verdict`. The regex screen is an extra check, not the only one. Change a ClickHouse field rule by first changing the fixture case, then the schema.
- `test/data/validation/sources/clickhouse.json` holds 12 source compatibility fixtures. Fixture 12, "Account reference with a nested config object", pins the refusal of a nested `config` key beside `rudderAccountId`. Add a new fixture for a new rule. Do not edit an existing one.
- Every new ClickHouse product rule needs a test in `test/validation.test.ts` that fails when the rule is removed. This holds for the rules in `src/configurations/sources/clickhouse/db-config.json`, `src/configurations/sources/clickhouse/schema.json`, `src/configurations/sources/clickhouse/ui-config.json` and `src/configurations/sources/clickhouse/accounts/SOURCE_CLICKHOUSE/schema.json`.

## RUD-3229 — Account-Backed Dynamic Select Dependencies

- For account-backed `dynamicDataSelect` fields in destination `ui-config.json`, include `rudderAccountId` in both `apiDependencies` and `preRequisites.fields`; this refetches options after account changes and hides the field until account context exists.
- A dependent dynamic select must include every upstream input consumed by its integrations-info request in both lists. Microsoft Fabric lakehouses therefore depend on both `rudderAccountId` and `fabricWorkspaceId`, so changing either refetches options and the field remains hidden until both are available.

## INT-7258 — Idempotent Required Fields for Flagged Replacements

- Form Builder V2 schema generation must add Initial setup required keys idempotently. Mutually exclusive required UI fields may intentionally share one `configKey`—for example, a feature-flagged `nestedSelect` replacing a legacy picker—and must produce only one entry in the generated schema's `required` array.

## RUD-3398 — Housekeeping Workflow Authentication

- `.github/workflows/housekeeping.yml` uses the built-in `GITHUB_TOKEN` with narrowly scoped job-level permissions: stale issue/PR maintenance needs `issues: write` and `pull-requests: write`, while stale-branch deletion needs `contents: write`. Do not couple these jobs to the release GitHub App when repository job permissions already cover their operations.
- Keep checkout's default credential persistence for stale-branch cleanup. `beatlabs/delete-old-branches-action` runs git commands, and git cannot authenticate without the persisted token even when `repo_token` is passed (ai-sdk-python failed this way, RUD-3396).

## INT-7432 — Preserve OpenAI Ads Redirect Schema During Generation

- OpenAI Ads `eventMapping` is hand-maintained schema for `uiConfig.redirectGroups`, which `scripts/schemaGenerator.py` does not traverse. A force schema update attempts to delete that contract; use the destination update's skip-deletions flow so generated fields such as `isHashRequired` can be added without removing `eventMapping`.

## INT-7453 — Archived Major Validation

- `src/validator` registers each `<type>/<name>/versions/<major>/schema.json` under `<type>___<name>___<major>`; validate against it with `validateConfig(name, config, type, true, major)`. Keep archived-major fixtures in `test/data/validation/versions/<name>-v<major>.json`, not in `test/data/validation/destinations/`, whose files are discovered as root destination names.

## INT-7462 — Archived Definition Validation Without Loosening Root Schema

- In `test/validation.test.ts`, validate each archived destination `versions/<major>/db-config.json` through `validateDestinationDefinitions` after removing only archive-only lifecycle fields `status`, `retirementDate`, and `migrationDocsUrl`. Root definitions continue through the unmodified strict schema, while deployment validates archive status separately. Do not add archive-only fields to the root schema or introduce a production validator mode solely for this test adaptation.

## INT-7507 — MaxCompute Schema Without Shared-Generator Changes

- `scripts/schemaGenerator.py` does not generate a `pattern` for `accountManagementInput`, so the bounded MaxCompute `rudderAccountId` pattern (`^.{1,100}$`) is maintained by hand in `schema.json`; `npm run check:schema:destination maxcompute` reports that drift as a warning and still passes. Keep the UI `regex` and schema `pattern` in sync manually.
- The generator marks every v2 Initial setup field present in `defaultConfig` without `preRequisites` as required and ignores `required: false`. MaxCompute's immutable `skipViews`, `partitionColumn` and `partitionType` are therefore `required: true` with defaults (`false`, `_PARTITIONTIME`, `day`), so the creation-time connection test always receives them. MaxCompute has no separate OSS `prefix`: the Initial setup field `directoryPath` takes the bucket name with an optional directory prefix (`bucket/path`), and rudder-server splits it into bucket and prefix, so the connection test already stages under that prefix. `cleanupObjectStorageFiles` is also in Initial setup (required, default `true`) because the connection test checks OSS delete permission when it is enabled.
- `test/validation.test.ts` includes MaxCompute in `warehouseDestinationNames` for shared sync-frequency coverage, but excludes it from legacy compatibility-flag cases: its closed schema rejects `allowUsersContextTraits` and `underscoreDivideNumbers`.

## INT-7424 — Account-Only Credentials and Keyless UI Controls

- `scripts/validate_account_definitions.py` treats `authenticationType: "oauth"` and `"machine_oauth"` as account-only credential types; neither flow requires account option/secret keys mirrored into destination `defaultConfig` or `secretKeys`.
- `scripts/schemaGenerator.py` must skip destination `baseTemplate` fields with no `configKey`, such as Custom Activation's `audienceDeliveryApiBuilder`, rather than generating a persisted property or looking the field up in `defaultConfig` for requiredness. The destination's legacy authentication keys remain in `defaultConfig` despite being absent from the persisted schema's properties, so avoid making the schema a closed top-level object merely to silence a generic generator recommendation.

## INT-7542 — HTTP V2 Override Schema and Fixture Patterns

- In `src/configurations/destinations/http/schema.json`, reuse the existing `pathParams`, `queryParams`, `requestBodyTemplate`, and `maxBatchSize` schema shapes through `#/definitions` references for override-group values. Do not tighten nested path/query entries only for groups; preserve the same request validation contract as destination defaults.
- For the HTTP override-group `anyOf` that requires at least one actual override, AJV with `allErrors` and `ajv-errors` emits four required-branch errors plus the keyword-level readable `anyOf` error. Keep the keyword-level `errorMessage` rather than suppressing other group errors with an object-level message; assert the full emitted error array in the HTTP validation fixture.
- Put representative HTTP v2 override configs in `test/data/validation/destinations/http.json`. Cover the 20/21-group and 100/101-event-name boundaries with a single boundary test in `test/validation.test.ts` through `validateConfig('http', …)`, rather than duplicating hundreds of literal JSON fixture lines.

## INT-7546 — Format-Dependent HTTP Override Batch Size

- Array-item schemas cannot reference the root `format`, so HTTP v2's FORM-only rejection of `eventOverrides[].maxBatchSize` lives in a root `configSchema.allOf` if/then in `src/configurations/destinations/http/schema.json`. A persisted top-level FORM `maxBatchSize` stays accepted for compatibility.
- The `httpEventOverrides` UI widget is keyless, so there is no nested `maxBatchSize` field to gate with `preRequisites`; keep the widget available for FORM and enforce in the schema.

## SDK-7362 — Validate Optional Hashes Outside URL Conditionals

- Declare optional SRI integrity keys as top-level `configSchema.properties` even where the corresponding URL is validated only in a conditional branch (GA4, GA4 V2, Matomo). This validates any supplied hash regardless of mode/version; keep the URL's visibility restrictions in UI metadata instead of allowing an invalid hash to escape validation outside the conditional branch.
- When adding destination SRI fields, preserve existing schema conditionals rather than force-applying unrelated schema-generator recommendations (including consent-provider requiredness and legacy Post Affiliate Pro properties). Generator skip-deletions output can be narrowed to the new integrity properties so a scoped addition does not change persisted-config compatibility.

## INT-7750 — Zendesk Required Account Reference Without Generator Drift

- For Zendesk v2, `scripts/schemaGenerator.py::generate_schema_for_account_management_input` generates only `{ "type": "string" }` for the root `rudderAccountId` property. Keep that generated property shape and put the nonempty, at-most-100-character constraint (`^.{1,100}$`) in a root `allOf.properties.rudderAccountId` constraint in `src/configurations/destinations/zendesk/schema.json`. Adding the pattern directly to the root property prompts a generator warning; dropping the bound accepts blank linked-account IDs.

## INT-7775 — Strict Ajv Conditional Required Properties

- In `src/schemas/account/account-db-config-schema.json`, the `displayOptions` `if`/`then` rule requiring banner fields for deprecated accounts must also declare those fields under `then.properties`: the repository's strict Ajv compilation rejects `then.required` keys absent from that same subschema (`strictRequired`). Boolean `true` entries in `then.properties` satisfy this without duplicating the string and `minLength: 1` constraints already declared in `displayOptions.properties`.
