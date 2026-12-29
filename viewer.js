/* Shared atlas, comparison and practice image inspector. No page-level handlers. */
(() => {
  const paths = {
    plus: 'M5 12h14M12 5v14',
    minus: 'M5 12h14',
    fit: 'M9 3H4a1 1 0 0 0-1 1v5m12-6h5a1 1 0 0 1 1 1v5M3 15v5a1 1 0 0 0 1 1h5m12-6v5a1 1 0 0 1-1 1h-5M7 8h10v8H7z',
    width: 'M2 4v16M22 4v16M5 12h14m-4-4 4 4-4 4M9 8l-4 4 4 4',
    rotate: 'M20 10a8 8 0 1 0 0 5M20 4v6h-6',
    expand: 'M14 3h7v7m0-7-7 7M10 21H3v-7m0 7 7-7',
    close: 'M6 6l12 12M18 6 6 18',
    eye: 'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    off: 'M3 3l18 18M9 5q7-2 13 7l-3 4M5 8l-3 4q6 9 13 7',
    back: 'M15 6l-6 6 6 6',
    forward: 'M9 6l6 6-6 6',
    link: 'M14 4h6v6m0-6-9 9M9 5H4v15h15v-5',
  };
  const svg = (name) =>
    `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
  const tool = (id, label) =>
    `<button type="button" data-av="${id}" title="${label}" aria-label="${label}">${svg(id)}</button>`;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const prefKey = 'anatomy.markerOpacity';
  const mounts = new WeakMap();
  // Bounded gallery identifiers even in the single-file export with data URIs.
  function imageKey({ src = '', caption = '' }) {
    const mid = Math.floor(src.length / 2);
    return [caption.slice(0, 64), src.length, src.slice(mid, mid + 48), src.slice(-48)];
  }
  window.mountViewer = function (host, images, { practice = false } = {}) {
    mounts.get(host)?.destroy();
    if (!images?.length) {
      host.textContent = 'No image available';
      return;
    }
    // Only move within the selected source. A swipe never crosses into outside material.
    const groups = new Map();
    images.forEach((item, i) => {
      const name = item.group || '';
      if (!groups.has(name)) groups.set(name, []);
      groups.get(name).push(i);
    });
    const el = document.createElement('div');
    el.className = 'av' + (practice ? ' av-practice' : '');
    el.setAttribute('role', 'group');
    el.setAttribute('aria-label', 'Image viewer');
    el.innerHTML = `
      <div class="av-head">
      <div class="av-sources" role="group" aria-label="Image sources" hidden></div>
      <div class="av-tools">
        <div class="av-zoom">${tool('minus', 'Zoom out (−)')}<button type="button" data-av="reset" title="Reset zoom" aria-label="Reset zoom to 100%">100%</button>${tool('plus', 'Zoom in (+)')}</div>
        ${tool('fit', 'Fit and reset (0)')}${tool('width', 'Fit to width (W)')}${tool('rotate', 'Rotate right (R)')}<button type="button" data-av="hide">Hide controls</button>${tool('expand', 'Expand image (F)')}
      </div>
      </div>
      <div class="av-stage" tabindex="0" role="group" aria-label="Image. Double tap or press plus to zoom. W fits the width. Drag or use arrow keys to pan when zoomed. Swipe or use left and right at original size to change views. Press 0 to reset.">
        <div class="av-plane"></div>
        <span class="av-message" role="status"></span>
      </div>
      ${
        practice
          ? ''
          : `<div class="av-overlay" hidden>
        <button type="button" data-av="pins" title="Toggle markers (M)"></button>
        <label>Opacity<input type="range" min="0" max="100" step="1" aria-label="Marker opacity"><output></output></label>
      </div>
      <div class="av-legend" hidden>${tool('back', 'Previous marker')}<div aria-live="polite"></div>${tool('forward', 'Next marker')}</div>`
      }
      <div class="av-nav" hidden>
        <button type="button" data-av="prev" aria-label="Previous image">${svg('back')}</button>
        <div class="av-strip"></div>
        <button type="button" data-av="next" aria-label="Next image">${svg('forward')}</button>
      </div>
      <div class="av-float">
        <span class="av-counter"></span>
        <button type="button" aria-label="Previous image" data-av="before">${svg('back')}</button>
        <button type="button" aria-label="Next image" data-av="after">${svg('forward')}</button>
        <button type="button" data-av="restore">Controls</button>
        <button type="button" aria-label="Exit expanded view (Esc)" data-av="exit">${svg('close')}</button>
      </div>
      ${practice ? '' : '<div class="av-credit" aria-live="polite" aria-atomic="true" hidden></div>'}`;
    host.replaceChildren(el);
    const get = (selector) => el.querySelector(selector);
    const control = (name) => get('[data-av="' + name + '"]');
    const stage = get('.av-stage'),
      plane = get('.av-plane'),
      message = get('.av-message');
    const strip = get('.av-strip'),
      credit = get('.av-credit'),
      legend = get('.av-legend');
    const slider = get('input'),
      expand = control('expand');
    const sources = get('.av-sources');
    const lastImage = new Map();
    for (const [name, indices] of groups) {
      if (!name) continue;
      sources.hidden = false;
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = name;
      button.dataset.count = indices.length;
      button.setAttribute('aria-label', name);
      button.setAttribute('aria-description', indices.length + (indices.length === 1 ? ' image' : ' images'));
      button.onclick = () => {
        if (images[index].group !== name) select(lastImage.get(name) ?? indices[0]);
      };
      sources.append(button);
    }
    // A horizontal filmstrip should also work with an ordinary mouse wheel.
    strip.addEventListener('wheel', (event) => {
      if (event.ctrlKey || event.metaKey || event.deltaX || !event.deltaY) return;
      const end = strip.scrollWidth - strip.clientWidth;
      if (event.deltaY > 0 ? strip.scrollLeft >= end - 1 : strip.scrollLeft <= 1) return;
      event.preventDefault();
      strip.scrollBy({ left: Math.sign(event.deltaY) * 140 });
    }, { passive: false });
    const touches = new Map();
    let index = 0,
      zoom = 1,
      x = 0,
      y = 0,
      turn = 0,
      pins = [],
      picked = -1,
      shown = true;
    let w = 0,
      h = 0,
      image,
      popup,
      start,
      tap,
      gesture,
      frame,
      opacity = 85;
    try {
      opacity = clamp(Number(localStorage.getItem(prefKey) ?? opacity), 0, 100);
    } catch {}
    const storageKey = practice
      ? null
      : 'anatomy.gallery.' + JSON.stringify([images.length, imageKey(images[0]), imageKey(images.at(-1))]);
    function recall() {
      if (!storageKey) return;
      try {
        const state = JSON.parse(sessionStorage.getItem(storageKey));
        if (Number.isInteger(state?.index) && images[state.index]) return state;
      } catch {}
    }
    function remember() {
      if (!storageKey || touches.size) return;
      try {
        sessionStorage.setItem(
          storageKey,
          JSON.stringify({
            index,
            zoom,
            turn,
            picked,
            shown,
            x: x / (stage.clientWidth || 1),
            y: y / (stage.clientHeight || 1),
          }),
        );
      } catch {}
    }
    function draw(instant = false) {
      if (!image?.naturalWidth || !stage.clientWidth) return;
      const bw = stage.clientWidth,
        bh = stage.clientHeight;
      const odd = turn % 2;
      const ratio = Math.min((odd ? bh : bw) / image.naturalWidth, (odd ? bw : bh) / image.naturalHeight);
      // Keep the same point under the centre on resize, expansion and rotation.
      if (w && h) {
        x *= (image.naturalWidth * ratio) / w;
        y *= (image.naturalHeight * ratio) / h;
      }
      w = image.naturalWidth * ratio;
      h = image.naturalHeight * ratio;
      const dx = Math.max(0, ((odd ? h : w) * zoom - bw) / 2),
        dy = Math.max(0, ((odd ? w : h) * zoom - bh) / 2);
      x = clamp(x, -dx, dx);
      y = clamp(y, -dy, dy);
      stage.classList.toggle('av-immediate', instant);
      stage.classList.toggle('av-enlarged', zoom > 1);
      Object.assign(plane.style, {
        width: w + 'px',
        height: h + 'px',
        transform: `translate(-50%,-50%) translate(${x}px,${y}px) rotate(${turn * 90}deg) scale(${zoom})`,
      });
      plane.style.setProperty('--av-inverse', `rotate(${-turn * 90}deg) scale(${1 / zoom})`);
      const percent = Math.round(zoom * 100) + '%';
      control('reset').textContent = percent;
      control('reset').setAttribute('aria-label', 'Reset zoom, currently ' + percent);
      control('minus').disabled = zoom <= 1;
      control('plus').disabled = zoom >= 8;
      remember();
    }
    const reset = (rotation = true) => {
      if (rotation) turn = images[index].quarterTurns || 0;
      zoom = 1;
      x = y = 0;
      draw();
    };
    function zoomAt(next, px = 0, py = 0, instant = false) {
      next = clamp(next, 1, 8);
      x = px + ((x - px) * next) / zoom;
      y = py + ((y - py) * next) / zoom;
      zoom = next;
      draw(instant);
    }
    function setOpacity(value) {
      opacity = value;
      plane.classList.toggle('av-transparent', value === 0);
      plane.querySelectorAll('.av-pin').forEach((pin) => (pin.hidden = value === 0));
      slider.value = String(value);
      slider.style.setProperty('--fill', value + '%');
      slider.setAttribute('aria-valuetext', value + '%');
      get('output').textContent = value + '%';
      plane.style.setProperty('--av-opacity', value / 100);
    }
    function mark(i) {
      picked = i;
      remember();
      [...plane.querySelectorAll('.av-pin')].forEach((pin, n) => {
        pin.setAttribute('aria-pressed', n === picked);
      });
      const detail = legend.querySelector('div');
      detail.textContent = '';
      legend.classList.toggle('av-selected', i >= 0);
      if (i < 0) detail.textContent = 'Select a numbered circle';
      else {
        const num = document.createElement('b');
        num.textContent = i + 1;
        detail.append(num, document.createTextNode(pins[i][2]));
      }
    }
    function displayPins() {
      if (practice) return;
      const enabled = !!pins.length;
      get('.av-overlay').hidden = !enabled;
      const visible = shown && enabled;
      legend.hidden = !visible;
      control('pins').setAttribute('aria-pressed', shown);
      control('pins').innerHTML = svg(shown ? 'eye' : 'off') + 'Markers';
      slider.disabled = !shown;
      plane.classList.toggle('av-no-pins', !visible);
      control('back').hidden = control('forward').hidden = pins.length < 2;
      mark(picked);
    }
    function changePin(dir) {
      if (!pins.length) return;
      const i = picked < 0 ? (dir > 0 ? 0 : pins.length - 1) : (picked + dir + pins.length) % pins.length;
      mark(i);
      if (zoom > 1) {
        const a = (turn * Math.PI) / 2,
          u = (pins[i][0] / 100 - 0.5) * w * zoom,
          v = (pins[i][1] / 100 - 0.5) * h * zoom;
        x = v * Math.sin(a) - u * Math.cos(a);
        y = -u * Math.sin(a) - v * Math.cos(a);
        draw();
      }
    }
    function select(n, state = null) {
      w = h = 0;
      tap = null;
      index = (n + images.length) % images.length;
      const item = images[index];
      const group = item.group || '';
      const indices = groups.get(group);
      lastImage.set(group, index);
      for (const button of sources.children) {
        button.setAttribute('aria-pressed', button.textContent === group);
      }
      get('.av-nav').hidden = control('before').hidden = control('after').hidden = indices.length < 2;
      get('.av-counter').textContent = [group, (indices.indexOf(index) + 1) + '/' + indices.length].filter(Boolean).join(' · ');
      picked = -1;
      pins = practice ? [] : item.pins || [];
      turn = item.quarterTurns || 0;
      x = y = 0;
      zoom = 1;
      if (state) {
        if (Number.isInteger(state.picked) && pins[state.picked]) picked = state.picked;
        shown = state.shown !== false;
        zoom = clamp(+state.zoom || 1, 1, 8);
        x = (+state.x || 0) * stage.clientWidth;
        y = (+state.y || 0) * stage.clientHeight;
        turn = Math.trunc(+state.turn || 0) % 4;
      }
      plane.replaceChildren();
      plane.hidden = true;
      message.textContent = 'Loading…';
      image = document.createElement('img');
      image.alt = practice ? (item.target ? 'Pinned station image' : 'College station image') : item.caption || 'Study image';
      image.draggable = false;
      image.onload = (event) => {
        if (event.target !== image) return;
        message.textContent = '';
        plane.hidden = false;
        draw(true);
      };
      image.onerror = (event) => {
        if (event.target === image) message.textContent = 'Image unavailable';
      };
      plane.append(image);
      image.src = item.src;
      if (item.target) {
        const [a, b] = item.target;
        const target = document.createElement('span');
        target.className = 'av-target';
        target.style.left = a + '%';
        target.style.top = b + '%';
        plane.append(target);
      }
      pins.forEach(([a, b, label], i) => {
        const pin = document.createElement('button');
        pin.className = 'av-pin';
        pin.hidden = opacity === 0;
        pin.type = 'button';
        pin.setAttribute('aria-label', 'Marker ' + (i + 1) + ': ' + label);
        pin.style.left = a + '%';
        pin.style.top = b + '%';
        const number = document.createElement('b');
        number.textContent = i + 1;
        pin.append(number);
        pin.onclick = () => mark(i === picked ? -1 : i);
        plane.append(pin);
      });
      displayPins();
      if (credit) {
        credit.replaceChildren();
        const caption = document.createElement('span');
        if (indices.length > 1) {
          const position = document.createElement('b');
          position.className = 'av-position';
          position.textContent = (indices.indexOf(index) + 1) + ' / ' + indices.length;
          credit.append(position);
        }
        caption.textContent = item.caption || '';
        const linked = /^https?:\/\//i.test(item.url);
        const source = document.createElement(linked ? 'a' : 'span');
        source.textContent = item.source || (linked ? 'Source' : '');
        if (linked) {
          source.href = item.url;
          source.target = '_blank';
          source.rel = 'noopener noreferrer';
          source.insertAdjacentHTML('beforeend', svg('link'));
        }
        if (caption.textContent) credit.append(caption);
        if (source.textContent) credit.append(source);
        credit.hidden = !credit.childElementCount;
      }
      if (images.length > 1) {
        [...strip.children].forEach((thumb, k) => {
          thumb.hidden = (images[k].group || '') !== group;
          thumb.setAttribute('aria-pressed', index === k);
        });
        centerThumbnail();
      }
    }
    function centerThumbnail() {
      const current = strip.children[index];
      if (current && strip.clientWidth) {
        strip.scrollLeft = current.offsetLeft - (strip.clientWidth - current.offsetWidth) / 2;
      }
    }
    function fullscreen() {
      if (popup) {
        popup.close();
        return;
      }
      popup = document.createElement('dialog');
      popup.className = 'av-dialog';
      popup.setAttribute('aria-label', 'Expanded image');
      host.style.minHeight = host.offsetHeight + 'px';
      host.append(popup);
      popup.append(el);
      popup.onclose = () => {
        if (!popup) return;
        el.classList.remove('av-focus');
        host.append(el);
        host.style.minHeight = '';
        centerThumbnail();
        popup.remove();
        popup = null;
        expand.innerHTML = svg('expand');
        expand.title = 'Expand image (F)';
        expand.setAttribute('aria-label', expand.title);
        expand.focus({ preventScroll: true });
        draw(true);
      };
      expand.innerHTML = svg('close');
      expand.title = 'Exit expanded view (Esc)';
      expand.setAttribute('aria-label', expand.title);
      el.classList.add('av-focus');
      popup.showModal();
      stage.focus({ preventScroll: true });
      draw(true);
    }
    function move(by) {
      const list = groups.get(images[index].group || '');
      if (list.length > 1) select(list[(list.indexOf(index) + list.length + by) % list.length]);
    }
    const actions = {
      before: () => move(-1),
      after: () => move(1),
      exit: fullscreen,
      hide: () => {
        el.classList.add('av-focus');
        stage.focus({ preventScroll: true });
      },
      restore: () => {
        el.classList.remove('av-focus');
        centerThumbnail();
        expand.focus({ preventScroll: true });
      },
      prev: () => move(-1),
      next: () => move(1),
      plus: () => zoomAt(zoom * 1.35),
      minus: () => zoomAt(zoom / 1.35),
      rotate: () => {
        turn++;
        [x, y] = [-y, x];
        draw();
      },
      width: () => {
        if (!w || !h) return;
        const scale = stage.clientWidth / (turn % 2 ? h : w);
        zoom = scale < 1.001 ? 1 : Math.min(scale, 8);
        x = 0;
        // Begin at the top of tall lecture pages, ready to read down.
        y = Math.max(0, ((turn % 2 ? w : h) * zoom - stage.clientHeight) / 2);
        draw();
      },
      fit: () => reset(),
      reset: () => reset(false),
      expand: fullscreen,
      pins: () => {
        shown = !shown;
        displayPins();
      },
      back: () => changePin(-1),
      forward: () => changePin(1),
    };
    Object.keys(actions).forEach((name) => {
      if (control(name)) control(name).onclick = actions[name];
    });
    if (slider) {
      setOpacity(opacity);
      slider.oninput = () => {
        setOpacity(+slider.value);
        try {
          localStorage.setItem(prefKey, slider.value);
        } catch {}
      };
    }
    if (images.length > 1) {
      images.forEach((item, i) => {
        const thumb = document.createElement('button');
        thumb.type = 'button';
        if (!practice && item.kind) thumb.dataset.kind = item.kind;
        const list = groups.get(item.group || '');
        thumb.title = list.indexOf(i) + 1 + ' / ' + list.length + (practice || !item.caption ? '' : ' · ' + item.caption);
        thumb.setAttribute('aria-label', 'Image ' + thumb.title);
        const pic = document.createElement('img');
        pic.alt = '';
        pic.src = item.src;
        pic.loading = 'lazy';
        if (item.quarterTurns) {
          pic.style.transform = 'rotate(' + 90 * item.quarterTurns + 'deg)';
          if (item.quarterTurns % 2) pic.className = 'turned';
        }
        thumb.append(pic);
        thumb.onclick = () => select(i);
        strip.append(thumb);
      });
    }
    // Pointer coordinates are relative to the centre of the viewport.
    function local(e) {
      const rect = stage.getBoundingClientRect();
      return [e.clientX - rect.left - rect.width / 2, e.clientY - rect.top - rect.height / 2];
    }
    function points() {
      const [a, b] = touches.values();
      if (!b) return [...a, 1];
      return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.max(1, Math.hypot(a[0] - b[0], a[1] - b[1]))];
    }
    stage.onpointerdown = (e) => {
      if (e.button !== 0 || (e.target.closest('button') && !touches.size)) return;
      if (touches.size) tap = null;
      stage.focus({ preventScroll: true });
      stage.setPointerCapture(e.pointerId);
      touches.set(e.pointerId, local(e));
      gesture = points();
      start = touches.size === 1 ? [...gesture, Date.now()] : null;
    };
    stage.onpointermove = (e) => {
      if (!touches.has(e.pointerId)) return;
      touches.set(e.pointerId, local(e));
      const [a, b, d] = points();
      x += a - gesture[0];
      y += b - gesture[1];
      zoomAt((zoom * d) / gesture[2], a, b, true);
      gesture = [a, b, d];
    };
    stage.onpointerup =
      stage.onpointercancel =
      stage.onlostpointercapture =
        (e) => {
          if (!touches.delete(e.pointerId)) return;
          if (touches.size) {
            gesture = points();
            return;
          }
          if (start && e.type === 'pointerup' && Date.now() - start[3] < 430) {
            const [a, b] = local(e),
              dx = a - start[0],
              dy = b - start[1];
            if (Math.hypot(dx, dy) < 7) {
              if (tap && Date.now() - tap[2] < 320 && Math.hypot(a - tap[0], b - tap[1]) < 30) {
                zoomAt(zoom === 1 ? 2.5 : 1, a, b);
                tap = null;
              } else tap = [a, b, Date.now()];
            } else if (
              images.length > 1 &&
              zoom === 1 &&
              Math.abs(dx) > 52 &&
              Math.abs(dx) > Math.abs(dy) * 2
            )
              move(-Math.sign(dx));
          }
          start = null;
          remember();
        };
    stage.addEventListener(
      'wheel',
      (e) => {
        if (!popup && !e.ctrlKey && !e.metaKey && document.activeElement !== stage) return;
        if (!popup && !e.ctrlKey && !e.metaKey && zoom === 1 && e.deltaY > 0) return;
        e.preventDefault();
        zoomAt(zoom * Math.exp(-clamp(e.deltaY, -120, 120) * 0.003), ...local(e), true);
      },
      { passive: false },
    );
    el.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target === slider) {
        e.stopPropagation();
        return;
      }
      const key = e.key.toLowerCase();
      const cmd = { '+': 'plus', '=': 'plus', '-': 'minus', 0: 'fit', r: 'rotate', w: 'width', f: 'expand', m: 'pins' }[
        key
      ];
      if (popup && key === 'h') {
        if (el.classList.contains('av-focus')) actions.restore();
        else actions.hide();
      } else if (cmd && control(cmd) && (cmd !== 'pins' || pins.length)) actions[cmd]();
      else if (zoom > 1 && ['arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
        const step = e.shiftKey ? 160 : 46;
        if (key === 'arrowup') y += step;
        if (key === 'arrowdown') y -= step;
        if (key === 'arrowleft') x += step;
        if (key === 'arrowright') x -= step;
        draw();
      } else if (images.length > 1 && (key === 'arrowleft' || key === 'arrowright'))
        move(key === 'arrowleft' ? -1 : 1);
      else if (popup && key === 'escape') popup.close();
      else return;
      e.stopPropagation();
      e.preventDefault();
    });
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => draw(true));
    });
    observer.observe(stage);
    const api = {
      select,
      expand: fullscreen,
      destroy() {
        observer.disconnect();
        cancelAnimationFrame(frame);
        if (popup) host.style.minHeight = '';
        popup?.remove();
        popup = null;
        el.remove();
        mounts.delete(host);
      },
    };
    mounts.set(host, api);
    const prior = images[0].group ? null : recall();
    select(prior?.index ?? 0, prior);
    return api;
  };
})();
