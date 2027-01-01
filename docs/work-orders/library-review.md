# Albania · L-08 library register

The two title pages and 211 printed page numbers were checked against the saved PDFs. The manifest lists ten research files. All matched their recorded lengths and digests. The paper and the dissertation are used for citation only. Their excerpts have different editorial histories.

| Document | PDF leaves | SHA-256 |
|---|---:|---|
| [La legislazione albanese in materia religiosa. Fra passato e presente.](https://www.vatrarberesh.it/biblioteca/ebooks/lalegislazione.pdf) | 202 | e1e8f37c13755f3209db053d8373cc8e4601e9a40de3b9a6c494dcacbef89048 |
| [Model testi i Maturës Shtetërore 2024. Lënda: Histori](https://qsha.gov.al/wp-content/uploads/2024/06/Histori_Model-testi_MSH-2024.pdf) | 9 | 735e9ae35d9459d3d826f8d206f93250270801716ddfd1e181959c54267c5d70 |

## Title pages and numbering

- **Dorentina Merkuri**, *La legislazione albanese in materia religiosa. Fra passato e presente.* University of Macerata, doctoral cycle XXIII. The title page is PDF leaf 1, printed 0. The 202 leaves carry printed numbers 0–201. The page gives no publication year. The PDF metadata names a different author, so use the title-page attribution and leave the year open. The appendix gives Italian renderings of legal extracts. [Title page](https://www.vatrarberesh.it/biblioteca/ebooks/lalegislazione.pdf#page=1)
- **Qendra e Shërbimeve Arsimore**, *Model testi i Maturës Shtetërore 2024. Lënda: Histori*. Title page 1, PDF leaf 1. The nine printed numbers are 1–9. This is a model examination containing extracts. The page carries © QSHA. [Title page](https://qsha.gov.al/wp-content/uploads/2024/06/Histori_Model-testi_MSH-2024.pdf#page=1)

## Citation register

| Document | Printed page | PDF leaf | Evidence |
|---|---:|---:|---|
| Merkuri, appendix item 1 | 127 | 128 | Constitutional extract headed 1946/50, Article 18 on religion. |
| Merkuri, appendix item 3 | 141–142 | 142–143 | Decree 4337 of 13 November 1967. Article 1 repeals Decree 743, as amended by 3660, and the four statute approvals. Article 2 provides immediate effect. |
| Merkuri, appendix item 6 | 145 | 146 | Constitution, Law 5506 of 28 December 1976. |
| Merkuri, appendix item 6 | 151 | 152 | Article 37, state recognition of religion and atheist propaganda. |
| Merkuri, appendix item 6 | 152 | 153 | Article 55, organisations and activity. The next item is the penal code, which also has an Article 55. |
| QSHA, question 32, document 1 | 8 | 8 | 1946 Constitution, Article 16. |
| QSHA, question 32, document 2 | 8 | 8 | 1976 Constitution, Article 37. |

The QSHA extract labels religious freedom Article 16 of the 1946 Constitution. The Italian extract headed 1946/50 places comparable language in Article 18. Its Article 16 concerns electoral rights. Keep the two labels attached to their respective editions. The page index records each printed footer beside the corresponding one-based PDF leaf. No numbers were inferred from a constant offset. For the 1967 repeal, cite both leaves. Use the PDF leaf for the link, and show the printed page in the note. QSHA supplies no Article 55 excerpt. The separate religion review records inconsistent reprints of Article 55 paragraph 2. Hold precise wording and any claim about the scope of that paragraph until the original gazette is available. The original 1967 and 1976 gazette issues remain outstanding.

## Reuse and integration

Both manifest lines have class `unknown` and use `cite-only`. The two source records use the museum's `read-only` convention and link to the public PDF addresses. The schema additions are two entries for the existing `sources` array. They are draft additions for review, not an import. Keep the PDFs, the two local title-page images, the scratch index and raw evidence outside Git. Use only original factual summaries with precise locators. No transcription, facsimile, searchable text or quotation is authorised here.

The engine's library contract §§3.3, 3.4, 3.6 and 3.9 excludes unknown and read-only sources from its automatic library importer. Its scan title-page input accepts Internet Archive and ACO keys. These documents have neither. Do not invent a scan identifier, assert a books.sqlite index or mark a private translation as an official text. The title-pages gate tests only cited IA/ACO scans. A zero result there does not validate these two PDFs.

Starting revision `0995546b15e3a09a53773804e0472bd2c075ab53`. The library register uses the citation-only convention.

## Validation

The engine initially flagged both source lines for key order. Its canonical writer preserved every field and value. The queue repair in PR 19 restored UTF-8 before the final run.

Revision `58d348914fad0fe5ee618a70fb047c5ab8c05289` passed [GitHub validation](https://github.com/amado2k5/albania-museum/actions/runs/53175070936).

```text
node .engine/bin/museum.ts check
All 43 checks passed.
node .engine/bin/museum.ts build
246 pages, 782 files, 0.3 s
node .engine/bin/museum.ts check:built
All 21 checks passed.
```
