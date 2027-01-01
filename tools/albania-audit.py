"""Check the two local Albania manifests without importing original files."""
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
import re

project = Path(__file__).resolve().parents[1]
groundwork = project / "groundwork"
queue = set(map(int, re.findall(r"^(\d+)\.", (groundwork / "gap-queue.md").read_text(), re.M)))
leads = set()
counts = Counter()
for name, folder in (
    ("harvest_manifest-gap-fill.jsonl", Path("/Volumes/LaCie/devin-harvest/albania")),
    ("local-research.jsonl", project.parent / "albania-evidence"),
    ("administration.jsonl", project.parent / "albania-county-evidence"),
):
    root = folder.resolve(strict=True)
    for line in (groundwork / "manifests" / name).read_text().splitlines():
        row = json.loads(line)
        source = (root / row["local_path"]).resolve(strict=True)
        if not source.is_relative_to(root):
            raise ValueError("Source outside approved folder")
        data = source.read_bytes()
        if len(data) != row["size"] or sha256(data).hexdigest() != row["sha256"]:
            raise ValueError(f"Source changed: {source.name}")
        counts[row["license_class"]] += 1
        if "id" in row:
            if row["id"] in leads or row["id"] not in queue:
                raise ValueError("Duplicate or unknown queue number")
            leads.add(row["id"])
print(f"{sum(counts.values())} files verified, {len(queue - leads)} queue numbers without a dedicated file")
print(dict(counts))
print("Missing:", ", ".join(map(str, sorted(queue - leads))))
