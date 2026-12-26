// Conquistas: cada uma pede um jeito diferente de jogar. ok(g, c) recebe a partida no fim; c = { v: venceu, n: fase, p: pontos, P: progresso, dupla }.
export const CONQ = {
  formado: { ic: 'chapeu', nome: 'Bruxo formado', txt: 'Termine a aula.', ok: () => false },
  strike: { ic: 'strike', nome: 'Strike!', txt: '8 cavaleiros num BUM.', ok: g => g.maiorBum >= 8 },
  boliche: { ic: 'strike', nome: 'Rei do boliche', txt: '15 cavaleiros num BUM.', ok: g => g.maiorBum >= 15 },
  embalo: { ic: 'eco', nome: 'No embalo', txt: 'Chegue ao combo ×4.', ok: g => g.comboMax >= 4 },
  ileso: { ic: 'vida', nome: 'Nem encostaram', txt: 'Vença sem perder vida.', ok: (g, c) => c.v && g.vidas >= 10 },
  fio: { ic: 'vida', nome: 'Por um fio', txt: 'Vença com 1 vida.', ok: (g, c) => c.v && g.vidas === 1 },
  pressa: { ic: 'relogio', nome: 'Apressadinho', txt: 'Chame 3 ondas com gente em campo e vença.', ok: (g, c) => c.v && g.cedo >= 3 },
  raio: { ic: 'relogio', nome: 'Volto já', txt: 'Vença 1 minuto antes do previsto.', ok: (g, c) => c.v && c.p.tempo >= 720 },
  pao: { ic: 'alma', nome: 'Pão-duro', txt: 'Vença com até 5 torres, da fase 4 em diante.', ok: (g, c) => c.v && c.n > 2 && g.torres.length <= 6 },
  humilde: { ic: 'up', nome: 'Sem frescura', txt: 'Vença sem evoluir torre, da fase 4 em diante.', ok: (g, c) => c.v && c.n > 2 && g.torres.every(t => t.nivel < 2) },
  mono: { ic: 'alma', nome: 'Samba de uma torre só', txt: 'Vença com um tipo de torre, da fase 4 em diante.', ok: (g, c) => c.v && c.n > 2 && new Set(g.torres.filter(t => !t.mae).map(t => t.tipo)).size === 1 },
  zen: { ic: 'umbra', nome: 'Mãos no bolso', txt: 'Vença sem usar o poder, do mundo 2 em diante.', ok: (g, c) => c.v && c.n > 5 && !g.poderes },
  mil: { ic: 'taca', nome: 'Mil a zero', txt: 'Derrube 1.000 cavaleiros.', ok: (g, c) => c.P.mortos >= 1000, meta: P => [P.mortos, 1000] },
  chefes: { ic: 'taca', nome: 'Caça-chefes', txt: 'Derrube os 4 chefes antes que cheguem nela.', ok: (g, c) => Object.keys(c.P.chefes).length >= 4, meta: P => [Object.keys(P.chefes).length, 4] },
  trio: { ic: 'chapeu', nome: 'Guarda-roupa', txt: 'Vença com os três magos.', ok: (g, c) => Object.keys(c.P.usou).length >= 3, meta: P => [Object.keys(P.usou).length, 3] },
  dupla: { ic: 'dupla', nome: 'Bem acompanhado', txt: 'Vença uma fase em dupla.', ok: (g, c) => c.v && c.dupla },
  tres: { ic: 'estrela', nome: 'Craque', txt: 'Ganhe 3 estrelas numa fase.', ok: (g, c) => Object.values(c.P.est).some(e => e > 2) },
  mundo: { ic: 'estrela', nome: 'Dono do pedaço', txt: '3 estrelas em todas as fases de um mundo.', ok: (g, c) => [0, 1, 2, 3].some(w => [0, 1, 2, 3, 4, 5].every(i => c.P.est[w * 6 + i] > 2)) },
};
// Anota a partida no progresso e devolve as conquistas novas.
export function confere(g, P, c) {
  P.mortos += g.mortos; if (c.v && c.meu) P.usou[c.meu] = 1; if (c.v && g.F.chefe && !g.chefeVivo) P.chefes[g.F.chefe] = 1;
  const L = Object.keys(CONQ).filter(k => !P.con[k] && CONQ[k].ok(g, { ...c, P })); for (const k of L) P.con[k] = 1; return L;
}
