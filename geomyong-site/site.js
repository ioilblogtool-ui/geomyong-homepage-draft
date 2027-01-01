{
const $ = id => document.getElementById(id);
const press = (box, b) => box.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
const m = $('menu'), n = $('nav');
m.onclick = () => m.setAttribute('aria-expanded', n.classList.toggle('open'));
if ($('thumbs')) $('thumbs').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const p = JSON.parse(b.dataset.p); press($('thumbs'), b);
  $('p-img').src = p.img; $('p-img').alt = p.ko; $('p-en').textContent = p.en; $('p-ko').textContent = p.ko;
  $('p-sum').textContent = p.sum; $('p-dl').innerHTML = p.dl; $('p-url').href = p.url;
};
if ($('chips')) $('chips').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  press($('chips'), b);
  for (const c of $('cards').children) c.hidden = !(b.textContent === '전체' || c.dataset.c === '*' || c.dataset.c === b.textContent);
};
if ($('pics')) $('pics').onclick = e => { const b = e.target.closest('button'); if (b) { press($('pics'), b); $('big').src = b.firstChild.src; } };
if ($('find')) $('find').oninput = () => {
  const q = $('find').value.trim().toLowerCase(); let s = 0;
  for (const r of $('t-eq').tBodies[0].rows) { r.hidden = !r.textContent.toLowerCase().includes(q); if (!r.hidden) s += +r.dataset.n; }
  $('sum').textContent = s ? (q ? '검색 결과 ' : '전체 ') + s + '대' : '검색 결과가 없습니다. 다른 단어로 찾아보세요.';
};
if ($('form')) {
  const f = $('form'), it = new URLSearchParams(location.search).get('item');
  if (it && [...$('item').options].some(o => o.value === it)) $('item').value = it;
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
