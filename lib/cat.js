import { prefersCalm } from './canvas';

/* start screen: a glossy black 3D cat head with pink light and silver eyes, turning slowly */
// Ray-marched in a small WebGL shader. Without WebGL the flat SVG star stays.
export function startCat(star) {
  const calm = prefersCalm();
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl');
  if (!gl) return () => {};

  const vertex = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }';
  const fragment = `
    precision highp float;
    uniform float size, turn, nod;
    uniform sampler2D room; // the live dot pattern behind the cat, so the metal can reflect it

    float ball(vec3 p, float r) { return length(p) - r; }
    float rod(vec3 p, vec3 a, vec3 b, float r) {
      vec3 pa = p - a, ba = b - a;
      return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0)) - r;
    }
    // a cone with rounded ends: wide at a, narrow at b
    float cone(vec3 p, vec3 a, vec3 b, float r1, float r2) {
      vec3 ba = b - a;
      float l2 = dot(ba, ba), rr = r1 - r2, a2 = l2 - rr * rr, il2 = 1.0 / l2;
      vec3 pa = p - a;
      float y = dot(pa, ba), z = y - l2;
      vec3 w = pa * l2 - ba * y;
      float x2 = dot(w, w), y2 = y * y * l2, z2 = z * z * l2;
      float k = sign(rr) * rr * rr * x2;
      if (sign(z) * a2 * z2 > k) return sqrt(x2 + z2) * il2 - r2;
      if (sign(y) * a2 * y2 < k) return sqrt(x2 + y2) * il2 - r1;
      return (sqrt(x2 * a2 * il2) + y * rr) * il2 - r1;
    }
    float soft(float a, float b, float k) {
      float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
      return mix(b, a, h) - k * h * (1.0 - h);
    }
    // keep whichever surface is nearer; y remembers its material
    vec2 add(vec2 a, float d, float material) { return d < a.x ? vec2(d, material) : a; }

    vec2 scene(vec3 p) {
      vec3 q = vec3(abs(p.x), p.y, p.z); // left and right match

      // head: a wide, rounded-square shape with a domed top, like the supplied picture
      vec3 h = abs((p - vec3(0.0, -0.15, 0.0)) / vec3(0.88, 0.78, 0.5));
      float head = (pow(pow(h.x, 3.0) + pow(h.y, 3.0) + pow(h.z, 2.2), 1.0 / 3.0) - 1.0) * 0.5;

      // two broad pointed ears at the top corners, flattened front to back
      vec3 e = vec3(q.xy, q.z * 1.6);
      float ear = cone(e, vec3(0.58, 0.4, 0.0), vec3(0.92, 0.86, 0.0), 0.31, 0.02) * 0.62;
      head = soft(head, ear, 0.1);
      vec2 hit = vec2(head, 1.0);

      // silver eyes and nose
      hit = add(hit, (length((q - vec3(0.4, -0.15, 0.462)) / vec3(0.08, 0.08, 0.034)) - 1.0) * 0.034, 3.0);
      hit = add(hit, (length((p - vec3(0.0, -0.41, 0.49)) / vec3(0.052, 0.036, 0.032)) - 1.0) * 0.032, 3.0);

      // small whiskers lying on the face, each side, ending well before the edge of the head
      // like the picture: an upper whisker that curves up and outwards, and a short flat one below it, in silver
      hit = add(hit, min(rod(q, vec3(0.58, -0.33, 0.438), vec3(0.51, -0.375, 0.459), 0.013), rod(q, vec3(0.51, -0.375, 0.459), vec3(0.45, -0.39, 0.474), 0.013)), 3.0);
      hit = add(hit, rod(q, vec3(0.46, -0.52, 0.451), vec3(0.55, -0.515, 0.424), 0.013), 3.0);
      return hit;
    }
    void main() {
      vec2 uv = (gl_FragCoord.xy * 2.0 - size) / size;
      float c = cos(turn), s = sin(turn), tc = cos(nod), ts = sin(nod);
      mat3 m = mat3(c, 0.0, s,  0.0, 1.0, 0.0,  -s, 0.0, c) * mat3(1.0, 0.0, 0.0,  0.0, tc, -ts,  0.0, ts, tc);
      vec3 ro = m * vec3(0.0, 0.0, 5.0) + vec3(0.0, 0.22, 0.0);
      vec3 rd = m * normalize(vec3(uv * 1.2, -5.0));

      float t = 3.4, found = 0.0;
      vec2 near = vec2(0.0);
      for (int i = 0; i < 90; i++) {
        near = scene(ro + rd * t);
        if (near.x < 0.0015) { found = 1.0; break; }
        t += near.x * 0.8;
        if (t > 6.8) break;
      }
      if (found < 0.5) { gl_FragColor = vec4(0.0); return; }

      vec3 p = ro + rd * t;
      vec2 e = vec2(0.002, 0.0);
      vec3 local = normalize(vec3(
        scene(p + e.xyy).x - scene(p - e.xyy).x,
        scene(p + e.yxy).x - scene(p - e.yxy).x,
        scene(p + e.yyx).x - scene(p - e.yyx).x));
      vec3 n = local * m; // back to screen space, so the lights stay put

      // site palette: black body, pink #ff2e9a, silver eyes
      vec3 base = vec3(0.045, 0.04, 0.055);
      float gloss = 0.5;
      bool body = near.y < 1.5;
      if (near.y > 2.5) { base = vec3(0.82, 0.83, 0.86); gloss = 0.9; }          // eyes, nose, mouth
      else if (near.y > 1.5) { base = vec3(1.0, 0.3, 0.64); gloss = 0.4; }        // inner ears, whiskers

      vec3 key = normalize(vec3(-0.3, 0.55, 0.75));
      float light = max(dot(n, key), 0.0);
      // metal: the body mostly shows what it reflects (a dark studio with a pink glow above and two soft lamps),
      // so the colours are the same as before but the surface reads as polished metal
      vec3 mirror = reflect(vec3(0.0, 0.0, -1.0), n);
      float up = mirror.y * 0.5 + 0.5;
      vec3 env = mix(vec3(0.02, 0.015, 0.03), vec3(1.0, 0.36, 0.62) * 0.6, smoothstep(0.4, 1.0, up));
      // what the metal sees around it: the real pattern and colours of the start screen, bent by the curved surface\r\n      vec2 look = vec2(0.5) + 0.5 * mirror.xy * 0.6;\r\n      vec3 room_ = (texture2D(room, look + vec2(0.007, 0.0)).rgb + texture2D(room, look - vec2(0.007, 0.0)).rgb + texture2D(room, look + vec2(0.0, 0.007)).rgb + texture2D(room, look - vec2(0.0, 0.007)).rgb) * 0.25; // softened\r\n      env = env * 0.6 + room_ * 1.0; // clearly visible, between subtle and mirror\r\n      env += vec3(1.0) * smoothstep(0.82, 0.95, dot(mirror, key)) * 1.1;
      env += vec3(0.75, 0.55, 1.0) * smoothstep(0.78, 0.93, dot(mirror, normalize(vec3(0.75, 0.2, 0.5)))) * 0.6;
      env += vec3(0.45, 0.12, 0.35) * exp(-abs(mirror.y + 0.2) * 7.0) * 0.4;
      float fres = 0.45 + 0.55 * pow(1.0 - max(n.z, 0.0), 3.0);
      vec3 tint = body ? vec3(0.92, 0.88, 0.98) : base;
      float metal = body ? 0.75 : 0.4; // eyes, nose and whiskers stay light silver
      vec3 col = mix(base * (0.55 + 0.35 * light), env * tint, metal * fres);
      // keep the pink crown from before
      if (body) col += vec3(1.0, 0.36, 0.62) * pow(max(dot(n, normalize(vec3(0.05, 0.8, 0.6))), 0.0), 3.4) * 0.45;
      // tight bright highlights, sharper than before
      col += gloss * 0.9 * pow(max(dot(mirror, key), 0.0), 120.0);
      col += gloss * 0.5 * pow(max(dot(mirror, normalize(vec3(0.7, 0.25, 0.5))), 0.0), 140.0);
      // colour from the dot field bouncing onto the edges, so the black outline reads on the dark panel
      float side = 1.0 - max(n.z, 0.0);
      vec3 bounce = mix(vec3(1.0, 0.18, 0.6), vec3(0.36, 0.0, 1.0), smoothstep(-0.6, 0.6, n.x));
      col = mix(col, bounce, side * side * side * (body ? 0.5 : 0.2));      float grey = dot(min(col, 1.0), vec3(0.299, 0.587, 0.114)); // black & white trial: no colour
      gl_FragColor = vec4(vec3(grey), 1.0);
    }`;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return () => {};
  gl.useProgram(program);

  // one triangle that covers the whole canvas
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const pixels = 700; // about twice the CSS size, for smooth edges
  canvas.width = canvas.height = pixels;
  gl.viewport(0, 0, pixels, pixels);
  gl.uniform1f(gl.getUniformLocation(program, 'size'), pixels);
  const turn = gl.getUniformLocation(program, 'turn');
  const nod = gl.getUniformLocation(program, 'nod');

  // the dot-pattern canvas behind the cat is copied into a texture every frame (black if it is missing)
  const source = document.getElementById('halftone');
  const room = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, room);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
  gl.uniform1i(gl.getUniformLocation(program, 'room'), 0);

  canvas.setAttribute('class', 'art-star art-3d art-cat');
  star.style.display = 'none';
  star.after(canvas);
  let frameId = 0;

  (function frame(now) {
    if (scrollY <= innerHeight) {
      const t = calm ? 0 : now / 1000;
      gl.uniform1f(turn, calm ? 0.45 : t * 0.7);            // a slow full turn, around and around
      gl.uniform1f(nod, 0.1 + 0.05 * Math.sin(t * 1.1));
      canvas.style.translate = `0 ${Math.sin(t * 1.4) * 9}px`; // gentle float
      if (source && source.width) {
        try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source); } catch { /* keep the last copy */ }
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    if (!calm) frameId = requestAnimationFrame(frame);
  })(0);

  return () => {
    cancelAnimationFrame(frameId);
    canvas.remove();
    star.style.display = '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  };
}











