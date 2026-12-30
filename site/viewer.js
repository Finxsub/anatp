/* Shared atlas, comparison and practice image inspector. No page-level handlers. */
(() => {
  const paths = {
    rotate: 'M20 10a8 8 0 1 0 0 5M20 4v6h-6',
    expand: 'M14 3h7v7m0-7-7 7M10 21H3v-7m0 7 7-7',
    close: 'M6 6l12 12M18 6 6 18',
    back: 'M15 6l-6 6 6 6',
    forward: 'M9 6l6 6-6 6',
    link: 'M14 4h6v6m0-6-9 9M9 5H4v15h15v-5',
  };
  const svg = (name) =>
    `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
  const tool = (id, label) =>
    `<button type="button" data-av="${id}" title="${label}" aria-label="${label}">${svg(id)}</button>`;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const mounts = new WeakMap();
  window.mountViewer = function (host, images, { practice = false, initialIndex = 0, onSelect, scrollPanel } = {}) {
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
        <select class="av-zoom" aria-label="Image zoom" title="Image zoom">
          <option value="reset">Fit</option>
          <option value="width">Fit width</option>
          ${[125, 150, 200, 300, 400, 600, 800].map(n => `<option value="${n}">${n}%</option>`).join('')}
          <option value="custom" hidden></option>
        </select>
        ${tool('rotate', 'Rotate right (R)')}<button type="button" data-av="hide">Hide controls</button>${tool('expand', 'Expand image (F)')}
      </div>
      </div>
      <div class="av-stage" tabindex="0" role="group" aria-label="Image. Click to zoom with the wheel until the pointer leaves. Double tap or press plus to zoom. W fits the width. Drag or use arrow keys to pan when zoomed. Swipe or use left and right at original size to change views. Press 0 to reset.">
        <div class="av-plane"></div>
        <span class="av-message" role="status"></span>
      </div>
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
      expand = control('expand');
    const sources = get('.av-sources');
    const zoomMenu = get('.av-zoom');
    const floating = get('.av-float');
    const rotate = control('rotate');
    const lastImage = new Map();
    for (const [name, indices] of groups) {
      if (!name) continue;
      sources.hidden = false;
      if (groups.size === 1) {
        sources.textContent = name;
        sources.classList.add('av-single');
        break;
      }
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
    const touches = new Map();
    let index = -1,
      zoom = 1,
      x = 0,
      y = 0,
      turn = 0,
      top = 0;
    let w = 0,
      h = 0,
      image,
      popup,
      start,
      tap,
      gesture,
      frame;
    function draw(instant = false) {
      if (!image?.naturalWidth || !stage.clientWidth) return;
      const bw = stage.clientWidth;
      const odd = turn % 2;
      // Reserve space only if the floating toolbar would obscure the image.
      const aspect = odd ? image.naturalHeight / image.naturalWidth : image.naturalWidth / image.naturalHeight;
      top = popup && floating.offsetWidth && (bw - stage.clientHeight * aspect) / 2 < bw - floating.offsetLeft
        ? floating.offsetTop + floating.offsetHeight + 4
        : 0;
      const bh = stage.clientHeight - top;
      if (bh <= 0) return;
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
        transform: `translate(-50%,-50%) translate(${x}px,${y + top / 2}px) rotate(${turn * 90}deg) scale(${zoom})`,
      });
      const percent = String(Math.round(zoom * 100));
      const fitted = zoom === 1 && (turn - (images[index].quarterTurns || 0)) % 4 === 0;
      zoomMenu.value = fitted ? 'reset' : percent;
      if (!zoomMenu.value) {
        const custom = zoomMenu.lastElementChild;
        if (custom.textContent !== percent + '%') custom.textContent = percent + '%';
        zoomMenu.value = 'custom';
      }
    }
    const reset = () => {
      turn = images[index].quarterTurns || 0;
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
    // Wheel activation is local to the image under the pointer. Keyboard
    // focus can remain on the stage even after the pointer leaves it.
    function releaseWheel() {
      stage.classList.remove('av-wheel');
    }
    stage.addEventListener('pointerleave', releaseWheel);
    stage.addEventListener('blur', releaseWheel);
    function select(n) {
      releaseWheel();
      w = h = 0;
      tap = null;
      const previous = index;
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
      turn = item.quarterTurns || 0;
      x = y = 0;
      zoom = 1;
      zoomMenu.value = 'reset';
      zoomMenu.disabled = rotate.disabled = true;
      stage.classList.remove('av-enlarged');
      plane.replaceChildren();
      plane.hidden = true;
      message.textContent = 'Loading…';
      image = document.createElement('img');
      image.alt = practice ? (item.target ? 'Pinned station image' : 'College station image') : item.caption || 'Study image';
      image.draggable = false;
      image.onload = (event) => {
        if (event.target !== image) return;
        message.textContent = '';
        zoomMenu.disabled = rotate.disabled = false;
        plane.hidden = false;
        draw(true);
      };
      image.onerror = (event) => {
        if (event.target === image) message.textContent = 'Image unavailable';
      };
      plane.append(image);
      image.src = item.src;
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
      if (previous !== index) onSelect?.(index);
    }
    function centerThumbnail() {
      const current = strip.children[index];
      if (current && strip.clientWidth) {
        strip.scrollLeft = current.offsetLeft - (strip.clientWidth - current.offsetWidth) / 2;
      }
    }
    function fullscreen() {
      releaseWheel();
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
        y = Math.max(0, ((turn % 2 ? w : h) * zoom - stage.clientHeight + top) / 2);
        draw();
      },
      reset,
      expand: fullscreen,
    };
    zoomMenu.onchange = () => {
      const value = zoomMenu.value;
      if (value === 'reset' || value === 'width') actions[value]();
      else if (value !== 'custom') zoomAt(Number(value) / 100);
      stage.focus({ preventScroll: true });
    };
    Object.keys(actions).forEach((name) => {
      if (control(name)) control(name).onclick = actions[name];
    });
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
      return [e.clientX - rect.left - rect.width / 2, e.clientY - rect.top - (rect.height + top) / 2];
    }
    function points() {
      const [a, b] = touches.values();
      if (!b) return [...a, 1];
      return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.max(1, Math.hypot(a[0] - b[0], a[1] - b[1]))];
    }
    stage.onpointerdown = (e) => {
      if (e.button !== 0) return;
      if (touches.size) tap = null;
      stage.focus({ preventScroll: true });
      if (!popup && e.pointerType === 'mouse') stage.classList.add('av-wheel');
      stage.setPointerCapture(e.pointerId);
      touches.set(e.pointerId, local(e));
      gesture = points();
      start = touches.size === 1 ? [...gesture, Date.now()] : null;
    };
    stage.onpointermove = (e) => {
      if (!touches.has(e.pointerId) || !image.naturalWidth) return;
      touches.set(e.pointerId, local(e));
      const [a, b, d] = points();
      const drag = e.pointerType === 'touch' && touches.size === 1 && zoom > 1;
      const requestedY = y + b - gesture[1];
      x += a - gesture[0];
      y = requestedY;
      zoomAt((zoom * d) / gesture[2], a, b, true);
      // Enlarged images handle touch panning themselves. Pass unused
      // vertical movement to the document instead of trapping the swipe.
      if (drag && !popup && Math.abs(y - requestedY) > 0.01) {
        start = tap = null;
        if (scrollPanel && getComputedStyle(scrollPanel).overflowY === 'auto') {
          scrollPanel.scrollTop += y - requestedY;
        } else {
          window.scrollBy(0, y - requestedY);
          // The stage moved under the finger. Rebase the next drag delta.
          touches.set(e.pointerId, local(e));
          gesture = points();
          return;
        }
      }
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
            if (Math.hypot(dx, dy) < 7 && image.naturalWidth) {
              if (tap && Date.now() - tap[2] < 380 && Math.hypot(a - tap[0], b - tap[1]) < 30) {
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
        };
    stage.addEventListener(
      'wheel',
      (e) => {
        if (!e.deltaY) return;
        // An ordinary wheel can keep reading past Fit or maximum zoom.
        // Never let a pinch or a modifier gesture zoom the browser instead.
        const atLimit = (zoom === 1 && e.deltaY > 0) || (zoom === 8 && e.deltaY < 0);
        const zooming = popup || e.ctrlKey || e.metaKey || (stage.classList.contains('av-wheel') && !atLimit);
        const target = zooming ? stage : scrollPanel;
        if (!target) return;
        const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? target.clientHeight : 1;
        if (!zooming) {
          // Only split layouts have a separate scrolling answer pane.
          // Leave stacked pages and horizontal gestures to the browser.
          if (!e.shiftKey && Math.abs(e.deltaY) > Math.abs(e.deltaX) && getComputedStyle(target).overflowY === 'auto')
            target.scrollTop += e.deltaY * unit;
          return;
        }
        if (!image.naturalWidth) return;
        e.preventDefault();
        tap = null;
        const delta = clamp(e.deltaY * unit, -120, 120);
        zoomAt(zoom * Math.exp(-delta * 0.003), ...local(e), true);
      },
      { passive: false },
    );
    el.addEventListener('keydown', (e) => {
      if (e.target === zoomMenu || e.ctrlKey || e.metaKey || e.altKey) return;
      const key = e.key.toLowerCase();
      const cmd = { '+': 'plus', '=': 'plus', '-': 'minus', 0: 'reset', r: 'rotate', w: 'width', f: 'expand' }[
        key
      ];
      if (popup && key === 'h') {
        if (el.classList.contains('av-focus')) actions.restore();
        else actions.hide();
      } else if (cmd && (cmd === 'expand' || image.naturalWidth)) {
        if (!e.repeat || cmd === 'plus' || cmd === 'minus') actions[cmd]();
      } else if (zoom > 1 && ['arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
        const step = e.shiftKey ? 160 : 46;
        if (key === 'arrowup') y += step;
        if (key === 'arrowdown') y -= step;
        if (key === 'arrowleft') x += step;
        if (key === 'arrowright') x -= step;
        draw();
      } else if (images.length > 1 && (key === 'arrowleft' || key === 'arrowright'))
        move(key === 'arrowleft' ? -1 : 1);
      else if (popup && key === 'escape') popup.close();
      else if (key === 'escape' && stage.classList.contains('av-wheel')) releaseWheel();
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
    select(Number.isInteger(initialIndex) && images[initialIndex] ? initialIndex : 0);
    return api;
  };
})();
