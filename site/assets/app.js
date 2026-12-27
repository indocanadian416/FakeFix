/* FakeFix. Draws the words in content.js. No outside requests; progress stays in this browser. */
"use strict";
(() => {
const C = CONTENT, W = C.words, $ = id => document.getElementById(id), root = document.documentElement;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const fill = (s, o) => esc(s.replace(/\{(\w+)\}/g, (m, k) => o[k] ?? m));
const li = a => a.map(x => `<li>${esc(x)}</li>`).join("");
const btn = (words, attrs) => `<button type="button" ${attrs}>${esc(words)}</button>`;

/* Colours are classes in site.css: p pale, h amber, k slate, w white line, g green line, gf green, r red line */
const ICONS = {
click: '<rect class="p" x="6" y="12" width="46" height="34" rx="4"/><path class="g" d="M15 29l8 8 18-18"/>',
file: '<path class="h" d="M6 16h17l5 6h24v26H6z"/><path d="M14 35h30"/>',
terminal: '<rect class="k" x="6" y="11" width="46" height="36" rx="4"/><path class="w" d="M15 22l8 7-8 7M28 37h13"/>',
update: '<rect class="k" x="5" y="9" width="48" height="33" rx="3"/><path class="w" d="M29 15a10 10 0 1 1-9 6M20 15v7h7"/><path d="M20 51h18"/>',
crash: '<rect class="p" x="6" y="11" width="46" height="36" rx="4"/><path class="r" d="M31 11l-8 13 11 5-9 18"/>',
glitch: '<rect class="p" x="6" y="11" width="46" height="36" rx="4"/><path d="M13 21h9l3 5h8M36 21h9M13 31h5M23 34h11l3-5h8M13 40h14M33 40h11"/>',
download: '<path d="M29 8v26M18 24l11 11 11-11M9 38v11h40V38"/>',
box: '<path class="h" d="M9 19l20-10 20 10v21L29 50 9 40z"/><path d="M9 19l20 10 20-10M29 29v21"/>',
consent: '<circle class="h" cx="20" cy="29" r="11"/><path d="M31 29h21v8M44 29v7"/>',
doc: '<path class="p" d="M14 6h20l11 11v35H14z"/><path d="M34 6v11h11M22 29h15M22 38h15"/>',
meet: '<rect class="p" x="6" y="16" width="32" height="26" rx="4"/><path class="h" d="M38 26l14-8v22l-14-8z"/><path class="r" d="M6 8l44 42"/>',
call: '<path class="h" d="M14 8l9 2 3 11-6 4c3 6 7 10 13 13l4-6 11 3 2 9c-3 6-9 6-14 5C22 45 12 35 9 22c-1-6 0-11 5-14z"/>',
chat: '<path class="p" d="M8 10h42v29H28L16 50V39H8z"/><path class="h" d="M29 16l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z"/>',
play: '<rect class="p" x="6" y="12" width="46" height="34" rx="4"/><path class="gf" d="M24 21v16l14-8z"/>',
print: '<path class="p" d="M17 22V8h24v14M17 42H8V22h42v20h-9"/><path class="h" d="M17 34h24v16H17z"/>',
training: '<path class="p" d="M5 22l24-11 24 11-24 11z"/><path d="M15 27v13c8 6 20 6 28 0V27M53 22v15"/>',
job: '<rect class="h" x="7" y="19" width="44" height="30" rx="4"/><path d="M21 19v-8h16v8M7 32h44"/>'};
const icon = k => `<svg viewBox="0 0 58 58" aria-hidden="true">${ICONS[k] || ICONS.click}</svg>`;

const ALL = C.groups.flatMap(g => g.tricks.map(t => ({...t, group: g}))), COURSE = ALL.filter(t => t.course);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private window: progress is just not kept */ } };
const saved = load("fakefix-done", []);
const done = new Set(ALL.map(t => t.name).filter(n => Array.isArray(saved) && saved.includes(n)));
let big = load("fakefix-big", false) === true;
const fresh = {view: "home", trick: null, course: false, did: "", q: 0, answer: null, score: 0};
let S = {...fresh};

const speech = "speechSynthesis" in window ? window.speechSynthesis : null;
speech?.getVoices(); /* the first call only starts loading the list */
const say = () => speech ? btn(W.read, 'id="say"') : "";

const VIEWS = {
home: () => `<section class="card hero"><h1 id="h" tabindex="-1">${esc(C.rule)}</h1><p>${esc(C.intro)}</p>${btn(W.start.replace("{n}", COURSE.length), 'id="go" class="pri"')}</section>
<section class="card"><h2>${esc(C.keys.title)}</h2><p>${esc(C.keys.intro)}</p><div class="keys">${C.keys.list.map(([k, b, rest]) => `<div>${k.map(x => `<kbd>${esc(x)}</kbd>`).join(" + ")}<b>${esc(b)}</b>${esc(rest)}</div>`).join("")}</div></section>
<section class="sec"><h2>${fill(W.all, {n: ALL.length})}</h2><p>${done.size ? fill(W.learned, {done: done.size, n: ALL.length}) : esc(W.any)}</p>
${C.groups.map(g => `<div class="grp"><h3>${esc(g.title)}</h3><p class="dim">${esc(g.feeling)}</p><div class="list">${g.tricks.map(t => `<button type="button" data-trick="${esc(t.name)}">${icon(t.icon)}<span>${esc(t.title)}<small>${done.has(t.name) ? `<span class="done">${esc(W.done)}</span>` : fill(W.experts, {name: t.name})}</small></span></button>`).join("")}</div></div>`).join("")}
<div class="act">${btn(W.testLong, 'class="pri" data-view="quiz"')}${btn(W.card, 'data-view="card"')}</div></section>
<section class="card"><h2>${esc(C.want.title)}</h2><ul class="take">${C.want.list.map(([b, rest]) => `<li><b>${esc(b)}</b>${esc(rest)}</li>`).join("")}</ul></section>
<section class="card"><h2>${esc(C.helpers.title)}</h2>${C.helpers.text.map(p => `<p>${esc(p)}</p>`).join("")}${C.helpers.links.map(([b, links, end]) => `<p><b>${esc(b)}</b> ${links.map(([name, url]) => `<a href="${esc(url)}">${esc(name)}</a>`).join(", ")}. ${esc(end)}</p>`).join("")}</section>`,

card: () => `<section class="les"><h1 id="h" tabindex="-1">${esc(C.card.title)}</h1><p>${esc(C.card.intro)}</p><div class="card keep"><h2>${esc(C.card.heading)}</h2><ol>${li(C.card.lines)}</ol></div><div class="act">${btn(W.copy, 'id="copy" class="pri"')}${btn(W.back, 'data-view="home"')}</div></section>`,

lesson: () => {
 const t = S.trick, list = S.course ? COURSE : ALL, at = list.indexOf(t), last = at === list.length - 1;
 const box = (kind, title, text) => `<div class="card ${kind}"><h3>${esc(title)}</h3><p>${esc(text)}</p></div>`;
 return `<section class="les"><p class="dim">${S.course ? fill(W.lesson, {done: at + 1, n: list.length}) : esc(t.group.title)}</p><h1 id="h" tabindex="-1">${esc(t.title)}</h1><p class="story">${esc(t.story)}</p>
<div class="pc"><div class="tag">${esc(W.pretend)}</div><div class="barr"><span class="adr">${esc(t.address)}</span><button type="button" class="x" data-did="good" aria-label="${esc(W.close)}">✕</button></div><div class="scr ${esc(t.screen || "")}"><h3>${esc(t.heading)}</h3>${t.lead ? `<p>${esc(t.lead)}</p>` : ""}<ol>${li(t.steps)}</ol>${btn(t.button, 'data-did="bad"')}</div></div>
${S.did ? `<div class="res ${S.did}" id="res" tabindex="-1"><h2>${esc(W[S.did + "Title"])}</h2><p>${esc(W[S.did + "Text"])}</p></div>
<h2>${esc(W.happens)}</h2><ol class="sto">${li(t.happens)}</ol>
<div class="pair">${box("feel", W.like, t.like)}${box("feel", W.feeling, `${t.group.feeling} ${W.signal}`)}${box("clue", W.clue, t.clue)}${box("clue", W.instead, t.instead)}</div>
<p>${fill(W.expertsLong, {name: t.name})} ${esc(t.note || "")}</p>
<div class="act">${say()}${btn(last ? W.test : S.course ? W.nextLesson : W.nextTrick, 'id="next" class="pri"')}</div>`
 : `<h2>${esc(W.what)}</h2><div class="act">${btn(W.follow, 'data-did="bad"')}${btn(W.close, 'data-did="good"')}</div>`}</section>`;
},

quiz: () => {
 const n = C.quiz.length, q = C.quiz[S.q];
 if (!q) return `<section class="les"><h1 id="h" tabindex="-1">${fill(W.result, {score: S.score, n})}</h1><p>${esc(W.remember)}</p><div class="act">${btn(W.again, 'data-view="quiz"')}${btn(W.getCard, 'data-view="card"')}${btn(W.backTricks, 'class="pri" data-view="home"')}</div></section>`;
 const right = S.answer === q.trick;
 return `<section class="les"><p class="dim">${fill(W.question, {done: S.q + 1, n})}</p><h1 id="h" tabindex="-1">${esc(W.real)}</h1><div class="card ask">${esc(q.ask)}</div>${S.answer === null ? `<div class="act">${btn(W.normal, 'data-answer="no"')}${btn(W.trick, 'data-answer="yes"')}</div>`
 : `<div class="res ${right ? "good" : "bad"}" id="res" tabindex="-1"><h2>${esc(right ? W.right : W.wrong)}</h2><p>${esc(q.why)}</p></div><div class="act">${btn(S.q < n - 1 ? W.nextQuestion : W.score, 'id="nextq" class="pri"')}</div>`}</section>`;
},

help: () => `<section class="les"><h1 id="h" tabindex="-1">${esc(C.help.title)}</h1><p>${esc(C.help.intro)}</p><ol class="sto">${C.help.steps.map(([b, rest]) => `<li><span><b>${esc(b)}</b> ${esc(rest)}</span></li>`).join("")}</ol><div class="card feel"><h3>${esc(C.help.second[0])}</h3><p>${esc(C.help.second[1])}</p></div><div class="act">${say()}${btn(W.back, 'class="pri" data-view="home"')}</div></section>`
};

function draw(focus) {
 speech?.cancel();
 $("view").innerHTML = VIEWS[S.view]();
 if (focus === "res") { $("res").focus({preventScroll: true}); $("res").scrollIntoView({block: "start"}); }
 else if (focus) { scrollTo(0, 0); $("h").focus({preventScroll: true}); }
}
function size() {
 root.classList.toggle("big", big);
 $("size").setAttribute("aria-pressed", big);
 $("size").textContent = big ? W.normalText : W.bigger;
}
const go = (view, more) => { S = {...fresh, view, ...more}; draw("h"); };

function read(b) {
 if (speech.speaking) { speech.cancel(); b.textContent = W.read; return; }
 /* Only a voice stored on the device: some browsers send the text of other voices to a server. */
 const lang = root.lang.toLowerCase(), voices = speech.getVoices().filter(v => v.localService && v.lang.toLowerCase().startsWith(lang));
 const voice = voices.find(v => v.default) || voices[0];
 if (!voice) { b.textContent = W.noVoice; return; }
 const parts = document.querySelectorAll("#view h1, #view h2, #view h3:not(.pc h3), #view .sto li, #view .card p, #view .res p");
 const u = new SpeechSynthesisUtterance([...parts].map(x => x.textContent.replace(/[.\s]+$/, "")).join(". "));
 u.voice = voice; u.lang = voice.lang; u.rate = .9;
 u.onend = u.onerror = () => { b.textContent = W.read; };
 speech.speak(u);
 b.textContent = W.stop;
}
async function copy(b) {
 const text = [C.card.heading, ...C.card.lines.map((c, i) => `${i + 1}. ${c}`)].join("\n");
 try { await navigator.clipboard.writeText(text); b.textContent = W.copied; } catch { b.textContent = W.noCopy; }
}

$("home").onclick = () => go("home");
$("help").onclick = () => go("help");
$("size").onclick = () => { big = !big; save("fakefix-big", big); size(); };
$("view").onclick = e => {
 const b = e.target.closest("button"); if (!b) return;
 const d = b.dataset;
 if (d.view) go(d.view);
 else if (d.trick) go("lesson", {trick: ALL.find(t => t.name === d.trick)});
 else if (d.did) { S.did = d.did; done.add(S.trick.name); save("fakefix-done", [...done]); draw("res"); }
 else if (d.answer) { S.answer = d.answer === "yes"; if (S.answer === C.quiz[S.q].trick) S.score++; draw("res"); }
 else if (b.id === "go") go("lesson", {trick: COURSE[0], course: true});
 else if (b.id === "next") { const list = S.course ? COURSE : ALL, t = list[list.indexOf(S.trick) + 1]; t ? go("lesson", {trick: t, course: S.course}) : go("quiz"); }
 else if (b.id === "nextq") { S.q++; S.answer = null; draw("h"); }
 else if (b.id === "copy") copy(b);
 else if (b.id === "say") read(b);
};
size();
draw();
})();
