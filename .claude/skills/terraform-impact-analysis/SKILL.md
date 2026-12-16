---
name: terraform-impact-analysis
description: "Check whether a change to a source's or destination's schema.json, db-config.json or ui-config.json breaks the RudderStack Terraform provider. Use before opening a PR that adds or tightens a config schema (a null schema made real, a new required field, additionalProperties set to false, a stricter pattern or enum, a type change, a renamed or removed key) for any integration the provider supports."
argument-hint: <source|destination> <definition-name> (e.g. "source webhook")
---

# Terraform impact analysis

config-backend validates every create and update against the definition's `configSchema`,
including requests from the Terraform provider
([rudderlabs/terraform-provider-rudderstack](https://github.com/rudderlabs/terraform-provider-rudderstack)).
The provider builds its request body from its own field list, not from this repo. Customers
pin provider versions, so **a released provider can't be fixed after the fact**. If a schema
change rejects what a released provider sends, the fix has to land here or in config-backend.

Example: #2949 gave the webhook source a `type: object` schema. The provider sends
`"config": null` for that source, so every Terraform create failed with
`400 [" must be object"]` until #2966 allowed `null`.

## Step 1: Is the integration in the provider?

Read the provider with `gh` (no clone needed). Start with `main`:

```bash
R=rudderlabs/terraform-provider-rudderstack
# Sources: one registry file
gh api "repos/$R/contents/rudderstack/integrations/sources/sources.go" -q .content | base64 -d | grep -n -A6 'Register("'
# Destinations: one file per destination
gh api "repos/$R/git/trees/HEAD?recursive=1" -q '.tree[].path' | grep 'integrations/destinations/destination_.*\.go$' | grep -v _test
```

Match on the registered name or on `APIType`, which is the definition name config-backend sees.
If the integration isn't registered in `main` or in any release below, Terraform can't be
affected: say so in the PR and stop.

Customers pin older releases, so `main` isn't enough. Repeat Steps 1 and 2 on the release tags
still in use: at least the latest release of each of the last two majors. Add `?ref=<tag>` to
the `contents` calls. The trees API ignores `?ref=`: put the tag in the path instead.

```bash
gh release list -R $R --limit 20
gh api "repos/$R/contents/rudderstack/integrations/destinations/destination_<name>.go?ref=<tag>" -q .content | base64 -d
gh api "repos/$R/git/trees/<tag>?recursive=1" -q '.tree[].path' | grep 'integrations/destinations/destination_.*\.go$' | grep -v _test
```

Keys get renamed between releases. For example, v4.17.0 sends Adjust's `partnerParamKeys`, while
`main` sends `partnerParamsKeys`. A schema has to accept every release's payload, not only the
latest.

## Step 2: Work out exactly what the provider sends

- **Sources with `SkipConfig: true`** (most event-stream sources) send `"config": null` on create
  and update. The schema must accept `null`: `"type": ["object", "null"]`. Keep any
  `required` keys: they apply only when the config is an object, so `null` still passes.
- **Destinations and sources with properties** send only the keys mapped in their `properties`
  list: `c.Simple("<configKey>", "<tf_attribute>")` and the other `c.*` helpers, plus the
  common properties appended to it. `c.SkipZeroValue` omits a key when it's empty.
- **Destination major version:** `Version: <N>` in the destination's `ConfigMeta` picks the
  integration major the provider writes to. Check the payload against that major's schema: the
  root `schema.json` for the current major, `versions/<N>/schema.json` for an archived one (see
  [per-major destination visibility gates](../../../CONVENTIONS.md#per-major-destination-visibility-gates)).
  For example, the provider registers HTTP with `Version: 1`, so its payload must pass
  `destinations/http/versions/1/schema.json`, not the root v2 schema.
- **Test fixtures:** `APICreate` and `APIUpdate` in `destination_<name>_test.go` (or
  `sources_test.go`) are real request shapes. The provider's E2E suite runs them against a live
  control plane, so they fail as soon as the definition ships.

## Step 3: Check the change against those payloads

Each of these breaks Terraform users on every released provider version:

| Change in this repo                               | Breaks when the provider…                                                                                   |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| A null schema becomes a real one (`type: object`) | sends `config: null` (`SkipConfig: true`)                                                                   |
| New key in `required`                             | has no property mapped to that key, or maps it with `c.SkipZeroValue` (omitted when the user leaves it out) |
| `additionalProperties: false`                     | sends a key the schema doesn't list (check the common properties too)                                       |
| Stricter `pattern` or `enum`                      | sends a value that no longer matches: compare with the provider's `ValidateDiagFunc` regex and its fixtures |
| Type change (string → number, object → array)     | sends the old type                                                                                          |
| Renamed or removed key                            | still sends the old key name                                                                                |

Prove each with a run. Add the provider's payloads as `"result": true` cases, in the test data
for the schema that major uses, then run `npx jest test/validation.test.ts`:

- The current major: `test/data/validation/<sources|destinations>/<name>.json`.
- An archived major: `test/data/validation/versions/<name>-v<N>.json`. `test/validation.test.ts`
  loads these per destination (today only `http-v1`), so add a block there if the destination
  has none.

The payloads to add:

- `null` for a `SkipConfig: true` source
- each fixture's `APICreate` and `APIUpdate` JSON
- the same JSON with each `c.SkipZeroValue` key removed: fixtures usually set every field, but a
  user who leaves one out sends a payload without it

These cases stay in the repo, so the next schema change is checked against Terraform too.

## Step 4: Fix it here, not in the provider

If a payload fails, change the definition so released providers keep working. Widen the type,
drop the new `required` key, or list the extra key. A provider change only helps new provider
versions, so treat it as a follow-up on top of the fix here, never as the fix.

Rules for `pattern`, `regex` and optional fields still come from [`CONVENTIONS.md`](../../../CONVENTIONS.md);
see [string `pattern` and `regex`](../../../CONVENTIONS.md#string-pattern-and-regex) and
[optional fields must accept the empty string](../../../CONVENTIONS.md#optional-fields-must-accept-the-empty-string).

## Step 5: Record it in the PR

Under "Any changes to existing capabilities/behaviour", write one line:

- `Terraform: not supported by the provider`, or
- `Terraform: provider sends <payload>; checked with validation cases <titles>`.

If the provider needs a follow-up change (for example, to expose a new field), link an issue in
the provider repo.
