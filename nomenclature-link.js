"use strict";
/* Puts the nomenclature trainer on the PC306 subject page and on the plan page.
   Nothing here touches the question bank: it only adds a link. */
(function () {
  var CSS = [
    '.nomen-cta{display:block;text-decoration:none;margin:0 0 14px;background:var(--card);',
    'border:1px solid var(--line);border-left:4px solid var(--blue);border-radius:14px;',
    'padding:13px 15px;color:var(--ink);box-shadow:var(--shadow)}',
    '.nomen-cta:hover{border-color:var(--blue)}',
    '.nomen-cta b{display:block;font-size:.95rem;font-weight:800}',
    '.nomen-cta span{display:block;font-size:.76rem;color:var(--ink-mute);margin-top:3px;line-height:1.45}',
    '.nomen-cta .go{font-size:.78rem;font-weight:800;color:var(--blue);margin-top:8px}',
    '#planView .nomen-cta{border-left-width:1px;border-right:4px solid var(--blue);margin:14px 0 4px;text-align:right}'
  ].join('');

  var style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  function link(title, sub, go) {
    var a = document.createElement('a');
    a.className = 'nomen-cta';
    a.href = 'nomenclature.html';
    var b = document.createElement('b'); b.textContent = title; a.appendChild(b);
    var s = document.createElement('span'); s.textContent = sub; a.appendChild(s);
    var g = document.createElement('div'); g.className = 'go'; g.textContent = go; a.appendChild(g);
    return a;
  }

  function onSubject() {
    var view = document.getElementById('subjectView');
    if (!view || view.hidden) return;
    if (!/^#\/pc306/i.test(location.hash || '')) return;
    if (view.querySelector('.nomen-cta')) return;
    var head = view.querySelector('header');
    if (!head) return;
    head.parentNode.insertBefore(link(
      'Nomenclature trainer',
      '128 structures cropped from the nomenclature lectures \u00b7 type the name, then check it',
      'Open the trainer \u2192'
    ), head.nextSibling);
  }

  function onPlan() {
    var view = document.getElementById('planView');
    var body = document.getElementById('planBody');
    if (!view || !body || view.hidden) return;
    if (body.querySelector('.nomen-cta')) return;
    var a = link(
      '\u062a\u062f\u0631\u064a\u0628 \u0627\u0644\u062a\u0633\u0645\u064a\u0629 \u00b7 Nomenclature trainer',
      '128 \u062a\u0631\u0643\u064a\u0628 \u0645\u0646 \u0634\u0631\u0627\u0626\u062d \u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0627\u062a \u2014 \u062a\u0643\u062a\u0628 \u0627\u0644\u0627\u0633\u0645 \u0628\u0646\u0641\u0633\u0643\u060c \u0648\u0628\u0639\u062f\u064a\u0646 \u064a\u0638\u0647\u0631 \u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0635\u062d \u0648\u0631\u0642\u0645 \u0627\u0644\u0634\u0631\u064a\u062d\u0629',
      '\u0627\u0641\u062a\u062d \u0627\u0644\u062a\u062f\u0631\u064a\u0628 \u2190'
    );
    /* sit right under the PC306 block (the first subject in the plan) */
    var first = body.querySelector('.days');
    if (first) body.insertBefore(a, first.nextSibling);
    else body.appendChild(a);
  }

  function watch(hostId, fn) {
    var host = document.getElementById(hostId);
    if (!host || !window.MutationObserver) return;
    new MutationObserver(function () { setTimeout(fn, 0); }).observe(host, { childList: true });
  }

  function run() { setTimeout(function () { onSubject(); onPlan(); }, 0); }
  window.addEventListener('hashchange', run);
  window.addEventListener('load', run);
  /* the site re-renders these containers (theme, hours, route), so put the
     links back whenever it does */
  watch('planBody', onPlan);
  watch('subjectView', onSubject);
  run();
})();
