"""Copy scoring_rules.py into the website as docs/app/scoring_rules.js.

The website can't read Python, so this turns every UPPERCASE constant in
scoring_rules.py into JavaScript. scoring_rules.py stays the only place the
rules live: run this after every change to it, then commit both files.

    python3 tools/export_rules.py
"""
import importlib.util
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SOURCE = ROOT / "scoring_rules.py"
TARGET = ROOT / "docs" / "app" / "scoring_rules.js"


def to_json(value):
    if isinstance(value, (set, frozenset)):
        return sorted(to_json(v) for v in value)
    if isinstance(value, dict):
        return {str(k): to_json(v) for k, v in value.items()}
    if isinstance(value, (list, tuple)):
        return [to_json(v) for v in value]
    return value


spec = importlib.util.spec_from_file_location("scoring_rules", SOURCE)
rules_module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(rules_module)

rules = {name: to_json(value) for name, value in vars(rules_module).items() if name.isupper()}

TARGET.write_text(
    "// Generated from scoring_rules.py by tools/export_rules.py. Don't edit by hand.\n"
    "window.SCORING_RULES = " + json.dumps(rules, indent=1, ensure_ascii=False) + ";\n",
    encoding="utf-8",
)
print(f"Wrote {TARGET.relative_to(ROOT)} with {len(rules)} rules")
