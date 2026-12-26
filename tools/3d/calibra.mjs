// Calibra as fases, uma a uma: node tools/3d/calibra.mjs [solo|boreal_ignea|boreal_umbra|ignea_umbra ...] [fases de 0 a 23]
// Quem joga começa como o robô novato e termina perto do mediano. O alvo é com quantas vidas essa pessoa chega ao fim.
// Só imprime: copie os números para web/3d/dif.js depois de olhar a curva e confirmar com relata.mjs.
import { jogar } from './robo.mjs'; import { MUNDOS } from '../../web/3d/fases.js';
const arg = process.argv.slice(2), modos = arg.filter(a => !/^\d+$/.test(a)), so = arg.filter(a => /^\d+$/.test(a)).map(Number);
const ALVO = n => n < 6 ? [7.5, 5.8, 5, 4.6, 4.6, 4][n] : [5.6, 5.2, 4.8, 4.6, 4.6, 4][n % 6], TREINO = n => Math.min(.95, .3 + n * .04), GRADE = Array.from({ length: 11 }, (_, k) => +(.8 * 6.5 ** (k / 10)).toFixed(3)), TRIO = [['umbra'], ['boreal'], ['ignea']];
const vidas = (n, q, magos) => { const w = n / 6 | 0, i = n % 6, N = magos ? 8 : 9, k = TREINO(n); let s = 0; for (let seed = 1; seed <= N; seed++) s += (1 - k) * jogar(w, i, { estilo: 'novato', seed, magos: magos || TRIO[seed % 3], dif: q }).vid + k * jogar(w, i, { seed, magos: magos || TRIO[seed % 3], dif: q }).vid; return s / N; };
for (const modo of modos.length ? modos : ['solo', 'boreal_ignea', 'boreal_umbra', 'ignea_umbra']) { const magos = modo === 'solo' ? null : modo.split('_'), D = [];
  for (let n = 0; n < 24; n++) { if (so.length && !so.includes(n)) continue; const L = []; for (let g = GRADE.length - 1; g >= 0; g--) { L[g] = vidas(n, GRADE[g], magos); if (L[g] >= 9.5 && (L[g+1] ?? 0) >= 9.5 || g < GRADE.length - 2 && L[g] > ALVO(n) + 1 && L[g+1] > ALVO(n) + 1 && L[g+2] > ALVO(n) + 1) break; } // a curva desce com a densidade: começa do difícil e para quando já ficou fácil
    const M = L.map((v, k) => (v * 2 + (L[k-1] ?? v) + (L[k+1] ?? v)) / 4); let b = GRADE.length - 1; M.forEach((v, k) => { if (Math.abs(v - ALVO(n)) < Math.abs(M[b] - ALVO(n))) b = k; }); D.push(GRADE[b]); console.log(modo, `${(n / 6 | 0) + 1}.${n % 6 + 1}`, MUNDOS[n / 6 | 0].fases[n % 6].nome.padEnd(24), GRADE[b], 'vidas', M[b].toFixed(1), 'alvo', ALVO(n)); }
  console.log(modo, JSON.stringify(D)); }
