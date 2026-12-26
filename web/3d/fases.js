// A campanha: mundos, fases e o que cada uma apresenta. A densidade "dens" é calibrada por robôs (tools/3d/calibra.mjs).
import { MAPAS } from './mapas.js';
import { DIF, DUPLA } from './dif.js';
import { META, METADUPLA } from './metas.js';
const f = (nome, mapa, ondas, tropa, traz, intro, chefe) => ({ nome, mapa, ondas, tropa, traz, intro, chefe });
export const MUNDOS = [
  { id: 'reino', nome: 'O Reino', mec: null, fases: [
    f('Despertar', 'serpent', 4, ['soldado'], { torre: 'trevas', txt: 'Longe de você, a torre carrega. Chegue e BUM.' }, 'Alguém contou onde a princesa está. Foi o padeiro.'),
    f('Sussurros', 'comb', 4, ['soldado', 'batedor'], { torre: 'gelo', txt: 'Chegar no Gelo congela geral.' }, 'Mandaram os que correm. Ninguém avisou do gelo.'),
    f('Encruzilhada', 'ziggy', 5, ['soldado', 'batedor', 'escudeiro'], { inimigo: 'escudeiro', txt: 'Escudo azul? Só a sua chegada quebra.' }, 'Escudo novo, coragem nova.'),
    f('Duas frentes', 'fork', 5, ['soldado', 'batedor', 'escudeiro'], { torre: 'fogo', txt: 'O Fogo bate pesado.' }, '“Dividir para conquistar.” Leram isso ontem.'),
    f('Céus sombrios', 'horseshoe', 5, ['soldado', 'batedor', 'escudeiro', 'grifo'], { inimigo: 'grifo', txt: 'Quem voa corta caminho.' }, 'Quem tem asa não pede licença.'),
    f('O Paladino', 'delta', 5, ['soldado', 'batedor', 'escudeiro', 'grifo'], { inimigo: 'paladino', txt: 'Ele refaz os escudos.' }, 'Passou a armadura a ferro só para isso.', 'paladino'),
  ] },
  { id: 'floresta', nome: 'A Floresta Sombria', mec: 'neblina', fases: [
    f('Entrada da mata', 'f-trilha', 5, ['soldado', 'batedor', 'escudeiro'], { mec: 'neblina', txt: 'Neblina encurta o tiro. Chegue e limpe.' }, 'A boa notícia: ninguém te vê. A má: nem você.'),
    f('Uivos', 'f-clareira', 5, ['soldado', 'batedor'], { torre: 'veneno', txt: 'Veneno passa por escudo.' }, 'Vêm em bando. Ensaiaram até o grito.'),
    f('Raízes profundas', 'f-raizes', 5, ['soldado', 'batedor', 'couracado'], { inimigo: 'couracado', txt: 'Ele se cura. Com veneno, não.' }, 'O chão está tremendo, e não é música.'),
    f('Emboscada', 'f-neblina', 5, ['soldado', 'batedor', 'escudeiro', 'couracado'], { txt: 'Neblina dos dois lados.' }, 'Era segredo. Aí alguém espirrou.'),
    f('Ritual', 'f-ruinas', 5, ['soldado', 'escudeiro', 'couracado', 'clerigo'], { inimigo: 'clerigo', txt: 'Ele cura os outros. Mire nele.' }, 'Trouxeram médico. Que falta de educação.'),
    f('O Senhor da Mata', 'f-arvoredo', 5, ['soldado', 'batedor', 'grifo', 'clerigo'], { inimigo: 'mata', txt: 'Apanha e chama reforço.' }, 'Você pisou na horta dele.', 'mata'),
  ] },
  { id: 'vulcao', nome: 'O Vulcão', mec: 'erupcao', fases: [
    f('Boca do vulcão', 'v-cratera', 5, ['soldado', 'batedor', 'escudeiro'], { mec: 'erupcao', txt: 'Torre tremendo? Salte para lá!' }, 'Aluguel barato, vizinhança quente.'),
    f('Rastro de fogo', 'v-lava', 5, ['soldado', 'batedor', 'grifo'], { torre: 'mao', txt: 'A Mão devolve o pessoal.' }, 'Correm porque o chão queima.'),
    f('Pedra viva', 'v-ponte', 5, ['soldado', 'escudeiro', 'golem'], { inimigo: 'golem', txt: 'Gelo não pega nele.' }, 'Três toneladas e nenhuma pressa.'),
    f('A forja', 'v-forja', 5, ['soldado', 'batedor', 'escudeiro', 'golem', 'clerigo'], { txt: 'Tem curva que vale por duas.' }, 'Hora extra na forja do rei.'),
    f('O abismo', 'v-abismo', 5, ['soldado', 'batedor', 'golem', 'xama'], { inimigo: 'xama', txt: 'Perto dele, todo mundo corre.' }, 'Quem deu um tambor para ele?'),
    f('O Senhor das Chamas', 'v-trono', 6, ['soldado', 'batedor', 'escudeiro', 'golem', 'xama'], { inimigo: 'chamas', txt: 'Ele apaga as torres. Menos a sua.' }, 'Acordou de mau humor. Há mil anos.', 'chamas'),
  ] },
  { id: 'oceano', nome: 'O Oceano', mec: 'mare', fases: [
    f('O cais', 'o-cais', 5, ['soldado', 'batedor', 'escudeiro'], { mec: 'mare', txt: 'Maré alta afoga as torres baixas.' }, 'Vista para o mar. E o mar vê você.'),
    f('Canto das sereias', 'o-maremoto', 5, ['soldado', 'batedor', 'sereia'], { torre: 'raio', inimigo: 'sereia', txt: 'Ela põe torre para dormir. Fique acordado nela.' }, 'Não cante junto.'),
    f('O farol', 'o-farol', 5, ['soldado', 'escudeiro', 'couracado', 'grifo'], { txt: 'Asa por cima, escudo por baixo.' }, 'Luz linda. Pena que mostra o caminho.'),
    f('Recife', 'o-recife', 5, ['soldado', 'sereia', 'couracado', 'clerigo'], { txt: 'Sereia dos dois lados.' }, 'O mar devolveu. De armadura.'),
    f('Abismo oceânico', 'o-abismo', 6, ['batedor', 'escudeiro', 'sereia', 'golem', 'xama', 'grifo'], { txt: 'Tudo junto e misturado.' }, 'Veio todo mundo. Todo mundo mesmo.'),
    f('O Almirante Kraken', 'f-pantano', 5, ['soldado', 'batedor', 'escudeiro', 'sereia', 'couracado'], { inimigo: 'almirante', txt: 'Ele prende as mais carregadas.' }, 'A princesa trouxe pipoca.', 'almirante'),
  ] },
];
export const ORDEM = MUNDOS.flatMap((m, w) => m.fases.map((_, i) => [w, i]));
export const TORRES_ATE = n => { const T = []; for (const [w, i] of ORDEM.slice(0, n + 1)) { const t = MUNDOS[w].fases[i].traz.torre; if (t) T.push(t); } return T; };

// Ondas: a primeira aquece, a segunda mostra a novidade sozinha, depois tudo se mistura e a última é o clímax.
export function ondas(w, i, dens = 1) {
  const F = MUNDOS[w].fases[i], P = MAPAS[F.mapa].cam.length, N = F.ondas, O = []; let r = w * 97 + i * 31 + 5; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647;
  const peso = { soldado: 1, batedor: .8, escudeiro: 1.5, grifo: 1, couracado: 3.4, golem: 3.4, clerigo: 2, xama: 2, sereia: 1.1 }, gap = { soldado: 1, batedor: .5, escudeiro: 1.15, grifo: .9, couracado: 2.6, golem: 2.6, clerigo: 2.4, xama: 2.4, sereia: .9 };
  const nova = F.traz.inimigo && F.tropa.includes(F.traz.inimigo) ? F.traz.inimigo : F.tropa.at(-1), g = (p, t, v, at) => [p % P, t, Math.max(1, Math.round(v * dens / peso[t])), +(gap[t] / Math.max(1, dens) ** .75).toFixed(2), at];
  for (let n = 0; n < N; n++) {
    const v = 6.5 + n * 3 + w * .8, a = Math.floor(rnd() * P), outros = F.tropa.filter(t => t !== nova && t !== 'soldado'), x = () => outros.length ? outros[Math.floor(rnd() * outros.length)] : 'soldado';
    if (n === 0) O.push([g(0, 'soldado', v, 0)]);
    else if (n === 1) O.push([g(a, nova, v * .7, 0), g(a + 1, 'soldado', v * .5, 5)]);
    else if (n === N - 1) { const L = Array.from({ length: P }, (_, p) => g(p, F.tropa[(p + 1) % F.tropa.length], v * .55 / P + 2, p * 2)); L.push(g(a, nova, v * .5, 7), g(a + 1, x(), v * .45, 13)); if (F.chefe) L.push([P > 1 ? P - 1 : 0, F.chefe, 1, 1, 4]); O.push(L); }
    else if (n % 3 === 0) O.push(Array.from({ length: Math.max(2, P) }, (_, p) => g(p, p % 2 ? x() : nova, v / Math.max(2, P) + 1, P > 1 ? p * 1.5 : p * 7)));
    else if (n % 3 === 1) O.push([g(a, x(), v * .6, 0), g(a + 1, x(), v * .6, 5)]);
    else O.push([g(a, 'soldado', v * .5, 0), g(a, nova, v * .4, 3), g(a + 1, x(), v * .45, 8)]);
  }
  return O;
}
// dupla: os dois magos, quando são dois
export function carrega(w, i, d, dupla) { const n = w * 6 + i, q = d ?? (dupla ? DUPLA[[...dupla].sort().join('_')]?.[n] ?? Math.min(...Object.values(DUPLA).map(L => L[n])) : DIF[n]) ?? 1, dens = (dupla ? 1.3 : 1) * Math.min(dupla ? 1.9 : 2.1, .75 + q * .35), folga = q ** .85, par = dupla && [...dupla].sort().join('_'); const F = MUNDOS[w].fases[i], m = MAPAS[F.mapa]; return { w, i, n: w * 6 + i, ...F, mec: MUNDOS[w].mec, cam: m.cam, lug: m.lug, mae: m.cam[0].at(-1), on: ondas(w, i, dens), dens, dif: +folga.toFixed(3), meta: dupla ? METADUPLA[par]?.[n] || METADUPLA.boreal_ignea[n] : META[n], torres: TORRES_ATE(w * 6 + i) }; }
