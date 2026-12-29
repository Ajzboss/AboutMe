// Writes index.html: the template plus a plain resume made from content.js.
const fs = require('fs'), path = require('path'), at = f => path.join(__dirname, f), { ME, SECTIONS } = require('./content.js');
const stamp = f => require('crypto').createHash('md5').update(fs.readFileSync(at(f))).digest('hex').slice(0, 8);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'), ul = a => a?.length ? `<ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
const link = ([t, u]) => `<a href="${u}">${esc(t)}</a>`;
const item = (s, i) => s.id === 'skills' ? `<p><b>${esc(i.t)}:</b> ${esc(i.chips.join(', '))}</p>` : `<h3>${esc(i.t)}</h3>${i.d ? `<p>${esc(i.d)}</p>` : ''}${s.id !== 'experience' && i.n ? `<p>${esc(i.n)}, ${esc(i.l)}</p>` : ''}${i.p ? `<p>${esc(i.p)}</p>` : ''}${ul(i.b)}${s.id === 'about' ? ul(i.chips) : ''}${i.links ? `<p>${i.links.map(link).join(', ')}</p>` : ''}`;
const html = `<a class="back2" href="#menu">Back to the game version</a>
<header><img src="images/portrait.jpg" width="620" height="849" alt="Aryan Janolkar in a black jacket and beanie, in front of a blue door"><div><h1>${ME.name}</h1><p>${esc(ME.intro)}</p><p>${ME.links.map(link).join('<br>')}</p></div></header>
${SECTIONS.filter(s => !s.contact).map(s => `<section><h2>${s.t}</h2>\n${s.items.map(i => item(s, i)).join('\n')}</section>`).join('\n')}`;
fs.writeFileSync(at('index.html'), fs.readFileSync(at('template.html'), 'utf8').replace('<!--resume-->', () => html)
  .replace(/(href|src)="((?:content|phantom)\.(?:js|css))"/g, (m, a, f) => `${a}="${f}?v=${stamp(f)}"`));   // a new stamp after each edit, so phones pick it up right away
console.log('index.html updated');
