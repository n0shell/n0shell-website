/* ========== ACIDWAVE: fondo generativo (WebGL, un solo shader) ========== */
(() => {
  'use strict';
  const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  /* mode 0 = fluido cromado · 1 = vórtice con grano · 2 = matriz de puntos LED */
  const FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 r, m; uniform float t, mode, k, cell, sy;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
/* Paleta: negro-violeta > #7209b7 > #9d4edd > #c77dff > #e9d5ff */
vec3 pal(float v){
  vec3 c=vec3(.03,.012,.06);
  c=mix(c,vec3(.447,.035,.718),smoothstep(.12,.42,v));
  c=mix(c,vec3(.616,.306,.867),smoothstep(.38,.62,v));
  c=mix(c,vec3(.78,.49,1.),smoothstep(.58,.8,v));
  return mix(c,vec3(.914,.835,1.),smoothstep(.8,.97,v));}
float flow(vec2 u){
  vec2 p=u*2.+vec2(0.,sy);
  for(int i=0;i<3;i++){p+=.6*vec2(sin(p.y*1.6+t*.22+float(i)*2.),cos(p.x*1.4-t*.18+float(i)));}
  return .5+.5*sin(p.x*2.2+p.y*1.4+fbm(p)*3.5);}
void main(){
  float s=min(r.x,r.y); vec2 sh=(m-.5)*vec2(.25,-.25);
  vec2 uv=(gl_FragCoord.xy-.5*r)/s+sh; vec3 col;
  if(mode<.5){                                   /* fluido cromado */
    float v=smoothstep(.25,.8,flow(uv));
    col=pal(v)+vec3(.85,.42,1.)*pow(v,9.)*.45;
  }else if(mode<1.5){                            /* vórtice + grano */
    float d=length(uv),a=atan(uv.y,uv.x);
    float v=.5+.5*sin(a*2.+d*8.-t*.45+fbm(uv*2.5+vec2(0.,sy))*2.5);
    v*=smoothstep(0.,.5,d)*.6+.4;
    col=pal(v+(h(gl_FragCoord.xy+floor(t*12.))-.5)*.45);
  }else{                                         /* matriz LED */
    vec2 c=(floor(gl_FragCoord.xy/cell)+.5)*cell;
    float v=flow(((c-.5*r)/s+sh)*1.2);
    float rad=cell*.52*smoothstep(.12,.85,v);
    float dd=1.-smoothstep(rad-1.2,rad,length(gl_FragCoord.xy-c));
    col=pal(.15+v*.85)*dd;
  }
  gl_FragColor=vec4(col*k,1.);
}`;

  /* Crea un renderer sobre un canvas; devuelve null si no hay WebGL */
  function make(cv, scale) {
    const g = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!g) return null;
    const sh = (ty, src) => { const s = g.createShader(ty); g.shaderSource(s, src); g.compileShader(s); return s; };
    const pr = g.createProgram();
    g.attachShader(pr, sh(g.VERTEX_SHADER, VS)); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(pr);
    if (!g.getProgramParameter(pr, g.LINK_STATUS)) return null;
    g.useProgram(pr);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    const a = g.getAttribLocation(pr, 'p'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
    const u = {}; ['r', 't', 'mode', 'k', 'cell', 'sy', 'm'].forEach(n => u[n] = g.getUniformLocation(pr, n));
    let W = 2, H = 2, d = 1;
    return {
      resize() {
        d = scale;   /* tamaño de cuadro fijo, independiente del DPR */
        W = Math.max(2, cv.clientWidth * d | 0); H = Math.max(2, cv.clientHeight * d | 0);
        if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
        g.viewport(0, 0, W, H);
      },
      draw(t, mode, k, mx, my, sy) {
        g.uniform2f(u.r, W, H); g.uniform1f(u.t, t); g.uniform1f(u.mode, mode); g.uniform1f(u.k, k);
        g.uniform1f(u.cell, 9 * d); g.uniform1f(u.sy, sy); g.uniform2f(u.m, mx, my);
        g.drawArrays(g.TRIANGLES, 0, 3);
      }
    };
  }

  const bg = make(document.getElementById('cv-bg'), .25);   /* 1 cuadro = ~4 px de pantalla: sube el valor para cuadros más pequeños */
  const K = .6;                                              /* intensidad alta, fija */
  let t = 0, last = performance.now(), mx = .5, my = .5, tx = .5, ty = .5;

  /* El ratón desplaza suavemente el campo; el scroll lo "arrastra" */
  addEventListener('pointermove', e => { tx = e.clientX / innerWidth; ty = e.clientY / innerHeight; }, { passive: true });
  addEventListener('resize', () => bg && bg.resize());

  /* Bucle siempre activo (solo se detiene si la pestaña está oculta) */
  function frame(now) {
    const dt = Math.min(.1, (now - last) / 1000); last = now;
    t += dt; mx += (tx - mx) * .04; my += (ty - my) * .04;
    if (!document.hidden && bg) bg.draw(t, 1, K, mx, my, scrollY * .0009);
    requestAnimationFrame(frame);
  }

  /* Foco de luz en las tarjetas siguiendo el cursor */
  document.querySelectorAll('.card').forEach(c => c.addEventListener('pointermove', e => {
    const b = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - b.left) + 'px'); c.style.setProperty('--my', (e.clientY - b.top) + 'px');
  }));

  bg && bg.resize();
  requestAnimationFrame(frame);
})();
