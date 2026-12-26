// Protótipo em primeira pessoa: o bruxo tem corpo, anda, mira e ergue torre onde está. O resto das regras continua em sim.js, que não muda.
import * as S from './sim.js';
export const A = { vel: 4.6, olho: 1.25, tiro: .4, dano: 20, alcance: 13, folego: 4, respira: 3.5, susto: 1.1, fora: 2.6, perde: .25, estrada: 1.55, entre: 2.7, mae: 3.3, lx: 26, lz: 17, ima: 2.3, espera: 11 };
export const DIFP = [3.4, 3, 2.5], DIFA = [3.8, 3.4, 3]; // dificuldade das três fases do protótipo, calibrada com tools/3d/pessoa_robo.mjs
const dl = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], f = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(x - a[0] - dx * f, z - a[1] - dz * f); };
export const naEstrada = (F, x, z) => { let m = 1e9; for (const p of F.cam) for (let i = 1; i < p.length; i++) m = Math.min(m, dl(x, z, p[i-1], p[i])); return m; };
export const topo = t => t.ped != null ? 1.1 : (t.tipo === 'mao' ? 2.05 : 2.5) * (1 + .13 * (t.nivel - 1)) + .12;
const TAM = k => S.TROPA[k.tipo].chefe ? 2.4 : S.TROPA[k.tipo].hp > 200 ? 1.45 : 1;
export const alturaDe = k => k.voa ? 2.2 : .6 * TAM(k);
// alto: o bruxo não anda. Fica em pedestais e torres e salta entre eles.
export function novoP(F0, mago = 'umbra', obst = [], alto = false) {
  const F = { ...F0, lug: [], lugares: F0.lug }, g = S.novo(F, [mago]), m = F.mae, q = [...F0.lug].sort((a, b) => Math.hypot(a[0] - m[0], a[1] - m[1]) - Math.hypot(b[0] - m[0], b[1] - m[1]))[0];
  let perto = null, md = 1e9; for (const p of F.cam) for (let i = 1; i < p.length; i++) for (let f = 0; f <= 1; f += .1) { const x = p[i-1][0] + (p[i][0] - p[i-1][0]) * f, z = p[i-1][1] + (p[i][1] - p[i-1][1]) * f, d = Math.hypot(x - q[0], z - q[1]); if (d > 3 && d < md) { md = d; perto = [x, z]; } }
  const h = g.h = { x: q[0], z: q[1], y: 0, vx: 0, vz: 0, vy: 0, yaw: Math.atan2(perto[0] - q[0], perto[1] - q[1]), pitch: 0, fol: A.folego, inv: 0, resp: 0, fora: 0, cd: 0, sai: 0, quedas: 0, tiros: 0, andou: 0, noChao: 0, noAlto: 0 };
  g.obst = obst; g.soltas = []; g.pe = { id: -1, x: h.x, z: h.z, mae: true, pe: true, nivel: 1, carga: 0, off: 0, alcance: 0 }; g.magos[0].torre = g.pe; g.alto = alto; g.peds = alto ? F0.lug.map(([x, z], i) => ({ id: 'p' + i, ped: i, x, z, mae: true, pe: true, nivel: 1, carga: 0, off: 0, alcance: 0 })) : []; if (alto) { g.magos[0].torre = g.peds[F0.lug.indexOf(q)]; h.y = 1.1; } return g;
}
export const noAr = g => !!g.magos[0].indo, emCima = g => !noAr(g) && !g.magos[0].torre.pe ? g.magos[0].torre : null;
export const livres = g => g.peds.filter(p => !g.torres.some(t => !t.mae && t.x === p.x && t.z === p.z));
// Por que não dá para erguer aqui: null quer dizer que dá.
export function impede(g) { const h = g.h; if (g.alto) return noAr(g) ? 'ar' : emCima(g) ? 'torre' : null; if (noAr(g) || h.fora > 0 || h.y > .4) return 'ar'; if (emCima(g)) return 'torre'; if (naEstrada(g.F, h.x, h.z) < A.estrada) return 'estrada'; if (Math.hypot(h.x - g.F.mae[0], h.z - g.F.mae[1]) < A.mae || g.torres.some(t => !t.mae && Math.hypot(t.x - h.x, t.z - h.z) < A.entre)) return 'perto'; return null; }
export function ergue(g, tipo) {
  if (impede(g) || g.almas < S.TORRES[tipo].custo) return false; const h = g.h, L = g.F.lug; L.push([h.x, h.z]); if (!S.comando(g, 0, { a: 'construir', tipo, lugar: L.length - 1 })) { L.pop(); return false; }
  const M = g.magos[0], t = g.torres.at(-1); M.torre = t; M.esp = Math.max(M.esp, .4); h.vx = h.vz = h.vy = h.sai = 0; return true;
}
export const evolui = g => { const t = emCima(g); return !!t && S.comando(g, 0, { a: 'melhorar', id: t.id }); };
export function salta(g, id) { const h = g.h; if (h.fora > 0) return false; h.de = [h.x, h.y, h.z]; const p = g.peds.find(p => p.id === id); if (p) { const M = g.magos[0]; if (M.indo || M.esp > 0 || M.torre === p) return false; g.ev.push({ e: 'saiu', t: M.torre, para: p, m: 0 }); M.indo = p; M.tv = S.R.viagem; return true; } return S.comando(g, 0, { a: 'saltar', id }); }
export const chama = g => S.comando(g, 0, { a: 'onda' });
export const olhar = h => [Math.sin(h.yaw) * Math.cos(h.pitch), Math.sin(h.pitch), Math.cos(h.yaw) * Math.cos(h.pitch)];
const angulo = (h, o, x, y, z) => { const dx = x - h.x, dy = y - h.y - A.olho, dz = z - h.z, d = Math.hypot(dx, dy, dz) || 1; return [Math.acos(Math.max(-1, Math.min(1, (dx * o[0] + dy * o[1] + dz * o[2]) / d))), d]; };
// Quem está na mira, com ajuda: perto vale o corpo, longe vale um cone pequeno.
export function mira(g, ajuda = 1) { const h = g.h, o = olhar(h); let b = null, bs = 9; for (const k of g.cav) { if (k.morto) continue; const [a, d] = angulo(h, o, k.x, alturaDe(k), k.z); if (d < A.alcance && a < Math.max(.075, Math.atan(.75 * TAM(k) / d)) * ajuda && a + d * .004 < bs) { bs = a + d * .004; b = k; } } return b; }
export function miraTorre(g, max = .42) { const h = g.h, o = olhar(h), at = g.magos[0].torre; let b = null, bs = max; for (const t of [...g.torres, ...livres(g)]) { if (t === at || (t.mae && t.ped == null)) continue; const [a] = angulo(h, o, t.x, 1.8, t.z); if (a + (t.mae ? .06 : 0) < bs) { bs = a + (t.mae ? .06 : 0); b = t; } } return b; }
export function poder(g, ajuda = 2) { const k = mira(g, ajuda); if (k) S.comando(g, 0, { a: 'mirar', id: k.id }); return !noAr(g) && g.h.fora <= 0 && S.comando(g, 0, { a: 'poder' }); }
function caiu(g) { const h = g.h, M = g.magos[0], m = g.F.mae; h.fora = A.fora; h.quedas++; h.fol = A.folego; const p = Math.floor(g.almas * A.perde); g.almas -= p; M.torre = g.pe; g.ev.push({ e: 'caiu', p }); const q = g.F.lugares.slice().sort((a, b) => Math.hypot(a[0] - m[0], a[1] - m[1]) - Math.hypot(b[0] - m[0], b[1] - m[1]))[0]; h.x = q[0]; h.z = q[1]; h.y = h.vx = h.vz = h.vy = 0; }
// c: { fr, lado (-1 a 1), fogo, ajuda }. Quem chama já pôs yaw e pitch em g.h.
export function passoP(g, c, dt) {
  const h = g.h, M = g.magos[0], F = g.F; if (g.fase === 'fim') return; M.cd = 9; for (const b of g.tiros) if (b.q === 'mago') { const dx = b.k.x - b.x, dy = alturaDe(b.k) - b.y, dz = b.k.z - b.z, d = Math.hypot(dx, dy, dz), v = Math.min(d, 14 * dt); if (d > .01) { b.x += dx / d * v; b.y += dy / d * v; b.z += dz / d * v; } }
  S.passo(g, dt); M.cd = 9; if (g.fase === 'fim') return;
  // As almas caem onde o cavaleiro tombou. Quem busca leva tudo; quem deixa recebe metade depois.
  if (!g.alto) for (const e of g.ev) if (e.e === 'morreu' && !e.vista) { e.vista = 1; g.almas -= e.k.almas; g.soltas.push({ id: g.id++, x: e.k.x, z: e.k.z, v: e.k.almas, t: 0 }); }
  if (h.fora <= 0) g.soltas = g.soltas.filter(s => { s.t += dt; const perto = !M.indo && Math.hypot(s.x - h.x, s.z - h.z) < A.ima && s.t > .25; if (!perto && s.t < A.espera) return true; g.almas += perto ? s.v : s.v / 2; if (perto) g.pegas = (g.pegas || 0) + 1; else g.passaram = (g.passaram || 0) + 1; g.ev.push({ e: 'alma', s, perto }); return false; });
  h.cd -= dt; h.inv -= dt; if (h.fora > 0) { h.fora -= dt; if (h.fora <= 0) g.ev.push({ e: 'voltou' }); g.pe.x = h.x; g.pe.z = h.z; return; }
  if ((h.resp += dt) > A.respira && h.fol < A.folego) { h.fol++; h.resp = 0; }
  const t = emCima(g);
  if (M.indo) { const f = 1 - M.tv / S.R.viagem, d = h.de, D = Math.hypot(M.indo.x - d[0], M.indo.z - d[2]), y1 = topo(M.indo); h.x = d[0] + (M.indo.x - d[0]) * f; h.z = d[2] + (M.indo.z - d[2]) * f; h.y = d[1] + (y1 - d[1]) * f + Math.sin(f * Math.PI) * (1.2 + D * .13); h.vx = h.vz = h.vy = 0; }
  else if (t) { h.x = t.x; h.z = t.z; h.y += (topo(t) - h.y) * Math.min(1, dt * 14); h.noAlto += dt; if (!g.alto && Math.hypot(c.fr, c.lado) > .5) { if ((h.sai += dt) > .16) { const [vx, vz] = rumo(h, c); M.torre = g.pe; h.x += vx * .5; h.z += vz * .5; h.vx = vx * A.vel * 1.25; h.vz = vz * A.vel * 1.25; h.vy = 2.6; h.sai = 0; g.ev.push({ e: 'desceu', t }); } } else h.sai = 0; }
  else if (g.alto) { const p = M.torre; h.x = p.x; h.z = p.z; h.y += (1.1 - h.y) * Math.min(1, dt * 14); M.esp = Math.min(M.esp, .5); }
  else { const [vx, vz, n] = rumo(h, c), chao = h.y <= 0, e = 1 - Math.exp(-(chao ? 13 : 3) * dt); h.vx += (vx * n * A.vel - h.vx) * e; h.vz += (vz * n * A.vel - h.vz) * e; h.x += h.vx * dt; h.z += h.vz * dt; h.noChao += dt; if (chao) h.andou += Math.hypot(h.vx, h.vz) * dt; if (h.y > 0 || h.vy > 0) { h.vy -= 15 * dt; h.y += h.vy * dt; if (h.y <= 0) { h.y = 0; h.vy = 0; g.ev.push({ e: 'pousou' }); } }
    const fora = (x, z, r) => { const dx = h.x - x, dz = h.z - z, d = Math.hypot(dx, dz) || .01; if (d < r) { h.x = x + dx / d * r; h.z = z + dz / d * r; } }; for (const q of g.torres) if (!q.mae && h.y < 2) fora(q.x, q.z, 1.25); fora(F.mae[0], F.mae[1], 2.1); for (const [x, z, r] of g.obst) fora(x, z, r); h.x = Math.max(-A.lx, Math.min(A.lx, h.x)); h.z = Math.max(-A.lz, Math.min(A.lz, h.z));
    if (h.y < .7 && h.inv <= 0) for (const k of g.cav) { if (k.voa || k.gelo > 0) continue; const dx = h.x - k.x, dz = h.z - k.z, d = Math.hypot(dx, dz) || .01; if (d < .55 + .4 * TAM(k)) { h.inv = A.susto; h.resp = 0; h.vx = dx / d * 9; h.vz = dz / d * 9; h.vy = 2.2; h.y = .02; h.fol -= S.TROPA[k.tipo].chefe ? 2 : 1; g.ev.push({ e: 'bateu', k }); if (h.fol <= 0) caiu(g); break; } } }
  g.pe.x = h.x; g.pe.z = h.z;
  if (c.fogo && h.cd <= 0 && !M.indo) { const k = mira(g, c.ajuda || 1); if (k || !c.soSeTem) { h.cd = A.tiro; h.tiros++; const o = olhar(h), r = [-Math.cos(h.yaw), Math.sin(h.yaw)], x = h.x + o[0] * 1.3 + r[0] * .32, y = h.y + A.olho - .1 + o[1] * 1.3, z = h.z + o[2] * 1.3 + r[1] * .32; if (k) g.tiros.push({ id: g.id++, x, y, z, k, dano: A.dano * 1.05 ** g.onda, q: 'mago', tipo: M.tipo, m: 0 }); g.ev.push({ e: 'disparou', x, y, z, o, k }); } }
}
function rumo(h, c) { const n = Math.min(1, Math.hypot(c.fr, c.lado)), s = Math.sin(h.yaw), k = Math.cos(h.yaw), x = s * c.fr - k * c.lado, z = k * c.fr + s * c.lado, d = Math.hypot(x, z) || 1; return [x / d, z / d, n]; }
