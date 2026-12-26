// Regras do Overhead 3D, sem desenho e sem acaso: mesma fase e mesmos comandos dão a mesma partida.
export const TORRES = {
  trevas: { nome: 'Trevas', custo: 10, dano: 16, cd: .9, alcance: 5, area: 1.6, chegada: 'Explosão em área' },
  gelo: { nome: 'Gelo', custo: 15, dano: 6, cd: .6, alcance: 4.8, lento: .5, chegada: 'Congela em volta' },
  fogo: { nome: 'Fogo', custo: 25, dano: 58, cd: 2, alcance: 6, queima: 7, chegada: 'Deixa queimando' },
  veneno: { nome: 'Veneno', custo: 18, dano: 5, cd: .8, alcance: 5, peste: 1, chegada: 'Envenena, até com escudo' },
  mao: { nome: 'Mão', custo: 28, dano: 34, cd: 1.5, alcance: 4.6, empurra: .45, chegada: 'Empurra para trás' },
  raio: { nome: 'Raio', custo: 30, dano: 22, cd: 1.1, alcance: 5.4, cadeia: 3, chegada: 'Salta entre todos' },
};
export const TROPA = {
  soldado: { hp: 60, vel: 1.25, almas: 2 }, batedor: { hp: 38, vel: 2.1, almas: 2 }, escudeiro: { hp: 80, vel: 1.1, almas: 4, escudo: 1 },
  grifo: { hp: 42, vel: 1.15, almas: 3, voa: 1 }, couracado: { hp: 250, vel: .72, almas: 8, cura: 7 }, golem: { hp: 270, vel: .72, almas: 8, firme: 1 },
  clerigo: { hp: 95, vel: 1, almas: 6, sara: 9 }, xama: { hp: 95, vel: 1.05, almas: 6, pressa: 1 }, sereia: { hp: 55, vel: 1.45, almas: 3, canto: 1 },
  paladino: { hp: 1100, vel: .62, almas: 40, escudo: 1, chefe: 1 }, mata: { hp: 1350, vel: .6, almas: 40, chefe: 1 }, chamas: { hp: 900, vel: .5, almas: 40, chefe: 1 }, almirante: { hp: 1350, vel: .55, almas: 40, chefe: 1 },
};
export const MAGOS = {
  umbra: { nome: 'Umbra', el: ['trevas', 'veneno'], poder: 'Vórtice', txt: 'Puxa os cavaleiros para um ponto só' },
  boreal: { nome: 'Boreal', el: ['gelo', 'raio'], poder: 'Nevasca', txt: 'Congela tudo em volta do alvo' },
  ignea: { nome: 'Ígnea', el: ['fogo', 'mao'], poder: 'Cometa', txt: 'Derruba uma pedra em chamas no alvo' },
};
export const RUNAS = {
  leve: { nome: 'Passo leve', pede: 2, txt: 'Salta quase sem descanso.' },
  colheita: { nome: 'Colheita', pede: 3, txt: 'Explosão rende almas em dobro.' },
  rastro: { nome: 'Rastro', pede: 4, txt: 'O salto machuca quem está embaixo.' },
  vigilia: { nome: 'Vigília', pede: 5, txt: 'Sua torre atira feito louca.' },
  brasa: { nome: 'Brasa', pede: 6, txt: 'Depois do BUM, sobra um restinho.' },
  eco: { nome: 'Eco', pede: 7, txt: 'A torre vizinha explode junto.' },
};
export const R = { vidas: 10, almas: 30, recarga: 11, viagem: .45, espera: 1.4, raio: 4.6, passada: 31, inicio: 16, combo: 8, presenca: 1.8, contraEscudo: .2, calor: 3.6, pausa: 8, nivelMax: 3, dtMago: 15, cdMago: .6, alcanceMago: 6.2, minimo: .35, cdPoder: 18, hpOnda: 1.1, nevoa: .6, aviso: 3.5, mare: 32 };
const dd = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), lin = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
// Pontos: cada cavaleiro vale seu preço mais uma gorjeta por cair cedo; BUM em grupo rende e mantém o combo, que multiplica a gorjeta e quebra se alguém invade.
export const PTS = { cavaleiro: 2, bum: 4, strike: 30, segundo: 12, vida: 60, alma: 4, grupo: 4, comboMax: 4 };
export const custoNivel = t => Math.round(TORRES[t.tipo].custo * (t.nivel === 1 ? 1.4 : 2.4));
const medidas = new Map();
export function mede(F) { let m = medidas.get(F.mapa); if (m) return m; const L = F.cam.map(p => { let s = 0; const a = [0]; for (let i = 1; i < p.length; i++) a.push(s += lin(p[i-1], p[i])); return a; }); m = { L, vel: L.map(a => Math.max(.95, Math.min(2, a.at(-1) / R.passada))) }; medidas.set(F.mapa, m); return m; }
export function at(F, k, s, o) {
  if (k.voa) { const a = F.cam[k.p][0], b = F.mae, D = lin(a, b), f = Math.min(1, s / D); o.x = a[0] + (b[0]-a[0]) * f; o.z = a[1] + (b[1]-a[1]) * f; o.rot = Math.atan2(b[0]-a[0], b[1]-a[1]); return o; }
  const L = mede(F).L[k.p], p = F.cam[k.p]; let i = 1; while (i < L.length - 1 && s > L[i]) i++;
  const f = Math.min(1, Math.max(0, (s - L[i-1]) / (L[i] - L[i-1]))), a = p[i-1], b = p[i]; o.x = a[0] + (b[0]-a[0]) * f; o.z = a[1] + (b[1]-a[1]) * f; o.rot = Math.atan2(b[0]-a[0], b[1]-a[1]); return o;
}
const fim = (F, k) => (k.voa ? lin(F.cam[k.p][0], F.mae) : mede(F).L[k.p].at(-1)) - 1.4;
export function novo(F, magos = ['umbra'], runas = [[], []]) {
  const mae = { id: 0, x: F.mae[0], z: F.mae[1], mae: true, alcance: R.alcanceMago, carga: 0, nivel: 1, off: 0 };
  return { F, t: 0, onda: 0, fase: 'pausa', conta: R.inicio, vidas: R.vidas, almas: R.almas + (F.n > 5 ? 10 : 0) + (F.n > 11 ? 10 : 0), torres: [mae], cav: [], tiros: [], fila: [], ev: [], id: 1, saltos: 0, pts: { cav: 0, bum: 0 }, combo: 1, comboT: 0, comboMax: 1, maiorBum: 0, cedo: 0, poderes: 0, mortos: 0, chefeVivo: 0, dano: { torres: 0, mago: 0, chegada: 0 },
    nevoa: F.lug.map((_, i) => F.mec === 'neblina' && i % 3 === 1 ? 1 : 0), erupcao: { conta: 14, alvo: null }, mare: 0, cheia: false,
    magos: magos.map((tipo, i) => ({ i, tipo, torre: mae, indo: null, tv: 0, esp: 0, cd: 0, alvo: null, poder: 6, runas: runas[i] || [], feito: 0, saltos: 0 })) };
}
export const podeErguer = (g, m) => g.magos.length < 2 ? g.F.torres : [...new Set(['trevas', ...MAGOS[g.magos[m].tipo].el.filter((e, i) => !i || g.F.torres.includes(e))])];
export const baixa = (g, t) => g.F.mec === 'mare' && !t.mae && t.lugar % 3 === 2;
const tem = (M, r) => M.runas.includes(r), aqui = (g, t) => g.magos.find(M => !M.indo && M.torre === t);
export function comando(g, m, c) {
  const M = g.magos[m]; if (!M || g.fase === 'fim') return false; const T = TORRES[c.tipo], t = c.id != null && g.torres.find(t => t.id === c.id);
  if (c.a === 'construir') { const q = g.F.lug[c.lugar]; if (!T || !q || !podeErguer(g, m).includes(c.tipo) || g.almas < T.custo || g.torres.some(t => t.lugar === c.lugar)) return false; g.almas -= T.custo; const n = { id: g.id++, lugar: c.lugar, x: q[0], z: q[1], tipo: c.tipo, nivel: 1, cd: 0, carga: 0, alcance: T.alcance, off: 0 }; g.torres.push(n); g.ev.push({ e: 'ergueu', t: n, m }); return true; }
  if (c.a === 'melhorar') { if (!t || t.mae || t.nivel >= R.nivelMax || g.almas < custoNivel(t)) return false; g.almas -= custoNivel(t); t.nivel++; t.alcance += .4; g.ev.push({ e: 'subiu', t }); return true; }
  if (c.a === 'saltar') { if (!t || M.indo || M.esp > 0 || t === M.torre || g.magos.some(o => o !== M && !t.mae && (o.torre === t || o.indo === t))) return false; M.indo = t; M.tv = R.viagem; g.saltos++; M.saltos++; g.quem = M; g.ev.push({ e: 'saiu', t: M.torre, para: t, m });
    if (tem(M, 'rastro')) { const a = M.torre, dx = t.x - a.x, dz = t.z - a.z, L2 = dx*dx + dz*dz || 1; for (const k of g.cav) { const f = ((k.x-a.x)*dx + (k.z-a.z)*dz) / L2; if (f > 0 && f < 1 && Math.hypot(k.x-a.x-dx*f, k.z-a.z-dz*f) < 1.5) fere(g, k, 28, 'chegada'); } } return true; }
  if (c.a === 'mirar') { M.alvo = g.cav.find(k => k.id === c.id) || null; return true; }
  if (c.a === 'poder') { if (M.poder > 0 || M.indo) return false; const k = M.alvo || M.mira || g.cav.filter(k => dd(k, M.torre) < 9).sort((a, b) => dd(a, M.torre) - dd(b, M.torre))[0]; if (!k) return false; M.poder = R.cdPoder; g.poderes++; g.quem = M; const o = { x: k.x, z: k.z }, V = g.cav.filter(q => dd(q, o) < (M.tipo === 'ignea' ? 2.8 : 5.5));
    if (M.tipo === 'umbra') for (const q of V) { if (q.p === k.p && !q.voa && !k.voa && !TROPA[q.tipo].chefe) { q.s += (k.s - .6 - q.s) * .85; at(g.F, q, q.s, q); } fere(g, q, 18, 'mago'); }
    if (M.tipo === 'boreal') for (const q of V) congela(q, 2.4); if (M.tipo === 'ignea') for (const q of V) { fere(g, q, 95 * 1.05 ** g.onda, 'mago'); q.fogo = 2.5; q.fdps = 10; q.fq = 'mago'; q.dm = M; }
    g.ev.push({ e: 'poder', tipo: M.tipo, ...o }); return true; }
  if (c.a === 'onda') { if (!podeChamar(g)) return false; if (g.fase === 'onda') { g.cedo++; g.almas += 5; passou(g); g.ev.push({ e: 'cedo' }); } g.almas += Math.floor(g.conta / 4); g.conta = 0; return true; }
}
// Dá para chamar a próxima onda assim que a atual terminou de entrar, mesmo com gente em campo.
export const podeChamar = g => g.fase === 'pausa' || (g.fase === 'onda' && !g.fila.length && g.onda < g.F.on.length && g.onda > 0);
const passou = g => { g.fase = 'pausa'; g.conta = R.pausa; g.almas += 3; g.ev.push({ e: 'passou' }); };
function fere(g, k, v, quem, ignora) { if (k.morto) return; if (k.escudo && !ignora) v *= quem === 'torres' ? R.contraEscudo : quem === 'mago' ? .5 : 1; const d = Math.min(v, k.hp); g.dano[quem] += d; if (quem !== 'torres') (g.quem || g.magos[0]).feito += d; k.hp -= v;
  if (k.tipo === 'mata' && k.hp > 0) while (k.hp < k.max * (1 - .25 * (k.chamou + 1))) { k.chamou++; for (let i = 0; i < 4; i++) nasce(g, i % 2 ? 'batedor' : 'soldado', k.p, Math.max(0, k.s - 1 - i * .7)); g.ev.push({ e: 'chamou', k }); }
  if (k.hp <= 0) { k.morto = 1; g.mortos++; const v = Math.round(TROPA[k.tipo].almas * PTS.cavaleiro * (1 + Math.max(0, 1 - k.s / fim(g.F, k)) * g.combo)); g.pts.cav += v; k.pts = v; g.almas += k.almas * (quem === 'chegada' && g.quem && tem(g.quem, 'colheita') ? 2 : 1); g.ev.push({ e: 'morreu', k }); } }
const congela = (k, s) => { if (!TROPA[k.tipo].firme) k.gelo = Math.max(k.gelo, TROPA[k.tipo].chefe ? s * .4 : s); };
const quebra = (g, k) => { if (k.escudo) { k.escudo = 0; k.volta = k.tipo === 'paladino' ? 8 : 0; g.ev.push({ e: 'escudo', k }); } };
function nasce(g, tipo, p, s) { const K = TROPA[tipo], hp = K.hp * (K.chefe ? .55 + g.F.dif * .45 : g.F.dif) * R.hpOnda ** (g.onda - 1); const k = { id: g.id++, tipo, p, s, hp, max: hp, voa: K.voa || 0, almas: K.almas * (g.valor || 1), escudo: K.escudo || 0, gelo: 0, lento: 0, fogo: 0, fdps: 0, peste: 0, pt: 0, volta: 0, passo: 0, chamou: 0, rel: 7, cantou: -1 }; at(g.F, k, s, k); g.cav.push(k); return k; }
function explode(g, M, t, c, eco) {
  const meu = MAGOS[M.tipo].el.includes(t.tipo) ? 1.2 : 1, f = c * (1 + .45 * (t.nivel - 1)) * meu * 1.04 ** g.onda, raio = t.tipo === 'raio' ? R.raio + 1.6 : R.raio; let n = 0, pts = 0; g.quem = M;
  for (const k of [...g.cav]) if (!k.morto && dd(k, t) < raio) { n++; quebra(g, k); const T = t.tipo;
    if (T === 'trevas') fere(g, k, 70 * f, 'chegada'); if (T === 'gelo') { fere(g, k, 20 * f, 'chegada'); congela(k, 3 * c + .4 * t.nivel); }
    if (T === 'fogo') { fere(g, k, 25 * f, 'chegada'); k.fogo = 3.5; k.fdps = 24 * f; k.fq = 'chegada'; k.dm = M; } if (T === 'veneno') { k.peste += 7 * f; k.pt = 6; k.pq = 'chegada'; k.dm = M; }
    if (T === 'mao') { fere(g, k, 26 * f, 'chegada'); if (!k.voa) { k.s = Math.max(0, k.s - (TROPA[k.tipo].chefe ? 2 : 6.5) * c); at(g.F, k, k.s, k); } } if (T === 'raio') fere(g, k, 58 * f, 'chegada'); }
  if (!eco) { g.maiorBum = Math.max(g.maiorBum, n); if (n >= PTS.grupo) { if (g.comboT > 0) g.combo = Math.min(PTS.comboMax, g.combo + 1); g.comboT = R.combo; g.comboMax = Math.max(g.comboMax, g.combo); g.pts.bum += pts = (n * PTS.bum + (n >= 8 ? PTS.strike : 0)) * g.combo; } }
  g.ev.push({ e: 'chegou', t, c, n, m: M.i, eco, pts });
}
function chegar(g, M) {
  const t = M.torre = M.indo; M.indo = null; M.esp = tem(M, 'leve') ? .5 : R.espera; M.alvo = null; if (t.off) { t.off = 0; g.ev.push({ e: 'acordou', t }); } if (t.mae) { g.ev.push({ e: 'chegou', t, c: 0, m: M.i }); return; }
  if (g.nevoa[t.lugar] > 0) { g.nevoa[t.lugar] = -14; g.ev.push({ e: 'dissipou', t }); }
  const c = t.carga; if (c < R.minimo) { g.ev.push({ e: 'chegou', t, c: 0, m: M.i }); return; } t.carga = tem(M, 'brasa') ? c * .33 : 0; explode(g, M, t, c);
  if (tem(M, 'eco')) { const o = g.torres.filter(q => q !== t && !q.mae).sort((a, b) => dd(a, t) - dd(b, t))[0]; if (o) explode(g, M, o, c * .4, 1); }
}
const desliga = (g, t, s) => { if (!t.mae && !aqui(g, t)) { t.off = Math.max(t.off, s); g.ev.push({ e: 'dormiu', t }); } };
export function passo(g, dt) {
  if (g.fase === 'fim') return; const F = g.F; g.t += dt;
  if (g.fase === 'pausa' && (g.conta -= dt) <= 0) { g.fase = 'onda'; g.onda++; g.fila = F.on[g.onda-1].flatMap(([p, tipo, n, gap, at]) => Array.from({ length: n }, (_, i) => ({ p, tipo, em: g.t + at + i * gap }))); let soma = 0; for (const f of g.fila) soma += TROPA[f.tipo].almas; g.valor = (13 + g.onda * 6.5 + F.n * .5) / soma; g.ev.push({ e: 'onda' }); }
  if (g.comboT > 0 && g.fase === 'onda' && (g.comboT -= dt) <= 0) g.combo = 1;
  g.fila = g.fila.filter(f => f.em > g.t || (nasce(g, f.tipo, f.p, 0), false));
  // mundo
  if (F.mec === 'neblina') g.nevoa.forEach((v, i) => { if (v < 0) g.nevoa[i] = v + dt >= 0 ? 1 : v + dt; });
  if (F.mec === 'mare') { g.mare = (g.mare + dt) % R.mare; const c = g.mare > R.mare * .6; if (c !== g.cheia) { g.cheia = c; g.ev.push({ e: 'mare', c }); } }
  if (F.mec === 'erupcao' && g.fase === 'onda') { const e = g.erupcao; e.conta -= dt; if (e.alvo == null && e.conta <= R.aviso) { const L = g.torres.filter(t => !t.mae && !t.off); if (L.length) { e.alvo = L[(g.id * 7 + g.onda) % L.length].id; g.ev.push({ e: 'tremor', t: L.find(t => t.id === e.alvo) }); } else e.conta = 8; }
    if (e.conta <= 0) { const t = g.torres.find(t => t.id === e.alvo); e.alvo = null; e.conta = 15; if (t) { const M = g.magos.find(M => !M.indo && M.torre === t); g.ev.push({ e: 'erupcao', t }); if (M) explode(g, M, t, 1); else { desliga(g, t, 9); t.carga = 0; } } } }
  const L = mede(F), vivos = g.cav;
  for (const k of vivos) {
    if (k.morto) continue; const K = TROPA[k.tipo];
    if (k.fogo > 0) { k.fogo -= dt; g.quem = k.dm || g.magos[0]; fere(g, k, k.fdps * dt, k.fq); if (k.morto) continue; }
    if (k.peste > 0) { g.quem = k.dm || g.magos[0]; fere(g, k, k.peste * 2.6 * dt, k.pq || 'torres', 1); if (k.morto) continue; if ((k.pt -= dt) <= 0) k.peste = 0; }
    if (K.cura && !(k.peste > 0)) k.hp = Math.min(k.max, k.hp + K.cura * F.dif * dt);
    if (K.sara) for (const o of vivos) if (o !== k && !o.morto && !(o.peste > 0) && dd(o, k) < 3) o.hp = Math.min(o.max, o.hp + K.sara * F.dif * dt);
    if (K.canto) for (const t of g.torres) if (!t.mae && !t.off && k.cantou !== t.id && dd(t, k) < 2.7 && !aqui(g, t)) { k.cantou = t.id; desliga(g, t, 4); }
    if (k.volta > 0 && (k.volta -= dt) <= 0) { k.escudo = 1; g.ev.push({ e: 'ergueuEscudo', k }); for (const o of vivos) if (!o.morto && !o.escudo && TROPA[o.tipo].escudo && dd(o, k) < 3.5) o.escudo = 1; }
    if (k.tipo === 'almirante' && (k.rel -= dt) <= 0) { k.rel = 10; for (const t of g.torres.filter(t => !t.mae && !t.off && !aqui(g, t)).sort((a, b) => b.carga - a.carga).slice(0, 2)) desliga(g, t, 5); g.ev.push({ e: 'prendeu', k }); }
    let v = K.vel * (k.voa ? 1 : L.vel[k.p]); if (k.gelo > 0) { k.gelo -= dt; v = 0; } else if (k.lento > 0) { k.lento -= dt; if (!K.firme) v *= .55; } if (v && !K.pressa && vivos.some(o => !o.morto && o.tipo === 'xama' && dd(o, k) < 3)) v *= 1.4;
    k.s += v * dt; k.passo += v * dt; at(F, k, k.s, k);
    if (k.s >= fim(F, k)) { k.morto = 1; g.vidas -= K.chefe ? 5 : 1; g.combo = 1; g.comboT = 0; if (K.chefe) g.chefeVivo = 1; g.ev.push({ e: 'invadiu', k }); if (g.vidas <= 0) { g.vidas = 0; g.fase = 'fim'; g.venceu = false; g.ev.push({ e: 'fim' }); return; } }
  }
  const falta = k => fim(F, k) - k.s, alvo = (t, r) => { let b = null, bs = 1e9; for (const k of g.cav) if (!k.morto && dd(k, t) < r) { const s = falta(k); if (s < bs) { bs = s; b = k; } } return b; };
  for (const M of g.magos) { M.esp -= dt; M.poder = Math.max(0, M.poder - dt); if (M.indo) { if ((M.tv -= dt) <= 0) chegar(g, M); continue; } M.cd -= dt; if (M.alvo && (M.alvo.morto || dd(M.alvo, M.torre) > R.alcanceMago)) M.alvo = null;
    const k = M.mira = M.alvo || alvo(M.torre, R.alcanceMago); if (k && M.cd <= 0) { M.cd = R.cdMago; g.tiros.push({ id: g.id++, x: M.torre.x, z: M.torre.z, y: 3.6, k, dano: R.dtMago * 1.05 ** g.onda, q: 'mago', tipo: M.tipo, m: M.i }); g.ev.push({ e: 'tiro', q: 'mago' }); } }
  const calor = g.cav.find(k => k.tipo === 'chamas' && !k.morto);
  for (const t of g.torres) { if (t.mae) continue; const eu = aqui(g, t), T = TORRES[t.tipo]; t.agua = g.cheia && baixa(g, t) && !eu; t.quente = !!calor && dd(calor, t) < R.calor && !eu; if (t.off > 0) { t.off = Math.max(0, t.off - dt); t.mira = null; continue; } if (!eu && !t.quente) t.carga = Math.min(1, t.carga + dt / R.recarga); if (t.agua || t.quente) { t.mira = null; continue; }
    if ((t.cd -= dt * (eu ? (tem(eu, 'vigilia') ? 3 : R.presenca) : 1)) <= 0) { const k = alvo(t, t.alcance * (g.nevoa[t.lugar] > 0 ? R.nevoa : 1)); t.mira = k; if (k) { t.cd = T.cd; g.tiros.push({ id: g.id++, x: t.x, z: t.z, y: 2.7, k, dano: T.dano * 1.55 ** (t.nivel - 1), q: 'torres', tipo: t.tipo, nv: t.nivel }); g.ev.push({ e: 'tiro', q: t.tipo }); } } }
  g.tiros = g.tiros.filter(b => { const k = b.k, T = b.q === 'torres' ? TORRES[b.tipo] : {}, dx = k.x - b.x, dz = k.z - b.z, dy = (k.voa ? 2.2 : .6) - b.y, d = Math.hypot(dx, dy, dz), v = 13 * dt; if (d > v) { b.x += dx / d * v; b.y += dy / d * v; b.z += dz / d * v; return true; }
    if (b.q === 'mago') g.quem = g.magos[b.m]; g.ev.push({ e: 'acertou', x: k.x, z: k.z, y: k.voa ? 2.2 : .7, tipo: b.tipo });
    if (T.area) { for (const o of g.cav) if (dd(o, k) < T.area) fere(g, o, o === k ? b.dano : b.dano * .55, 'torres'); } else fere(g, k, b.dano, b.q);
    if (T.cadeia) { let a = k, dn = b.dano; const ja = new Set([k]); for (let i = 1; i < T.cadeia + b.nv - 1; i++) { const o = g.cav.filter(o => !o.morto && !ja.has(o) && dd(o, a) < 2.8).sort((p, q) => dd(p, a) - dd(q, a))[0]; if (!o) break; ja.add(o); dn *= .7; fere(g, o, dn, 'torres'); g.ev.push({ e: 'faisca', a: { x: a.x, z: a.z }, b: { x: o.x, z: o.z } }); a = o; } }
    if (!k.morto) { if (T.lento) k.lento = 1.6; if (T.peste) { k.peste = Math.min(24, k.peste + 1.55 ** (b.nv - 1)); k.pt = 4; } if (T.queima && !(k.fogo > 0) && !k.escudo) { k.fogo = 2.5; k.fdps = T.queima; k.fq = 'torres'; } if (T.empurra && !k.voa && !TROPA[k.tipo].chefe) { k.s = Math.max(0, k.s - T.empurra); at(F, k, k.s, k); } } return false; });
  g.cav = g.cav.filter(k => !k.morto);
  if (g.fase === 'onda' && !g.fila.length && !g.cav.length) { if (g.onda >= F.on.length) { g.fase = 'fim'; g.venceu = true; g.ev.push({ e: 'fim' }); } else passou(g); }
}
// Experiência: cada mago evolui pelo que ele mesmo fez.
export const NIVEIS = [0, 80, 200, 360, 560, 800, 1080];
export const nivelDe = xp => NIVEIS.filter(n => xp >= n).length;
export function ganha(g, i) { const e = estrelas(g), tot = g.magos.reduce((s, M) => s + M.feito, 0) || 1, n = g.magos.length; return Math.round((g.venceu ? 30 + 15 * e : 12) + 45 * Math.min(1.5, g.magos[i].feito / tot * n) * (g.venceu ? 1 : g.onda / g.F.on.length * .6)); }
// Tempo de quem espera cada onda acabar sozinha: abaixo disso, cada segundo vale ponto.
export const par = F => { const { L: C, vel } = mede(F); return Math.round(R.inicio + F.on.reduce((s, L) => s + Math.max(...L.map(([p, tipo, n, gap, at]) => at + (n - 1) * gap + (TROPA[tipo].voa ? lin(F.cam[p][0], F.mae) : C[p].at(-1) / vel[p]) / TROPA[tipo].vel * .7)), 0) + R.pausa * (F.on.length - 1)); };
export function conta(g) { const v = g.venceu, c = { cav: g.pts.cav, bum: g.pts.bum, tempo: v ? Math.max(0, Math.round((par(g.F) - g.t) * PTS.segundo)) : 0, vida: v ? g.vidas * PTS.vida : 0, alma: v ? Math.min(100, g.almas | 0) * PTS.alma : 0 }; c.total = c.cav + c.bum + c.tempo + c.vida + c.alma; return c; }
// Uma estrela é terminar. As outras duas pedem pontos: a segunda é o normal, a terceira é para quem domina (metas.js).
export const estrelas = (g, t = conta(g).total) => g.venceu ? 1 + (g.F.meta || []).filter(m => t >= m).length : 0;

// ---------- retrato compacto da partida, para o jogo remoto (até 4 KB por mensagem)
const TT = Object.keys(TORRES), TK = Object.keys(TROPA), n1 = v => Math.round(v * 10), n2 = v => Math.round(v * 100);
export function empacota(g) { const id = k => k ? k.id : -1; return { t: n2(g.t), o: g.onda, f: g.fase[0], c: n1(g.conta), v: g.vidas, a: g.almas | 0, w: g.venceu ? 1 : 0, i: g.id, s: g.saltos, p: [g.pts.cav, g.pts.bum, g.combo, n1(Math.max(0, g.comboT)), g.comboMax, g.maiorBum, g.cedo, g.poderes, g.mortos, g.chefeVivo], d: Object.values(g.dano).map(Math.round), nv: g.F.mec === 'neblina' ? g.nevoa.map(n1) : 0, er: [n1(g.erupcao.conta), g.erupcao.alvo], ma: n1(g.mare), ch: g.cheia ? 1 : 0,
  T: g.torres.slice(1).map(t => [t.id, t.lugar, TT.indexOf(t.tipo), t.nivel, n2(t.carga), n1(t.off), n2(Math.max(0, t.cd))]), M: g.magos.map(M => [M.torre.id, M.indo ? M.indo.id : -1, n2(M.tv), n2(Math.max(0, M.esp)), n1(M.poder), id(M.alvo), n2(Math.max(0, M.cd)), Math.round(M.feito), M.saltos]),
  K: g.cav.map(k => [k.id, TK.indexOf(k.tipo), k.p, n1(k.s), Math.ceil(k.hp), Math.ceil(k.max), k.escudo, n1(Math.max(0, k.gelo)), n1(Math.max(0, k.lento)), n1(Math.max(0, k.fogo)), Math.round(k.fdps), n1(k.peste)].join()), Q: g.fila.length }; }
export function abre(g, o) {
  const velhoK = new Map(g.cav.map(k => [k.id, k])), velhoT = new Map(g.torres.map(t => [t.id, t])); Object.assign(g, { t: o.t / 100, onda: o.o, fase: { p: 'pausa', o: 'onda', f: 'fim' }[o.f], conta: o.c / 10, vidas: o.v, almas: o.a, venceu: !!o.w, id: o.i, saltos: o.s, mare: o.ma / 10, cheia: !!o.ch, erupcao: { conta: o.er[0] / 10, alvo: o.er[1] } }); [g.dano.torres, g.dano.mago, g.dano.chegada] = o.d; [g.pts.cav, g.pts.bum, g.combo, g.comboT, g.comboMax, g.maiorBum, g.cedo, g.poderes, g.mortos, g.chefeVivo] = o.p; g.comboT /= 10; if (o.nv) g.nevoa = o.nv.map(v => v / 10);
  g.torres = [g.torres[0], ...o.T.map(([id, lugar, tp, nivel, c, off, cd]) => { const t = velhoT.get(id) || { id, lugar, x: g.F.lug[lugar][0], z: g.F.lug[lugar][1], tipo: TT[tp] }; return Object.assign(t, { nivel, carga: c / 100, off: off / 10, cd: cd / 100, alcance: TORRES[t.tipo].alcance + .4 * (nivel - 1) }); })];
  g.cav = o.K.map(s => { const [id, tp, p, sx, hp, max, escudo, gelo, lento, fogo, fdps, peste] = s.split(',').map(Number), K = TROPA[TK[tp]], k = velhoK.get(id) || { id, tipo: TK[tp], p, voa: K.voa || 0, almas: K.almas, passo: 0, volta: 0, chamou: 9, rel: 99, cantou: -1, pt: 1 }; Object.assign(k, { s: sx / 10, hp, max, escudo, gelo: gelo / 10, lento: lento / 10, fogo: fogo / 10, fdps, fq: 'torres', peste: peste / 10, pt: 1, morto: 0 }); return at(g.F, k, k.s, k); });
  const T = id => g.torres.find(t => t.id === id) || g.torres[0]; o.M.forEach(([a, b, tv, e, p, al, cd, feito, saltos], i) => { const M = g.magos[i]; if (!M) return; Object.assign(M, { torre: T(a), indo: b < 0 ? null : T(b), tv: tv / 100, esp: e / 100, poder: p / 10, cd: cd / 100, feito, saltos, alvo: g.cav.find(k => k.id === al) || null }); }); g.tiros = g.tiros.filter(b => g.cav.includes(b.k)); g.fila = Array.from({ length: o.Q }, () => ({ em: 1e9 }));
}
