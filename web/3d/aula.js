// A aula, separada da fase 1, ensina fazendo: a cena para, um furo de luz mostra onde tocar e só segue quando a pessoa faz. Ninguém perde aqui.
import * as S from './sim.js';
const $ = i => document.getElementById(i), PRIMEIRO = 10, SEGUNDO = 7; // lugares da fase 1 em que a onda passa por perto
const perto = (g, t, r = 3.6) => g.cav.filter(k => Math.hypot(k.x - t.x, k.z - t.z) < r).length;
export function criaAula(j) { // j: { g(), cur(), naTela(x, y, z), formou(), acabou() }
  const g = () => j.g(), torre = l => g().torres.find(t => t.lugar === l), M = () => g().magos[0], livre = () => g().torres.filter(t => !t.mae && t !== M().torre && t !== M().indo);
  const noLugar = l => () => { const [x, z] = g().F.lug[l]; return [...j.naTela(x, .3, z), 40]; }, naTorre = f => () => { const t = f(); return t ? [...j.naTela(t.x, 1.4, t.z), 48] : null; }, noBotao = f => () => { const b = f(); if (!b) return null; const r = b.getBoundingClientRect(); return r.width ? [r.left + r.width / 2, r.top + r.height / 2, r.height / 2 + 8, r.width / 2 + 8] : null; };
  const carta = () => document.querySelector('#painel .carta:not(:disabled)'), cheia = () => livre().filter(t => t.carga > .3).sort((a, b) => perto(g(), b) - perto(g(), a))[0]; let alvo = null, fim = 0, olhou = 0;
  // quando: espera acontecer. alvo: onde fica a luz. ok: a pessoa fez. entra: arruma a cena.
  const P = [
    { txt: 'Escolha este lugar', alvo: noLugar(PRIMEIRO), ok: () => j.cur().lugar != null || g().torres.length > 1 },
    { txt: 'Erga sua torre', alvo: noBotao(carta), ok: () => g().torres.length > 1 },
    { txt: 'Chame os cavaleiros', mostra: 'onda', alvo: noBotao(() => $('onda')), ok: () => g().conta <= 0 || g().fase === 'onda' },
    { txt: 'Estão em cima dela. Salte!', quando: () => g().torres[1] && perto(g(), g().torres[1], 3) >= 3, entra: () => { alvo = g().torres[1]; alvo.carga = 1; M().esp = 0; }, alvo: naTorre(() => alvo), ok: () => M().indo || M().torre === alvo },
    { txt: 'BUM! Agora erga outra', quando: () => !M().indo && (fim += 1) > 70, alvo: () => torre(SEGUNDO) ? null : noLugar(SEGUNDO)(), ok: () => j.cur().lugar != null || g().torres.length > 2 },
    { txt: 'Longe de você, a torre carrega', alvo: noBotao(carta), ok: () => g().torres.length > 2 },
    { txt: 'Carregou. Salte e BUM!', quando: () => { const t = cheia(); return t && M().esp <= 0 && perto(g(), t, 4.2) >= 1; }, entra: () => { alvo = cheia(); alvo.carga = 1; }, alvo: naTorre(() => alvo), ok: () => M().indo || M().torre === alvo },
    { txt: 'Seu poder: junta todo mundo', mostra: 'poder', quando: () => !M().indo && M().poder <= 0 && M().mira && perto(g(), M().torre, 6) >= 2, alvo: noBotao(() => $('poder')), ok: () => M().poder > 0 },
    { txt: 'Sobrou alma? Toque na torre', quando: () => !M().indo && M().esp <= 0 && g().torres.length > 2, entra: () => { g().almas = Math.max(20, g().almas); alvo = livre().find(t => t.nivel < 2) || g().torres[1]; j.cur().torre = null; }, alvo: naTorre(() => alvo), ok: () => j.cur().torre && !j.cur().torre.mae },
    { txt: 'Evolua: mais dano e mais alcance', quando: () => !M().indo, alvo: noBotao(carta), ok: () => g().torres.some(t => t.nivel > 1) },
    { txt: 'Nível 2! Cada torre vai até o 3', entra: () => { alvo = g().torres.find(t => t.nivel > 1); olhou = 0; }, quando: () => true, alvo: naTorre(() => alvo), solta: true, ok: () => olhou > 2.4 },
    { txt: 'Prova final: espere juntar e BUM!', quando: () => { const t = cheia(); return t && M().esp <= 0 && perto(g(), t, 4.4) >= 2; }, entra: () => { alvo = cheia(); alvo.carga = 1; fim = 0; }, alvo: naTorre(() => alvo), ok: () => M().indo || M().torre === alvo },
    { txt: '', quando: () => !M().indo && (fim += 1) > 75, alvo: () => null, ok: () => true },
  ];
  let n = 0, preso = false, visto = false; const mostrou = new Set();
  const a = {
    get preso() { return preso; }, get passo() { return n; }, total: P.length,
    esconde: id => !mostrou.has(id),
    // toque fora do alvo não faz nada, só balança a luz
    aceita(x, y) { if (!preso) return true; if (P[n].solta) { if (olhou > .5) olhou = 9; return false; } const p = P[n].alvo?.(); if (!p || Math.hypot(x - p[0], y - p[1]) < (p[3] || p[2]) + 26) return true; $('aula').classList.remove('nao'); void $('aula').offsetWidth; $('aula').classList.add('nao'); return false; },
    passaTempo() { g().vidas = S.R.vidas; if (n > 2 && g().fase === 'pausa') g().conta = Math.min(g().conta, 2); if (preso || n >= P.length) return; const p = P[n]; if (!p.quando || p.quando()) { p.entra?.(); preso = true; if (p.mostra) mostrou.add(p.mostra); } },
    desenha(dt) { olhou += dt; const p = P[n]; if (preso && p.ok()) { preso = false; n++; visto = false; if (n === P.length) { a.fim(); j.formou(); return; } if (!P[n].quando) a.passaTempo(); } const q = preso && P[n]?.alvo?.(), e = $('aula'); e.hidden = !q; if (!q) return; $('aMao').style.display = P[n].solta ? 'none' : ''; const [x, y, r, L = r] = q, f = $('aFala'), F = $('aFuro'); if (!visto) { f.textContent = P[n].txt; visto = true; } F.style.cssText = `left:${x - L}px;top:${y - r}px;width:${2 * L}px;height:${2 * r}px;border-radius:${L === r ? '50%' : '18px'}`; const w = f.offsetWidth, h = f.offsetHeight, cima = y > innerHeight * .45; f.style.left = Math.max(12, Math.min(innerWidth - w - 12, x - w / 2)) + 'px'; f.style.top = (cima ? y - r - h - 22 : y + r + 58) + 'px'; $('aMao').style.transform = `translate(${x - 6}px,${Math.min(innerHeight - 56, y + r * .35)}px)`; },
    fim() { n = P.length; preso = false; mostrou.add('onda'); mostrou.add('poder'); $('aula').hidden = true; j.acabou?.(); },
  };
  return a;
}
