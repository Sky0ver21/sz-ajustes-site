const fs=require('fs');let s=fs.readFileSync('build-site.js','utf8');
const gen = String.raw`
// ---------- PDF simples (só fotos novas e seções novas)
(function () {
  const im = (c, big) => c ? '<img src="../' + (big ? 'fotos/' + file(c) : 'mini/' + c + '.jpg') + '" alt="">' : '';
  const cap = (c, t) => '<figcaption>' + (t ? '<b>' + esc(t) + '</b> ' : '') + (c ? '<span>' + c + ' · ' + esc(P[c][0]) + '</span>' : '') + '</figcaption>';
  function body(c) {
    const a = c.after; let h = '';
    if (a.type === 'process') {
      h += '<div class="pm"><div class="pt"><h4>' + esc(a.titulo) + '</h4><p>' + esc(a.texto) + '</p></div><div class="pf">' + im(a.fotos[0], true) + '</div></div>';
      h += '<div class="lb">Fotos do bloco, na ordem em que entram (trocam sozinhas a cada 4 s)</div><div class="g' + a.fotos.length + '">' + a.fotos.map((f, i) => '<figure>' + im(f) + cap(f, (i + 1) + ' ·') + '</figure>').join('') + '</div>';
    } else if (a.type === 'accordion') {
      h += '<div class="lb">Fotos dos cards</div><div class="g3">' + a.itens.map(([t, f]) => '<figure>' + (f ? im(f) : '<div class="keep">mantém a imagem atual</div>') + cap(f, t) + '</figure>').join('') + '</div>';
    } else if (a.type === 'faq') {
      h += '<div class="lb">Perguntas e respostas abertas, sem clicar</div><div class="faq">' + a.itens.map(([q, r]) => '<div><h5>' + esc(q) + '</h5><p>' + esc(r) + '</p></div>').join('') + '</div>';
    } else if (a.type === 'pair') {
      h += '<div class="lb">Fotos novas</div><div class="g2">' + a.itens.map(([t, f, k]) => '<figure>' + im(f) + cap(f, t + (k ? ' (' + k + ')' : '')) + '</figure>').join('') + '</div>';
    } else if (a.type === 'cards4') {
      h += '<div class="lb">Cards (proporção 758/450)</div><div class="g4">' + a.itens.map(([t, f]) => '<figure>' + im(f) + cap(f, t) + '</figure>').join('') + '</div>';
    } else if (a.type === 'single') {
      h += '<div class="band" style="height:62mm"><img src="../fotos/' + file(a.foto) + '" style="object-position:' + a.pos + '"></div><p class="cp">' + a.foto + ' · ' + esc(P[a.foto][0]) + ' · cover, posição ' + a.pos + '</p>';
    } else if (a.type === 'file') {
      h += '<div class="lb">Arquivo novo, já montado</div><div class="band" style="height:auto"><img src="../' + a.src + '" style="height:auto"></div><p class="cp">' + esc(a.caption) + '</p>';
    }
    if (c.extras) h += '<div class="lb">Outras fotos desta página</div><div class="gx">' + c.extras.map(([l, f, alt]) => '<figure>' + im(f) + '<figcaption><b>' + esc(l) + '</b> <span>' + f + (alt ? ' · ' + esc(alt) : '') + '</span></figcaption></figure>').join('') + '</div>';
    return h;
  }
  const pages = ordered.map(c => '<section class="pg"><div class="hd"><span class="nm">' + c.n + '</span><div><h2>' + esc(c.page) + '</h2><p>' + esc(c.title) + '</p></div></div>' + body(c) + '<div class="ft"><span>Santos &amp; Zanon · ajustes do novo site</span><span>' + c.n + '</span></div></section>').join('\n');
  const css = '@font-face{font-family:"Zen Dots";src:url(../fonts/ZenDots-Regular.ttf)}@font-face{font-family:"Share Tech";src:url(../fonts/ShareTech-Regular.ttf)}' +
  '@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font:11pt/1.4 "Share Tech",sans-serif;color:#032C5F}' +
  '.pg{width:210mm;height:297mm;padding:14mm;position:relative;overflow:hidden;page-break-after:always;background:#fff}.pg:last-child{page-break-after:auto}' +
  'h1,h2,h4,h5{font-family:"Zen Dots";font-weight:400;margin:0;line-height:1.2}' +
  '.cover{background:#032C5F;color:#fff;display:flex;flex-direction:column;justify-content:space-between}.cover img.logo{height:11mm;align-self:flex-start}.cover h1{font-size:30pt;max-width:150mm}.cover p{color:#C9D9F0;font-size:13pt;max-width:140mm;margin:6mm 0 0}.cover .k{display:flex;gap:6mm;margin-top:10mm}.cover .k div{border:1px solid #ffffff55;border-radius:3mm;padding:3mm 5mm}.cover .k b{display:block;font:400 20pt "Zen Dots"}' +
  '.hd{display:flex;gap:5mm;align-items:center;margin-bottom:6mm;border-bottom:2px solid #0059C8;padding-bottom:4mm}.nm{background:#0059C8;color:#fff;border-radius:2.5mm;padding:1.5mm 3.5mm;font:400 14pt "Zen Dots"}.hd h2{font-size:16pt}.hd p{margin:1.5mm 0 0;font-size:12pt;color:#0059C8}' +
  '.lb{font-size:8.5pt;text-transform:uppercase;letter-spacing:.07em;color:#0059C8;margin:6mm 0 2mm}' +
  'figure{margin:0}figure img{width:100%;display:block;border-radius:2mm;object-fit:cover}figcaption{font-size:8.5pt;line-height:1.25;margin-top:1mm}figcaption span{color:#0059C8}' +
  '.g2{display:grid;grid-template-columns:1fr 1fr;gap:4mm}.g2 img{aspect-ratio:16/10}.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm}.g3 img{aspect-ratio:4/3}.g4{display:grid;grid-template-columns:repeat(2,1fr);gap:4mm}.g4 img{aspect-ratio:758/450}' +
  '.g5{display:grid;grid-template-columns:repeat(5,1fr);gap:2.5mm}.g5 img{aspect-ratio:3/4}.g6{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm}.g6 img{aspect-ratio:4/3}' +
  '.gx{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm}.gx img{aspect-ratio:4/3}.gx figcaption{font-size:7.5pt}' +
  '.keep{aspect-ratio:4/3;border:1px dashed #0059C8;border-radius:2mm;display:flex;align-items:center;justify-content:center;font-size:9pt;color:#0059C8}' +
  '.pm{display:grid;grid-template-columns:5fr 6fr;border-radius:4mm;overflow:hidden;background:#0059C8;color:#fff;min-height:78mm}.pt{padding:7mm;display:flex;flex-direction:column;justify-content:center;gap:3mm}.pt h4{font-size:11.5pt;line-height:1.3}.pt p{margin:0;font-size:8.5pt;line-height:1.5}.pf{background:#032C5F}.pf img{width:100%;height:100%;object-fit:cover;display:block}' +
  '.band{border-radius:3mm;overflow:hidden}.band img{width:100%;height:100%;object-fit:cover;display:block}.cp{font-size:8.5pt;color:#0059C8;margin:1.5mm 0 0}' +
  '.faq{columns:2;column-gap:7mm}.faq div{break-inside:avoid;border-top:1px solid #C9D9F0;padding:2.5mm 0}.faq h5{font-size:8.5pt;line-height:1.35;margin-bottom:1.2mm}.faq p{margin:0;font-size:8.5pt;line-height:1.4}' +
  '.ft{position:absolute;left:14mm;right:14mm;bottom:8mm;display:flex;justify-content:space-between;font-size:8pt;color:#0059C8;border-top:1px solid #C9D9F0;padding-top:2mm}';
  const nFotos = Object.keys(P).length;
  const cover = '<section class="pg cover"><img class="logo" src="../logo.svg"><div><h1>Fotos e seções novas do site</h1><p>Só o que vai mudar: as fotos novas, onde cada uma entra e os blocos novos já montados. Uma seção por página.</p><div class="k"><div><b>' + ordered.length + '</b>seções</div><div><b>' + used.size + '</b>fotos em uso</div><div><b>5</b>blocos de processo</div></div></div><p style="font-size:10pt">Material de direção de arte · Marketing Santos &amp; Zanon · 07/12/2026<br>Versão interativa, com HTML pronto e ZIPs: sky0ver21.github.io/sz-ajustes-site</p></section>';
  fs.mkdirSync(path.join(S, 'pdf'), { recursive: true });
  fs.writeFileSync(path.join(S, 'pdf', 'relatorio.html'), '<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Fotos e seções novas do site · Santos & Zanon</title><style>' + css + '</style></head><body>' + cover + pages + '</body></html>', 'utf8');
})();
`;
s=s.replace("console.log('cards'", ()=>gen+"\nconsole.log('cards'");
s=s.replace('<a class="btn" style="margin-left:8px" href="zips/todos-os-htmls.zip"', ()=>'<a class="btn" style="margin-left:8px" href="Ajustes_Site_SZ.pdf" download>⬇ Baixar PDF (só fotos e seções novas)</a>\n<a class="btn" style="margin-left:8px" href="zips/todos-os-htmls.zip"');
fs.writeFileSync('build-site.js',s);
