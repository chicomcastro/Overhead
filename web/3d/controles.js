// Teclado dividido e controles. Tudo vira a mesma lista de ações por jogador.
const T1 = { KeyW: 'cima', KeyS: 'baixo', KeyA: 'esq', KeyD: 'dir', Space: 'ok', KeyQ: 'antes', KeyE: 'depois', KeyR: 'melhorar', KeyF: 'poder', KeyT: 'onda', Escape: 'pausa' };
const T2 = { ArrowUp: 'cima', ArrowDown: 'baixo', ArrowLeft: 'esq', ArrowRight: 'dir', Enter: 'ok', NumpadEnter: 'ok', Comma: 'antes', Period: 'depois', KeyM: 'poder', KeyN: 'melhorar', KeyB: 'onda' };
const BOT = { 0: 'ok', 1: 'onda', 2: 'melhorar', 3: 'poder', 4: 'antes', 5: 'depois', 6: 'antes', 7: 'depois', 9: 'pausa', 12: 'cima', 13: 'baixo', 14: 'esq', 15: 'dir' };
// p1: último aparelho do jogador 1. Quem abriu o menu da dupla não pode entrar como jogador 2.
export const ctl = { p1: null, p2: null, procura: false, aoEntrar: null, aoAgir: () => {}, usouTecla: false, emJogo: () => false };
const dono = d => ctl.p2 === d ? 1 : 0, eixos = {}, antes = {};
function age(disp, a) { if (ctl.procura && (a === 'ok' || a === 'onda') && disp !== 't1' && disp !== ctl.p1) { ctl.p2 = disp; ctl.procura = false; ctl.aoEntrar?.(disp); return; } ctl.usouTecla = true; if (!dono(disp) && disp !== 't2') ctl.p1 = disp; ctl.aoAgir(dono(disp), a, disp); }
addEventListener('keydown', e => { if (/INPUT|TEXTAREA/.test(e.target.tagName)) return; if (e.target.tagName === 'BUTTON' && /Space|Enter/.test(e.code) && !(ctl.procura && e.code !== 'Space') && !ctl.emJogo()) return; const a = T1[e.code], b = T2[e.code]; if (!a && !b) return; e.preventDefault(); if (e.repeat && !/cima|baixo|esq|dir/.test(a || b)) return; age(a ? 't1' : 't2', a || b); });
export function leControles() {
  let L = []; try { L = navigator.getGamepads?.() || []; } catch { return; } const agora = performance.now();
  for (const c of L) { if (!c) continue; const d = 'c' + c.index, ant = antes[d] ||= {}; c.buttons.forEach((b, i) => { if (b.pressed && !ant[i] && BOT[i]) age(d, BOT[i]); ant[i] = b.pressed; });
    const x = c.axes[0] || 0, y = c.axes[1] || 0, m = Math.hypot(x, y), ex = eixos[d] ||= { t: 0, n: 0 }; if (m < .45) { ex.t = 0; ex.n = 0; } else if (agora > ex.t) { ex.t = agora + (ex.n++ ? 170 : 300); ctl.usouTecla = true; if (!ctl.procura) ctl.aoAgir(dono(d), 'vetor', d, x / m, y / m); } }
}
export function vibra(j, f, ms) { try { for (const c of navigator.getGamepads?.() || []) if (c && dono('c' + c.index) === j) c.vibrationActuator?.playEffect('dual-rumble', { duration: ms, strongMagnitude: f, weakMagnitude: f * .6 }); } catch { } }
