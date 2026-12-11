#!/bin/bash

# Every argument, not just the first. The workflow passes its file list unquoted
# (.github/workflows/test.yml:68 `scripts/run-schema-validation.sh $files_to_validate`, already
# newline-to-space converted), so the shell word-splits it into separate arguments and "$1" is the
# first changed file alone. "$*" joins them back into one space-separated list, which the loop below
# splits again, so a single space-separated argument still works too.
changed_files="$*"
exit_code=0
last_directory=""
# The generator reports existing schema drift as warnings even when the edited field
# matches its schema. Compare warnings and the full generated-schema diff against
# the base definition to reject changed drift without requiring unrelated legacy
# schema migrations as part of every destination change.
baseline_root=$(mktemp -d)
trap 'rm -rf "$baseline_root"' EXIT
base_ref="origin/${BASE_REF:-main}"
script_path="$PWD/scripts/schemaGenerator.py"

schema_warnings() {
    # Include the full warning body, not just the UserWarning line: the latter
    # can stay the same when a changed field adds another schema difference.
    awk '/UserWarning:/,/warnings\.warn\(/' <<< "$1" | sed -E 's@^.*UserWarning: @UserWarning: @'
}

schema_diff() (
    cd "$1" || exit 1
    python - "$2" "$3" "$4" "$script_path" <<'PY'
import contextlib
import json
import os
import sys

sys.path.insert(0, os.path.dirname(sys.argv[4]))
from schemaGenerator import generate_schema, DIFF_EXCLUDE_PATHS
from utils import get_json_diff

folder, selector, name = sys.argv[1:4]
with open(f"{folder}/db-config.json") as file:
    db = json.load(file)["config"]
with open(f"{folder}/ui-config.json") as file:
    ui = json.load(file)["uiConfig"]
with open(f"{folder}/schema.json") as file:
    schema = json.load(file)["configSchema"]
with contextlib.redirect_stdout(sys.stderr):
    generated = generate_schema(ui, db, name, selector, currentSchema=schema)["configSchema"]
print(json.dumps(get_json_diff(schema, generated, exclude_paths=DIFF_EXCLUDE_PATHS), sort_keys=True))
PY
)

for file in $changed_files; do
    case "${file##*/}" in
        db-config.json|ui-config.json|schema.json) ;;
        *) continue ;;
    esac
    directory=$(dirname "${file}")
    parent_directory=$(dirname "${directory}")
    if [[ "$parent_directory" == "src/configurations/destinations" || "$parent_directory" == "src/configurations/sources" ]]; then
        name=$(echo "$file" | cut -d '/' -f 4)
        selector=$(echo "$parent_directory" | cut -d '/' -f 3)
        selector=$(echo "$selector" | sed 's/.$//')
        # Storing the last directory to ensure that validation runs only once, even if multiple configuration files are changed for a given source or destination.
        if [ "$last_directory" != "${directory}" ]; then
            output=$(python "$script_path" -name="$name" "$selector" 2>&1)
            command_status=$?
            warnings=$(schema_warnings "$output")
            if [ "$command_status" -ne 0 ]; then
                echo "Schema generator failed for ${name} (${selector}):"
                echo "$output"
                exit_code=1
            else
                # The generator skips warning details for prerequisite-gated fields.
                # Check that the complete generated schema diff has no new paths.
                current_diff=$(schema_diff "$PWD" "$directory" "$selector" "$name")
                diff_status=$?
                baseline_directory="$baseline_root/$directory"
                mkdir -p "$baseline_directory"
                baseline_status=0
                baseline_warnings=""
                baseline_diff="{}"
                if git cat-file -e "$base_ref:$directory/schema.json" 2>/dev/null; then
                    baseline_available=true
                    for config_file in db-config.json ui-config.json schema.json; do
                        if ! git show "$base_ref:$directory/$config_file" > "$baseline_directory/$config_file"; then
                            baseline_available=false
                            break
                        fi
                    done
                    if [ "$baseline_available" = true ]; then
                        baseline_output=$(cd "$baseline_root" && python "$script_path" -name="$name" "$selector" 2>&1)
                        baseline_status=$?
                        baseline_warnings=$(schema_warnings "$baseline_output")
                        if [ "$baseline_status" -eq 0 ]; then
                            baseline_diff=$(schema_diff "$baseline_root" "$directory" "$selector" "$name")
                            baseline_status=$?
                        fi
                    else
                        baseline_status=1
                    fi
                fi
                # jsondiff describes generated-minus-checked-in schema. Ignore
                # removals of properties deliberately hand-authored in schema.json
                # but absent from ui-config (the generator cannot emit those).
                # Newly added hand-authored properties still require standalone
                # schema validation: the generator has no UI field to compare.
                new_diff=""
                compare_status=1
                if [ "$baseline_status" -eq 0 ] && [ "$diff_status" -eq 0 ]; then
                    new_diff=$(python - "$baseline_diff" "$current_diff" <<'PY'
import json
import sys
from jsondiff import JsonDiffer

base, current = (json.loads(value) for value in sys.argv[1:])


def without_deletions(value):
    if isinstance(value, dict):
        return {
            key: without_deletions(item)
            for key, item in value.items()
            if key != "$delete"
        }
    if isinstance(value, list):
        return [without_deletions(item) for item in value]
    return value


print(json.dumps(JsonDiffer(marshal=True).diff(without_deletions(base), without_deletions(current)), sort_keys=True))
PY
                    )
                    compare_status=$?
                fi
                if [ "$baseline_status" -ne 0 ] || [ "$diff_status" -ne 0 ] || [ "$compare_status" -ne 0 ] || [ "$warnings" != "$baseline_warnings" ] || [ "$new_diff" != "{}" ]; then
                    echo "Schema differences changed for name: ${name} selector: ${selector}:"
                    echo "$output"
                    echo "New generated schema differences: $new_diff"
                    exit_code=1
                elif [ -n "$warnings" ]; then
                    echo "Existing schema warnings for ${name} (${selector}) match $base_ref"
                elif [[ "$output" == *Recommendation:* ]]; then
                    echo "For name: ${name} selector: ${selector}:"
                    echo "$output"
                fi
            fi
        fi
        last_directory=${directory}
    fi
done
exit $exit_code
