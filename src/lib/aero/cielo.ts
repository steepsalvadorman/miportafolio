/** Cielo, colinas y esferas de cristal en un solo sombreador. Coordenadas en alturas de pantalla, con y hacia arriba. */
export const MAX_ESFERAS = 7;

export const vertice = `attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }`;

export const fragmento = `
precision highp float;
uniform vec2 uRes;
uniform float uT;
uniform float uLuz;
uniform bool uApilado;
uniform vec3 uEsfera[${MAX_ESFERAS}];
uniform vec3 uTinte[${MAX_ESFERAS}];

float azar(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float ruido(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(azar(i), azar(i + vec2(1, 0)), f.x), mix(azar(i + vec2(0, 1)), azar(i + vec2(1, 1)), f.x), f.y);
}
float nubes(vec2 p) {
  float v = 0., a = .5;
  for (int i = 0; i < 5; i++) { v += a * ruido(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; }
  return v;
}

/* x: posición; y: 0 suelo, 1 arriba; despeje: 1 deja el cielo limpio para leer encima. */
vec3 paisaje(vec2 p, float despeje) {
  vec3 c = mix(vec3(.62, .90, 1.), vec3(.10, .56, .90), smoothstep(.10, .42, p.y));
  c = mix(c, vec3(.01, .36, .72), smoothstep(.34, .78, p.y));
  c = mix(c, vec3(.0, .23, .54), smoothstep(.72, 1.1, p.y));
  c = mix(c, vec3(.0, .19, .48), despeje * .73 * smoothstep(.17, .36, p.y));
  float n = nubes(vec2(p.x * 1.7 - uT * .012, p.y * 3.6 + 3.));
  float capa = smoothstep(.42, .66, n) * smoothstep(.12, .24, p.y) * (1. - smoothstep(.42, .80, p.y));
  c = mix(c, mix(vec3(.78, .91, 1.), vec3(1.), smoothstep(.5, .8, n)), capa * mix(.95, .12, despeje));
  float l1 = .150 + .035 * sin(p.x * 2.1 + .6) + .014 * sin(p.x * 5.3);
  float l2 = .085 + .045 * sin(p.x * 1.5 + 3.4) + .012 * sin(p.x * 4.1 + 1.);
  float b = 2. / uRes.y;
  vec3 v1 = mix(vec3(.10, .52, .36), vec3(.45, .82, .40), smoothstep(l1 - .10, l1, p.y));
  c = mix(c, v1, 1. - smoothstep(l1 - b, l1 + b, p.y));
  float brisa = .5 + .5 * sin(p.x * 7. + p.y * 26. - uT * .5);
  vec3 v2 = mix(vec3(.10, .46, .06), vec3(.66, .90, .16), smoothstep(l2 - .13, l2, p.y));
  v2 += .05 * brisa * smoothstep(l2 - .1, l2, p.y);
  c = mix(c, v2, 1. - smoothstep(l2 - b, l2 + b, p.y));
  return c;
}

void main() {
  vec2 p = gl_FragCoord.xy / uRes.y;
  float ancho = uRes.x / uRes.y;
  float despeje = 1. - smoothstep(ancho * .38, ancho * .62, p.x);
  if (uApilado) despeje = smoothstep(.36, .46, p.y);
  vec3 c = paisaje(p, despeje);

  /* Resplandor detrás de la esfera mayor */
  float g = length(p - uEsfera[0].xy);
  c += vec3(.55, .75, .85) * .5 * exp(-g * g / max(.0004, uEsfera[0].z * uEsfera[0].z * 2.4));
  /* Pistas de luz y puntos que recorren las órbitas. */
  float radio = max(.001, uEsfera[0].z);
  vec2 local = (p - uEsfera[0].xy) / radio;
  if (g > radio && g < radio * 2.) {
    vec2 eje = mat2(.94, .342, -.342, .94) * local;
    float pixel = 1. / (radio * uRes.y);
    for (int j = 0; j < 2; j++) {
      vec2 curva = eje / vec2(1.64, .76 + .38 * float(j));
      float linea = abs(length(curva) - 1.);
      float fase = uT * .34 + float(j) * 2.;
      float punto = length(curva - vec2(cos(fase), sin(fase)));
      c += vec3(.65, .94, 1.) * (.48 * (1. - smoothstep(0., pixel * 1.6, linea))
        + .9 * (1. - smoothstep(.012, .023, punto)) + .32 * exp(-18. * punto));
      eje = mat2(.82, .572, -.572, .82) * eje;
    }
  }

  float borde = 1.5 / uRes.y;
  for (int i = 0; i < ${MAX_ESFERAS}; i++) {
    vec3 e = uEsfera[i];
    if (e.z < .002) continue;
    vec2 d = (p - e.xy) / e.z;
    float l = length(d);
    if (l > 1.02) continue;
    float z = sqrt(max(0., 1. - l * l));
    float rim = pow(1. - z, 2.4);
    vec3 s;
    if (i == 0) {
      /* Un mundo propio dentro del cristal, abombado como un ojo de pez */
      vec2 q = d / (.55 + z * .75);
      s = paisaje(vec2(4.1 + q.x * .30 + uT * .006, .20 + q.y * .27), 0.);
      s = mix(s, vec3(.0, .30, .62), rim * .75);
      s += vec3(.6, 1., .5) * .35 * smoothstep(.55, 0., length(d - vec2(.25, -.72)));
    } else {
      vec3 t = uTinte[i];
      s = mix(t * .85, t * 1.05, smoothstep(.7, -.6, d.y));
      s += (t + .25) * .75 * smoothstep(.95, 0., length((d - vec2(0., -.78)) * vec2(.8, 1.)));
      s = mix(s, t * .35, rim * .8);
    }
    s += vec3(.75, .95, 1.) * smoothstep(.88, .99, l) * .55;
    /* Brillo superior y destello */
    vec2 h = (d - vec2(0., .50)) / vec2(.70, .42);
    float brillo = 1. - smoothstep(.93, 1.02, length(h));
    s = mix(s, vec3(1.), brillo * mix(.04, i == 0 ? .52 : .62, smoothstep(.1, .95, d.y)));
    s += smoothstep(.12, .0, length((d - vec2(-.46, .56)) * vec2(1., 1.5))) * .9;
    c = mix(c, s, 1. - smoothstep(1. - borde / e.z, 1. + borde / e.z, l));
  }

  c = mix(vec3(1.), c, uLuz);
  gl_FragColor = vec4(c, 1.);
}`;
