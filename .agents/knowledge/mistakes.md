# Mistakes

> Post-mortem entries from observed failures: CI failures, reverts on prior PRs,
> prod incidents. Accrues over time — bootstrap leaves this empty.
> Append-only. Agent-authored sections may optionally carry an HTML-comment tag
> (e.g., `<!-- pr:<id> -->`) identifying the writer/PR/run; human-authored
> sections are conventionally left untouched by automated runs.

## INT-6540 — Assuming PR Context Exists During Rollback

- `deploy-to-prod` previously depended on pull request context while also passing `ref: main` downstream, which caused rollback runs started from tags to risk deploying `main` instead of the intended tag.
- Corrective rule: for rollback/reusable invocations, never infer deploy ref from PR-only fields; require explicit ref propagation from the caller.

## INT-6502 — Revalidate Findings Against Current Diff

- Review findings must be re-checked against the latest PR state before escalating them; if a referenced file/test suite has been removed, the finding is stale and should be withdrawn.
- In this task cycle, prior concern about `test/test_deployToDB.py` teardown/global-state restoration became invalid once that test file was removed from the PR.

## INT-6598 — Do Not Equate Permissive Account Objects With Strict Gates

- During INT-6598 inspection, `src/schemas/account/account-db-config-schema.json` was first read as rejecting `displayOptions.hidden.gate` because the visible legacy branch listed only `featureFlagName` and `featureFlagValue`.
- The correction was that the account hidden object branch had no `required` list and no `additionalProperties: false`, so arbitrary object keys such as `gate` could pass validation while still not enforcing the strict `hidden.gate` contract.
- When reviewing account visibility changes, distinguish permissive acceptance from schema enforcement: a passing account hidden object is not evidence that `flags[].name`, mandatory `flags[].value`, or required multi-flag `condition` are being validated.

## INT-6644 — Do Not Use Braze DB Config for Field Visibility

- During INT-6644 orientation, Braze prerequisite coverage was initially attributed to `src/configurations/destinations/braze/db-config.json`; inspection corrected that per-field source connection-mode visibility lives in `src/configurations/destinations/braze/ui-config.json`.
- Corrective rule: for Braze per-field UI visibility or prerequisite coverage changes, inspect and edit the field object's `preRequisites.fields` in `ui-config.json`; use `db-config.json` only for included config keys and supported source type metadata.

## INT-7070 — Keep Consent Management Source Coverage Complete

- CI failed in the Report Code Coverage workflow when OpenAI Ads declared `consentManagement` only for web/cloud while `supportedSourceTypes` also included mobile, warehouse, and other source types; `test/consentManagementFieldsIntegrity.test.ts` requires a `consentManagement` field for every supported source type.
- Corrective rule: when a destination supports `consentManagement`, list it under every supported source type in `db-config.json` `config.destConfig` and regenerate `schema.json` so `configSchema.properties.consentManagement.properties` has the same source keys as supported non-warehouse `supportedSourceTypes`.
- Later review clarified OpenAI Ads should not support `warehouse`; do not add warehouse just to satisfy consent-management coverage.
- For web-only source-scoped settings, use `additionalProperties: false` on the UI field and ensure schema generation preserves it for source-dependent `singleSelect` fields, rather than narrowing `consentManagement` source coverage.
- Code quality checks can fail on knowledge-only markdown formatting drift: `npm run lint` runs Prettier across repository markdown files and then checks `git diff --exit-code`, so `.agents/knowledge/*.md` updates must be Prettier-clean and end with a trailing newline before push.

## AI-1394 — Treat GCS Datalake Schema Generator Warnings as Fatal in CI

- CI failed after adding GCS Datalake `jsonPaths` because the full Tests workflow runs `scripts/run-schema-validation.sh` on changed destination config directories, and that wrapper treats any `schemaGenerator.py` `UserWarning` as fatal.
- For `gcs_datalake`, schema generation warned that `schema.json` was missing `namespace.rs-immutable: true` and `required: ["provider"]` on each `consentManagement` source item, plus it recommended top-level `additionalProperties: false`.
- When adding GCS Datalake UI fields such as `jsonPaths`, CI's schema-generator alignment can require schema details beyond the task-provided snippet; for `jsonPaths`, the generated `schema.json` pattern is the plain catch-all `^(.*)$`.
- Corrective rule: when CI validates a changed destination schema, align the changed destination schema with generator output instead of dismissing generator warnings as pre-existing drift.

## INT-7147 — Format Skill Helper Scripts Before Push

- CI Code quality checks failed because `.claude/skills/migrate-destination-to-form-builder-v2/scripts/audit_ui_copy.py` was added without Black formatting; the workflow's `psf/black` check discovers Python files outside normal source directories, including skill directories.
- Corrective rule: run Black on any Python helper script added anywhere in this repository before push, not only files under application or validation script paths.

## INT-7182 — Preserve the Repository-Wide Consent Contract

- Simplifying Everflow's UI by removing optional product settings also removed `config.destConfig.<sourceType>.consentManagement`, `configSchema.properties.consentManagement`, and `uiConfig.consentSettingsTemplate`, causing six failures in `test/consentManagementFieldsIntegrity.test.ts`, including an undefined `.includes` access.
- Corrective rule: ordinary destinations must retain `consentManagement` for every supported source type, the standard Consent settings and Other settings UI sections, and the corresponding generated schema even when the destination otherwise has no configurable product settings.

## session-2026-09-23 — Worktree Symlinked To A Stale Main node_modules

<!-- session: 2026-09-23 -->

- Symlinking a `.claude/worktrees/<name>` worktree's `node_modules` to the main checkout's made `test/validation.test.ts` and `test/validator/validator.test.ts` fail to load with "Cannot find module 'ajv-keywords' from 'src/validator/index.ts'" (2 of 4 suites), which looks like broken code but is a stale main install.
- Corrective rule: in a worktree run `npm ci --ignore-scripts` inside the worktree (all 4 suites then pass). The global git-hooks tool runs the hooks with `node_modules` alone. Without it, run `npx husky` in each worktree. Do not bypass the hook with `--no-verify`.

## ACT2-766 — ClickHouse Schema Check And Local Test Traps

<!-- session: 2026-10-01 -->

- `npm run check:schema:source clickhouse` prints nothing and exits 0, which looks like "form and schema agree". `EXCLUDED_DEST` in `scripts/schemaGenerator.py` lists `clickhouse`, and `get_schema_diff` skips excluded names for sources too. The exit code proves nothing. Verify the hand-written ClickHouse source schema with `test/data/validation/sources/clickhouse.json`. Do not rely on the generator for this source.
- The ClickHouse tests do more than check regex syntax. `clickHouseFieldCases` in `test/validation.test.ts` runs the shared field fixture through AJV against `src/configurations/sources/clickhouse/accounts/SOURCE_CLICKHOUSE/schema.json`. `RE2_UNSAFE_PATTERN` is an additional syntax screen.
- A pre-commit full Jest run that times out is a failed run, not a pass. Rerun the ClickHouse tests with `npx jest test/validation.test.ts --testTimeout=60000`, or the full suite with `--maxWorkers=2 --testTimeout=120000`, and judge the result from the rerun.

## INT-7259 — GAOC Rollout and Commitlint Pitfalls

- GAOC's first account-picker implementation inverse-gated the manual fields and legacy mapping variants with `preRequisites.featureFlags[].value: false`. That matches only an explicitly false flag payload, so when the rollout flag was absent neither the new picker nor its fallback rendered.
- Corrective rule: for fallback UI that must render when a feature flag is false or missing, omit `value` in the inverse feature-flag prerequisite. Reserve `value: false` for contracts that specifically require an explicit false payload.
- Historical: SEC-784 removed `.github/workflows/commitlint.yml`; CI now checks only the PR title. Because `.github/workflows/commitlint.yml` checks only the latest commit (`commitDepth: 1`), leaving a merge-from-main commit at the PR tip can make CI lint an upstream release commit instead of the feature commit. After syncing `main`, keep a valid conventional non-merge branch commit at the tip so the lint window evaluates branch-owned history.

## INT-7258 — Keep Conventional Commit Subjects Lowercase

- Commitlint rejects an uppercase ticket identifier at the start of a Conventional Commit subject with `subject-case` (for example, `docs(knowledge): INT-7258 distill`). Keep ticket references lowercase in the subject (for example, `docs(knowledge): int-7258 distill`).

## INT-7257 — Keep a Compliant Branch Commit at the PR Tip

- Historical: SEC-784 removed `.github/workflows/commitlint.yml`; CI now checks only the PR title. Because `.github/workflows/commitlint.yml` uses `commitDepth: 1`, leaving a pull-request branch tip at a merge-from-main commit can make Commitlint inspect that unrelated upstream commit. This occurred when an upstream release commit failed the 100-character body-line limit because of its bot-generated `Co-authored-by` trailer.
- Historical: SEC-784 removed `.github/workflows/commitlint.yml`; CI now checks only the PR title. After syncing `main` into a pull-request branch, ensure the tip is a compliant branch-owned Conventional Commit rather than the merge commit so Commitlint checks the intended change.

## INT-7367 — Match the Standard Account Reference Bound

- Interpreting “similar to other destinations” as merely removing Custom Activation's custom `rudderAccountId` error message left the looser `^.+$` pattern in place.
- The closest account-backed destination precedent uses `^.{1,100}$`; use that bounded pattern for Custom Activation instead of preserving an integration-specific unbounded variant.

## INT-7453 — Reuse AJV Initialization Across Validation Suites

- `test/validation.test.ts` rebuilt the full AJV destination/source registry in three separate `init()` calls with Jest's default five-second hook timeout. In CI, initialization took roughly 5–6 seconds and the Validation Tests `beforeAll` timed out, cascading into thousands of cases failing before their assertions ran.
- Initialize the registry once in a file-level `beforeAll` with a realistic 30-second hook timeout; retain the schema assertions rather than treating the timeout cascade as validation failures.

## INT-7775 — Account Fixture Lookup and AJV Defaults

- `test/validation.test.ts::getAccountDefinitionConfig` looks up the actual account directory (for legacy Salesforce OAuth, `salesforce_oauth`), not the definition name (`DESTINATION_SALESFORCE_OAUTH`); passing the definition name fails the lookup.
- `src/validator/index.ts::validateAccountDefinitions` enables AJV `useDefaults`. A schema default on `displayOptions.deprecationLabel` would hide a missing required label during validation, so deprecated definitions require the label and both banner fields without defaults; nondeprecated definitions may omit all three.

## SDK-7362 — Schema Warning Comparison Missed Integrity Drift

- For changed destinations, `npm run check:schema:destination` may exit 0 while printing generator warnings; the changed-file `scripts/run-schema-validation.sh` CI path can fail on those warnings even when Jest passes. In the SDK-7362 SRI change, nine existing consent-management/required warnings were initially treated as new failures. Distinguish baseline warnings from new drift by comparing full warning bodies with the base branch, not just the check command's exit status.
- Warning comparison alone can miss real schema drift: `scripts/schemaGenerator.py::generate_warnings_for_each_type` skips prerequisite-gated fields, including GA4's flat `configSchema.properties.sdkBaseUrlIntegrity.pattern`. Compare generated-schema differences too when judging whether a changed destination is aligned.

## INT-7863 — Bulk Upload Consent Schema Drift Blocked CI

- Editing `src/configurations/destinations/salesforce_bulk_upload/db-config.json` triggers `scripts/run-schema-validation.sh` for the entire destination triplet. During the OAuth V2 account addition, Jest passed but CI failed on an existing `consentManagement.warehouse.items.required` schema-generator diff: the UI requires `provider`, while the persisted schema omitted `required: ["provider"]` on the item. Align the item schema with the UI; do not add the requirement only to the conditional custom-provider branch or assume a passing Jest run clears the destination's schema-validation gate.

## INT-7943 — MoEngage Consent Schema Warning Blocked CI

- Adding MoEngage `deduplicationKey` while treating the pre-existing missing `consentManagement.<source>.items.required: ["provider"]` as ignorable drift passed Jest (9,546 tests) but failed the Tests workflow: `scripts/run-schema-validation.sh` treats the generator warning for 13 source types as fatal.
- Corrective direction is to include `required: ["provider"]` for each MoEngage consent-management array item and check for warning-free schema generation as well as passing Jest. The earlier decision to leave the legacy consent schema unchanged did not clear the changed-file CI gate.
