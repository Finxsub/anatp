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

// Offline only. Compose two orthographic views on a single study plate.
function render(topic, gl) {
    const canvas = gl.canvas;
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

      const density = 1;
      canvas.width = Math.round(1024 * density);
      canvas.height = Math.round(1240 * density);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const a = Math.cos(yaw), b = Math.sin(yaw), c = Math.cos(pitch), d = Math.sin(pitch);
      const k = 1.76 * Math.min(canvas.width, canvas.height) * zoom / size;
      gl.uniform3f(uniform('scale'), k / canvas.width, k / canvas.height, -1 / 40000);
      gl.uniformMatrix3fv(uniform('rotation'), false, [a,-b*d,b*c, b,a*d,-a*c, 0,c,d]);
      for (const m of meshes) {
        if (m.background && !showBones) continue;
        const tint = m.background ? [.5,.62,.71] : region ? [1,.4,.32] : [1,.9,.74];
        gl.uniform3fv(uniform('tint'), tint);
        attribute('point', m.points, gl.SHORT);
        attribute('normal', m.normals, gl.FLOAT);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.indices);
        gl.drawElements(gl.TRIANGLES, m.count, gl.UNSIGNED_SHORT, 0);
      }
    }
    const plate = document.createElement('canvas');
    plate.width = 2048;
    plate.height = canvas.height = 1240;
    const ctx = plate.getContext('2d');
    ctx.fillStyle = '#101e2b';
    ctx.fillRect(0, 0, plate.width, plate.height);
    const side = /Pterion|Hip bone|Masseter|Vastus lateralis|Deltoid|Gluteus medius|Sternocleidomastoid/.test(topic.name);
    const back = /Triceps|Gluteus maximus|Biceps femoris|Semitendinosus|Semimembranosus|Gastrocnemius|Soleus|Trapezius|Scapula/.test(topic.name);
    const top = /vertebra|Atlas ·|Axis ·|Vertebra|rib|sutures/.test(topic.name);
    const base = topic.name.startsWith('Skull base');
    yaw = side ? Math.PI / 2 : back ? Math.PI : 0;
    pitch = top ? Math.PI / 2 : base ? -Math.PI / 2 : 0;
    zoom = 1;
    for (let i = 0; i < 2; i++) {
      draw();
      ctx.drawImage(canvas, i * 1024, 0);
      if (region) {
        showBones = false;
        yaw += .55;
      } else if (pitch) pitch = 0;
      else yaw += Math.PI;
    }
    gl.deleteProgram(program);
    return plate.toDataURL('image/webp', .94).split(',')[1];
}
