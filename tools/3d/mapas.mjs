// Converte os mapas escolhidos do 2D em fases do 3D. Entrada: mapas2d.json, com os mapas de TERRITORIES (web/game.js) (coordenadas em metros, torre-mãe no fim do caminho).
import fs from 'fs';
const M = JSON.parse(fs.readFileSync('mapas2d.json')), E = 32, r1 = v => Math.round(v * 10) / 10;
const seg = (x, z, a, b) => { const dx = b[0]-a[0], dz = b[1]-a[1], f = Math.max(0, Math.min(1, ((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1))); return Math.hypot(x-a[0]-dx*f, z-a[1]-dz*f); };
const usar = { serpent:0, comb:0, ziggy:0, fork:0, horseshoe:0, delta:0, 'f-trilha':0, 'f-clareira':0, 'f-raizes':0, 'f-neblina':0, 'f-ruinas':0, 'f-arvoredo':0, 'v-cratera':0, 'v-lava':0, 'v-ponte':0, 'v-forja':0, 'v-abismo':0, 'v-trono':0, 'o-cais':0, 'o-maremoto':0, 'o-farol':0, 'o-recife':0, 'o-abismo':0, 'f-pantano':0 };
const out = {};
for (const id in usar) {
  const m = M[id], cam = m.p.map(p => p.map(([x, y]) => [r1((x-640)/E), r1((y-360)/E)])), fim = cam[0].at(-1);
  for (const p of cam) if (p.at(-1).join() !== fim.join()) { const i = cam[0].findIndex(q => q.join() === p.at(-1).join()); if (i < 0) throw id; p.push(...cam[0].slice(i+1)); }
  // entrada recuada para dentro do cenário
  const dc = (x, z) => Math.min(...cam.flatMap(p => p.slice(1).map((b, i) => seg(x, z, p[i], b)))), ent = cam.map(p => p[0]);
  const ok = (x, z, S) => dc(x, z) >= 1.45 && Math.hypot(x-fim[0], z-fim[1]) > 3 && ent.every(e => Math.hypot(x-e[0], z-e[1]) > 4.4) && S.every(s => Math.hypot(x-s[0], z-s[1]) > 2.9) && Math.abs(x) < 20 && Math.abs(z) < 11.5;
  const cob = (x, z) => { let c = 0; for (const p of cam) for (let i = 1; i < p.length; i++) { const L = Math.hypot(p[i][0]-p[i-1][0], p[i][1]-p[i-1][1]); for (let s = 0; s < L; s += .5) if (Math.hypot(p[i-1][0]+(p[i][0]-p[i-1][0])*s/L-x, p[i-1][1]+(p[i][1]-p[i-1][1])*s/L-z) < 5) c++; } return c; };
  const S = []; for (const [x, y] of m.n) { const q = [r1((x-640)/E), r1((y-360)/E)]; if (ok(...q, S) && cob(...q) > 12) S.push(q); }
  const C = []; for (let x = -19.5; x <= 19.5; x += .5) for (let z = -11; z <= 11; z += .5) C.push([x, z, cob(x, z) - .4 * Math.abs(dc(x, z) - 2) * 4]); C.sort((a, b) => b[2] - a[2]);
  for (const [x, z] of C) { if (S.length >= 13) break; if (ok(x, z, S) && cob(x, z) > 12) S.push([x, z]); }
  out[id] = { cam, lug: S }; console.log(id, 'caminhos', cam.length, 'lugares', S.length, 'compr', cam.map(p => p.slice(1).reduce((s, b, i) => s + Math.hypot(b[0]-p[i][0], b[1]-p[i][1]), 0) | 0).join('/'));
}
fs.writeFileSync('../../web/3d/mapas.js', '// Gerado de web/game.js (versão 2D) por tools/3d/mapas.mjs\nexport const MAPAS = {\n' + Object.entries(out).map(([k, v]) => `  '${k}': ${JSON.stringify(v)}`).join(',\n') + '\n};\n');
