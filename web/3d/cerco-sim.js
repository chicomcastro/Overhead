// O cerco: defesa do castelo em primeira pessoa. Regras sem desenho e sem acaso, como em sim.js.
// Frente do castelo é -z. Os cavaleiros arrombam portões, entram e atacam o bruxo ou a torre da princesa.
export const C = { X: 16, Z: 13, meia: .9, alto: 3, vao: 1.7, olho: 1.3, vel: 5, tiro: .3, dano: 24, testa: 2, alcance: 30, folego: 5, respira: 3, susto: .7, fora: 3, porta: 420, almas: 35, recarga: 10, viagem: .5, espera: .8, bum: 6, minimo: .5, comigo: .35, batemPortao: 4, batemPorta: 5, troca: .7, poder: 16, pausa: 9, conserto: 20, nivelMax: 3, combo: 7, cheio: 60, ocio: 4 };
// A torre onde a princesa está presa. A porta fica virada para o portão da frente: se ela cai, acaba.
export const TORRE = { x: 0, z: 5.5, r: 3.7, alto: 4 };
export const PORTA = { x: 0, z: TORRE.z - TORRE.r - .75 };
// Casas, poço, caldeirão e barracas do pátio: [x, z, raio]
export const TRALHA = [[-12.6, 9.6, 2.3], [12.6, 9.6, 2.3], [-12.9, 5, 1.7], [12.9, 5, 1.7], [9.6, -7.2, 1.15], [-9.6, -7.2, 1.05], [-13.4, -6.6, 1.3], [13.4, -6.6, 1.3], [-6.4, 9.8, 1], [6.4, 9.8, 1]];
export const PORTOES = [{ nome: 'amarelo', cor: '#ffd23a', x: 0, z: -13, nx: 0, nz: -1 }, { nome: 'verde', cor: '#5fe07a', x: -16, z: 0, nx: -1, nz: 0 }, { nome: 'rosa', cor: '#ff6ac8', x: 16, z: 0, nx: 1, nz: 0 }];
export const PEDESTAIS = [[-4.4, -14.2, 3], [4.4, -14.2, 3], [-17.2, -4.4, 3], [-17.2, 4.4, 3], [17.2, -4.4, 3], [17.2, 4.4, 3], [-6.2, -4.4, .3], [6.2, -4.4, .3], [0, .6, 3.7]]; // o último fica em cima da porta da torre;
export const RAMPAS = [{ x0: 12.6, x1: 7.6, z0: -12.1, z1: -10.6 }, { x0: -12.6, x1: -7.6, z0: -12.1, z1: -10.6 }]; // sobe de x0 para x1
// Cada torre tem um papel: trevas pega o grupo, gelo segura quem chega, fogo fura escudo e derruba os grandes.
export const TORRES = { trevas: { nome: 'Trevas', papel: 'Grupo', custo: 20, dano: 17, cd: .95, alcance: 10, area: 2.8 }, gelo: { nome: 'Gelo', papel: 'Freia', custo: 25, dano: 4.5, cd: .6, alcance: 10.5, lento: 1.9 }, fogo: { nome: 'Fogo', papel: 'Grandes', custo: 25, dano: 28, cd: 1.9, alcance: 11, queima: 7, fura: .8, grande: 2.2 } };
export const TROPA = {
  soldado: { hp: 84, vel: 2.1, almas: 3, bate: 7, tam: 1 }, batedor: { hp: 51, vel: 3.5, almas: 3, bate: 5, tam: .88 }, escudeiro: { hp: 122, vel: 1.9, almas: 5, bate: 8, tam: 1.05, escudo: 1 },
  grifo: { hp: 65, vel: 5, almas: 4, bate: 0, tam: 1.25, voa: 1 }, couracado: { hp: 459, vel: 1.35, almas: 12, bate: 30, tam: 1.5 }, paladino: { hp: 1950, vel: 1.15, almas: 40, bate: 45, tam: 2.4, chefe: 1, escudo: 1 },
  // fase 2: quem carrega a escada. Encostada, ela vira alvo e os outros sobem por ela.
  escada: { hp: 130, vel: 2, almas: 6, bate: 5, tam: 1.05 },
  // fase 3: o telhado segura tiro. Só fogo e BUM machucam de verdade.
  ariete: { hp: 280, vel: .8, almas: 18, bate: 34, tam: 1.9, blinda: 1, ritmo: 2.3 },
};
// Onde uma escada pode encostar, por portão: [x, z]
const ENCOSTA = [[[9, -13], [-9, -13]], [[-16, -9.2]], [[16, -9.2]]], SOBRA = [[11.5, -13], [-16, -11.5], [16, -11.5]]; // a sobra é para quando os lugares de sempre estão tomados
// [portão, tropa, quantos, intervalo, começo]
// As aves (grifo) estão fora por enquanto: as regras delas continuam aqui, mas nenhuma onda as chama.
export const ONDAS = [
  [[0, 'soldado', 9, 1.1, 0]],
  [[0, 'soldado', 11, 0.8, 0], [0, 'batedor', 7, 0.54, 7]],
  [[0, 'soldado', 14, 0.68, 0], [1, 'batedor', 11, 0.7, 7]],
  [[0, 'escudeiro', 9, 1, 0], [1, 'soldado', 15, 0.7, 5]],
  [[2, 'soldado', 16, 0.62, 0], [0, 'couracado', 5, 2.81, 3], [1, 'batedor', 14, 0.39, 10]],
  [[0, 'soldado', 20, 0.47, 0], [1, 'escudeiro', 11, 0.7, 3], [2, 'batedor', 20, 0.35, 8], [1, 'couracado', 2, 0.58, 12]],
  [[0, 'paladino', 1, 1, 3], [0, 'escudeiro', 5, 1.3, 0], [1, 'soldado', 9, 0.9, 8], [2, 'batedor', 9, 0.7, 14], [0, 'soldado', 8, 1.0, 26]],
];
const FASE2 = [
  [[0, 'soldado', 10, 1, 0]],
  [[0, 'escada', 1, 1, 0], [0, 'soldado', 13, .8, 2]],
  [[0, 'soldado', 12, .75, 0], [1, 'escada', 1, 1, 4], [1, 'batedor', 10, .7, 6]],
  [[0, 'escada', 2, 5, 0], [0, 'escudeiro', 8, 1, 2], [2, 'soldado', 13, .75, 6]],
  [[1, 'escada', 1, 1, 0], [1, 'soldado', 13, .7, 2], [2, 'escada', 1, 1, 7], [2, 'soldado', 13, .7, 9], [0, 'couracado', 3, 3, 14]],
  [[0, 'escada', 2, 8, 0], [0, 'soldado', 17, .6, 2], [1, 'escada', 1, 1, 9], [1, 'batedor', 14, .5, 11], [2, 'escudeiro', 8, .9, 15]],
  [[0, 'paladino', 1, 1, 4], [0, 'escada', 2, 12, 0], [0, 'soldado', 10, .9, 2], [1, 'escada', 1, 1, 10], [1, 'soldado', 10, .8, 12], [2, 'escada', 1, 1, 18], [2, 'batedor', 10, .7, 20]],
], FASE3 = [
  [[0, 'soldado', 11, .9, 0]],
  [[0, 'ariete', 1, 1, 0], [0, 'soldado', 11, .8, 3]],
  [[1, 'ariete', 1, 1, 0], [1, 'batedor', 10, .6, 5], [0, 'escudeiro', 8, 1, 4]],
  [[0, 'ariete', 1, 1, 0], [2, 'soldado', 15, .65, 3], [2, 'ariete', 1, 1, 9]],
  [[1, 'ariete', 1, 1, 0], [0, 'escada', 2, 6, 2], [0, 'soldado', 15, .65, 4], [2, 'batedor', 13, .5, 10]],
  [[0, 'ariete', 1, 1, 0], [1, 'ariete', 1, 1, 6], [2, 'ariete', 1, 1, 12], [0, 'escudeiro', 9, .9, 3], [1, 'soldado', 13, .6, 8], [2, 'soldado', 13, .6, 14]],
  [[0, 'ariete', 1, 1, 0], [0, 'paladino', 1, 1, 6], [0, 'escudeiro', 6, 1.1, 2], [1, 'escada', 1, 1, 10], [1, 'soldado', 11, .8, 12], [2, 'ariete', 1, 1, 16], [2, 'batedor', 11, .6, 18]],
];
// Cada fase traz uma novidade e três estrelas: vencer, a meta da fase e os pontos.
export const FASES = [
  { nome: 'A muralha', tema: 'reino', ondas: ONDAS, peso: 1, almas: C.almas, pontos: 26000, meta: ['Porta da torre intacta', g => g.porta >= g.portaMax], dupla: { pontos: 62000 } },
  { nome: 'As escadas', tema: 'floresta', ondas: FASE2, peso: 1.25, almas: 45, pontos: 22000, meta: ['No máximo 3 pulam a muralha', g => g.subiram <= 3], dupla: { pontos: 52000, meta: ['No máximo 5 pulam a muralha', g => g.subiram <= 5] }, novo: 'Eles trouxeram escadas. Derrube antes que subam' },
  { nome: 'O aríete', tema: 'vulcao', ondas: FASE3, peso: 1.3, almas: 50, pontos: 17000, meta: ['No máximo 2 aríetes entram', g => g.passou <= 2], dupla: { pontos: 49000, meta: ['No máximo 5 aríetes entram', g => g.passou <= 5] }, novo: 'O telhado do aríete segura tiro. Use fogo ou BUM' },
];
export const estrelas = g => [!!g.venceu, !!g.venceu && g.F.meta[1](g), !!g.venceu && g.pontos >= g.F.pontos];
// O que ainda vai sair de cada vila: { tropa: quantos } por portão. Na pausa, é a onda seguinte inteira.
export function vemAi(g) { const r = PORTOES.map(() => ({})); if (g.fase === 'pausa') for (const [p, t, n] of g.F.ondas[g.onda] || []) r[p][t] = (r[p][t] || 0) + n; else for (const { q: [p, t] } of g.fila) r[p][t] = (r[p][t] || 0) + 1; return r; }
export const DONS = { cajado: ['Cajado forte', 'Seu tiro dói 30% mais'], ligeiro: ['Mão ligeira', 'Você atira 25% mais rápido'], tranca: ['Ferro novo', 'Os portões voltam inteiros e aguentam mais'], pavio: ['Pavio curto', 'Suas torres carregam 35% mais rápido'], porta: ['Porta de ferro', 'A porta da torre volta inteira e aguenta mais'], folego: ['Casca grossa', 'Você aguenta mais um golpe'], estouro: ['Estouro', 'O BUM fica mais forte e pega mais longe'] };
const OFERTAS = [['cajado', 'tranca', 'pavio'], ['ligeiro', 'folego', 'estouro'], ['pavio', 'porta', 'cajado'], ['estouro', 'tranca', 'ligeiro'], ['cajado', 'folego', 'porta'], ['tranca', 'estouro', 'porta']], hip = Math.hypot, lim = (v, a, b) => Math.max(a, Math.min(b, v));
export const topo = t => t.y + 2.05 * (1 + .1 * (t.nivel - 1)) + .1;
export const custoNivel = t => Math.round(TORRES[t.tipo].custo * (t.nivel === 1 ? 1.3 : 2.1));
export const alturaDe = k => k.voa ? k.y : k.posta ? 1.8 : .62 * k.tam + (k.y || 0);
// Dois bruxos dividem as almas e as torres. g.h é quem está agindo: troque com vez(g, i) antes de chamar uma ação.
export const vez = (g, i) => (g.h = g.hs[i], g);
const vaga = (i, n) => n > 1 ? (i - (n - 1) / 2) * 2.4 : 0; // onde cada um começa, lado a lado
export const TIRO = ['umbra', 'boreal', 'ignea', 'veneno']; // a cor do tiro de cada jogador
const bruxoNovo = (i, n) => ({ i, ep: 0, x: vaga(i, n), z: -5.5, y: 0, vx: 0, vz: 0, vy: 0, yaw: Math.PI, pitch: 0, fol: C.folego, inv: 0, resp: 0, fora: 0, cd: 0, poder: 4, em: null, indo: null, tv: 0, esp: 0, quedas: 0, fez: 0, testas: 0, maior: 0, ocio: 0 });
// O lugar onde o outro bruxo está, ou para onde está saltando, fica ocupado.
const doOutro = (g, l) => g.hs.some(o => o !== g.h && (o.em?.lugar === l || o.indo?.lugar === l));
// Em equipe, vem mais gente, mais junta, e portões a mais são atacados ao mesmo tempo. EQUIPE[n] vale para n jogadores.
export const DUPLA = { gente: 1.5, grandes: 1.5, junto: .65, eco: 1, extra: 8, peso: 1.35, metas: 1 };
export const EQUIPE = { 2: DUPLA, 3: { gente: 1.8, grandes: 1.8, junto: .55, eco: 1, extra: 10, peso: 2.05, metas: 1.2 }, 4: { gente: 2.1, grandes: 2, junto: .5, eco: 1, extra: 12, peso: 3.7, metas: 1.35 } };
export function ondasDe(F, n) { if (n < 2) return F.ondas; const D = EQUIPE[n]; return F.ondas.map((L, o) => { const R = L.map(([p, t, n, gap, at]) => { const grande = TROPA[t].tam > 1.3 || t === 'escada', q = TROPA[t].chefe ? n : Math.round(n * (grande ? D.grandes : D.gente)); return [p, t, q, gap * n / q * D.junto, at * D.junto]; }); if (o >= D.eco) for (let j = 1; j < Math.min(n, 3); j++) { const usa = R.map(e => e[0]), livre = [1, 2, 0].find(p => !usa.includes(p)) ?? (j > 1 ? null : 1 + o % 2); if (livre != null) R.push([livre, (o + j) % 2 ? 'soldado' : 'batedor', D.extra + o, .8, 2 * j]); } return R; }); }
export function novo(n = 0, qtd = 1) { qtd = qtd === true ? 2 : +qtd || 1; const dupla = qtd > 1, B = FASES[n], D = EQUIPE[qtd], F = dupla ? { ...B, ondas: ondasDe(B, qtd), peso: B.peso * D.peso, ...B.dupla, pontos: Math.round(B.dupla.pontos * D.metas / 1000) * 1000 } : B, hs = Array.from({ length: qtd }, (_, i) => bruxoNovo(i, qtd));
  return { F, n, quebras: 0, subiram: 0, passou: 0, escadas: 0, t: 0, onda: 0, fase: 'pausa', conta: 14, porta: C.porta, portaMax: C.porta, folMax: C.folego, almas: F.almas, port: PORTOES.map((p, i) => ({ ...p, i, hp: 60, max: 60, ativo: i === 0 })), torres: [], cav: [], tiros: [], fila: [], ev: [], id: 1, dons: {}, oferta: null, fila0: {}, consertos: 0, trocas: 0, pontos: 0, combo: 1, comboT: 0, mortos: 0, testas: 0, bums: 0, maior: 0, dano: { tiro: 0, torre: 0, bum: 0 },
    dupla, hs, h: hs[0] };
}
// a tropa engrossa a cada onda, e o BUM acompanha
const forca = g => (1 + 0.16 * (g.onda - 1)) * g.F.peso, don = (g, d) => g.dons[d] || 0;
// ---------- espaço
const noVao = (x, z, folga = 0) => PORTOES.findIndex(p => p.nx ? Math.abs(z - p.z) < C.vao - folga && Math.abs(x - p.x) < 1.6 : Math.abs(x - p.x) < C.vao - folga && Math.abs(z - p.z) < 1.6);
// Linha de visão: muralha tapa, portão aberto ou com frestas deixa passar.
export function ve(a, ay, k, ky) { for (const [eixo, m] of [['x', C.X], ['x', -C.X], ['z', C.Z], ['z', -C.Z]]) { const p = a[eixo], q = k[eixo]; if ((p - m) * (q - m) >= 0) continue; const f = (m - p) / (q - p), x = a.x + (k.x - a.x) * f, z = a.z + (k.z - a.z) * f, y = ay + (ky - ay) * f; if (Math.abs(x) > C.X + .1 || Math.abs(z) > C.Z + .1) continue; if (y > C.alto + .05) continue; if (y < 2.4 && noVao(x, z, .1) >= 0) continue; return false; }
  const T = TORRE, dx = k.x - a.x, dz = k.z - a.z, f = lim(((T.x - a.x) * dx + (T.z - a.z) * dz) / (dx * dx + dz * dz || 1), 0, 1); return hip(a.x + dx * f - T.x, a.z + dz * f - T.z) > T.r - .3 || ay + (ky - ay) * f > 9; }
function chaoEm(x, z, y) { let c = 0; const ax = Math.abs(x), az = Math.abs(z); if (y > C.alto - .7 && ax < C.X + 1 && az < C.Z + 1 && (ax > C.X - 1.1 || az > C.Z - 1.1)) c = C.alto; for (const r of RAMPAS) if (z > r.z0 - .3 && z < r.z1 && x > Math.min(r.x0, r.x1) - .5 && x < Math.max(r.x0, r.x1)) { const a = lim((x - r.x0) / (r.x1 - r.x0), 0, 1) * C.alto; if (y > a - .75) c = Math.max(c, a); } return c; }
function parede(g, o, r) { // só vale no chão
  const v = noVao(o.x, o.z, r * .6), ax = Math.abs(o.x), az = Math.abs(o.z), m = C.meia + r; if (v >= 0) { const p = PORTOES[v], q = g.port[v]; if (p.nx) o.z = lim(o.z, p.z - C.vao + r, p.z + C.vao - r); else o.x = lim(o.x, p.x - C.vao + r, p.x + C.vao - r); return q.hp > 0 ? v : -1; }
  if (Math.abs(ax - C.X) < m && az < C.Z + m) o.x = Math.sign(o.x) * (ax < C.X ? C.X - m : C.X + m); if (Math.abs(az - C.Z) < m && ax < C.X + m) o.z = Math.sign(o.z) * (az < C.Z ? C.Z - m : C.Z + m); return -1; }
const roda = (o, x, z, r) => { const dx = o.x - x, dz = o.z - z, d = hip(dx, dz) || .01; if (d < r) { o.x = x + dx / d * r; o.z = z + dz / d * r; } };
export const olhar = h => [Math.sin(h.yaw) * Math.cos(h.pitch), Math.sin(h.pitch), Math.cos(h.yaw) * Math.cos(h.pitch)];
const ang = (h, o, x, y, z) => { const dx = x - h.x, dy = y - h.y - C.olho, dz = z - h.z, d = hip(dx, dy, dz) || 1; return [Math.acos(lim((dx * o[0] + dy * o[1] + dz * o[2]) / d, -1, 1)), d]; };
export function mira(g, ajuda = 1) { const h = g.h, o = olhar(h); let b = null, bs = 9; for (const k of g.cav) { const y = alturaDe(k), [a, d] = ang(h, o, k.x, y, k.z); if (d > C.alcance || a > Math.max(.035, Math.atan(.62 * k.tam / d)) * ajuda || a + d * .003 > bs || !ve(h, h.y + C.olho, k, y + .3)) continue; bs = a + d * .003; b = k; } if (!b) return null; const [t, d] = ang(h, o, b.x, b.voa ? b.y + .15 : 1.02 * b.tam + (b.y || 0), b.z); return { k: b, testa: !b.posta && !TROPA[b.tipo].blinda && t < Math.max(.016, Math.atan(.24 * b.tam / d)) }; }
export function lugares(g) { return PEDESTAIS.map(([x, z, y], i) => g.torres.find(t => t.lugar === i) || { livre: true, lugar: i, x, z, y }); }
export function miraLugar(g, max = .3) { const h = g.h, o = olhar(h); let b = null, bs = max; for (const t of lugares(g)) { if (h.em && h.em.lugar === t.lugar || doOutro(g, t.lugar)) continue; const [a, d] = ang(h, o, t.x, t.y + (t.livre ? .5 : 1.4), t.z), v = a + (t.livre ? .06 : 0) - (t.livre ? 0 : t.carga * .05); if (d > 1.5 && v < bs) { bs = v; b = t; } } return b; }
export function pertoDe(g) { const h = g.h; if (h.fora > 0 || h.indo) return null; if (h.em) return h.em; return lugares(g).find(t => hip(t.x - h.x, t.z - h.z) < 2.3 && Math.abs(t.y - h.y) < 1.2) || null; }
// ---------- ações
export function ergue(g, tipo) { const p = pertoDe(g), T = TORRES[tipo]; if (!p || !p.livre || !T || g.almas < T.custo || doOutro(g, p.lugar)) return false; g.almas -= T.custo; const t = { id: g.id++, lugar: p.lugar, x: p.x, z: p.z, y: p.y, tipo, nivel: 1, carga: 0, cd: 0, alcance: T.alcance }; g.torres.push(t); g.h.em = t; g.h.indo = null; g.ev.push({ e: 'ergueu', t }); return true; }
export function evolui(g) { const t = pertoDe(g); if (!t || t.livre || t.nivel >= C.nivelMax || g.almas < custoNivel(t)) return false; g.almas -= custoNivel(t); t.nivel++; g.ev.push({ e: 'subiu', t }); return true; }
// BUM: de cima da torre, na hora que o jogador quiser, com pelo menos meia carga.
export function bum(g) { const t = g.h.em; if (!t || t.livre || g.h.indo || g.h.fora > 0 || t.carga < C.minimo) return false; const q = t.carga; t.carga = 0; explode(g, t, q); g.h.maior = Math.max(g.h.maior, g.ev.at(-1).n); return true; }
// Trocar devolve parte do que foi gasto. A torre nova nasce no nível 1 e sem carga.
export const gasto = t => { const c = TORRES[t.tipo].custo; return c + (t.nivel > 1 ? Math.round(c * 1.3) : 0) + (t.nivel > 2 ? Math.round(c * 2.1) : 0); };
export const custoTroca = (t, tipo) => TORRES[tipo].custo - Math.floor(gasto(t) * C.troca);
export function troca(g, tipo) { const t = pertoDe(g); if (!t || t.livre || t.tipo === tipo || !TORRES[tipo]) return false; const c = custoTroca(t, tipo); if (g.almas < c) return false; g.almas -= c; Object.assign(t, { tipo, nivel: 1, carga: 0, cd: .4, alcance: TORRES[tipo].alcance }); g.trocas++; g.ev.push({ e: 'trocou', t }); return true; }
// Conserto: de cima de um pedestal ao lado, ou a pé por perto. Vale para o portão vizinho ou para a porta da torre.
const VIZINHO = [0, 0, 1, 1, 2, 2, null, null, 'porta'];
export function consertavel(g) { const h = g.h; if (h.fora > 0 || h.indo) return null; let q = null; const n = h.em ? VIZINHO[h.em.lugar] : hip(h.x - PORTA.x, h.z - PORTA.z) < 4 ? 'porta' : (i => i < 0 ? null : i)(PORTOES.findIndex(p => hip(h.x - p.x, h.z - p.z) < 5)); if (n == null) return null;
  if (n === 'porta') q = { porta: true, hp: g.porta, max: g.portaMax, custo: 35 }; else { const p = g.port[n]; if (!p.ativo) return null; q = { p, hp: p.hp, max: p.max, custo: p.hp <= 0 ? 25 : 18, cheio: g.cav.some(k => hip(k.x - p.x, k.z - p.z) < 1.3) }; } return q.hp < q.max * .85 ? q : null; }
export function conserta(g) { const q = consertavel(g); if (!q || q.cheio || g.almas < q.custo) return false; g.almas -= q.custo; g.consertos++; if (q.porta) g.porta = Math.min(g.portaMax, g.porta + g.portaMax * .4); else q.p.hp = q.p.max; g.ev.push({ e: 'consertou', p: q.p || null, fim: true }); return true; }
// Quantos o BUM desta torre pega agora, e a melhor torre para saltar.
export const pegaria = (g, t) => { const r = C.bum + .7 * don(g, 'estouro'); return g.cav.filter(k => hip(k.x - t.x, k.z - t.z) < r).length; };
export function melhorBum(g, min = 3) { const h = g.h; if (h.indo || h.fora > 0) return null; let b = null; for (const t of g.torres) { if (t === h.em || t.carga < .6 || doOutro(g, t.lugar)) continue; const n = pegaria(g, t), v = n * t.carga; if (n >= min && (!b || v > b.v)) b = { t, n, v }; } return b; }
export function salta(g, t) { const h = g.h; if (!t || h.indo || h.esp > 0 || h.fora > 0 || (h.em && h.em.lugar === t.lugar) || doOutro(g, t.lugar)) return false; h.indo = t; h.em = null; h.tv = 0; h.de = [h.x, h.y, h.z]; g.ev.push({ e: 'saiu', t }); return true; }
export function poder(g, ajuda = 2) { const m = mira(g, ajuda); return !!m && poderEm(g, { x: m.k.x, z: m.k.z }); }
export function poderEm(g, c) { const h = g.h; if (h.poder > 0 || h.fora > 0) return false; h.poder = C.poder; const V = g.cav.filter(k => hip(k.x - c.x, k.z - c.z) < 6); for (const k of V) { if (k.tipo !== 'paladino' && !k.posta && !k.sobe) { k.x += (c.x - k.x) * .75; k.z += (c.z - k.z) * .75; k.tonto = 1.6; } fere(g, k, 26 * forca(g), 'bum'); } g.ev.push({ e: 'poder', ...c, n: V.length }); return true; }
export function chama(g) { if (g.fase !== 'pausa' || g.oferta) return false; g.pontos += Math.round(g.conta) * 10; g.conta = 0; return true; }
export function escolhe(g, i) { const d = g.oferta?.[i]; if (!d) return false; g.dons[d] = don(g, d) + 1; if (d === 'porta') { g.portaMax += 100; g.porta = g.portaMax; } if (d === 'folego') { g.folMax++; for (const h of g.hs) h.fol = g.folMax; } if (d === 'tranca') for (const p of g.port) { p.max += 40; p.hp = p.max; } g.oferta = null; g.ev.push({ e: 'dom', d }); return true; }
function fere(g, k, v, de) { if (k.morto) return; if (g.visita) { k.dor = .12; return; } // na tela de quem visita, só o anfitrião machuca
  g.dano[de] += Math.min(v, k.hp); k.hp -= v; k.dor = .12; if (k.voa && de === 'tiro' && k.modo === 'mergulha') { k.modo = 'sobe'; k.mt = 0; k.cd = 2.5; } if (k.hp <= 0) { k.morto = 1; if (k.posta) derruba(g, k); g.mortos++; if (g.comboT > 0) g.combo = Math.min(5, g.combo + .1); g.comboT = C.combo; g.pontos += Math.round(TROPA[k.tipo].almas * 10 * g.combo); g.almas += TROPA[k.tipo].almas; g.ev.push({ e: 'morreu', k, de }); } }
// ---------- escadas
function derruba(g, E) { g.ev.push({ e: 'escadaCaiu', k: E }); for (const k of g.cav) if (k.sobe?.E === E) { const alto = k.y; k.sobe = null; k.y = 0; k.x = E.bx; k.z = E.bz; k.tonto = 1; if (alto > .8) fere(g, k, 60 * forca(g), 'bum'); } }
function levaEscada(g, k, v, dt) { // devolve true enquanto ainda é carregador ou já é escada
  if (k.posta) { k.vx = k.vz = 0; k.gelo = k.tonto = k.lento = 0; return; } const P = PORTOES[k.p]; if (!k.alvo) { const vago = q => !g.cav.some(o => o !== k && o.alvo === q && !o.morto), livre = ENCOSTA[k.p].filter(vago); k.alvo = livre[k.id % (livre.length || 1)] || (vago(SOBRA[k.p]) ? SOBRA[k.p] : null); if (!k.alvo) { k.vx = k.vz = 0; return; } }
  const [x, z] = k.alvo, bx = x + P.nx * 2.1, bz = z + P.nz * 2.1, dx = bx - k.x, dz = bz - k.z, d = hip(dx, dz); if (d > .25) { k.rot = Math.atan2(dx, dz); const m = Math.min(d, v * dt); k.x += dx / d * m; k.z += dz / d * m; k.passo += m; return; }
  Object.assign(k, { posta: 1, bx, bz, px: x, pz: z, nx: P.nx, nz: P.nz, x: x + P.nx * 1.5, z: z + P.nz * 1.5, tam: 1.6, vez: g.t + .8, rot: Math.atan2(-P.nx, -P.nz) }); k.hp = k.max = TROPA.escada.hp * 1.25 * forca(g); g.escadas++; g.ev.push({ e: 'escada', k }); }
// Sobe, passa por cima e cai no pátio. Quem está no meio da subida cai se a escada cair.
function sobeEscada(g, k, v, dt) { const s = k.sobe, E = s.E, K = TROPA[k.tipo]; s.t += dt * (v / K.vel) / 2.4; const f = Math.min(1, s.t), tx = E.px + E.nx * .7, tz = E.pz + E.nz * .7, ix = E.px - E.nx * 2.5, iz = E.pz - E.nz * 2.5; k.vx = k.vz = 0; k.passo += dt * 2; k.rot = E.rot; if (f < .62) { const q = f / .62; k.x = E.bx + (tx - E.bx) * q; k.z = E.bz + (tz - E.bz) * q; k.y = q * 3.5; } else { const q = (f - .62) / .38; k.x = tx + (ix - tx) * q; k.z = tz + (iz - tz) * q; k.y = 3.5 * (1 - q * q); } if (f >= 1) { k.sobe = null; k.y = 0; k.dentro = true; g.subiram++; g.ev.push({ e: 'pulou', k }); } }
function nasce(g, [p, tipo]) { const K = TROPA[tipo], P = PORTOES[p], n = g.id++, lado = ((n * 37) % 11 - 5) * .9, hp = K.hp * (K.chefe ? 1 : forca(g)); g.cav.push({ id: n, tipo, p, tam: K.tam, hp, max: hp, x: P.x + P.nx * 25 + (P.nx ? 0 : lado), z: P.z + P.nz * 25 + (P.nx ? lado : 0), y: K.voa ? 5 + n % 3 : 0, voa: K.voa || 0, escudo: K.escudo || 0, dentro: false, rot: Math.atan2(-P.nx, -P.nz), golpe: 0, cd: .6, gelo: 0, lento: 0, fogo: 0, tonto: 0, dor: 0, passo: n, vx: 0, vz: 0 }); }
function explode(g, t, c) { const f = c * (1 + .4 * (t.nivel - 1)) * forca(g) * (1 + .35 * don(g, 'estouro')), r = C.bum + .7 * don(g, 'estouro'); let n = 0; for (const k of g.cav) { const d = hip(k.x - t.x, k.z - t.z); if (d > r || k.morto) continue; n++; if (g.visita) { k.dor = .12; continue; } if (k.escudo) { k.escudo = 0; g.ev.push({ e: 'escudo', k }); } if (k.sobe) { k.x = k.sobe.E.bx; k.z = k.sobe.E.bz; k.y = 0; k.sobe = null; } const e = k.posta ? 0 : k.tipo === 'paladino' ? .15 : k.tam > 1.3 ? .4 : 1; k.vx += (k.x - t.x) / (d || 1) * 9 * c * e; k.vz += (k.z - t.z) / (d || 1) * 9 * c * e; k.tonto = Math.max(k.tonto, .7 * e); if (t.tipo === 'trevas') fere(g, k, 152 * f, 'bum'); if (t.tipo === 'gelo') { fere(g, k, 54 * f, 'bum'); k.gelo = 3.4 * c * (k.tipo === 'paladino' ? .4 : 1); } if (t.tipo === 'fogo') { fere(g, k, 72 * f, 'bum'); k.fogo = 4; k.fdps = 26 * f; k.fq = 'bum'; } } g.bums++; g.maior = Math.max(g.maior, n); g.ev.push({ e: 'bum', t, c, n, r }); }
// Em dupla, o cavaleiro vai atrás do bruxo no chão que estiver mais perto. Quem largou o controle não serve de isca.
const pegavel = h => h.fora <= 0 && !h.em && !h.indo && h.y < 1.1 && h.ocio < C.ocio, alvoDe = (g, k) => g.hs.reduce((a, b) => (pegavel(b) - pegavel(a) || hip(a.x - k.x, a.z - k.z) - hip(b.x - k.x, b.z - k.z)) > 0 ? b : a);
function machuca(g, h, v, k) { if (h.inv > 0 || h.fora > 0 || h.indo) return; h.inv = C.susto; h.resp = 0; h.fol -= v; const d = hip(h.x - k.x, h.z - k.z) || 1; if (!h.em) { h.vx = (h.x - k.x) / d * 7; h.vz = (h.z - k.z) / d * 7; } g.ev.push({ e: 'bateu', quem: h.i, k, a: Math.atan2(k.x - h.x, k.z - h.z) }); if (h.fol <= 0) { h.fora = C.fora; h.fol = g.folMax; h.quedas++; h.ep++; h.em = null; const p = Math.floor(g.almas * .25); g.almas -= p; h.x = vaga(h.i, g.hs.length); h.z = PORTA.z - 1.2; h.y = h.vx = h.vz = h.vy = 0; g.ev.push({ e: 'caiu', quem: h.i, p }); } }

export function passo(g, c, dt) {
  if (g.fase === 'fim' || g.oferta) return; const ativo = g.h; let h = g.h; g.t += dt; if (g.comboT > 0 && g.fase === 'onda' && (g.comboT -= dt) <= 0) g.combo = 1;
  if (g.fase === 'pausa' && (g.conta -= dt) <= 0) { g.fase = 'onda'; g.onda++; const L = g.F.ondas[g.onda - 1]; g.fila = L.flatMap(([p, tipo, n, gap, at]) => Array.from({ length: n }, (_, i) => ({ em: g.t + at + i * gap, q: [p, tipo] }))).sort((a, b) => a.em - b.em); for (const [p] of L) if (!g.port[p].ativo) { g.port[p].ativo = true; g.ev.push({ e: 'abre', p: g.port[p] }); } g.ev.push({ e: 'onda' }); }
  while (g.fila.length && g.fila[0].em <= g.t && g.cav.length < C.cheio) nasce(g, g.fila.shift().q);
  // c é o comando do bruxo, ou uma lista com o de cada um
  g.hs.forEach((o, i) => { const q = Array.isArray(c) ? c[i] : c; g.h = o; o.ocio = q.fr || q.lado || q.fogo ? 0 : o.ocio + dt; const n = g.ev.length; if (o.ausente) { o.em = o.indo = null; o.fora = .5; } else if (o.remoto) remoto(g, o, dt); else bruxo(g, q, dt); for (let j = n; j < g.ev.length; j++) g.ev[j].quem = i; }); g.h = h = ativo;
  // cavaleiros
  const V = g.cav; for (const k of V) { if (k.morto) continue; const K = TROPA[k.tipo]; k.dor -= dt; k.golpe = Math.max(0, k.golpe - dt * 2.6);
    if (k.fogo > 0) { k.fogo -= dt; k.dor = Math.max(k.dor, 0); const v = k.fdps * dt; g.dano[k.fq] += Math.min(v, k.hp); k.hp -= v; if (k.hp <= 0) { fere(g, k, 1, k.fq); continue; } }
    k.x += k.vx * dt; k.z += k.vz * dt; const at = Math.exp(-5 * dt); k.vx *= at; k.vz *= at; let v = K.vel; if (k.gelo > 0) { k.gelo -= dt; v = 0; } else if (k.lento > 0) { k.lento -= dt; v *= .5; } if (k.tonto > 0) { k.tonto -= dt; v = 0; } k.cd -= dt * (k.lento > 0 ? .55 : 1);
    if (k.voa) { if (v) ave(g, k, dt); continue; }
    if (k.tipo === 'escada') { levaEscada(g, k, v, dt); continue; } if (k.sobe) { sobeEscada(g, k, v, dt); continue; }
    let ax, az, para = 0, bate = null; const P = g.port[k.p], fd = (k.x - P.x) * P.nx + (k.z - P.z) * P.nz, fl = P.nx ? k.z - P.z : k.x - P.x;
    if (!k.dentro) { if (fd < -1.3) { k.dentro = true; if (K.blinda) g.passou++; } const longe = fd > 5.5; ax = P.x + P.nx * (longe ? 5 : -2); az = P.z + P.nz * (longe ? 5 : -2); if (!longe && fd > 1.3 && Math.abs(fl) > 1) { if (P.nx) { ax = P.x + P.nx * 1.4; az = P.z + Math.sign(fl) * .5; } else { az = P.z + P.nz * 1.4; ax = P.x + Math.sign(fl) * .5; } } const E = P.hp > 0 && k.tam < 1.3 && k.id % 3 ? V.find(e => e.posta && !e.morto && e.p === k.p && hip(e.bx - k.x, e.bz - k.z) < 22) : null; if (E) { ax = E.bx; az = E.bz; const n = hip(ax - k.x, az - k.z); if (n < 1.8 && E.vez <= g.t) { E.vez = g.t + 1; k.sobe = { E, t: 0 }; continue; } if (n < .5) para = 1; } else if (P.hp > 0 && fd < 1.7 + .5 * k.tam + (Math.abs(fl) < 2.4 ? 0 : -9)) { para = 1; bate = 'portao'; } else if (P.hp > 0 && fd < 3.3 && Math.abs(fl) < 2.6) { para = .75; bate = 'portao'; } }
    if (k.dentro) { if (g.dupla) h = alvoDe(g, k); const db = hip(h.x - k.x, h.z - k.z), caca = !K.blinda && !(g.dupla && h.ocio >= C.ocio) && h.fora <= 0 && !h.em && !h.indo && h.y < 1.1 && db < 7 && Math.abs(h.x) < C.X && Math.abs(h.z) < C.Z; if (caca) { ax = h.x; az = h.z; if (db < .7 + .45 * k.tam) { para = 1; bate = 'bruxo'; } } else { ax = PORTA.x; az = PORTA.z; const dp = hip(ax - k.x, az - k.z); if (dp < 1.2 + .4 * k.tam) { para = 1; bate = 'torre'; } else if (dp < 2.9) { para = .7; bate = 'torre'; } } }
    const dx = ax - k.x, dz = az - k.z, d = hip(dx, dz) || 1; const r = bate === 'portao' ? Math.atan2(-P.nx, -P.nz) : Math.atan2(dx, dz); if (v) k.rot += Math.atan2(Math.sin(r - k.rot), Math.cos(r - k.rot)) * Math.min(1, dt * 7); if (v) { const m = v * (1 - para); k.x += dx / d * m * dt; k.z += dz / d * m * dt; k.passo += m * dt; }
    // Só alguns batem por vez, por mais gente que se junte: dá tempo de reagir.
    if (v && bate && bate !== 'bruxo' && k.cd <= 0) { const q = bate === 'portao' ? P : g.fila0; if ((q.vez || 0) > g.t) { k.cd = .1; bate = null; } else q.vez = g.t + 1.1 / (bate === 'portao' ? C.batemPortao : C.batemPorta); }
    if (v && bate && k.cd <= 0) { k.cd = K.ritmo || (bate === 'torre' && K.chefe ? 1.8 : 1.1); k.golpe = 1; if (bate === 'portao') { P.hp -= K.bate; g.ev.push({ e: 'pancada', p: P, k }); if (P.hp <= 0) { P.hp = 0; g.quebras++; g.ev.push({ e: 'arrombou', p: P }); } } if (bate === 'bruxo') machuca(g, h, K.chefe ? 2 : k.tam > 1.3 ? 2 : 1, k); if (bate === 'torre') { bateTorre(g, K.bate, k); if (g.fase === 'fim') return; } }
  }
  for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) { const a = V[i], b = V[j]; if (a.voa !== b.voa || a.posta || b.posta || a.sobe || b.sobe) continue; const dx = a.x - b.x, dz = a.z - b.z, m = .42 * (a.tam + b.tam), d2 = dx * dx + dz * dz; if (d2 < m * m) { const d = Math.sqrt(d2) || .01, f = (m - d) / d * .3, pa = b.tam / (a.tam + b.tam); a.x += dx * f * pa * 2; a.z += dz * f * pa * 2; b.x -= dx * f * (1 - pa) * 2; b.z -= dz * f * (1 - pa) * 2; } }
  for (const k of V) if (!k.voa && !k.posta && !k.sobe) { const p = parede(g, k, .38); if (p >= 0) { const P = PORTOES[p], fd = (k.x - P.x) * P.nx + (k.z - P.z) * P.nz; if (fd < .75 && !k.dentro) { k.x += P.nx * (.75 - fd); k.z += P.nz * (.75 - fd); } } roda(k, TORRE.x, TORRE.z, TORRE.r + .3); for (const [x, z, r] of TRALHA) roda(k, x, z, r + .2); for (const [x, z, y] of PEDESTAIS) if (y < 1) roda(k, x, z, 1.4); }
  // torres
  for (const t of g.torres) { const eu = g.hs.some(o => o.em === t); t.carga = Math.min(1, t.carga + dt / C.recarga * (eu ? C.comigo : 1) * (1 + .35 * don(g, 'pavio'))); t.mira = null; const T = TORRES[t.tipo]; if ((t.cd -= dt * (eu ? 1.7 : 1)) <= 0) { let b = null, bs = T.alcance; for (const k of V) { if (k.morto) continue; const d = hip(k.x - t.x, k.z - t.z) - (k.dentro ? 3 : 0); if (d < bs && ve(t, t.y + 2, k, alturaDe(k) + .4)) { bs = d; b = k; } } if (b) { t.mira = b; t.cd = T.cd; g.tiros.push({ x: t.x, y: t.y + 2.2, z: t.z, k: b, v: 15, dano: T.dano * 1.5 ** (t.nivel - 1), de: 'torre', tipo: t.tipo }); g.ev.push({ e: 'tiro', t }); } } }
  g.tiros = g.tiros.filter(b => { const k = b.k, dx = k.x - b.x, dy = alturaDe(k) + (b.testa ? .35 * k.tam : 0) - b.y, dz = k.z - b.z, d = hip(dx, dy, dz), m = b.v * dt; if (d > m) { b.x += dx / d * m; b.y += dy / d * m; b.z += dz / d * m; return true; } if (!k.morto) { let v = b.dano; if (k.escudo) v *= b.de === 'torre' ? TORRES[b.tipo].fura || .25 : b.testa ? .8 : .3; const T = TORRES[b.tipo]; const bl = TROPA[k.tipo].blinda; if (b.de === 'torre' && T.grande && k.tam > 1.3 && !k.posta) v *= T.grande; if (bl) v *= b.de === 'tiro' ? .2 : b.tipo === 'fogo' ? 1 : .35; if (k.posta && b.de === 'torre') v *= .4; g.ev.push({ e: 'acertou', x: k.x, y: b.y, z: k.z, tipo: b.tipo, de: b.de, testa: b.testa, bloqueou: !!k.escudo || !!bl, k, quem: b.quem }); if (b.testa) { g.testas++; g.hs[b.quem].testas++; } if (b.de === 'torre' && T.area) for (const o of V) if (o !== k && hip(o.x - k.x, o.z - k.z) < T.area) fere(g, o, v * .5, 'torre'); if (b.de === 'tiro') g.hs[b.quem].fez += Math.min(v, k.hp); fere(g, k, v, b.de); if (b.de === 'torre') { if (T.lento) for (const o of V) if (hip(o.x - k.x, o.z - k.z) < T.lento) o.lento = 1.8; if (T.queima && !(k.fogo > 0)) { k.fogo = 2.5; k.fdps = T.queima; k.fq = 'torre'; } } else if (k.tam < 1.3 && !k.escudo) { const e = b.testa ? 3.4 : 1.8; k.vx += dx / (d || 1) * e; k.vz += dz / (d || 1) * e; } } return false; });
  if (g.fase === 'onda' && !g.fila.length && V.every(k => k.morto || k.posta)) for (const k of V) if (!k.morto) { k.morto = 1; g.ev.push({ e: 'escadaCaiu', k }); }
  g.cav = V.filter(k => !k.morto);
  if (g.fase === 'onda' && !g.fila.length && !g.cav.length) { if (g.onda >= g.F.ondas.length) { g.fase = 'fim'; g.venceu = true; g.pontos += Math.round(g.porta / g.portaMax * 1500); g.ev.push({ e: 'fim' }); } else { g.fase = 'pausa'; g.conta = C.pausa + 3; g.almas += 8 + g.onda * 2; g.ev.push({ e: 'passou' }); const n = g.onda; g.oferta = OFERTAS[n - 1].slice(); } }
}
function bateTorre(g, v, k) { g.porta -= v; g.combo = 1; g.ev.push({ e: 'invadiu', k }); if (g.porta <= 0) { g.porta = 0; g.fase = 'fim'; g.venceu = false; g.ev.push({ e: 'fim' }); } }
// Aves: rodeiam o bruxo no alto, avisam, mergulham em linha reta e sobem de novo. Só atacam o bruxo, uma de cada vez.
function ave(g, k, dt) {
  const h = g.h, vai = (x, y, z, v) => { const dx = x - k.x, dy = y - k.y, dz = z - k.z, d = hip(dx, dy, dz) || 1, m = Math.min(d, v * dt); k.x += dx / d * m; k.y += dy / d * m; k.z += dz / d * m; if (hip(dx, dz) > .3) { const r = Math.atan2(dx, dz) - k.rot; k.rot += Math.atan2(Math.sin(r), Math.cos(r)) * Math.min(1, dt * 6); } return d; };
  k.modo ||= 'gira'; k.mt = (k.mt || 0) + dt; const muda = m => { k.modo = m; k.mt = 0; };
  if (k.modo === 'gira') { k.ang = (k.ang ?? Math.atan2(k.x - h.x, k.z - h.z)) + dt * .55 * (k.id % 2 ? 1 : -1); vai(h.x + Math.sin(k.ang) * 8, h.y + 4.6 + k.id % 3 * .5, h.z + Math.cos(k.ang) * 8, TROPA.grifo.vel); if (hip(k.x - h.x, k.z - h.z) < 11 && k.cd <= 0 && h.fora <= 0 && !g.cav.some(o => o !== k && (o.modo === 'avisa' || o.modo === 'mergulha'))) { muda('avisa'); g.ev.push({ e: 'avisa', k }); } }
  else if (k.modo === 'avisa') { k.rot = Math.atan2(h.x - k.x, h.z - k.z); k.y += dt * .5; if (h.fora > 0) muda('sobe'); else if (k.mt > 1) { muda('mergulha'); const dx = h.x - k.x, dy = h.y + 1.1 - k.y, dz = h.z - k.z, d = hip(dx, dy, dz) || 1; k.dir = [dx / d, dy / d, dz / d]; k.alem = d + 1.5; } }
  else if (k.modo === 'mergulha') { const v = 12.5 * dt; k.x += k.dir[0] * v; k.y = Math.max(.7, k.y + k.dir[1] * v); k.z += k.dir[2] * v; k.alem -= v; if (h.fora <= 0 && hip(k.x - h.x, k.y - h.y - 1.1, k.z - h.z) < 1.15) { k.golpe = 1; machuca(g, h, 1, k); k.alem = 0; } if (k.alem <= 0) { muda('sobe'); k.cd = 3.2; } }
  else { vai(k.x + Math.sin(k.rot) * 6, h.y + 7, k.z + Math.cos(k.rot) * 6, 6.5); if (k.mt > 1.5) muda('gira'); }
}
function encosta(g, h, dt) {
    // a porta da torre também se conserta encostando, mais devagar e só sem inimigo por perto
    if (g.porta < g.portaMax && hip(h.x - PORTA.x, h.z - PORTA.z) < 2.6 && !g.cav.some(k => !k.voa && k.dentro && hip(k.x - PORTA.x, k.z - PORTA.z) < 5)) { g.porta = Math.min(g.portaMax, g.porta + C.conserto * .5 * dt); h.conserta = { hp: g.porta, max: g.portaMax, torre: 1 }; }
    // encostar no portão conserta
    for (const p of g.port) if (p.ativo && p.hp < p.max && hip(h.x - p.x + p.nx * 1.4, h.z - p.z + p.nz * 1.4) < 2.4 && h.y < 1 && !g.cav.some(k => !k.voa && hip(k.x - p.x, k.z - p.z) < 1.1)) { const z = p.hp <= 0; p.hp = Math.min(p.max, p.hp + C.conserto * dt); h.conserta = p; if (z || p.hp === p.max) g.ev.push({ e: 'consertou', p, fim: p.hp === p.max }); }}
function bruxo(g, c, dt) {
  const h = g.h; h.cd -= dt; h.inv -= dt; h.esp -= dt; h.poder = Math.max(0, h.poder - dt); h.conserta = null; if (h.fora > 0) { if ((h.fora -= dt) <= 0) { h.inv = 1.5; g.ev.push({ e: 'voltou' }); } return; } if ((h.resp += dt) > C.respira && h.fol < g.folMax) { h.fol++; h.resp = C.respira - 1.2; }
  const n = Math.min(1, hip(c.fr, c.lado)), s = Math.sin(h.yaw), k = Math.cos(h.yaw); let wx = s * c.fr - k * c.lado, wz = k * c.fr + s * c.lado; const wd = hip(wx, wz) || 1; wx /= wd; wz /= wd;
  if (h.indo) { h.tv += dt; const t = h.indo, f = Math.min(1, h.tv / C.viagem), y1 = t.livre ? t.y + .22 : topo(t), d = h.de, D = hip(t.x - d[0], t.z - d[2]); h.x = d[0] + (t.x - d[0]) * f; h.z = d[2] + (t.z - d[2]) * f; h.y = d[1] + (y1 - d[1]) * f + Math.sin(f * Math.PI) * (1.3 + D * .12); h.vx = h.vz = h.vy = 0; if (f >= 1) { h.indo = null; h.em = t; h.esp = C.espera; g.ev.push({ e: 'chegou', t }); } }
  else if (h.em) { const t = h.em, y = t.livre ? t.y + .22 : topo(t); h.x = t.x; h.z = t.z; h.y += (y - h.y) * Math.min(1, dt * 14); if (n > .5) { if ((h.sai = (h.sai || 0) + dt) > .14) { h.sai = 0; h.em = null; // de cima da muralha, sair é sempre para dentro
      if (t.lugar === 8) { if (wz > -.3) { wx = Math.sign(wx || 1) * .8; wz = -.6; } } else if (t.y > 1) { const ix = Math.abs(t.x) > C.X ? -Math.sign(t.x) : 0, iz = ix ? 0 : 1; if (wx * ix + wz * iz < .2) { wx = ix; wz = iz; } } h.x += wx * 1.35; h.z += wz * 1.35; h.vx = wx * 5; h.vz = wz * 5; h.vy = 2; g.ev.push({ e: 'desceu', t }); } } else h.sai = 0; }
  else { const c0 = chaoEm(h.x, h.z, h.y), chao = h.y <= c0 + .02, e = 1 - Math.exp(-(chao ? 13 : 4) * dt); h.vx += (wx * n * C.vel - h.vx) * e; h.vz += (wz * n * C.vel - h.vz) * e; h.x += h.vx * dt; h.z += h.vz * dt; if (h.y < C.alto - .75) { const p = parede(g, h, .4); if (p >= 0) { const P = PORTOES[p], fd = (h.x - P.x) * P.nx + (h.z - P.z) * P.nz; if (fd > -.8) { h.x -= P.nx * (fd + .8); h.z -= P.nz * (fd + .8); } } else { h.x = lim(h.x, -C.X - 9, C.X + 9); h.z = lim(h.z, -C.Z - 12, C.Z + 9); } } else { h.x = lim(h.x, -C.X - .45, C.X + .45); h.z = lim(h.z, -C.Z - .45, C.Z + .45); }
    if (h.y < TORRE.alto) roda(h, TORRE.x, TORRE.z, TORRE.r + .4); if (h.y < 1.5) for (const [x, z, r] of TRALHA) roda(h, x, z, r + .35); for (const t of lugares(g)) if (Math.abs(t.y - h.y) < 1.8 && (!t.livre || t.y > 1) && t.lugar !== 8) roda(h, t.x, t.z, t.livre ? .1 : 1.25); const y1 = chaoEm(h.x, h.z, h.y); if (h.y > y1 + .02) { if (h.vy <= 0 && h.y - y1 < .35) { h.y = y1; h.vy = 0; } else { h.vy -= 16 * dt; h.y = Math.max(y1, h.y + h.vy * dt); if (h.y === y1) { h.vy = 0; g.ev.push({ e: 'pousou' }); } } } else { h.y = y1; h.vy = 0; }
    encosta(g, h, dt); }
  if (c.fogo && h.cd <= 0 && !h.indo) { const m = mira(g, c.ajuda || 1); if (m || !c.soSeTem) { h.cd = C.tiro / (1 + .25 * don(g, 'ligeiro')); const o = olhar(h), x = h.x + o[0] * 1.2 - k * .3, y = h.y + C.olho - .14 + o[1] * 1.2, z = h.z + o[2] * 1.2 + s * .3; if (m) g.tiros.push({ x, y, z, k: m.k, v: 42, testa: m.testa, dano: C.dano * (1 + .3 * don(g, 'cajado')) * (m.testa ? C.testa : 1), de: 'tiro', tipo: TIRO[h.i], quem: h.i }); g.ev.push({ e: 'disparou', x, y, z, o, k: m?.k }); } }
}

// ---------- partida em rede (cerco-rede.js): o anfitrião roda passo(); quem visita roda passoVisita().
// Bruxo que vem de outra tela: posição e pulo chegam prontos. Aqui só correm fôlego, volta e conserto.
function remoto(g, h, dt) { h.cd -= dt; h.inv -= dt; h.poder = Math.max(0, h.poder - dt); h.conserta = null; h.fichas = Math.min(4, (h.fichas || 0) + dt / C.tiro * (1 + .25 * don(g, 'ligeiro')) * 1.15); if (h.fora > 0) { if ((h.fora -= dt) <= 0) { h.fora = 0; h.inv = 1.5; } return; } if ((h.resp += dt) > C.respira && h.fol < g.folMax) { h.fol++; h.resp = C.respira - 1.2; } if (!h.em && !h.indo && h.y < 1) encosta(g, h, dt); }
// O tiro chega com o alvo escolhido na tela de quem atirou.
export function tiroDe(g, h, k, testa) { if (h.fora > 0 || (h.fichas || 0) < 1) return false; h.fichas--; h.cd = C.tiro; const o = olhar(h); g.tiros.push({ x: h.x + o[0] * 1.2, y: h.y + C.olho - .14 + o[1] * 1.2, z: h.z + o[2] * 1.2, k, v: 42, testa, dano: C.dano * (1 + .3 * don(g, 'cajado')) * (testa ? C.testa : 1), de: 'tiro', tipo: TIRO[h.i], quem: h.i }); return true; }
// Na visita: anda o próprio bruxo e voa os tiros que se vê. Vida, almas e inimigos vêm do anfitrião.
export function passoVisita(g, c, dt) { if (g.fase === 'fim' || g.oferta) return; g.t += dt; if (g.fase === 'pausa') g.conta = Math.max(0, g.conta - dt); const n = g.ev.length, h = g.h; h.ocio = 0; bruxo(g, c, dt); for (let j = n; j < g.ev.length; j++) g.ev[j].quem = h.i; for (const o of g.hs) if (o !== h) o.cd -= dt; for (const t of g.torres) t.carga = Math.min(1, t.carga + dt / C.recarga * (g.hs.some(o => o.em === t) ? C.comigo : 1) * (1 + .35 * don(g, 'pavio')));
  g.tiros = g.tiros.filter(b => { const k = b.k, dx = k.x - b.x, dy = alturaDe(k) + (b.testa ? .35 * k.tam : 0) - b.y, dz = k.z - b.z, d = hip(dx, dy, dz), m = b.v * dt; if (d > m) { b.x += dx / d * m; b.y += dy / d * m; b.z += dz / d * m; return true; } if (!k.morto) { k.dor = .12; g.ev.push({ e: 'acertou', x: k.x, y: b.y, z: k.z, tipo: b.tipo, de: b.de, testa: b.testa, bloqueou: !!k.escudo || !!TROPA[k.tipo].blinda, k, quem: b.quem }); } return false; }); }
