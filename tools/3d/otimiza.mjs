// Reduz triângulos mantendo as fronteiras de cor. Entrada: modelos-brutos.json
import fs from 'fs'; import { MeshoptSimplifier as MS } from 'meshoptimizer'; await MS.ready;
const A = JSON.parse(fs.readFileSync('modelos-brutos.json')), alvo = { cavaleiro: .3, vila: .3, torre: .55, mae: .6, arvore: .5, monte: .3, monte2: .28, cabeca: .8, cajado: .7, bruxo: .9, moita: .22, ave: .35 };
if (fs.existsSync('ave.json')) A.push(JSON.parse(fs.readFileSync('ave.json')));
const out = []; let ta = 0, tb = 0;
for (const m of A) { const q = new Int16Array(new Uint8Array(Buffer.from(m.pos, 'base64')).buffer), id = Buffer.from(m.mat, 'base64'), nM = m.cores.length, map = new Map(), P = [], At = [], I = [];
  for (let i = 0; i < id.length; i++) { const k = q[i*3] + ',' + q[i*3+1] + ',' + q[i*3+2] + ',' + id[i]; let j = map.get(k); if (j === undefined) { j = map.size; map.set(k, j); P.push(q[i*3] / 32767, q[i*3+1] / 32767, q[i*3+2] / 32767); for (let c = 0; c < nM; c++) At.push(c === id[i] ? 1 : 0); } I.push(j); }
  let ix = new Uint32Array(I), f = alvo[m.nome]; if (f) { const pf = new Float32Array(P); [ix] = MS.simplify(ix, pf, 3, Math.floor(I.length * f / 3) * 3, .03, ['Prune']); }
  const mats = [...map.keys()].map(k => +k.split(',')[3]), np = new Int16Array(ix.length * 3), nm = new Uint8Array(ix.length); ix.forEach((v, i) => { np.set([P[v*3], P[v*3+1], P[v*3+2]].map(x => Math.round(x * 32767)), i * 3); nm[i] = mats[v]; });
  ta += I.length / 3; tb += ix.length / 3; console.log(m.nome, I.length / 3, '->', ix.length / 3); out.push({ ...m, pos: Buffer.from(np.buffer).toString('base64'), mat: Buffer.from(nm).toString('base64') }); }
fs.writeFileSync('../../web/3d/modelos.json', '[\n' + out.map(x => JSON.stringify(x)).join(',\n') + '\n]'); console.log('total', ta, tb, fs.statSync('../../web/3d/modelos.json').size);
