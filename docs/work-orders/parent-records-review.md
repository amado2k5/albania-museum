# Albania · L-03 parent export

The review starts at `161f2b78de429d6af253a9e5099a4ab664982bfd`. The parent export is `dd36d8908e15967c3c6641aad2968990a322bd81`, dated 26 December 2026. The engine read 37,190 rows in its supported classes. The country filter uses the verified gazetteer, the 2021 reference outline and country statements in the compact Wikidata index. Only published records with English labels can enter the import.

Each copy retains the parent identifier and source link. The country page shows the connection to Albania, credits islam.museum contributors and links to CC BY-SA 4.0 for attributed text. The parent’s structured facts are CC0. See the [licence at the pinned revision](https://github.com/amado2k5/islam-museum/blob/dd36d8908e15967c3c6641aad2968990a322bd81/LICENSE-CONTENT.md).

## Vlorë

The parent’s [Vlora record](https://github.com/amado2k5/islam-museum/blob/dd36d8908e15967c3c6641aad2968990a322bd81/data/place/vlora.yaml) identifies the city at 40.466° N, 19.4914° E as Vlora, Awlonya and Valona. The [GeoNames entry](https://www.geonames.org/3183719/vlore.html) for the existing county seat `place/vlore` gives 40.4696° N, 19.48379° E. The two points are about 760 metres apart. The [municipal plan, section 1.1](https://vlora.gov.al/wp-content/uploads/2022/05/PVMIM-Vlore-11.05.2022-4Deputy-Mayor-and-MIM_compressed-1.pdf#page=22) distinguishes the city from the administrative unit.

The parent `place/vlora` has no Wikidata number for an automatic join. The only incoming relation in the export belongs to a draft. The review therefore excludes this duplicate through `leave_out` and keeps the existing seat record. No published relation to the duplicate is lost. Historical names remain in the attributed parent source.

## Inputs and verification

The 1 January 2027 research snapshot consists of 11 discovery queries and 554 entity batches. The offline audit matched all 565 source files to their digests. The 56 native parts contain 27,698 distinct entities, with 17,295 current country statements for Albania. The compact index includes all 100 priority settlements and all three archaeological sites. Its SHA-256 is `e9cee0a2b301e6dcf5a82beaca7467d7111e32e05fcbe3a649fb4abd580add6d`. The raw files, manifest and index remain on LaCie.


## Selection

The country filter identified 118 related rows. Of these, 78 were drafts and one lacked an English label. The remaining 39 comprised one duplicate place and 38 published people. The first preview selected all 38 people. Review held 24 of them, leaving 14 for the revised preview. Each of those 14 candidates has a specific birth, death or burial place in the frozen index. The parent records retain the qualifications in their sources. The review checked inherited flags and found no private-list matches among these candidates.

## Exclusions

| Parent ID | Exact English label | Reason |
|---|---|---|
| person/abd-al-aziz-uthmani | Abd al-Aziz (Ottoman) | The only link runs through the Ottoman Empire. Its 1417 occupation of Vlorë does not establish a specific Albanian connection for this ruler. |
| person/abd-al-hamid-i-uthmani | Abd al-Hamid I | The only link runs through the Ottoman Empire. Its 1417 occupation of Vlorë does not establish a specific Albanian connection for this ruler. |
| person/abd-al-hamid-ii-uthmani | Abd al-Hamid II | The only link runs through the Ottoman Empire. Its 1417 occupation of Vlorë does not establish a specific Albanian connection for this ruler. |
| person/abd-al-majid-i-uthmani | Abd al-Majid I | The only link runs through the Ottoman Empire. Its 1417 occupation of Vlorë does not establish a specific Albanian connection for this ruler. |
| person/abd-al-qadir-al-arnaut | 'Abd al-Qadir al-Arna'ut | The parent explicitly says the Albania residence link comes from a name and does not establish residence. |
| person/abdulmecid-ii | Abdülmecid II | The only link runs through the Ottoman Empire. Its 1417 occupation of Vlorë does not establish a specific Albanian connection for this ruler. |
| person/ahmed-iii-uthmani | Ahmed III | The only link runs through the Ottoman Empire. Its 1417 occupation of Vlorë does not establish a specific Albanian connection for this ruler. |
| person/atifete-jahjaga | Atifete Jahjaga | The parent says the Albania residence link comes from a nationality adjective. The biography identifies Gjakova and Kosovo. |
| person/edulji-dinshaw | Edulji Dinshaw | The only relevant edge is a death in the Mediterranean Sea. The parent death note locates it near Port Said, Egypt. |
| person/elvis-naci | Elvis Naçi | The parent identifies Tirana but the living-person policy for this study excludes living subjects. |
| person/essad-toptani | Essad Toptani | The Tirana link is supported. Hold the imported description pending review of a collective accusation and its attribution. |
| person/kemal-reis | Kemal Reis | The only relevant edge is a death in the Mediterranean Sea. The parent has no specific Albanian location. |
| person/mahmud-i-uthmani | Mahmud I | The only link runs through the Ottoman Empire. Its 1417 occupation of Vlorë does not establish a specific Albanian connection for this ruler. |
| person/mahmud-ii-uthmani | Mahmud II | The only link runs through the Ottoman Empire. Its 1417 occupation of Vlorë does not establish a specific Albanian connection for this ruler. |
| person/murad-iv-uthmani | Murad IV | The only link runs through the Ottoman Empire. Its 1417 occupation of Vlorë does not establish a specific Albanian connection for this ruler. |
| person/murad-v-uthmani | Murad V | The only link runs through the Ottoman Empire. Its 1417 occupation of Vlorë does not establish a specific Albanian connection for this ruler. |
| person/mustafa-i-uthmani | Mustafa I | The only link runs through the Ottoman Empire. Its 1417 occupation of Vlorë does not establish a specific Albanian connection for this ruler. |
| person/mustafa-ii-uthmani | Mustafa II | The only link runs through the Ottoman Empire. Its 1417 occupation of Vlorë does not establish a specific Albanian connection for this ruler. |
| person/mustafa-iii-uthmani | Mustafa III | The only link runs through the Ottoman Empire. Its 1417 occupation of Vlorë does not establish a specific Albanian connection for this ruler. |
| person/selim-iii-uthmani | Selim III | The only link runs through the Ottoman Empire. Its 1417 occupation of Vlorë does not establish a specific Albanian connection for this ruler. |
| person/sulayman-ii-uthmani | Suleiman II | The only link runs through the Ottoman Empire. Its 1417 occupation of Vlorë does not establish a specific Albanian connection for this ruler. |
| person/uthman-ii-uthmani | Osman II | The only link runs through the Ottoman Empire. Its 1417 occupation of Vlorë does not establish a specific Albanian connection for this ruler. |
| person/uthman-iii-uthmani | Osman III | The only link runs through the Ottoman Empire. Its 1417 occupation of Vlorë does not establish a specific Albanian connection for this ruler. |
| person/yahya-bey-dukagjini | Yahya bey Dukagjini | The parent records a disputed birthplace. The engine held the description and the place claim needs a separate review. |
| place/vlora | Vlora (Awlonya, Valona) | The existing county seat place/vlore covers this city. No published record in the pinned export links to place/vlora. |

## Retained evidence

The cited P19, P20 and P119 statements are from the frozen Wikidata files. The parent identifier links to the original record. Each row has the relevant relationship and source IDs.

| Parent record | Exact English label | Local evidence | Parent relation and source | Review note |
|---|---|---|---|---|
| [person/avni-rustemi](https://islam.museum/en/person/avni-rustemi/) | Avni Rustemi | P19 Q18738 Libohovë and P20 Q19689 Tirana. The parent reports a shooting and death in Tirana. | lived_in → place/albania (source/wikipedia-avni-rustemi-en, source/wikipedia-avni-rustemi-sq, source/wikidata-avni-rustemi) | The parent describes political killings. Verify attribution and use restrained wording. |
| [person/bajram-curri](https://islam.museum/en/person/bajram-curri/) | Bajram Curri | P20 Q123615 Tropojë District. The parent death note specifies a cave near Dragobi. | died_in → place/tropoj-district (source/wikidata-bajram-curri) | Preserve the uncertainty of the location link and attribute the account of his death. |
| [person/hafiz-ali-korca](https://islam.museum/en/person/hafiz-ali-korca/) | Hafiz Ali Korça | P19 Q116341 Korçë and P20 Q46702 Kavajë. The parent gives both places in its notes. | born_in → place/kor (source/wikidata-hafiz-ali-korca); died_in → place/kavaj (source/wikidata-hafiz-ali-korca) | The account of internment needs careful attribution. |
| [person/hasan-prishtina](https://islam.museum/en/person/hasan-prishtina/) | Hasan Prishtina | P119 Q210197 Kukës. The parent identifies his service as prime minister of Albania in December 1921. | buried_in → place/kuk-s (source/wikidata-hasan-prishtina) | The burial link awaits a second source. The parent identifies Vushtrri as the birthplace and Thessaloniki as the place of death. |
| [person/haxhi-zeka](https://islam.museum/en/person/haxhi-zeka/) | Haxhi Zeka | P19 Q13047018 Tropojë is the preferred statement. The parent birth note specifies Shoshan in the Highlands of Gjakova. | born_in → place/albania (source/wikidata-haxhi-zeka) | Keep the stated uncertainty on the country-level tie. The account also concerns Peja and political violence. |
| [person/ismail-qemali](https://islam.museum/en/person/ismail-qemali/) | Ismail Qemali | P19 Q159610 Vlorë, supported by the parent birth note. | born_in → place/vlor (source/wikidata-ismail-qemali) | The parent gives variant birth and death dates. Retain the stated uncertainty. |
| [person/kara-ahmed-pasha](https://islam.museum/en/person/kara-ahmed-pasha/) | Kara Ahmed Pasha | P19 Q222 Albania. The parent identifies Albanian origin and links to place/albania. | born_in → place/albania (source/wikidata) | Country-level evidence only. Retain the parent uncertainty and avoid a more precise birthplace. |
| [person/luigj-gurakuqi](https://islam.museum/en/person/luigj-gurakuqi/) | Luigj Gurakuqi | P19 Q131638 Shkodër. The parent birth note and two related place identifiers support the link. | born_in → place/shkod-r (source/wikidata-luigj-gurakuqi); born_in → place/shkodra (source/wikipedia-luigj-gurakuqi-en, source/wikipedia-luigj-gurakuqi-sq) | The two parent place identifiers refer to the same city. The death was in Bari. |
| [person/lutfi-pasha](https://islam.museum/en/person/lutfi-pasha/) | Lutfi Pasha | P19 Q159610 Vlorë. The parent links to place/vlor. | born_in → place/vlor (source/wikidata) | The relation awaits a second source. Keep the stated uncertainty. |
| [person/naim-frasheri](https://islam.museum/en/person/naim-frasheri/) | Naim Frashëri | P19 Q1862745 Frashër. The parent birth note specifies the locality. | born_in → place/albania (source/wikipedia-naim-frasheri-en, source/wikipedia-naim-frasheri-sq, source/wikidata-naim-frasheri) | The parent country-level relation is supported by a more specific birth note. |
| [person/omer-nishani](https://islam.museum/en/person/omer-nishani/) | Omer Nishani | P19 Q173690 Gjirokastër and P20 Q19689 Tirana. The parent birth note names Gjirokastër. | born_in → place/gjirokast-r (source/wikidata-omer-nishani); died_in → place/tirana (source/wikidata-omer-nishani) | Separate the birth and death links from statements about political office. |
| [person/omer-vrioni-ii](https://islam.museum/en/person/omer-vrioni-ii/) | Omer Pasha Vrioni II | P19 Q170244 Berat. The parent birth note cites the Turkish account for the place. | born_in → place/berat (source/wikidata-omer-vrioni-ii) | The parent gives only the year and the birth link awaits a second source. |
| [person/sami-frasheri](https://islam.museum/en/person/sami-frasheri/) | Sami Frashëri | P19 Q1862745 Frashër. The parent birth note specifies the locality. | born_in → place/albania (source/wikipedia-sami-frasheri-en, source/tdv-semseddin-sami, source/wikidata-sami-frasheri) | The authorship of a manifesto is disputed. Keep the attribution explicit wherever that claim appears. |
| [person/sinan-pasha](https://islam.museum/en/person/sinan-pasha/) | Koca Sinan Pasha | P19 Q192123 Dibër District. The parent relation gives that exact identifier. | born_in → place/dib-r-district (source/wikidata) | The district is a former administrative unit. Preserve the uncertainty and avoid a modern county boundary inference. |


## Second reading

The 14-person preview reproduced two claims that need further review at the parent museum. Lutfi Pasha’s summary gives a death around 1562 while the date field gives around 1564. Hafiz Ali Korça’s summary claims priority for an Albanian critique of communism without a specific citation. Both records remain outside the import. The page now displays date remarks alongside the selected value. The final selection contains 12 people.

## Result

The final import preserved the original IDs for all 12 biographies and their 44 sources. The second pass removed the two held biographies and four sources that only they cited. The importer reported one unavailable birthplace relation and 30 links to identifiers awaiting a later import. The source review keeps those links open for future checking.

```text
priority-places: nothing new
im: lines: 0 new, 0 changed, 0 as before, 0 taken back, 0 not finished; records: 56 given, 0 written, 6 removed
```

All 43 engine source checks passed. The order checker returned 55 orders with zero faults. The private-list run found zero matches.
