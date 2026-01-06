import json
import os

files = {
    'rules': 'reporting_rules.json',
    'attributes': 'reportable_attributes.json',
    'exemptions': 'exemptions.json',
    'shortDated': 'short_dated_products.json',
    'allocations': 'blocks_allocations_ccp.json',
    'responsibility': 'reporting_responsibility.json',
    'jurisdictionMap': 'jurisdiction_map.json',
    'definitions': 'definitions.json',
    'reportableEvents': 'reportable_events.json'
}

data = {}

for key, filename in files.items():
    if os.path.exists(filename):
        try:
            with open(filename, 'r') as f:
                data[key] = json.load(f)
        except Exception as e:
            print(f"ERROR loading {filename}: {e}")
            exit(1)
    else:
        print(f"Warning: {filename} not found")

js_content = f"const REPORTING_DATA = {json.dumps(data, indent=2)};"

with open('data.js', 'w') as f:
    f.write(js_content)

print("Successfully created data.js with bundled JSON content.")
