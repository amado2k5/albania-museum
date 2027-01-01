# Albanian county anchors

These records are a local research draft. [Country identity](country.json) and [county anchors](counties.json) are derived facts. The [source manifest](../manifests/administration.jsonl) lists each downloaded file, date, size, SHA-256 digest and rights basis. Keep the source files outside repositories.

## Country and seats

Wikidata identifies Albania as Q222, with the English label Albania, P297 AL, P298 ALB, P299 008 and P1566 783754. The GeoNames country entry agrees. [Wikidata](https://www.wikidata.org/wiki/Special:EntityData/Q222.json) [GeoNames](https://www.geonames.org/AL/administrative-division-albania.html)

Each county record uses the Albanian name from the law and the INSTAT classification. The county seat is the place in the law’s Qendra e qarkut column. Dibër’s seat is Peshkopi. The GeoNames city record supplies a point in longitude, latitude order. All twelve city records name the corresponding county identifier, and all points fall within the corresponding 2021 reference polygon. These are settlement points, not county centroids. GeoNames renders Tiranë as Tirana and Shkodër as Shkoder in the individual records. [GeoNames, CC BY 4.0](https://www.geonames.org/about.html)

INSTAT codes and ISO subdivision codes use different sequences. For example, Dibër is INSTAT 02 and ISO AL-09. Retain the namespace on each code.

## Two administrative lists

Law 100/2026, adopted on 9 October 2026 and promulgated by decree 580 on 31 October, specifies 12 counties and 46 municipalities. Article 3 keeps incumbent authorities within their previous jurisdictions under Law 115/2014 until the representative and executive bodies resulting from the 2027 local elections are constituted. The elections and subsequent authorities follow the 2026 division. Article 5 repeals Law 115/2014. Article 6 specifies entry into force 15 days after publication in the Official Gazette. The publication day was not confirmed, so do not calculate an effective date from adoption or promulgation. [Law 100/2026, PDF pp. 1–2](https://www.qbz.gov.al/pdf/491983b5a5b7102b5739d8a0a141cbc3b2e3d5004eac9f8ea63d648de1ec4888.pdf#page=1)

The old list uses the county groupings in INSTAT classification 3488, with the renamed municipality Dimal replacing Ura Vajgurore as given in the 2023 yearbook. The yearbook’s Table II.2 lists 61 municipalities nationally. For the newer list, read the Bashkia column rather than the Qyteti column. The statutory annex gives each municipality, its centre, towns and administrative units. The file pages for the tables and county maps are included in each record. [INSTAT classification](https://www.instat.gov.al/en/documentation/classifications/version/?verId=3488) [INSTAT Regional Statistical Yearbook 2023, tables II.1–II.2, p. 26](https://instat.gov.al/media/12917/regional-statistical-yearbook-2023__.pdf#page=26)

## Boundaries

The official county map is on PDF p. 29, with the national municipal map on p. 30 and twelve county maps on pp. 31–42. Article 4 calls for technical delineation within six months of entry into force. These annex maps were read for reference. No republication clearance is assumed.

The open reference outlines in adm1.geojson are geoBoundaries gbOpen ADM1, boundary ID ALB-ADM1-10019604, representing 2021. Its metadata reports public-domain source geometry, with geoBoundaries and Wikipedia as sources. Prominently credit [geoBoundaries](https://www.geoboundaries.org/) on any page using this dataset. The quoted date distinguishes the represented year from the 2026 build date. The old outlines are suitable only for explicitly dated contextual use. They are not verified as the technical boundaries adopted under Law 100/2026. [geoBoundaries metadata](https://www.geoboundaries.org/api/current/gbOpen/ALB/ADM1/)

The 2026 annex is the statutory map reference. Before using a current vector map, check the implementing technical decision and the source’s reuse terms. Do not infer a new geometry from the earlier outlines. The ASIG geoportal returned a refusal on its crawler rules, so no scripted download from that host was attempted.
