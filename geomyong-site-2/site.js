{
const $ = id => document.getElementById(id);
const press = (box, b) => box.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
const m = $('menu'), n = $('nav');
m.onclick = () => m.setAttribute('aria-expanded', n.classList.toggle('open'));
if ($('hpick')) $('hpick').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  press($('hpick'), b); $('h-img').src = b.firstChild.src; $('h-img').alt = b.dataset.ko; $('h-url').href = b.dataset.url;
  $('h-cap').firstChild.textContent = b.dataset.en; $('h-cap').lastChild.textContent = ' ' + b.dataset.ko;
};
if ($('chips')) $('chips').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  press($('chips'), b);
  for (const c of $('cards').children) c.hidden = !(b.textContent === '전체' || c.dataset.c === '*' || c.dataset.c === b.textContent);
};
if ($('pics')) $('pics').onclick = e => { const b = e.target.closest('button'); if (b) { press($('pics'), b); $('big').src = b.firstChild.src; } };
if ($('zoom')) $('zoom').onclick = () => {
  const d = document.createElement('dialog'), i = new Image, x = document.createElement('button');
  d.className = 'zoom'; d.setAttribute('aria-label', $('big').alt); i.src = $('big').src; i.alt = $('big').alt; x.textContent = '닫기'; x.type = 'button'; x.className = 'btn';
  d.append(i, x); document.body.append(d); d.onclick = () => d.close(); d.onclose = () => d.remove(); d.showModal();
};
if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const o = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { x.target.classList.add('on'); o.unobserve(x.target); } }), { rootMargin: '0px 0px -40px' });
  for (const s of document.querySelectorAll('main section:not(.nums):not(.top)>.in')) if (s.getBoundingClientRect().top > innerHeight) { s.classList.add('fx'); o.observe(s); }
}
if ($('find')) $('find').oninput = () => {
  const q = $('find').value.trim().toLowerCase(); let s = 0;
  for (const r of $('t-eq').tBodies[0].rows) { r.hidden = !r.textContent.toLowerCase().includes(q); if (!r.hidden) s += +r.dataset.n; }
  $('sum').textContent = s ? (q ? '검색 결과 ' : '전체 ') + s + '대' : '검색 결과가 없습니다. 다른 단어로 찾아보세요.';
};
if ($('form')) {
  const f = $('form'), it = new URLSearchParams(location.search).get('item');
  if (it && [...$('item').options].some(o => o.value === it)) $('item').value = it;
  const pic = {"유니버셜 조인트":"../assets/p/p-001.webp","와이어 케이블 조인트":"../assets/p/p-002.webp","산업용 밸브 부품":"../assets/p/p-003-4.webp","커넥터 및 노즐":"../assets/p/p-004.webp","하우징":"../assets/p/p-005.webp","마운트 커넥터 하우징":"../assets/p/p-006.webp","알루미늄 정밀소재":"../assets/p/p-007.webp"}, mark = () => { const v = $('item').value, p = $('picked'); p.hidden = false; p.replaceChildren(); if (pic[v]) { const i = new Image; i.src = pic[v]; i.alt = ''; p.append(i); } const t = document.createElement('span'), b = document.createElement('b'); b.textContent = v; t.append('문의 제품', b); p.append(t); };
  if (it) mark(); $('item').onchange = mark;
  f.onsubmit = e => {
    e.preventDefault();
    const bad = [...f.elements].filter(x => x.willValidate && !x.checkValidity());
    for (const x of f.elements) x.setAttribute('aria-invalid', bad.includes(x));
    $('err').textContent = bad.length ? (bad[0].type === 'checkbox' ? '개인정보 수집 동의가 필요합니다.' : bad[0].name + (bad[0].value ? ' 형식을 확인해 주세요.' : ' 항목을 입력해 주세요.')) : '';
    if (bad.length) return bad[0].focus();
    const d = document.createElement('dl');
    const rows = [...new FormData(f)].filter(([k, v]) => k && typeof v === 'string' && v);
    if ($('file').files.length) rows.push(['도면·사진', [...$('file').files].map(x => x.name).join(', ')]);
    for (const [k, v] of rows) { const r = document.createElement('div'), a = document.createElement('dt'), b = document.createElement('dd'); a.textContent = k; b.textContent = v; r.append(a, b); d.append(r); }
    $('recap').replaceChildren(d); f.hidden = true; f.style.display = 'none'; $('done').hidden = false; $('done').focus();
  };
  $('again').onclick = () => { $('done').hidden = true; f.hidden = false; f.style.display = ''; };
}
}
