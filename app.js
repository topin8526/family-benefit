{
const KEY = 'family-benefit-v1';
const REGIONS = ['부산', '대구', '제주', '경북', '경남', '전북', '전남', '광주', '충북', '충남', '인천', '서울', '강원', '전국'];
const COMPANY = ['서울', '경기', '인천', '강원', '대전', '세종', '충북', '충남', '광주', '전북', '전남', '부산', '대구', '울산', '경북', '경남', '제주'];
const CATS = [['play', '놀거리·체험'], ['stay', '숙박'], ['food', '외식·카페'], ['sport', '스포츠·레저'], ['show', '공연·전시'], ['med', '병원·검진'], ['shop', '쇼핑·특산품'], ['life', '생활·기타']];
// 현재 위치와 가장 가까운 시·군을 찾아 지역을 정한다. 좌표는 휴대폰 밖으로 나가지 않는다.
const PLACES = '서울 37.57 126.98|서울 37.50 127.04|서울 37.53 126.85|경기 37.27 127.01|경기 37.42 127.13|경기 37.24 127.18|경기 37.66 126.83|경기 37.74 127.05|경기 37.32 126.83|경기 36.99 127.11|경기 37.28 127.44|경기 37.90 127.20|경기 37.76 126.78|경기 37.49 127.49|경기 37.83 127.51|인천 37.46 126.71|인천 37.39 126.64|인천 37.49 126.49|인천 37.75 126.49|강원 37.88 127.73|강원 37.34 127.92|강원 37.75 128.88|강원 38.20 128.59|강원 37.18 128.47|강원 37.37 128.39|강원 37.16 128.99|강원 37.45 129.17|강원 38.15 127.31|강원 38.11 127.99|강원 37.70 127.89|대전 36.35 127.38|세종 36.48 127.29|충북 36.64 127.49|충북 36.99 127.93|충북 37.13 128.19|충북 36.98 128.37|충북 36.86 127.44|충북 36.94 127.69|충북 36.79 127.58|충북 36.82 127.79|충북 36.49 127.73|충북 36.31 127.57|충북 36.18 127.78|충남 36.82 127.15|충남 36.78 127.00|충남 36.78 126.45|충남 36.45 127.12|충남 36.33 126.61|충남 36.19 127.10|충남 36.60 126.66|충남 36.11 127.49|충남 36.89 126.63|충남 36.75 126.30|충남 36.08 126.69|전북 35.82 127.15|전북 35.97 126.74|전북 35.95 126.96|전북 35.57 126.86|전북 35.42 127.39|전북 35.80 126.88|전북 36.01 127.66|전북 35.44 126.70|전북 35.73 126.73|전북 35.65 127.52|전북 35.37 127.14|전북 35.79 127.43|광주 35.16 126.85|광주 35.14 126.79|전남 34.81 126.39|전남 34.76 127.66|전남 34.95 127.49|전남 35.02 126.71|전남 35.32 126.99|전남 34.57 126.60|전남 34.31 126.76|전남 34.61 127.28|전남 35.28 126.51|전남 35.20 127.46|전남 34.83 126.11|전남 34.68 126.91|전남 34.94 127.70|전남 34.49 126.26|부산 35.18 129.08|부산 35.16 129.16|부산 35.10 128.97|부산 35.24 129.22|대구 35.87 128.60|대구 35.77 128.43|대구 36.24 128.57|울산 35.54 129.31|울산 35.56 129.13|경북 36.02 129.34|경북 35.86 129.22|경북 36.57 128.73|경북 36.12 128.34|경북 36.14 128.11|경북 36.81 128.62|경북 36.41 128.16|경북 36.59 128.19|경북 35.65 128.73|경북 35.83 128.74|경북 35.97 128.94|경북 36.99 129.40|경북 36.41 129.37|경북 36.89 128.73|경북 37.48 130.90|경북 36.66 128.45|경북 36.43 129.06|경남 35.23 128.68|경남 35.18 128.11|경남 35.23 128.89|경남 34.85 128.43|경남 34.88 128.62|경남 35.34 129.04|경남 35.50 128.75|경남 34.84 127.89|경남 35.69 127.91|경남 35.07 127.75|경남 35.41 127.87|경남 35.54 128.49|경남 34.97 128.32|제주 33.50 126.53|제주 33.25 126.56|제주 33.41 126.27|제주 33.39 126.88'.split('|').map(s => { const [r, a, b] = s.split(' '); return [r, +a, +b]; });

const byKey = {};
for (const o of DATA) { o.k = o.n + '@' + o.r[0]; byKey[o.k] = o; }

const I = p => `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">${p}</svg>`;
const ICON = {
  down: I('<path d="M6 9l6 6 6-6"/>'), back: I('<path d="M15 5l-7 7 7 7"/>'), x: I('<path d="M6 6l12 12M18 6L6 18"/>'),
  find: I('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'), me: I('<circle cx="12" cy="8" r="3.8"/><path d="M4.500 20c.8-4 3.700-6 7.500-6s6.700 2 7.500 6"/>'),
  mark: I('<path d="M6.500 4h11v16.500L12 16.500l-5.500 4z"/>'), tag: I('<path d="M4 8h16v4a2 2 0 000 4v3H4v-3a2 2 0 000-4z"/><path d="M14 8v11" stroke-dasharray="2 2.500"/>'),
  cal: I('<path d="M4 6h16v14H4zM4 10.500h16M8.500 3.500v4M15.500 3.500v4"/>'), here: I('<circle cx="12" cy="12" r="6"/><path d="M12 2.500V6M12 18v3.500M2.500 12H6M18 12h3.500"/>'),
  pin: I('<path d="M12 21c4.500-4.700 6.500-8 6.500-11a6.500 6.500 0 10-13 0c0 3 2 6.300 6.500 11z"/><circle cx="12" cy="10" r="2.300"/>'), tel: I('<path d="M6 4h3l1.500 4.500L8.500 10a12 12 0 005.500 5.500l1.500-2L20 15v3a2 2 0 01-2 2A14 14 0 014 6a2 2 0 012-2z"/>')
};
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const $ = id => document.getElementById(id);

/* ---------- 저장 ---------- */
const blank = () => ({ co: '서울', size: '대기업', region: '제주', cat: 'all', saved: [], memo: {}, trips: [] });
function valid(d) {
  const b = blank();
  if (!d || typeof d !== 'object') return b;
  const day = s => /^\d{4}-\d\d-\d\d$/.test(s);
  return {
    co: COMPANY.includes(d.co) ? d.co : b.co,
    size: ['중소기업', '대기업', '공공기관'].includes(d.size) ? d.size : b.size,
    region: REGIONS.includes(d.region) ? d.region : b.region,
    cat: d.cat === 'all' || CATS.some(c => c[0] === d.cat) ? d.cat : 'all',
    saved: Array.isArray(d.saved) ? d.saved.filter(k => typeof k === 'string') : [],
    memo: d.memo && typeof d.memo === 'object' ? Object.fromEntries(Object.entries(d.memo).filter(e => typeof e[1] === 'string')) : {},
    trips: Array.isArray(d.trips) ? d.trips.filter(t => t && REGIONS.includes(t.region) && day(t.from) && day(t.to)).map(t => ({ id: String(t.id), region: t.region, from: t.from, to: t.to, items: Array.isArray(t.items) ? t.items.map(String) : [], used: Array.isArray(t.used) ? t.used.map(String) : [] })) : []
  };
}
let S;
try { S = valid(JSON.parse(localStorage.getItem(KEY))); } catch (e) { S = blank(); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch (e) { toast('휴대폰에 저장하지 못했습니다. 저장 공간을 확인하세요.'); return false; } }

/* ---------- 이용 자격 ---------- */
// yes: 지원지역에 회사 지역 포함, near: 대상에 '전국 기업' 표기, ask: 확인 필요, no: 대상이 다름
function status(o) {
  if (o.s && S.size !== '중소기업') return ['no', '중소기업 근로자 대상입니다'];
  if (o.l && o.l[0] !== S.co) return ['no', o.l[1] + ' 소재 기업 대상입니다'];
  if (o.l && o.l[1] !== S.co) return ['ask', '회사가 ' + o.l[1] + '에 있어야 합니다'];
  if (o.a.includes('전국')) return ['yes', '전국 인증기업 대상입니다'];
  if (o.a.includes(S.co)) return ['yes', '내 회사 지역(' + S.co + ')이 포함됩니다'];
  if (o.g) return ['near', '대상은 전국 기업인데, 지원지역에 ' + S.co + ' 표기가 없습니다'];
  return ['ask', '지원지역에 내 회사 지역(' + S.co + ')이 없습니다'];
}
const score = o => { const m = /(\d+)%/.exec(o.b); if (m) return +m[1]; if (/무료|전액|면제/.test(o.p)) return 100; return 1; };
const sorted = a => a.slice().sort((x, y) => score(y) - score(x) || x.i - y.i);

/* ---------- 날짜 ---------- */
const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => iso(new Date());
const fmt = s => { const d = day(s); return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일(${'일월화수목금토'[d.getDay()]})`; };
const left = s => Math.round((day(s) - day(today())) / 864e5);
const span = t => t.from === t.to ? fmt(t.from) : fmt(t.from) + ' ~ ' + fmt(t.to);
const dday = t => { const n = left(t.from); return n > 0 ? 'D-' + n : t.to >= today() ? '방문 중' : '다녀옴'; };

/* ---------- 네이버지도 ---------- */
const android = /Android/i.test(navigator.userAgent);
let framed = true; try { framed = window.top !== window; } catch (e) {}
function mapUrl(q) {
  const e = encodeURIComponent(q);
  if (android && !framed) return `intent://search?query=${e}&appname=${encodeURIComponent(location.origin + location.pathname)}#Intent;scheme=nmap;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=com.nhn.android.nmap;end`;
  return 'https://map.naver.com/p/search/' + e;
}

/* ---------- 화면 조각 ---------- */
const cls = b => b.length > 6 ? 's' : b.length > 4 ? 'm' : '';
const pct = o => `<span class="pct"><small>${esc(o.p)}</small><b class="${cls(o.b)}">${esc(o.b)}</b></span>`;
const markBtn = o => `<button class="ico mark" data-a="mark" data-i="${o.i}" aria-pressed="${S.saved.includes(o.k)}" aria-label="${esc(o.n)} 저장">${ICON.mark}</button>`;
const row = (o, r) => `<div class="row"><button data-a="open" data-i="${o.i}">${pct(o)}<span class="tx"><strong>${esc(o.n)}</strong><span>${esc(o.t)}</span><em>${r ? esc(o.r.join('·')) + ', ' : ''}${esc(o.w.replace('기업(관) 및 기업(관) 소속', '기업 소속'))}</em></span></button>${markBtn(o)}</div>`;
function groups(items, r) {
  const g = { yes: [], near: [], ask: [], no: [] };
  for (const o of sorted(items)) g[status(o)[0]].push(o);
  const sec = (k, t, w, p) => g[k].length ? `<section><div class="gt ${w}">${t} ${g[k].length}${p ? `<p>${p}</p>` : ''}</div>${g[k].map(o => row(o, r)).join('')}</section>` : '';
  return sec('yes', `${S.co} 기업 대상 포함`, '') + sec('near', "대상에 '전국 기업' 표기", '', `지원지역에는 ${S.co} 표기가 없어 전화 확인이 필요합니다.`) +
    sec('ask', '전화 확인 필요', 'w', `지원지역에 ${S.co} 표기가 없습니다. 방문 전 문의처에 확인하세요.`) +
    (g.no.length ? `<details ${g.yes.length + g.near.length + g.ask.length ? '' : 'open'}><summary>내 조건과 다른 혜택 ${g.no.length}</summary>${g.no.map(o => row(o, r)).join('')}</details>` : '');
}
const nav = v => `<nav class="nav">${[['home', 'tag', '혜택'], ['trips', 'cal', '방문 일정'], ['saved', 'mark', '저장']].map(([k, i, t]) => `<button data-a="tab" data-v="${k}" ${k === v ? 'aria-current="page"' : ''}>${ICON[i]}${t}</button>`).join('')}</nav>`;
const empty = (h, p) => `<div class="empty"><h2>${h}</h2><p>${p}</p></div>`;
const backBtn = `<button class="ico" data-a="back" aria-label="뒤로">${ICON.back}</button>`;
const inRegion = r => DATA.filter(o => o.r.includes(r));
const rname = r => r === '전국' ? '전국 공통' : r;

/* ---------- 화면 ---------- */
const V = {
  home() {
    const all = inRegion(S.region), n = c => all.filter(o => o.c.includes(c)).length;
    if (S.cat !== 'all' && !n(S.cat)) S.cat = 'all';
    const list = S.cat === 'all' ? all : all.filter(o => o.c.includes(S.cat));
    const chip = (k, t, c) => `<button data-a="cat" data-v="${k}" aria-pressed="${S.cat === k}">${t} ${c}</button>`;
    return `<header class="top"><button class="reg" data-a="region"><h1>${rname(S.region)}</h1>${ICON.down}<span>혜택 ${all.length}건</span></button><div style="display:flex"><button class="ico" data-a="go" data-v="search" aria-label="검색">${ICON.find}</button><button class="ico" data-a="go" data-v="me" aria-label="내 조건">${ICON.me}</button></div></header>
    <div class="chips">${chip('all', '전체', all.length)}${CATS.filter(c => n(c[0])).map(c => chip(c[0], c[1], n(c[0]))).join('')}</div><div class="list" id="scroll">${groups(list)}</div>${nav('home')}`;
  },
  detail(st) {
    const o = DATA[st.i - 1], [k, why] = status(o);
    const web = (o.t.match(/www\.[a-z0-9.-]+|https?:\/\/[^\s)]+/i) || [])[0];
    return `<header class="hero"><div>${backBtn}${markBtn(o)}</div><h1>${esc(o.n)}</h1><p><b class="${cls(o.b)}">${esc(o.b)}</b>${esc(o.p)}</p></header>
    <div class="body" id="scroll">${o.x ? `<p class="note">${esc(o.x)}</p>` : ''}<dl>
    <div><dt>혜택</dt><dd>${esc(o.t)}</dd></div>
    <div><dt>누구까지</dt><dd><strong>${esc(o.w)}</strong></dd></div>
    <div><dt>지원지역</dt><dd><strong class="${k === 'yes' ? 'ok' : 'wa'}">${esc(why)}</strong><small>${esc(o.a.join(', '))}</small></dd></div>
    <div><dt>문의</dt><dd><strong>${esc(o.tel || '번호 확인 필요')}</strong><small>${esc(o.d)}</small></dd></div>
    ${web ? `<div><dt>누리집</dt><dd><a class="ok" target="_blank" rel="noopener" href="${esc(/^http/i.test(web) ? web : 'https://' + web)}">${esc(web)}</a></dd></div>` : ''}</dl>
    <label class="l" for="memo">내 메모</label><textarea class="f" id="memo" data-k="${esc(o.k)}" placeholder="전화로 확인한 내용, 준비물 등">${esc(S.memo[o.k] || '')}</textarea>
    <p class="hint" style="margin-top:14px">원본에 이용 기한과 준비물이 없는 혜택이 많습니다. 방문 전 재직증명서가 필요한지 함께 확인하세요.</p></div>
    <div class="act"><button class="b t w" data-a="addto" data-i="${o.i}">방문 일정에 담기</button>${o.q ? `<a class="b" ${android && !framed ? '' : 'target="_blank" rel="noopener"'} href="${esc(mapUrl(o.q))}">${ICON.pin}네이버지도</a>` : '<span class="b off">지도 위치 없음</span>'}${o.tel ? `<a class="b p" href="tel:${esc(o.tel.replace(/[^\d]/g, ''))}">${ICON.tel}전화하기</a>` : '<span class="b off">전화번호 없음</span>'}</div>`;
  },
  trips() {
    const t = S.trips.slice().sort((a, b) => a.from < b.from ? -1 : 1), now = today();
    const card = (x, past) => `<article class="trip ${past ? 'past' : ''}"><header><h2>${rname(x.region)}</h2><b>${dday(x)}</b></header><p style="font-size:14px;line-height:21px;color:var(--mid);margin-bottom:10px">${span(x)}</p>
    ${x.items.map(k => byKey[k]).filter(Boolean).map(o => `<div class="it"><button data-a="open" data-i="${o.i}">${pct(o)}<span class="tx"><strong style="font-size:16px">${esc(o.n)}</strong><span>${esc(o.t)}</span></span></button><button class="use" data-a="use" data-t="${esc(x.id)}" data-i="${o.i}" aria-pressed="${x.used.includes(o.k)}">${x.used.includes(o.k) ? '사용함' : '사용 전'}</button></div>`).join('')}
    <footer><button data-a="see" data-v="${x.region}">${rname(x.region)} 혜택 ${inRegion(x.region).length}건 보기</button><button data-a="edit" data-t="${esc(x.id)}">수정</button></footer></article>`;
    const up = t.filter(x => x.to >= now), old = t.filter(x => x.to < now).reverse();
    return `<header class="top" style="padding-right:20px"><h1>방문 일정</h1><button class="b p" style="min-height:44px;border-radius:22px;padding:0 16px;font-size:15px" data-a="edit">일정 추가</button></header><div class="body" id="scroll" style="padding-top:8px">
    ${up.map(x => card(x)).join('') || (old.length ? '<p class="hint" style="padding:12px 0 20px">예정된 방문이 없습니다.</p>' : empty('아직 일정이 없습니다', '갈 지역과 날짜를 추가하고, 쓸 혜택을 미리 담아두세요.'))}
    ${old.length ? `<h2 style="font-size:16px;font-weight:600;margin:12px 0">다녀온 곳</h2>${old.map(x => card(x, 1)).join('')}` : ''}</div>${nav('trips')}`;
  },
  saved() {
    const a = S.saved.map(k => byKey[k]).filter(Boolean);
    return `<header class="top"><h1>저장</h1></header><div class="list" id="scroll">${a.length ? groups(a, 1) : empty('저장한 혜택이 없습니다', '목록에서 책갈피를 누르면 여기에 모입니다.')}</div>${nav('saved')}`;
  },
  search(st) {
    return `<header class="top" style="padding:12px 20px 12px 8px;gap:4px">${backBtn}<input class="f" id="q" type="search" enterkeyhint="search" autocomplete="off" aria-label="혜택 검색" placeholder="이름, 지역, 내용 검색" value="${esc(st.q || '')}"></header><div class="list" id="scroll">${results(st.q || '')}</div>`;
  },
  me() {
    const c = { yes: 0, near: 0, ask: 0, no: 0 }; for (const o of DATA) c[status(o)[0]]++;
    return `<header class="top" style="padding-left:8px;justify-content:flex-start">${backBtn}<h1 style="font-size:22px">내 조건</h1></header><div class="body" id="scroll">
    <label class="l" for="co" style="margin-top:8px">회사 소재지</label><select class="f" id="co">${COMPANY.map(x => `<option ${x === S.co ? 'selected' : ''}>${x}</option>`).join('')}</select>
    <p class="l">기업 구분</p><div class="seg">${['중소기업', '대기업', '공공기관'].map(x => `<button class="b" data-a="size" data-v="${x}" aria-pressed="${S.size === x}">${x}</button>`).join('')}</div>
    <p class="l" style="margin-top:26px">이 조건으로 본 ${DATA.length}건</p><div class="bar" aria-hidden="true"><i style="flex:${c.yes + c.near};background:var(--btn)"></i><i style="flex:${c.ask};background:#f0b849"></i><i style="flex:${c.no};background:var(--edge)"></i></div>
    <div class="cnt ok"><span>${S.co} 기업 대상 포함</span><b>${c.yes}</b></div><div class="cnt ok"><span>대상에 '전국 기업' 표기</span><b>${c.near}</b></div><div class="cnt wa"><span>전화 확인 필요</span><b>${c.ask}</b></div><div class="cnt" style="color:var(--sub)"><span>내 조건과 다름</span><b>${c.no}</b></div>
    <p class="l" style="margin-top:28px">내 기록 백업</p><p class="hint" style="margin-bottom:10px">저장, 메모, 일정은 이 휴대폰에만 있습니다. 앱 데이터를 지우거나 기기를 바꾸기 전에 복사해 두세요.</p>
    <div class="stack"><button class="b" data-a="copy">기록 복사하기</button><textarea class="f" id="paste" aria-label="복원할 기록" placeholder="복사해 둔 기록을 여기에 붙여넣기"></textarea><button class="b" data-a="restore">붙여넣은 기록으로 복원</button></div>
    <p class="hint" style="margin-top:24px">원본: 2026년도 가족친화 인센티브 목록(2026년 12월 23일 게시용). 분야 구분과 대표 할인율은 원본 내용을 바탕으로 정리했습니다.</p></div>`;
  }
};
function results(q) {
  const w = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!w.length) return empty('무엇을 찾으세요?', '예: 제주 카페, 휴양림, 건강검진');
  const cat = Object.fromEntries(CATS);
  const hit = DATA.filter(o => { const s = [o.n, o.t, o.d, o.r.join(' '), o.c.map(c => cat[c]).join(' ')].join(' ').toLowerCase(); return w.every(x => s.includes(x)); });
  return hit.length ? groups(hit, 1) : empty('검색 결과가 없습니다', '단어를 줄이거나 다른 이름으로 찾아보세요.');
}

/* ---------- 이동 ---------- */
let cur = { v: 'home' };
const pos = () => { const s = $('scroll'); return s ? s.scrollTop : 0; };
const keep = () => { cur.y = pos(); try { history.replaceState(cur, ''); } catch (e) {} };
function draw() {
  $('over').innerHTML = '';
  $('view').innerHTML = V[cur.v](cur);
  const s = $('scroll'); if (s) s.scrollTop = cur.y || 0;
  const on = document.querySelector('.chips [aria-pressed=true]');
  if (on) on.parentNode.scrollLeft = on.offsetLeft - on.parentNode.offsetLeft - 20;
}
function go(st) { keep(); cur = st; try { history.pushState(cur, ''); } catch (e) {} draw(); }
// 다른 탭에서 뒤로가기를 누르면 홈으로 돌아온다
let fresh = false;
function tab(v) {
  if (cur.v === 'home' && v !== 'home') return go({ v, p: 1 });
  if (v === 'home' && cur.p) { fresh = true; return history.back(); }
  cur = { v, p: cur.p }; try { history.replaceState(cur, ''); } catch (e) {} draw();
}
function sheet(html) {
  const was = !!cur.o;
  if (!was) { keep(); cur = { ...cur, o: 1 }; try { history.pushState(cur, ''); } catch (e) {} }
  $('over').innerHTML = `<div class="shade" data-a="shade"><div class="sheet" role="dialog" aria-modal="true">${html}</div></div>`;
}
// 시트를 닫고 난 뒤 할 일은 뒤로가기가 끝난 다음 실행한다
let after = null;
function close(fn) { after = fn || null; if (cur.o) history.back(); else if (fn) { after = null; fn(); } }
addEventListener('popstate', e => { cur = e.state && V[e.state.v] ? { ...e.state } : { v: 'home' }; delete cur.o; if (fresh) { fresh = false; cur.y = 0; } draw(); const f = after; after = null; if (f) f(); });
let tt; function toast(m) { $('toast').textContent = m; clearTimeout(tt); tt = setTimeout(() => $('toast').textContent = '', 2600); }
const sheetHead = t => `<header><h2>${t}</h2><button class="ico" data-a="close" aria-label="닫기">${ICON.x}</button></header>`;

function regionSheet() {
  const next = r => S.trips.filter(t => t.region === r && t.to >= today()).sort((a, b) => a.from < b.from ? -1 : 1)[0];
  sheet(sheetHead('어디로 가시나요?') + `<button class="b p" style="width:100%" data-a="here">${ICON.here}지금 있는 지역으로 찾기</button><div class="grid">${REGIONS.map(r => { const t = next(r); return `<button data-a="pick" data-v="${r}" aria-pressed="${r === S.region}"><strong>${rname(r)}</strong><span>${t ? '<b class="ok">' + dday(t) + '</b> ' : ''}${inRegion(r).length}건</span></button>`; }).join('')}</div><p class="hint">경기, 대전, 울산, 세종이 제공하는 혜택은 원본 목록에 없습니다.</p>`);
}
let form = null;
function tripSheet(t, region, item) {
  const d = today(); form = { id: t ? t.id : '', item };
  sheet(sheetHead(t ? '일정 수정' : '일정 추가') + `<label class="l" for="tr" style="margin-top:4px">지역</label><select class="f" id="tr">${REGIONS.filter(r => r !== '전국').map(r => `<option ${r === (t ? t.region : region) ? 'selected' : ''}>${r}</option>`).join('')}</select>
  <label class="l" for="tf">시작일</label><input class="f" id="tf" type="date" value="${t ? t.from : d}"><label class="l" for="te">종료일</label><input class="f" id="te" type="date" value="${t ? t.to : d}">
  <div class="stack" style="margin-top:20px"><button class="b p" data-a="savetrip">저장</button>${t ? '<button class="b" data-a="deltrip">이 일정 삭제</button>' : ''}</div>`);
}
function here() {
  if (!navigator.geolocation) return toast('이 기기에서는 위치를 확인할 수 없습니다.');
  toast('위치를 확인하고 있습니다.');
  navigator.geolocation.getCurrentPosition(p => {
    const { latitude: a, longitude: b } = p.coords, k = Math.cos(a * Math.PI / 180);
    const n = PLACES.map(x => [x[0], (x[1] - a) ** 2 + ((x[2] - b) * k) ** 2]).sort((x, y) => x[1] - y[1])[0];
    if (n[1] > 1) return toast('국내 지역을 찾지 못했습니다. 직접 골라주세요.');
    if (!REGIONS.includes(n[0])) return toast(`지금 계신 ${n[0]}에는 등록된 혜택이 없습니다. 가까운 지역을 골라주세요.`);
    pick(n[0]); toast(n[0] + ' 혜택입니다.');
  }, e => toast(e.code === 1 ? '위치 권한이 꺼져 있습니다. 지역을 직접 골라주세요.' : '위치를 찾지 못했습니다. 지역을 직접 골라주세요.'), { timeout: 10000, maximumAge: 300000 });
}
function pick(r) { S.region = r; save(); close(() => tab('home')); }

/* ---------- 동작 ---------- */
const A = {
  tab: d => tab(d.v), go: d => go({ v: d.v }), back: () => { if (history.state && history.length > 1) history.back(); else tab('home'); },
  open: d => go({ v: 'detail', i: +d.i }), region: regionSheet, here, close: () => close(),
  cat: d => { S.cat = d.v; save(); cur.y = 0; draw(); }, pick: d => pick(d.v),
  see: d => { S.region = d.v; S.cat = 'all'; save(); tab('home'); },
  mark: (d, el) => { const k = DATA[d.i - 1].k, on = !S.saved.includes(k); S.saved = on ? [k, ...S.saved] : S.saved.filter(x => x !== k); save(); el.setAttribute('aria-pressed', on); toast(on ? '저장했습니다.' : '저장을 해제했습니다.'); },
  size: d => { S.size = d.v; save(); keep(); draw(); },
  edit: d => tripSheet(S.trips.find(t => t.id === d.t), S.region),
  addto: d => {
    const o = DATA[d.i - 1], up = S.trips.filter(t => t.to >= today() && (o.r.includes(t.region) || o.r[0] === '전국')).sort((a, b) => a.from < b.from ? -1 : 1);
    if (!up.length) return tripSheet(null, o.r[0], o.k);
    sheet(sheetHead('어느 일정에 담을까요?') + `<div class="stack">${up.map(t => `<button class="b" style="justify-content:space-between;text-align:left" data-a="put" data-t="${esc(t.id)}" data-i="${o.i}"><span>${t.region}<small style="display:block;font-weight:400;color:var(--sub)">${span(t)}</small></span><b class="ok">${t.items.includes(o.k) ? '담김' : dday(t)}</b></button>`).join('')}<button class="b t" data-a="newfor" data-i="${o.i}">새 일정 만들기</button></div>`);
  },
  newfor: d => { const o = DATA[d.i - 1]; tripSheet(null, o.r[0], o.k); },
  put: d => { const t = S.trips.find(x => x.id === d.t), k = DATA[d.i - 1].k; if (t && !t.items.includes(k)) t.items.push(k); save(); close(() => toast('일정에 담았습니다.')); },
  use: (d, el) => { const t = S.trips.find(x => x.id === d.t), k = DATA[d.i - 1].k, on = !t.used.includes(k); t.used = on ? [...t.used, k] : t.used.filter(x => x !== k); save(); el.setAttribute('aria-pressed', on); el.textContent = on ? '사용함' : '사용 전'; },
  savetrip: () => {
    const region = $('tr').value, from = $('tf').value, to = $('te').value || from;
    if (!from) return toast('시작일을 골라주세요.');
    if (to < from) return toast('종료일이 시작일보다 빠릅니다.');
    const t = S.trips.find(x => x.id === form.id);
    if (t) Object.assign(t, { region, from, to }); else S.trips.push({ id: Date.now().toString(36), region, from, to, items: form.item ? [form.item] : [], used: [] });
    save(); close(() => { if (cur.v === 'trips') draw(); toast(form.item ? '일정을 만들고 혜택을 담았습니다.' : '일정을 저장했습니다.'); });
  },
  deltrip: (d, el) => { if (!el.dataset.sure) { el.dataset.sure = 1; el.textContent = '한 번 더 누르면 삭제됩니다'; return; } S.trips = S.trips.filter(x => x.id !== form.id); save(); close(() => { draw(); toast('일정을 삭제했습니다.'); }); },
  copy: () => { const s = JSON.stringify(S); (navigator.clipboard ? navigator.clipboard.writeText(s) : Promise.reject()).then(() => toast('복사했습니다. 메모 앱 등에 붙여넣어 보관하세요.'), () => { $('paste').value = s; $('paste').select(); toast('아래 칸의 내용을 직접 복사하세요.'); }); },
  restore: () => { let d; try { d = JSON.parse($('paste').value); } catch (e) {} if (!d || !Array.isArray(d.trips) || !Array.isArray(d.saved)) return toast('올바른 기록이 아닙니다. 복사한 내용 전체를 붙여넣으세요.'); S = valid(d); if (save()) { draw(); toast('기록을 복원했습니다.'); } }
};
document.addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (!el) return; if (el.dataset.a === 'shade') { if (e.target === el) close(); return; } A[el.dataset.a](el.dataset, el); });
document.addEventListener('input', e => {
  if (e.target.id === 'memo') { const v = e.target.value, k = e.target.dataset.k; if (v.trim()) S.memo[k] = v; else delete S.memo[k]; save(); }
  if (e.target.id === 'q') { cur.q = e.target.value; $('scroll').innerHTML = results(cur.q); $('scroll').scrollTop = 0; }
});
document.addEventListener('change', e => { if (e.target.id === 'co') { S.co = e.target.value; save(); keep(); draw(); } if (e.target.id === 'tf' && $('te').value < e.target.value) $('te').value = e.target.value; });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && cur.o) close(); });

try { history.replaceState(cur, ''); } catch (e) {}
draw();
if (!framed && 'serviceWorker' in navigator && window.isSecureContext) navigator.serviceWorker.register('sw.js').catch(() => {});
if (!framed && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
}
