// Sala remota. Quem cria a sala conduz a partida; o convidado manda comandos e recebe retratos do estado.
export const rede = { sala: null, papel: null, codigo: '', par: null, ao: {}, eu: () => ({}) }; let base, nSeq = 0;
const ouve = (s, t, f) => s.on(t, m => { if (!m.sameTab && m.kind === 'viewer') f(m.data, m.peer); }, () => rede.ao.caiu?.());
export async function temSala() { try { base ||= await window.claude?.use?.('room'); } catch { } return !!base; }
export async function abreSala(codigo, papel) {
  if (!await temSala()) throw new Error('sem sala'); codigo = codigo.toLowerCase().replace(/[^a-z0-9]/g, ''); if (codigo.length < 3) throw new Error('codigo'); await fechaSala(); const s = rede.sala = await base.join('oh-' + codigo); Object.assign(rede, { papel, codigo, par: null }); let visto = 0;
  if (papel === 'dono') { ouve(s, 'cmd', (d, p) => { if (p === rede.par && d && typeof d === 'object') rede.ao.comando?.(d.c); }); ouve(s, 'oi', (d, p) => { if (rede.par && rede.par !== p) return; rede.par = p; rede.ao.par?.(d); }); }
  else { ouve(s, 'foto', (d, p) => { if (rede.par && p !== rede.par) return; rede.par = p; visto = performance.now(); rede.ao.foto?.(d); }); const oi = () => { if (rede.sala !== s) return; s.emit('oi', rede.eu()).catch(() => rede.ao.caiu?.()); setTimeout(oi, performance.now() - visto > 4000 ? 1500 : 5000); }; oi(); }
  s.onPeers(c => { if (rede.par && c.left.some(q => q.peer === rede.par)) { rede.par = null; rede.ao.saiu?.(); } }); return codigo;
}
export async function fechaSala() { const s = rede.sala; rede.sala = null; rede.papel = null; rede.par = null; try { await s?.leave(); } catch { } }
export const manda = c => rede.sala?.emit('cmd', { n: ++nSeq, c }).catch(() => {});
export function foto(d) { if (!rede.sala) return; let s = JSON.stringify(d); while (s.length > 3900 && d.g?.K.length) { d.g.K.pop(); s = JSON.stringify(d); } rede.sala.emit('foto', d).catch(() => {}); }
