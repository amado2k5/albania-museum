# L-00 · Harvest reconciliation

| | |
|---|---|
| Museum | Albania |
| Needs | Current local manifests |
| May run beside | none |
| Model | Codex |
| Size | 40 local files across three manifests |
| Second reader | no |

## Goal

Match nine queue files, ten research files and 21 administration files by digest and size. Keep 141 missing queue files distinct from the supplementary evidence.

## Read

Read the Albanian study and its source register in docs/phase-a and the relevant editorial limits in docs/engineering/05-editorial-frames.md.

## Inputs

Use groundwork/manifests/harvest_manifest-gap-fill.jsonl, groundwork/manifests/local-research.jsonl and groundwork/manifests/administration.jsonl. Record the exact revision and count of each input before starting the work.

## Steps

1. Confirm that the prerequisites are complete and the source revision is available.
2. Match nine queue files, ten research files and 21 administration files by digest and size. Keep 141 missing queue files distinct from the supplementary evidence.
3. Run the check from the project root with `python3 tools/albania-audit.py`.

## Rules of this order

Keep the raw files outside Git. Stop on missing sources, unresolved rights, a changed digest or an unsupported public claim. Never substitute a lead for a source.

## Done when

Record 40 matches and list all missing queue numbers. Include the command output and the exact revision in the review record.

## Hand back

Record the result in docs/work-orders/STATE.md with the counts, unresolved questions, matching revision and review link.
