// Metas de estrelas por fase: node tools/3d/metas.mjs [partidas]. Escreve web/3d/metas.js.
// Duas estrelas é a mediana do robô mediano. Três é a mediana do craque.
import fs from 'fs'; import { jogar } from './robo.mjs';
const N = +process.argv[2] || 24, TRIO = [['umbra'], ['boreal'], ['ignea']], q = (L, p) => L[Math.min(L.length - 1, Math.floor(L.length * p))] ?? 0, red = v => Math.round(v / 50) * 50;
const mede = magos => Array.from({ length: 24 }, (_, n) => { const roda = estilo => Array.from({ length: N }, (_, k) => jogar(n / 6 | 0, n % 6, { estilo, seed: k + 201, magos: magos || TRIO[k % 3] })).filter(x => x.v).map(x => x.pts).sort((a, b) => a - b), me = roda('mediano'), cr = roda('craque'), dois = red(q(me, .5)), tres = red(Math.max(q(cr, .55), dois * 1.12)); console.log(magos?.join('+') || 'solo', n, dois, tres); return [dois, tres]; });
const META = mede(), D = {}; for (const m of ['boreal_ignea', 'boreal_umbra', 'ignea_umbra']) D[m] = mede(m.split('_'));
fs.writeFileSync(new URL('../../web/3d/metas.js', import.meta.url), `// Pontos para duas e três estrelas, medidos por tools/3d/metas.mjs. Mudou regra, onda ou dif.js, rode de novo.\nexport const META = ${JSON.stringify(META)};\n// Como no Overcooked, a meta muda com o número de jogadores.\nexport const METADUPLA = {\n${Object.entries(D).map(([k, L]) => `  ${k}: ${JSON.stringify(L)},`).join('\n')}\n};\n`);
