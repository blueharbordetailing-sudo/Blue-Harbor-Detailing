(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const IMG = (id, w, h, name) => `https://static.wixstatic.com/media/8919ac_${id}~mv2.jpg/v1/fill/w_${w},h_${h},al_c,q_78,enc_auto/${name}.jpg`;
  const VID = id => `https://video.wixstatic.com/video/8919ac_${id}/file`;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  requestAnimationFrame(() => document.body.classList.add('go'));
  $$('.yr').forEach(e => e.textContent = new Date().getFullYear());

  const nav = $('#nav');
  const onScroll = () => nav && nav.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.rv').forEach(e => io.observe(e));

  document.addEventListener('pointerdown', e => {
    const b = e.target.closest('.svcbtn,.chip,.btn');
    if (!b) return;
    const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height);
    const i = document.createElement('span');
    i.className = 'ripple';
    i.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
    if (getComputedStyle(b).position === 'static') b.style.position = 'relative';
    b.appendChild(i); setTimeout(() => i.remove(), 650);
  });

  $$('.card__img[data-slides]').forEach(box => {
    const ids = box.dataset.slides.split(',');
    const imgs = ids.map((id, n) => {
      const im = new Image();
      im.src = IMG(id, 720, 540, box.dataset.alt.toLowerCase().replace(/[^a-z]+/g, '-'));
      im.alt = box.dataset.alt; im.loading = 'lazy'; if (n === 0) im.className = 'on';
      box.prepend(im); return im;
    });
    if (imgs.length < 2 || reduce) return;
    let k = 0;
    setInterval(() => { imgs[k].classList.remove('on'); k = (k + 1) % imgs.length; imgs[k].classList.add('on'); }, 3600 + Math.random() * 900);
  });

  if (matchMedia('(hover:hover)').matches && !reduce) $$('[data-tilt]').forEach(c => {
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-6px)`;
    });
    c.addEventListener('pointerleave', () => c.style.transform = '');
  });

  const reel = $('#reel');
  if (reel) {
    const ids = ['b2c7135b11b24c289c9b774018107a2d', 'fe93e506b380472d96dde40eb812b15e', '7d8d300482de4190a18edb654d29282a', 'c20241aa9a4542db8ca2b5abbed56f4d', 'b31b90f133364527acbef1f57526306c', 'f94ab7c6bc4e48079c689649c91cbcca'];
    ids.forEach(id => {
      const d = document.createElement('div'); d.className = 'clip';
      d.innerHTML = `<video src="${VID(id)}" muted loop playsinline preload="none" aria-label="Blue Harbor Detailing job video"></video><span class="snd">🔇 Tap for sound</span>`;
      reel.appendChild(d);
    });
    const vio = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target.querySelector('video');
      if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
    }), { threshold: .5 });
    $$('.clip', reel).forEach(c => {
      vio.observe(c);
      c.addEventListener('click', () => {
        const v = c.querySelector('video'), on = v.muted;
        $$('.clip', reel).forEach(o => { o.querySelector('video').muted = true; o.classList.remove('loud'); o.querySelector('.snd').textContent = '🔇 Tap for sound'; });
        if (on) { v.muted = false; v.play(); c.classList.add('loud'); c.querySelector('.snd').textContent = '🔊 Sound on'; }
      });
    });
    $$('[data-scroll]').forEach(b => b.addEventListener('click', () => reel.scrollBy({ left: b.dataset.scroll * 270, behavior: 'smooth' })));
  }

  const mq = $('.marq__in'); if (mq) mq.innerHTML += mq.innerHTML;

  // Lead tracker: notes where each quote request came from, counts call and text taps as Google Ads leads
  const params = new URLSearchParams(location.search), ref = document.referrer || '';
  let from = '';
  if (params.get('gclid') || params.get('gbraid') || params.get('wbraid')) from = 'Google ad';
  else if (params.get('fbclid') || /facebook|instagram|fb\.com/i.test(ref)) from = 'Facebook or Instagram';
  else if (params.get('utm_source')) from = params.get('utm_source').slice(0, 40);
  else if (/google\./i.test(ref)) from = 'Google search';
  else if (/tiktok/i.test(ref)) from = 'TikTok';
  try { if (from) localStorage.setItem('bh_from', from); else from = localStorage.getItem('bh_from') || ''; } catch (e) {}
  from = from || 'Typed in or other link';
  document.addEventListener('click', e => {
    if (e.target.closest('a[href^="tel:"],a[href^="sms:"],#sendText') && window.gtag) gtag('event', 'conversion', { send_to: 'AW-18140329803/eqVfCPPCv7cdEMvu_clD' });
  }, true);

  // Thank-you page: a ready text for sending photos, so the price can be set in one go
  const pics = $('#sendPics');
  if (pics) {
    let q = {}; try { q = JSON.parse(sessionStorage.getItem('bh_req')) || {}; } catch (e) {}
    const amp = /iPhone|iPad|Mac/.test(navigator.userAgent) ? '&' : '?';
    pics.href = `sms:+13023395595${amp}body=${encodeURIComponent(`Hi Blue Harbor, it's ${q.name || '(your name)'}. I just sent a request${q.vehicle ? ' for my ' + q.vehicle : ''}. Here are a couple photos:`)}`;
    $('#tellNeighbor').href = `sms:${amp}body=${encodeURIComponent("I'm getting my car or boat detailed by Blue Harbor. They come to the house. Want yours done the same day? https://blueharbordetailing.com/#book")}`;
  }

  const form = $('#bookForm'); if (!form) return;
  form.addEventListener('formdata', e => {
    const n = e.formData.get('notes') || '';
    if (!n.includes('Came from:')) e.formData.set('notes', `${n ? n + ' ' : ''}[Came from: ${from}]`);
  });
  const book = $('#book');
  const OPTS = {
    car: { label: 'Car detailing', q: 'What does your car need?', size: 'Year, make & model', ph: '2019 Toyota Tacoma',
      chips: ['Full detail (inside & out)', 'Polish & wax', 'Interior only', 'Exterior only', 'Headlights', '2 or more cars, same stop', 'Monthly plan', 'Something else'] },
    boat: { label: 'Boat detailing', q: 'What does your boat need?', size: 'Boat make & length', ph: '22 ft Boston Whaler',
      chips: ['Wash & wax', 'Oxidation & polish', 'Interior & seats', 'Mold & stains', 'Winter boat storage', 'Monthly plan', 'Something else'] },
    spring: { label: 'Spring boat detailing', q: 'What does it need before launch?', size: 'Boat make & length', ph: '22 ft Boston Whaler',
      chips: ['Wash & wax', 'Oxidation & polish', 'Interior & seats', 'Mold & stains', 'Not sure, call me'] },
    beach: { label: 'Beach house detailing', q: 'What do you keep at the beach?', size: 'Car or boat, and when you arrive', ph: '2021 Jeep Wrangler, coming May 28',
      chips: ['Clean it before I arrive', 'Clean it after I leave', 'Car or truck', 'Boat', 'Every visit', 'Not sure, call me'] },
    fleet: { label: 'Business or fleet', q: 'What does your business have?', size: 'How many, and what kind', ph: '4 work vans and a box truck',
      chips: ['Work trucks or vans', 'Dealer lot', 'Marina or storage yard', 'Campers or trailers', 'Regular visits', 'Not sure, call me'] },
    winter: { label: 'Boat winterization', q: 'What should we take care of?', size: 'Boat & outboard (make, HP)', ph: '20 ft Carolina Skiff, Yamaha 115',
      chips: ['Full winterization', 'Oil change only', 'Add a detail', 'Winter boat storage', 'Not sure, call me'] },
    storage: { label: 'Winter boat storage', q: 'Store your boat with us', size: 'Boat make & length', ph: '22 ft Boston Whaler',
      chips: ['Winter boat storage', 'Winterize it too', 'Detail it too', 'Not sure, call me'] }
  };
  let step = 1, svc = null;
  const steps = $$('.step', form);
  const go = (n, back) => {
    step = n;
    steps.forEach(s => { const on = +s.dataset.step === n; s.classList.toggle('is-on', on); s.classList.toggle('is-back', on && !!back); });
    $('#bookBar').style.width = (n / 3 * 100) + '%';
    $('#bookCount').textContent = `${n} / 3`;
    const f = $(`.step[data-step="${n}"] input:not([type=hidden]):not([type=file])`, form);
    if (f && n > 1 && matchMedia('(hover:hover)').matches) setTimeout(() => f.focus({ preventScroll: true }), 300);
  };
  const choose = key => {
    svc = key; const o = OPTS[key];
    $('#fService').value = o.label;
    $$('.svcbtn', form).forEach(b => b.classList.toggle('sel', b.dataset.svc === key));
    $('#s2title').textContent = o.q;
    $('#sizeLbl').textContent = o.size; $('#fVehicle').placeholder = o.ph;
    $('#chips').innerHTML = o.chips.map((c, i) => `<button type="button" class="chip" aria-pressed="${i === 0}">${c}</button>`).join('');
    go(2);
  };
  $$('.svcbtn', form).forEach(b => b.addEventListener('click', () => setTimeout(() => choose(b.dataset.svc), 160)));
  $('#chips').addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c) return;
    const on = c.getAttribute('aria-pressed') !== 'true';
    c.setAttribute('aria-pressed', on);
    // Full, interior only and exterior only can't go together, so picking one clears the others
    const ONE = ['Full detail (inside & out)', 'Interior only', 'Exterior only'];
    if (on && ONE.includes(c.textContent)) $$('.chip', form).forEach(o => { if (o !== c && ONE.includes(o.textContent)) o.setAttribute('aria-pressed', false); });
  });
  $$('[data-back]', form).forEach(b => b.addEventListener('click', () => go(step - 1, true)));
  const hasVehicle = () => {
    const i = $('#fVehicle'), bad = !i.value.trim();
    i.closest('.fld').classList.toggle('bad', bad);
    if (bad) { toast('Tell us what you have, so we can price it'); i.focus(); }
    return !bad;
  };
  $('[data-next]', form).addEventListener('click', () => { if (hasVehicle()) go(3); });
  // Enter on step 2 moves on instead of sending a half-finished request
  $('#fVehicle').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if (hasVehicle()) go(3); } });

  const scrollToBook = () => {
    const y = book.getBoundingClientRect().top + scrollY - (innerWidth < 980 ? 80 : 100);
    scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    setTimeout(() => { book.classList.remove('flash'); void book.offsetWidth; book.classList.add('flash'); }, 450);
  };
  $$('[data-book]').forEach(b => b.addEventListener('click', () => { choose(b.dataset.book); scrollToBook(); }));
  $$('[data-mp]').forEach(b => b.addEventListener('click', () => {
    choose(b.dataset.mp);
    $$('.chip', form).forEach(c => c.setAttribute('aria-pressed', c.textContent === 'Monthly plan'));
    scrollToBook();
  }));
  $$('[data-book-top]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); scrollToBook(); }));

  const pick = new URLSearchParams(location.search).get('book');
  if (Object.hasOwn(OPTS, pick)) choose(pick);

  const d = $('#fDate'); if (d) { const t = new Date(); t.setMinutes(t.getMinutes() - t.getTimezoneOffset()); d.min = t.toISOString().slice(0, 10); }

  const needs = () => $$('.chip[aria-pressed="true"]', form).map(c => c.textContent).join(', ');
  const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2800); };
  const valid = () => {
    let ok = true;
    ['#fName', '#fPhone'].forEach(s => {
      const i = $(s), bad = s === '#fPhone' ? i.value.replace(/\D/g, '').length < 10 : !i.value.trim();
      i.closest('.fld').classList.toggle('bad', bad); if (bad) ok = false;
    });
    if (!ok) toast('Add your name and a phone number so we can reach you');
    return ok;
  };

  form.addEventListener('submit', e => {
    $('#fNeeds').value = needs();
    if (!svc) { e.preventDefault(); go(1); return; }
    if (!$('#fVehicle').value.trim()) { e.preventDefault(); go(2, true); hasVehicle(); return; }
    if (!valid() || form.dataset.sent) { e.preventDefault(); return; }
    // One tap, one request
    form.dataset.sent = '1';
    const b = $('[type=submit]', form); b.textContent = 'Sending…'; b.setAttribute('aria-disabled', 'true');
    try { sessionStorage.setItem('bh_req', JSON.stringify({ name: $('#fName').value.trim().split(' ')[0], vehicle: $('#fVehicle').value.trim() })); } catch (err) {}
  });
  // Coming back with the Back button lets them send again
  addEventListener('pageshow', e => { if (e.persisted) { delete form.dataset.sent; const b = $('[type=submit]', form); b.textContent = 'Request my free quote'; b.removeAttribute('aria-disabled'); } });
  $('#sendText').addEventListener('click', () => {
    const lines = [
      `Hi Blue Harbor! I'd like a quote for ${svc ? OPTS[svc].label.toLowerCase() : 'a detail'}.`,
      needs() && `Needs: ${needs()}`,
      $('#fVehicle').value && `${OPTS[svc || 'car'].size}: ${$('#fVehicle').value}`,
      `Town: ${$('#fTown').value}`,
      $('#fDate').value && `Day: ${$('#fDate').value}`,
      $('#fNotes').value && `Notes: ${$('#fNotes').value}`,
      $('#fName').value && `- ${$('#fName').value}`
    ].filter(Boolean).join('\n');
    location.href = `sms:+13023395595${/iPhone|iPad|Mac/.test(navigator.userAgent) ? '&' : '?'}body=${encodeURIComponent(lines)}`;
  });
})();