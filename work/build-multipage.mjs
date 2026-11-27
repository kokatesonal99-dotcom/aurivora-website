import fs from 'node:fs';
import path from 'node:path';

const out = path.resolve('outputs');
const template = fs.readFileSync(path.join(out, 'index.html'), 'utf8');
const imageManifest = fs.readFileSync(path.join(out, 'assets', 'aurivora-image-map.json'), 'utf8').trim();
const routes = {
  home: { title: 'Costume Rentals for Schools & Events | Aurivora', description: 'Costume rental enquiries for school annual functions, fancy dress, traditional Indian performances and dance events in Thane and Mumbai. Delivery is confirmed for selected cities.' },
  occasions: { title: 'School & College Event Costumes | Aurivora', description: 'Browse costume ideas for school annual functions, fancy dress, cultural days, dance performances and college festivals.', intro: ['Find a look for the day', 'From annual functions to college festivals, explore costume ideas by the occasion you are planning.'] },
  collections: { title: 'Costumes, Dancewear & Accessories | Aurivora', description: 'Browse traditional Indian costumes, dance costumes, character looks, jewellery and accessories for school and college performances.', intro: ['A wardrobe for every stage', 'Browse cultural heritage, dance, stories and finishing details. Add the items you would like to ask about to your selection.'] },
  institutions: { title: 'Bulk Costume Rental Enquiries | Aurivora', description: 'Plan bulk costume rental enquiries for school annual functions, college fests and cultural events. Availability and delivery in selected cities are confirmed individually.', intro: ['Plan an Event with Aurivora', 'Share your event, group size and categories. Availability and logistics are checked before a quotation is prepared.'] },
  about: { title: 'About Aurivora | Costume & Jewellery Rentals', description: 'Aurivora offers rental costumes, traditional jewellery and accessories from owned inventory and vendor partnerships for school and college events.', intro: ['Costumes for Every Occasion', 'Aurivora helps institutions and individuals explore rental costumes, traditional jewellery and performance accessories for events.'] },
  contact: { title: 'Contact Aurivora | Rental Enquiries', description: 'Contact Aurivora for costume, jewellery and bulk event rental enquiries. Based in Kopri, Thane West; delivery is available in selected cities.', intro: ['Talk with Aurivora', 'Share what you are planning and include any collections or accessories you have selected.'] }
};

function makePage(page) {
  let html = template.replace('<body data-page="home" data-root="0">', `<body data-page="${page}" data-root="${page === 'home' ? '0' : '1'}">`);
  html = html.replace(/window\.aurivoraImageMap=\{[\s\S]*?\};\/\* end aurivoraImageMap \*\//, `window.aurivoraImageMap=${imageManifest};/* end aurivoraImageMap */`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${routes[page].title}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${routes[page].description}">`);
  const escapeAttr = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
  const pageTitle = escapeAttr(routes[page].title);
  const pageDescription = escapeAttr(routes[page].description);
  const rawOrigin = String(process.env.AURIVORA_SITE_ORIGIN || '').trim();
  let publicOrigin = '';
  if (rawOrigin) {
    const candidate = new URL(rawOrigin);
    if (candidate.protocol !== 'https:' || candidate.pathname !== '/' || candidate.search || candidate.hash || candidate.username || candidate.password) throw new Error('AURIVORA_SITE_ORIGIN must be a confirmed HTTPS origin with no path, query, or credentials.');
    publicOrigin = candidate.origin;
  }
  const verification = String(process.env.AURIVORA_GSC_VERIFICATION || '').trim();
  const verificationMeta = verification ? `<meta name="google-site-verification" content="${escapeAttr(verification)}">` : '';
  const canonicalPath = page === 'home' ? '/' : `/${page}`;
  const pageUrl = publicOrigin ? publicOrigin + canonicalPath : '';
  const socialImage = publicOrigin ? `<meta property="og:image" content="${escapeAttr(publicOrigin + '/assets/aurivora-hero-ages.jpg')}">` : '';
  const socialMeta = `<meta property="og:type" content="website"><meta property="og:site_name" content="Aurivora"><meta property="og:title" content="${pageTitle}"><meta property="og:description" content="${pageDescription}">${socialImage}<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${pageTitle}"><meta name="twitter:description" content="${pageDescription}">`;
  const canonical = pageUrl ? `<link rel="canonical" href="${escapeAttr(pageUrl)}"><meta property="og:url" content="${escapeAttr(pageUrl)}">` : '';
  const orgSchema = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'Aurivora', email: ['hello@aurivora.co.in', 'help@aurivora.co.in'], telephone: '+918591744270' })}</script>`;
  html = html.replace(/<!-- AURIVORA_SEO_START -->[\s\S]*?<!-- AURIVORA_SEO_END -->/g, '');
  html = html.replace(/<meta property="og:type" content="website">[\s\S]*?<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '');
  html = html.replace('</head>', `<!-- AURIVORA_SEO_START -->${socialMeta}${canonical}${verificationMeta}${orgSchema}<!-- AURIVORA_SEO_END --></head>`);
  if (routes[page].intro) {
    const [title, copy] = routes[page].intro;
    const intro = `<section class="route-intro" data-pages="${page}"><div class="wrap"><div class="eyebrow">AURIVORA · ${page === 'institutions' ? 'EVENT PARTNERS' : page.toUpperCase()}</div><h1>${title}</h1><p>${copy}</p></div></section>`;
    html = html.replace('<main>', `<main>${intro}`);
  }
  if (page !== 'home') html = html.replaceAll('assets/', '../assets/');
  html = html.replace("['National Celebrations','Pride in every detail','0% 0%','Indian Heritage']", "['Independence Day','Pride in every detail','0% 0%','Indian Heritage'],['Republic Day','A celebration of shared heritage','50% 100%','Indian Heritage']");
  html = html.replace("let active=new URLSearchParams(location.search).get('filter')||'All Collections',selection=(()=>{try{return JSON.parse(sessionStorage.getItem('aurivora-selection')||localStorage.getItem('aurivora-selection')||'{}')}catch{return {}}})();", "let active=new URLSearchParams(location.search).get('filter')||'All Collections',selection=(()=>{let saved='';try{saved=sessionStorage.getItem('aurivora-selection')||''}catch{}if(!saved){try{saved=localStorage.getItem('aurivora-selection')||''}catch{}}try{return JSON.parse(saved||'{}')}catch{return {}}})();");
  html = html.replace("function save(){try{sessionStorage.setItem('aurivora-selection',JSON.stringify(selection));localStorage.setItem('aurivora-selection',JSON.stringify(selection))}catch{};", "function save(){try{sessionStorage.setItem('aurivora-selection',JSON.stringify(selection))}catch{}try{localStorage.setItem('aurivora-selection',JSON.stringify(selection))}catch{};");
  html = html.replace("const matches=products.filter(p=>active==='All Collections'||p.category===active||(active==='Costumes'&&p.type==='Costumes'));const list=document.body.dataset.page==='collections'?matches:document.body.dataset.page==='home'?matches.slice(0,8):[];", "const matches=products.filter(p=>active==='All Collections'||p.category===active||(active==='Costumes'&&p.type==='Costumes'));const featured=[25,0,33,34,11,36,29,38].map(i=>products[i]).filter(Boolean);const list=document.body.dataset.page==='collections'?matches:document.body.dataset.page==='home'?(active==='All Collections'?featured:matches.slice(0,8)):[];");
  html = html.replace("let matches=products.filter(p=>active==='All Collections'||p.category===active||(active==='Costumes'&&p.type==='Costumes'));let list=document.body.dataset.page==='collections'?matches:document.body.dataset.page==='home'?matches.slice(0,8):[];", "let matches=products.filter(p=>active==='All Collections'||p.category===active||(active==='Costumes'&&p.type==='Costumes'));let featured=[25,0,33,34,11,36,29,38].map(i=>products[i]).filter(Boolean);let list=document.body.dataset.page==='collections'?matches:document.body.dataset.page==='home'?(active==='All Collections'?featured:matches.slice(0,8)):[];");
  html = html.replaceAll('style="--pos:${p.pos};--img:${p.img}"', 'style="--pos:${p.pos};--img:${p.img};--sprite-size:${p.single?\'cover\':\'300% 300%\'}"');
  html = html.replace("style=\"--pos:'+p.pos+';--img:'+p.img+'\"", "style=\"--pos:'+p.pos+';--img:'+p.img+';--sprite-size:'+(p.single?'cover':'300% 300%')+'\"");
  if (!html.includes('Licensed performance photograph:')) html = html.replace('Illustrative collection examples, not an inventory claim. Availability and rental details are confirmed by the Aurivora team.', 'Illustrative collection examples, not an inventory claim. Availability and rental details are confirmed by the Aurivora team. Licensed performance photograph: <a href="https://www.pexels.com/photo/young-dancer-performing-traditional-indian-dance-30481580/" target="_blank" rel="noopener">Krishna Photography / Pexels</a>.');
  html = html.replace('</head>', `<style>@media(max-width:850px) and (min-width:641px){.links,.navright>.btn{display:none}.hamb{display:block}.mobile{position:absolute;top:72px;left:0;right:0;background:var(--ivory);padding:10px 20px;border-bottom:1px solid var(--line)}.mobile.open{display:grid}.mobile a{padding:10px;border-bottom:1px solid var(--line);font-size:9px;text-transform:uppercase}}@media(max-width:640px){.occasion-grid{grid-template-columns:minmax(0,1fr)}}html{overflow-x:clip}</style></head>`);
  return html;
}

for (const page of Object.keys(routes)) {
  const dir = page === 'home' ? out : path.join(out, page);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(page === 'home' ? path.join(out, 'index.html') : path.join(dir, 'index.html'), makePage(page), 'utf8');
}

console.log('Updated six Aurivora page routes.');

