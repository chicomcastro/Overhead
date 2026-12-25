// Vitórias e vidas por fase: node tools/3d/relata.mjs [partidas]. As sementes são outras, para não repetir as da calibragem.
import { jogar } from './robo.mjs'; import { MUNDOS } from '../../web/3d/fases.js'; import * as S from '../../web/3d/sim.js';
const N = +process.argv[2] || 24, PARES = { UB: ['umbra', 'boreal'], IB: ['ignea', 'boreal'], UI: ['umbra', 'ignea'] };
for (let w = 0; w < 4; w++) for (let i = 0; i < 6; i++) {
  const roda = o => { const R = Array.from({ length: N }, (_, k) => jogar(w, i, { ...o, seed: k + 501 })), m = f => R.reduce((s, x) => s + f(x), 0) / N; return { R, m, t: `${String(Math.round(100 * m(x => +x.v))).padStart(3)}% ${m(x => x.vid).toFixed(1).padStart(4)}` }; };
  const pa = roda({ estilo: 'parado' }), no = roda({ estilo: 'novato' }), me = roda({}), D = Object.entries(PARES).map(([n, magos]) => [n, roda({ magos }), roda({ magos, estilo: 'novato' })]);
  console.log(`${w + 1}.${i + 1} ${MUNDOS[w].fases[i].nome}`.padEnd(26), 'parado', pa.t, '| novato', no.t, '| mediano', me.t, '| dupla', D.map(([n, d, e]) => `${n} ${d.t} (novatos ${e.t})`).join('  '), '|', (me.m(x => x.t) / 60).toFixed(1), 'min', me.m(x => x.s).toFixed(0), 'saltos', MUNDOS[w].fases[i].chefe ? `| chefe ${me.m(x => x.viuChefe).toFixed(0)}s em campo, chegou à princesa ${Math.round(100 * me.m(x => x.chefeEntrou))}%` : '', [pa, no, me, ...D.flatMap(d => [d[1], d[2]])].some(q => q.R.some(x => x.trava)) ? 'TRAVOU' : '');
}
