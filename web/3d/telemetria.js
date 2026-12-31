// Registro das partidas do cerco: um documento por partida, com um bloco por onda. Sem nome nem dado pessoal.
// No artefato, grava no banco da página (só para quem pode gravar). Fora dele, o jogador copia o resumo.
export const VERSAO = 'cerco-8';
const r1 = v => Math.round(v * 10) / 10;
let db = null, pronto = false; const espera = new Set();
export const liga = (async () => { try { db = await window.claude?.use?.('db') || null; } catch { db = null; } pronto = true; return db; })();
export const gravando = () => !!db;
let ultima = {}, fila = Promise.resolve();
// Uma gravação por vez, sempre com o estado mais novo.
function grava(p) { ultima[p.id] = JSON.parse(JSON.stringify(p)); if (espera.has(p.id)) return; espera.add(p.id); fila = fila.then(() => liga).then(async () => { espera.delete(p.id); const d = ultima[p.id]; delete ultima[p.id]; if (db && d) await db.doc('partidas/' + d.id).set(d); }).catch(e => { console.warn('registro', e?.message || e); }); }
const onda = (n, g) => ({ n, seg: 0, porta0: Math.round(g.porta), porta: 0, port: [], mortos: 0, tiros: 0, acertos: 0, testa: 0, bloqueados: 0, testaEsc: 0, bums: 0, bumPegou: 0, maiorBum: 0, saltos: 0, ergueu: [], evoluiu: 0, poder: 0, arrombados: 0, porta1: null, mordidas: 0, pancadas: 0, quedas: 0, conserta: 0, chao: 0, muralha: 0, torre: 0, semVer: 0, almas: 0, consertos: 0, trocas: [], dom: null, onde: [], ms: null, ms95: null, travadas: 0 });
export class Registro {
  constructor(g, info) { this.p = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), v: VERSAO, quando: new Date().toISOString(), ...info, fim: 'andando', onda: 0, pontos: 0, pausas: 0, aula: {}, ondas: [] }; this.q = []; this.pos = 0; this.o = onda(1, g); }
  evento(e, g) { const o = this.o, h = g.h, k = e.k; switch (e.e) {
    case 'disparou': o.tiros++; break; case 'acertou': if (e.de === 'tiro') { o.acertos++; if (e.testa) o.testa++; if (e.bloqueou) e.testa ? o.testaEsc++ : o.bloqueados++; } break;
    case 'morreu': o.mortos++; break; case 'bum': o.bums++; o.bumPegou += e.n; o.maiorBum = Math.max(o.maiorBum, e.n); break; case 'saiu': o.saltos++; break;
    case 'ergueu': o.ergueu.push(e.t.tipo + '@' + e.t.lugar); break; case 'subiu': o.evoluiu++; break; case 'poder': o.poder++; break; case 'arrombou': o.arrombados++; break;
    case 'invadiu': o.porta1 ??= r1(o.seg); break; case 'bateu': k?.voa ? o.mordidas++ : o.pancadas++; break; case 'caiu': o.quedas++; break; case 'dom': if (this.p.ondas.length) this.p.ondas.at(-1).dom = e.d; this.o.porta0 = Math.round(g.porta); this.salva(g); break;
    case 'trocou': o.trocas.push(e.t.tipo + '@' + e.t.lugar); break; case 'consertou': if (e.fim) o.consertos++; break; case 'passou': this.fecha(g); this.salva(g); break; } }
  // vendo: tem inimigo dentro da tela. ms: duração do quadro de verdade.
  quadro(dt, g, vendo) { const o = this.o, h = g.h; o.seg += dt; if (h.conserta) o.conserta += dt; if (h.em) o.torre += dt; else if (h.y > 2.5) o.muralha += dt; else o.chao += dt; if (g.cav.length && !vendo) o.semVer += dt; if ((this.pos -= dt) <= 0) { this.pos = 3; if (o.onde.length < 160) o.onde.push(Math.round(h.x), Math.round(h.z)); } }
  ms(b) { if (b < 1000) this.q.push(b); if (b > 100) this.o.travadas++; }
  passoAula(n) { this.p.aula[n] = r1(this.p.ondas.reduce((a, o) => a + o.seg, 0) + this.o.seg); }
  fecha(g) { const o = this.o; for (const k of ['seg', 'conserta', 'chao', 'muralha', 'torre', 'semVer']) o[k] = r1(o[k]); o.porta = Math.round(g.porta); o.port = g.port.map(p => p.ativo ? Math.round(p.hp) : -1); o.almas = g.almas | 0; if (this.q.length) { const q = this.q.sort((a, b) => a - b); o.ms = r1(q[q.length >> 1]); o.ms95 = r1(q[q.length * .95 | 0]); } this.q = []; this.p.ondas.push(o); this.o = onda(o.n + 1, g); }
  salva(g) { this.p.onda = g.onda; this.p.pontos = g.pontos; grava(this.p); }
  termina(g, como) { if (this.p.fim !== 'andando') return; Object.assign(this.p, { subiram: g.subiram, arietes: g.passou, quebras: g.quebras, estrelas: g.estr || null, ...(g.dupla && { jogadores: g.hs.map(h => ({ dano: Math.round(h.fez), testas: h.testas, maiorBum: h.maior, quedas: h.quedas })) }) }); if (this.o.seg > 1) this.fecha(g); this.p.fim = como; this.salva(g); }
  // Se a pessoa fechar a página no meio, fica gravado até aqui como "andando".
  marca(g) { if (this.p.fim !== 'andando') return; const c = JSON.parse(JSON.stringify(this.p)); c.meio = { onda: g.onda, seg: r1(this.o.seg), porta: Math.round(g.porta), mortos: this.o.mortos, quedas: this.o.quedas }; c.onda = g.onda; c.pontos = g.pontos; grava(c); }
  texto() { return 'cerco:' + JSON.stringify(this.p); }
}
