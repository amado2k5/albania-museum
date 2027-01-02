import { apiPage } from '#engine/site/kit/api-page.ts'
import { head } from '#engine/site/kit/head.ts'
import type { Museum } from '#engine/site/kit/museum.ts'
import { agesOfPlace, cites, sourceLine } from '#engine/site/kit/parts.ts'
import { recordView, type RecordView } from '#engine/site/kit/views.ts'
import { apiFileOf } from '#engine/site/lib/api-address.ts'
import { typefaceCredits } from '#engine/site/lib/assets.ts'
import { footLinks } from '#engine/site/lib/foot-links.ts'
import { guides } from '#engine/site/lib/guides.ts'
import { h, raw, type Raw } from '#engine/site/lib/html.ts'
import type { R } from '#engine/site/lib/store.ts'
import { rowAddress } from '#engine/site/lib/ways.ts'
import giving from './giving.json' with { type: 'json' }

const emblem = (size: number) => h`<img src="/emblem.svg" alt="" width="${size}" height="${size}">`
const brand = (size: number) => h`<a class="brand" href="/">${emblem(size)}Albania · The Place Index</a>`
const services = h`<a href="/about/">About</a><a href="/about/volunteer/">Volunteer</a>
  <a href="https://shop.islam.museum/">Shop</a><a href="/about/donate/">Donate</a>`
const explore = h`<a href="/place-index/place/">By place</a><a href="/city-histories/">City histories</a>
  <a href="/place-index/">Names in the record</a><a href="/search/">Look up a city</a>
  <a href="/map/">Map</a><a href="/place-index/object/">Clothing</a>`
const contact = h`<a href="mailto:albania@islam.museum">albania@islam.museum</a>`
const link = (r: R) => h`<a href="${r.url}">${r.label}</a>`
const links = (records: R[]) => h`<ul>${records.map(r => h`<li>${link(r)}</li>`)}</ul>`
const cityUrl = (r: R) => '/city-histories/' + r.slug + '/'
const indexUrl = (cls: string) => '/place-index/' + cls + '/'
const framed = ({ frame, quiet }: RecordView) => {
  if (!frame || !quiet) return ''
  return h`
    <section aria-labelledby="h-account">
      <h2 id="h-account">${frame.core.title}</h2>
      ${frame.core.text}
    </section>
    <section aria-labelledby="h-views">
      <h2 id="h-views">${frame.accounts.title}</h2>
      <p>${quiet.order}</p>
      ${frame.accounts.list.map(account => h`
        <section><h3>${account.label}</h3>${account.text}</section>`)}
    </section>
    ${frame.after ?? ''}
    ${frame.written}`
}
const wayOut = (quiet: RecordView['quiet']) => {
  if (!quiet) return ''
  const { wayOut: exit, verdict } = quiet
  return h`<p>${verdict}</p><p>${exit.text} <a href="${exit.href}">${exit.label}</a></p>`
}
const entry = (title: string, body: Raw) => h`<article class="entry-row"><h2>${title}</h2><div class="entry">${body}</div></article>`
const about = (title: string, body: Raw) => h`<h1>${title}</h1><div class="service">
  <div class="service-mark">${emblem(144)}</div><div class="entry">${body}</div></div>`

export default {
  styles: { sheet: ['tokens.css', 'index.css', 'fonts.css'] },
  firstFonts: ['Place Index Text', 'Manrope'],
  engineScripts: ['search-keys.js', 'theme.js'],
  themeColour: { dark: '#142746', light: '#E3ECD4' },
  classIndex: { person: indexUrl('person') },
  pages(ctx) {
    const records = [...ctx.store.byId.values()].filter(r => r.cls !== 'media')
    const ordered = records.slice().sort((a, b) => a.label.localeCompare(b.label, 'en') || a.id.localeCompare(b.id))
    const views = new Map(records.map(r => [r.url, recordView(ctx.store, r)]))
    const dateRows = (r: R, view: RecordView, withCitations: boolean) => {
      const parentDates = (r.x?.im as { dates?: Record<string, { note?: string }> } | undefined)?.dates
      return view.dates.map(date => {
        const note = parentDates?.[date.key === 'born' ? 'start' : 'end']?.note
        const conflict = note && /conflict|competing dates|the day is disputed/i.test(note)
        const remark = date.remark?.replace(/^AH [0-9]+; /, '')
        return h`<dt>${date.label}</dt><dd>${date.text}${date.hijri ? h` · ${date.hijri}` : ''}
          ${remark ? h` · ${remark}` : ''}${withCitations ? cites(date.note) : ''}
          ${conflict ? h`<p>Source note from islam.museum. ${note}</p>` : ''}</dd>`
      })
    }
    const classes = [...new Set(records.map(r => r.cls))].sort()
    const counties = ordered.filter(r => r.cls === 'place' && r.kind === 'county')
    const seatIds = new Set(counties.flatMap(r => (r.rel ?? []).filter(e => e[0] === 'seat_at').map(e => e[1])))
    const seats = ordered.filter(r => seatIds.has(r.id))
    const settlements = ordered.filter(r => r.cls === 'place' && r.kind === 'settlement' && !seatIds.has(r.id))
    const sites = ordered.filter(r => r.cls === 'place' && r.kind !== 'county' && r.kind !== 'settlement')
    const countyOf = (seat: R) => counties.find(r => r.x?.unit === seat.x?.unit)
    const pageHtml = (url: string, title: string, body: Raw) => {
      const view = views.get(url)
      const data = apiFileOf(url)
      const pageHead = head(ctx.museum, {
        url, title: view?.fullTitle ?? title, early: ['/assets/theme.js'], index: url !== '/404.html',
        ...(view ? { desc: view.description, jsonLd: view.jsonLd } : {})
      })
      return h`<!doctype html><html lang="en" dir="ltr"><head>${pageHead}</head><body>
        <a class="skip" href="#main">Skip to content</a>
        <header class="site-head">
          <div class="mast">${brand(44)}<button id="tone" type="button">Change theme</button></div>
          <details class="phone-menu"><summary>Menu</summary><nav aria-label="Phone menu">${brand(32)}${explore}${services}</nav></details>
          <nav class="wide-menu" aria-label="Explore">${explore}${services}</nav>
        </header>
        <main id="main" tabindex="-1"${view?.quiet ? raw(` data-tone="${view.quiet.tone}"`) : ''}>${body}${data ? h`<p><a href="${data}" type="application/json">Record data (JSON)</a></p>` : ''}${wayOut(view?.quiet)}</main>
        <footer class="site-foot">${emblem(32)}<nav aria-label="Reader services">${services}
          <a href="/about/method/">How the index was made</a><a href="/about/privacy/">Privacy</a>
          <a href="/about/licences/">Licences</a></nav><ul>${raw(footLinks())}</ul></footer>
        <script type="module" src="/assets/tone.js"></script>
      </body></html>`.s
    }
    const page = (url: string, title: string, body: Raw, family: string) => {
      ctx.page(url, pageHtml(url, title, body), { family })
    }
    ctx.notFound(pageHtml('/404.html', 'Page unavailable', h`<h1>Page unavailable</h1><a href="/place-index/place/">Return to the place list</a>`))
    page('/', 'The Place Index', h`<h1>The Place Index</h1>
      <p>Read the evidence for a place, a date or a garment.</p>
      ${entry('Apollonia', h`<p>Begin with the odeon and portico near Fier. Follow the city's later buildings, then compare the monuments of Butrint.</p>
        <a href="/place/apollonia/">Read the entry</a> · <a href="/place/butrint/">Compare with Butrint</a> · <a href="/place/durres-amphitheatre/">Visit the Durrës amphitheatre</a>`)}
      ${entry('Counties', h`<p>Follow a county to its seat. Compare the municipal lists and check the source of each name.</p>
        <a href="/place-index/place/">By place</a> · <a href="/map/">Map of county seats</a>`)}
      ${entry('Clothing', h`<p>The Metropolitan Museum of Art catalogues garments from Albania. Its entries name the country without identifying a town.</p>
        <a href="/place-index/object/">Read the entries</a>`)}
      <h2>Sources for each entry</h2><a href="/place-index/source/">Source index</a>
      <h2>Connected records</h2><a href="/place-connections/">A county and its seat</a>`, 'home')
    const classLinks = h`<nav aria-label="Classes">${classes.map(cls => h`<a href="${indexUrl(cls)}">${cls}</a>`)}</nav>`
    page('/place-index/', 'Names in the record', h`<h1>Names in the record</h1>${classLinks}${links(ordered)}`, 'index')
    for (const cls of classes) {
      const items = ordered.filter(r => r.cls === cls)
      if (cls === 'person') {
        const pages = new Map<string, R[]>()
        for (const person of ctx.store.byClass.get(cls) ?? []) {
          const url = rowAddress(ctx.store, person, indexUrl(cls))
          const group = pages.get(url) ?? []
          group.push(person)
          pages.set(url, group)
        }
        const letters = h`<nav aria-label="Names by initial">${[...pages.keys()].map(url =>
          h`<a href="${url}">${url.slice(indexUrl(cls).length, -1).toUpperCase()}</a>`)}</nav>`
        page(indexUrl(cls), 'People', h`<h1>People</h1>${classLinks}${letters}${links(items)}`, 'by-name')
        for (const [url, group] of pages) {
          const title = 'People · ' + url.slice(indexUrl(cls).length, -1).toUpperCase()
          page(url, title, h`<h1>${title}</h1>${letters}${group.map(person => {
            const view = views.get(person.url)!
            return h`<article><h2>${person.low ? person.label : link(person)}</h2>
              ${view.tie ? h`<p>${view.tie}</p>` : ''}${view.desc ? h`<p>${view.desc}</p>` : ''}
              ${view.dates.length ? h`<dl class="record-facts">${dateRows(person, view, false)}</dl>` : ''}
              ${!view.home && view.facts.length ? h`<dl class="record-facts">${view.facts.map(fact =>
                h`<dt>${fact.label}</dt><dd>${fact.parts.map(part => part.text)}</dd>`)}</dl>` : ''}
              ${!view.home && view.sources.length ? h`<p>Sources ${view.sources.map(source =>
                h`<a href="${source.url ?? source.href}">${source.label}</a> `)} </p>` : ''}
              ${view.home?.url ? h`<p><a href="${view.home.url}">islam.museum contributors</a> ·
                <a rel="license" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></p>` : ''}
            </article>`
          })}`, 'by-name')
        }
        continue
      }
      const body = cls === 'place'
        ? h`<h2>Counties</h2>${links(counties)}<h2>County seats</h2>${links(seats)}
          ${settlements.length ? h`<h2>Other settlements</h2>${links(settlements)}` : ''}
          ${sites.length ? h`<h2>Other places</h2>${links(sites)}` : ''}`
        : links(items)
      page(indexUrl(cls), 'Index · ' + cls, h`<h1>Index · ${cls}</h1>${classLinks}${body}`, 'by-name')
    }
    page('/city-histories/', 'City histories', h`<h1>City histories</h1>
      <p>Read the administrative record of a county seat and the evidence for its location.</p>
      <ul>${seats.map(r => h`<li><a href="${cityUrl(r)}">${r.label}</a></li>`)}</ul>
      <h2>Archaeological sites</h2>${links(sites.filter(r => r.kind === 'ancient-city' || r.kind === 'site'))}
      <h2>Administrative changes</h2>${links(ctx.records('period').filter(r => r.kind === 'chapter'))}
      <h2>Historical periods</h2>${links(ctx.records('period').filter(r => r.kind === 'period'))}`, 'city-index')
    for (const seat of seats) {
      const county = countyOf(seat)
      const text = h`<p>${link(seat)} is the seat of ${county ? link(county) : 'its county'}.</p>
        <p>Follow the place record for its coordinates and the county record for the municipal lists.</p>`
      const body = h`<h1>${seat.label}</h1>${entry('County seat', text)}
        <p><a href="/city-histories/">City histories</a></p>`
      ctx.page(cityUrl(seat), pageHtml(cityUrl(seat), seat.label + " · City history", body), {
        family: 'city', text: { title: seat.label, kind: 'city', parts: [{ id: '', heading: '', html: text.s }] }
      })
    }
    const points = seats.filter(r => r.geo)
    const position = (r: R, i: number) => h`<span class="seat-${r.slug}">${i + 1}</span>`
    page('/map/', 'Map of county seats', h`<h1>Map of county seats</h1>
      <p>North is up. Each point marks a seat. The map shows relative positions without county boundaries.</p>
      <div class="map" aria-hidden="true">${points.map(position)}</div>
      <p>Coordinates from <a href="https://www.geonames.org/">GeoNames</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
      <h2>County seats</h2><ol class="map-key">${points.map(r => h`<li>${link(r)}</li>`)}</ol>`, 'map')
    page('/place-connections/', 'A county and its seat', h`<h1>A county and its seat</h1>
      <p>Follow either record to its sources.</p>
      <ul>${seats.map(seat => {
        const county = countyOf(seat)
        return county ? h`<li>${link(county)} · ${link(seat)}</li>` : ''
      })}</ul>`, 'pair')
    page('/search/', 'Look up a city', h`<h1>Look up a city</h1>
      <form action="/search/" role="search"><label for="q">Search by place name</label>
        <div><input id="q" type="search" dir="auto" autocomplete="off"><button>Search</button></div></form>
      <p>Try <a href="/search/#q=Berat">Berat</a> or <a href="/search/#q=Durres">Durres</a>.</p>
      <div id="subjects">${guides(ctx.store).map(g => h`<h2>${g.title}</h2>
        <ol>${g.links.map(l => h`<li><a href="${l.url}">${l.label}</a></li>`)}</ol>`)}</div>
      <h2 id="find-status" data-fills="search" role="status" aria-atomic="true">All <span data-claim="records">${records.length}</span> records</h2>
      <a id="clear" hidden href="/search/">Clear</a>
      <ul id="results">${ordered.map(r => h`<li data-extra="${JSON.stringify([r.label, ...(r.names ?? []).map(n => n.t)])}">
        <small>${r.cls}</small> <a href="${r.url}" aria-label="${r.label}">${r.label}</a> <span dir="auto"></span></li>`)}</ul>
      <script type="module" src="/assets/place-search.js"></script>`, 'search')
    const apollonia = ctx.store.byId.get('place/apollonia')
    const butrint = ctx.store.byId.get('place/butrint')
    for (const r of records) {
      if (r.low) continue
      const view = views.get(r.url)!
      const related = ordered.filter(o => o.id !== r.id && (o.src?.some(s => s.id === r.id)
        || r.rel?.some(e => e[1] === o.id) || o.rel?.some(e => e[1] === r.id)))
      const facts = view.facts.map(fact => h`<dt>${fact.label}</dt><dd>${fact.parts.map(part =>
        h`${part.href ? h`<a href="${part.href}">${part.text}</a>` : part.text}${cites(part.note)}`)}</dd>`)
      const dates = dateRows(r, view, true)
      const comparison = r === apollonia ? butrint : r === butrint ? apollonia : undefined
      const summary = typeof r.x?.summary === 'string' ? r.x.summary : ''
      const body = h`<p>${view.kind}</p><h1>${r.label}</h1>
        ${view.kept ? h`<p>${view.kept}</p>` : ''}
        ${view.tie ? h`<p>${view.tie}</p>` : ''}
        ${view.desc ? h`<p>${view.desc}</p>` : ''}
        ${view.home?.parent && view.home.url && r.cls !== 'source' ? h`<p>
          <a href="${view.home.url}">islam.museum contributors</a> ·
          <a rel="license" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
        </p>` : ''}
        ${framed(view)}
        ${view.account ? h`<div id="h-account">${view.account}</div>` : summary ? h`<p id="h-account">${summary}</p>` : ''}
        ${r.names?.map(n => h`<p><bdi lang="${n.lang}" dir="auto">${n.t}</bdi></p>`)}
        ${dates.length || facts.length ? h`<dl class="record-facts">${dates}${facts}</dl>` : ''}
        ${view.position ? h`<p>${view.position.text}${cites(view.position.note)} · <a href="/map/">Map</a></p>` : ''}
        ${r.kind === 'county' ? h`<h2>Administrative history</h2>${agesOfPlace(ctx.store, view.lines)}` : ''}
        ${seatIds.has(r.id) ? h`<p><a href="${cityUrl(r)}">City history</a></p>` : ''}
        ${r.cls === 'source' && r.page ? h`<p><a href="${r.page}">Read the source</a></p>` : ''}
        ${r.cls === 'source' && typeof r.x?.terms === 'string' ? h`<p>${r.x.terms}</p>` : ''}
        ${comparison ? h`<p>Compare this site with ${link(comparison)}.</p>` : ''}
        ${related.length ? h`<h2>Related records</h2>${links(related)}` : ''}
        ${view.sources.length ? h`<h2>Sources</h2><ol class="references">${view.sources.map(sourceLine)}</ol>` : ''}
        <p><a href="${indexUrl(r.cls)}">Index · ${r.cls}</a> · <a href="/place-index/place/">Return to the place list</a></p>`
      page(r.url, r.label, body, r.cls === 'period' ? 'age' : 'record')
    }
    page('/about/', 'About The Place Index', about('About The Place Index', h`
      <p>Read about the counties and seats of Albania. The clothing entries show how the Metropolitan Museum of Art describes garments from Albania.</p>
      <p>AI agents built this museum. No human historian has reviewed the texts.</p>
      <h2>Contact</h2><p>For questions, comments, concerns, outreach or volunteering, write to ${contact}.</p>
      <p>When you write, the recipient receives your email address and the information in your message.</p>`), 'about')
    page('/about/volunteer/', 'Volunteer', about('Volunteer', h`
      <p>Can you identify an excavation report on Apollonia or a published account of the bishopric at Butrint? We also need catalogue records that link a garment to a town in Albania.</p>
      <h2>Send a source</h2><p>Write to ${contact}. Include the title, author, publication date and the page or catalogue entry that supports the claim. If you know the terms for reuse, include the licence link.</p>
      <p>Volunteers are unpaid. The parent museum describes its <a href="https://islam.museum/en/volunteer/">volunteer work</a>.</p>`), 'about')
    page('/about/donate/', 'Donate', about('Donate', h`
      <p>The founder pays the costs of the museum. A gift through any of these services supports the entire islam.museum family, including Albania. The parent museum publishes its <a href="https://islam.museum/en/support/">costs</a>.</p>
      <h2>Ways to give</h2><ul class="giving">${giving.map(([name, url]) => h`<li><a href="${url}">${name}</a></li>`)}</ul>
      <p>The service you choose handles the payment. The museum never sees your card details. A gift buys neither access nor a say in what the museum publishes.</p>`), 'about')
    page('/about/method/', 'How the index was made', h`<h1>How the index was made</h1>
      <p>AI agents built this museum. No human historian has reviewed its texts. Each record links to its sources. Read the date of a municipal list separately from the date a change takes effect.</p>
      <p>The map marks the county seats. Other place records give their own reference points. The clothing records give a country of origin without a town.</p>`, 'method')
    page('/about/privacy/', 'Privacy', h`<h1>Privacy</h1>
      <p>Search runs in your browser. Your theme choice stays in local storage. The host adds /.webmcp/bridge.js to each page. It lets compatible browsers find the museum’s tools.</p>
      <p>A message to ${contact} sends your address and the information you write. If you donate, the payment service handles your details.</p>`, 'about')
    page('/about/licences/', 'Licences', h`<h1>Licences</h1>
      <p>Read the <a href="/place-index/source/">source records</a> for their terms. The museum retains rights to its original text and artwork.</p>
      <h2>Typefaces</h2><ul>${typefaceCredits().map(f => h`<li>${f.family} · Cut from ${f.cutFrom} · ${f.copyright}
        ${f.licence ? h`<a href="${f.licence}">Licence</a>` : ''}</li>`)}</ul>`, 'about')
    const api = apiPage(ctx.store)
    page('/about/api/', api.title, h`<h1>${api.title}</h1>${api.body}`, 'about')
  }
} satisfies Museum
