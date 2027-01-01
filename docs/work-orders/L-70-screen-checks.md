# L-70 · Screen checks

| | |
|---|---|
| Museum | Albania |
| Needs | L-10a, L-10b, L-10c, L-10d, L-10e, L-10f, L-10g, L-10h, L-10i, L-10j, L-10k, L-10l, L-10m, L-20a, L-20b, L-20c, L-20d, L-20e, L-20f, L-20g, L-20h, L-20i, L-20j, L-20k, L-20l, L-30, L-31, L-40, L-41, L-50, L-51, L-52, L-53, L-54, L-55, L-60, L-61, L-62, L-63, L-64 |
| May run beside | none |
| Model | Codex |
| Size | See the input counts and completion test below |
| Second reader | no |

## Goal

Run all browser tests in both themes. Check the keyboard path and the no-script route.

## Read

Read the Albanian study and its source register in docs/phase-a and the relevant editorial limits in docs/engineering/05-editorial-frames.md.

## Inputs

Use The built site and docs/phase-a/README.md. Record the exact revision and count of each input before starting the work.

## Steps

1. Confirm that the prerequisites are complete and the source revision is available.
2. Run all browser tests in both themes. Check the keyboard path and the no-script route.
3. Run the check from the project root with `node .engine/bin/museum.ts check:browser`.

## Rules of this order

Keep the raw files outside Git. Stop on missing sources, unresolved rights, a changed digest or an unsupported public claim. Never substitute a lead for a source.

## Done when

Test six required sizes in both themes, with and without scripts. Include the command output and the exact revision in the review record.

## Hand back

Record the result in docs/work-orders/STATE.md with the counts, unresolved questions, matching revision and review link.
