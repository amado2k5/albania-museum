# L-54 · Sacred traditions

| | |
|---|---|
| Museum | Albania |
| Needs | L-30 |
| May run beside | none |
| Model | Codex |
| Size | See the input counts and completion test below |
| Second reader | yes |

## Goal

Attribute traditions about Mount Tomorr to the people who tell them. Separate devotional accounts from site descriptions.

## Read

Read the Albanian study and its source register in docs/phase-a and the relevant editorial limits in docs/engineering/05-editorial-frames.md.

## Inputs

Use Queue 84 and the dated pilgrimage sources. Record the exact revision and count of each input before starting the work.

## Steps

1. Confirm that the prerequisites are complete and the source revision is available.
2. Attribute traditions about Mount Tomorr to the people who tell them. Separate devotional accounts from site descriptions.
3. Run the check from the project root with `node .engine/bin/museum.ts check`.

## Rules of this order

Keep the raw files outside Git. Stop on missing sources, unresolved rights, a changed digest or an unsupported public claim. Never substitute a lead for a source.

## Done when

Check the narrator, place and source for every tradition. Include the command output and the exact revision in the review record.

## Hand back

Record the result in docs/work-orders/STATE.md with the counts, unresolved questions, matching revision and review link.
