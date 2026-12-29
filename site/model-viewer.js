// Load the shared geometry only when a 3D view is requested. The HTML export
// contains the same data inline so the viewer also works without a network.
let modelRequest;
function loadModels() {
  if (window.anatomy3D) return Promise.resolve();
  return modelRequest ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'models.js';
    script.onload = resolve;
    script.onerror = () => {
      modelRequest = null;
      reject(new Error('The model library could not be loaded.'));
    };
    document.head.append(script);
  });
}

function geometry(parts, name) {
  const [length, data] = parts[name];
  const bytes = Uint8Array.from(atob(data), c => c.charCodeAt(0));
  const points = new Int16Array(bytes.buffer, 0, length);
  const indices = new Uint16Array(bytes.buffer, length * 2);
  const normals = new Float32Array(length);
  for (let i = 0; i < indices.length; i += 3) {
    const a = indices[i] * 3, b = indices[i + 1] * 3, c = indices[i + 2] * 3;
    const x = points[b] - points[a], y = points[b + 1] - points[a + 1], z = points[b + 2] - points[a + 2];
    const u = points[c] - points[a], v = points[c + 1] - points[a + 1], w = points[c + 2] - points[a + 2];
    for (const j of [a, b, c]) {
      normals[j] += y * w - z * v;
      normals[j + 1] += z * u - x * w;
      normals[j + 2] += x * v - y * u;
    }
  }
  return { points, indices, normals };
}

function modelProgram(gl) {
  const program = gl.createProgram();
  function add(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  add(gl.VERTEX_SHADER, `
    attribute vec3 point, normal;
    uniform vec3 center, scale;
    uniform mat3 rotation;
    varying vec3 n;
    void main() {
      n = rotation * normalize(normal);
      gl_Position = vec4((rotation * (point - center)) * scale, 1.);
    }`);
  add(gl.FRAGMENT_SHADER, `
    precision mediump float;
    varying vec3 n;
    uniform vec3 tint;
    void main() {
      vec3 face = normalize(n);
      if (face.z < 0.) face = -face;
      float glow = max(0., dot(face, normalize(vec3(-.4,.6,1.))));
      float edge = pow(1. - face.z, 3.);
      gl_FragColor = vec4(tint * (.32 + .76 * glow) + .16 * edge, 1.);
    }`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  return program;
}

function mountModel(host, topic) {
  host.innerHTML = `<div class="av model">
    <div class="av-tools">
      <div class="av-zoom">
        <button aria-label="Zoom out" data-action="out">−</button>
        <button aria-label="Reset view" data-action="reset">Reset</button>
        <button aria-label="Zoom in" data-action="in">+</button>
      </div>
      ${topic.ch === 2 ? '<button data-action="context" aria-pressed="true">Bones</button>' : ''}
      <button data-action="flip">Turn 180°</button>
    </div>
    <div class="av-stage"><canvas tabindex="0" aria-label="3D anatomy. Drag or use arrow keys to rotate"></canvas>
    <span class="av-message" role="status">Loading model…</span></div>
    <div class="av-credit"><span>Drag to rotate · Arrow keys</span>
    <a href="https://github.com/Z-Anatomy/Models-of-human-anatomy/tree/cf1967839387baf412c50b47fc6a63fff30618a3" target="_blank" rel="noopener">Z-Anatomy · CC BY-SA 4.0</a></div>
    </div>`;
  let disposed = false, observer, gl, frame;
  const canvas = host.querySelector('canvas');
  const message = host.querySelector('.av-message');
  const button = key => host.querySelector('[data-action="' + key + '"]');
  loadModels().then(() => {
    if (disposed) return;
    gl = canvas.getContext('webgl', { antialias: true });
    if (!gl) throw Error('WebGL unavailable');
    const program = modelProgram(gl);
    const uniform = name => gl.getUniformLocation(program, name);
    const { parts, models, context } = anatomy3D;
    const [names, region] = models[topic.name];
    const min = [Infinity, Infinity, Infinity], max = min.map(x => -x);
    const buffer = (target, data) => {
      const b = gl.createBuffer();
      gl.bindBuffer(target, b);
      gl.bufferData(target, data, gl.STATIC_DRAW);
      return b;
    };
    const meshes = [...names, ...(context[region] || [])].map((name, i) => {
      const { points, normals, indices } = geometry(parts, name);
      const background = i >= names.length;
      if (!background) points.forEach((v, j) => {
        min[j % 3] = Math.min(min[j % 3], v);
        max[j % 3] = Math.max(max[j % 3], v);
      });
      return {
        background,
        points: buffer(gl.ARRAY_BUFFER, points),
        normals: buffer(gl.ARRAY_BUFFER, normals),
        indices: buffer(gl.ELEMENT_ARRAY_BUFFER, indices),
        count: indices.length,
      };
    });
    const center = min.map((v, i) => (v + max[i]) / 2);
    const size = Math.max(...max.map((v, i) => v - min[i]));
    gl.uniform3fv(uniform('center'), center);
    const attribute = (name, b, type) => {
      const index = gl.getAttribLocation(program, name);
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.enableVertexAttribArray(index);
      gl.vertexAttribPointer(index, 3, type, false, 0, 0);
    };
    let yaw, pitch, zoom, showBones = true;
    function draw() {
      if (!canvas.clientWidth || !canvas.clientHeight) return;
      const density = Math.min(2, devicePixelRatio);
      canvas.width = Math.round(canvas.clientWidth * density);
      canvas.height = Math.round(canvas.clientHeight * density);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const a = Math.cos(yaw), b = Math.sin(yaw), c = Math.cos(pitch), d = Math.sin(pitch);
      const k = 1.55 * Math.min(canvas.width, canvas.height) * zoom / size;
      gl.uniform3f(uniform('scale'), k / canvas.width, k / canvas.height, -1 / 40000);
      gl.uniformMatrix3fv(uniform('rotation'), false, [a,-b*d,b*c, b,a*d,-a*c, 0,c,d]);
      for (const m of meshes) {
        if (m.background && !showBones) continue;
        const tint = m.background ? [.52,.61,.67] : region ? [1,.4,.32] : [1,.9,.74];
        gl.uniform3fv(uniform('tint'), tint);
        attribute('point', m.points, gl.SHORT);
        attribute('normal', m.normals, gl.FLOAT);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.indices);
        gl.drawElements(gl.TRIANGLES, m.count, gl.UNSIGNED_SHORT, 0);
      }
    }
    function refresh() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    }
    function reset() {
      yaw = /Triceps|Gluteus|Biceps femoris|Semitendinosus|Semimembranosus|Gastrocnemius|Soleus|Trapezius|Scapula/.test(topic.name) ? Math.PI : 0;
      if (/Pterion|Hip bone|Masseter|Vastus lateralis|Deltoid/.test(topic.name)) yaw = Math.PI / 2;
      pitch = /vertebra|Atlas ·|Axis ·|Vertebra|rib|sutures/.test(topic.name) ? 1.1 : 0;
      if (topic.name.startsWith('Skull base')) pitch = -Math.PI / 2;
      zoom = 1;
      refresh();
    }
    if (region) button('context').onclick = () => {
      showBones = !showBones;
      button('context').setAttribute('aria-pressed', showBones);
      refresh();
    };
    button('reset').onclick = reset;
    button('flip').onclick = () => { yaw += Math.PI; refresh(); };
    button('in').onclick = () => { zoom = Math.min(4, zoom * 1.3); refresh(); };
    button('out').onclick = () => { zoom = Math.max(.2, zoom / 1.3); refresh(); };
    let last;
    canvas.onpointerdown = e => {
      canvas.setPointerCapture(e.pointerId);
      last = e;
    };
    canvas.onpointermove = e => {
      if (!canvas.hasPointerCapture(e.pointerId) || last.pointerId !== e.pointerId) return;
      yaw -= (e.clientX - last.clientX) * .012;
      pitch += (e.clientY - last.clientY) * .012;
      last = e;
      refresh();
    };
    canvas.onkeydown = e => {
      const delta = { ArrowRight: [-1,0], ArrowLeft: [1,0], ArrowUp: [0,-1], ArrowDown: [0,1] }[e.key];
      if (!delta) return;
      e.preventDefault();
      yaw += delta[0] * .2;
      pitch += delta[1] * .2;
      refresh();
    };
    observer = new ResizeObserver(refresh);
    observer.observe(canvas);
    message.hidden = true;
    reset();
  }).catch(error => {
    console.error(error);
    message.textContent = '3D unavailable. Use Landmarks for the still image.';
  });
  return { destroy() {
    disposed = true;
    cancelAnimationFrame(frame);
    observer?.disconnect();
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  }};
}
