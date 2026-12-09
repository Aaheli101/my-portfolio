import { prefersCalm } from './canvas';

/* start screen: a floating 3D bunny with headphones */
// Ray-marched in a small WebGL shader. Without WebGL the flat SVG star stays.
export function startBunny(star) {
  const calm = prefersCalm();
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl');
  if (!gl) return () => {};

  const vertex = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }';
  const fragment = `
    precision highp float;
    uniform float size, turn, nod;

    float ball(vec3 p, float r) { return length(p) - r; }
    float rod(vec3 p, vec3 a, vec3 b, float r) {
      vec3 pa = p - a, ba = b - a;
      return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0)) - r;
    }
    float soft(float a, float b, float k) {
      float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
      return mix(b, a, h) - k * h * (1.0 - h);
    }
    // how far forward the face is at (x, y), so the glasses can wrap around it
    float face(vec2 v) {
      vec2 h = abs((v - vec2(0.0, -0.15)) / vec2(0.78, 0.64));
      return 0.64 * pow(max(1.0 - pow(h.x, 2.4) - pow(h.y, 2.4), 0.0), 1.0 / 2.4);
    }
    // outline of one lens (negative inside), a rounded rectangle on each side
    float lens(vec2 v) {
      vec2 d = abs(vec2(abs(v.x) - 0.27, v.y + 0.1)) - vec2(0.185, 0.135) + 0.11;
      return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - 0.11;
    }
    // keep whichever surface is nearer; y remembers its material
    vec2 add(vec2 a, float d, float material) { return d < a.x ? vec2(d, material) : a; }

    vec2 scene(vec3 p) {
      vec3 q = vec3(abs(p.x), p.y, p.z); // left and right match

      // head: a squarish egg with a flattened base, and two round ears
      vec3 h = abs((p - vec3(0.0, -0.15, 0.0)) / vec3(0.78, 0.64, 0.64));
      float head = (pow(pow(h.x, 2.4) + pow(h.y, 2.4) + pow(h.z, 2.4), 1.0 / 2.4) - 1.0) * 0.62;
      head = -soft(-head, p.y + 0.72, 0.16);
      head = soft(head, ball(q - vec3(0.34, 0.46, 0.02), 0.29), 0.05);
      vec2 hit = vec2(head, 1.0);

      // pink inner ears and nose
      hit = add(hit, (length((q - vec3(0.345, 0.485, 0.235)) / vec3(0.19, 0.19, 0.11)) - 1.0) * 0.11, 2.0);
      hit = add(hit, ball(p - vec3(0.0, -0.23, 0.635), 0.034), 2.0);

      // white eyes
      hit = add(hit, ball(q - vec3(0.27, -0.1, 0.6), 0.064), 3.0);

      // glasses: two rims, a bridge and arms running back to the headphones
      float forward = p.z - face(p.xy) - 0.018;
      float rim = length(vec2(lens(p.xy), forward * 0.8)) - 0.022;
      float arm = length(vec2(length(vec2(q.x - clamp(q.x, 0.45, 0.78), q.y + 0.06)), forward * 0.8)) - 0.017;
      float bridge = rod(p, vec3(-0.1, -0.055, 0.66), vec3(0.1, -0.055, 0.66), 0.019);
      hit = add(hit, max(min(rim, arm) * 0.7, -p.z), 5.0);
      hit = add(hit, bridge, 5.0);

      // headphone cups
      vec3 c = q - vec3(0.84, -0.1, 0.0);
      vec2 d = vec2(length(c.yz) - 0.23, abs(c.x) - 0.11) + 0.09;
      float cup = min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - 0.09;
      cup = min(cup, (length((c - vec3(0.1, 0.0, 0.0)) / vec3(0.09, 0.14, 0.14)) - 1.0) * 0.09);
      hit = add(hit, cup, 4.0);

      // headband: a rounded arch from cup to cup
      vec2 r = abs(p.xy - vec2(0.0, 0.25)) - vec2(0.84, 0.68) + 0.46;
      float arch = min(max(r.x, r.y), 0.0) + length(max(r, 0.0)) - 0.46;
      hit = add(hit, max(length(vec2(arch, p.z)) - 0.045, 0.02 - p.y), 4.0);
      return hit;
    }

    void main() {
      vec2 uv = (gl_FragCoord.xy * 2.0 - size) / size;
      float c = cos(turn), s = sin(turn), tc = cos(nod), ts = sin(nod);
      mat3 m = mat3(c, 0.0, s,  0.0, 1.0, 0.0,  -s, 0.0, c) * mat3(1.0, 0.0, 0.0,  0.0, tc, -ts,  0.0, ts, tc);
      vec3 ro = m * vec3(0.0, 0.0, 5.0) + vec3(0.0, 0.12, 0.0);
      vec3 rd = m * normalize(vec3(uv * 1.18, -5.0));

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

      // site palette: black body, pink #ff2e9a, lime #cfff04
      vec3 base = vec3(0.055, 0.05, 0.065);
      float gloss = 0.45;
      if (near.y > 4.5) { base = vec3(0.94); gloss = 0.35; }                      // glasses frame
      else if (near.y > 3.5) { base = vec3(0.812, 1.0, 0.016); gloss = 0.4; }     // headphones
      else if (near.y > 2.5) { base = vec3(1.0); gloss = 0.2; }                   // eyes
      else if (near.y > 1.5) { base = vec3(1.0, 0.18, 0.604); gloss = 0.4; }      // inner ears, nose
      else if (p.z > 0.3 && lens(p.xy) < 0.0) {
        // tinted glass with two slanted reflections that slide as the head turns
        float u = p.x - sign(p.x) * 0.27 + (p.y + 0.1) * 0.8 + turn * 0.12;
        float glint = (1.0 - smoothstep(0.022, 0.038, abs(u + 0.07))) * 0.5
                    + (1.0 - smoothstep(0.006, 0.016, abs(u - 0.005))) * 0.4;
        base = mix(vec3(0.1, 0.07, 0.24), vec3(0.34, 0.26, 0.55), smoothstep(0.03, -0.24, p.y));
        base = mix(base, vec3(0.92, 0.95, 1.0), glint);
        gloss = 0.7;
      }

      vec3 key = normalize(vec3(-0.45, 0.6, 0.65));
      float light = max(dot(n, key), 0.0);
      vec3 col = base * (0.64 + 0.4 * light);
      // shine: a tight highlight from the lamp and a smaller one from the other side
      vec3 mirror = reflect(vec3(0.0, 0.0, -1.0), n);
      col += gloss * pow(max(dot(mirror, key), 0.0), 40.0);
      col += gloss * 0.45 * pow(max(dot(mirror, normalize(vec3(0.7, 0.25, 0.5))), 0.0), 60.0);
      // colour from the dot field bouncing onto the edges
      float side = 1.0 - max(n.z, 0.0);
      vec3 bounce = mix(vec3(1.0, 0.18, 0.6), vec3(0.36, 0.0, 1.0), smoothstep(-0.6, 0.6, n.x));
      // stronger on the black body, so its outline stands out from the dark panel
      float edge = near.y < 1.5 ? 0.85 : 0.2;
      col = mix(col, bounce, side * side * side * edge);
      gl_FragColor = vec4(min(col, 1.0), 1.0);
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

  const pixels = 600; // about twice the CSS size, for smooth edges
  canvas.width = canvas.height = pixels;
  gl.viewport(0, 0, pixels, pixels);
  gl.uniform1f(gl.getUniformLocation(program, 'size'), pixels);
  const turn = gl.getUniformLocation(program, 'turn');
  const nod = gl.getUniformLocation(program, 'nod');

  canvas.setAttribute('class', 'art-star art-3d');
  star.style.display = 'none';
  star.after(canvas);
  let frameId = 0;

  (function frame(now) {
    if (scrollY <= innerHeight) {
      const t = calm ? 0 : now / 1000;
      gl.uniform1f(turn, calm ? 0.25 : 0.6 * Math.sin(t * 0.7)); // looks left, then right
      gl.uniform1f(nod, 0.08 + 0.05 * Math.sin(t * 1.1));
      canvas.style.translate = `0 ${Math.sin(t * 1.4) * 9}px`; // gentle float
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
