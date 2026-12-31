// Overhead 3D no navegador: aula, enquadramento, botões, música e dupla. As regras são testadas à parte, em tools/3d/teste.mjs.
import { test, expect } from "@playwright/test";
import { ligaSala } from "../apoio/sala_falsa.js";

test.use({ launchOptions: { executablePath: process.env.CHROMIUM || undefined, args: ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--autoplay-policy=no-user-gesture-required"] } });

async function abre(page, { iphone = false } = {}) {
  const erros = [];
  page.on("pageerror", (e) => erros.push(e.message));
  await page.addInitScript((iphone) => {
    window.__parar = 1; // o teste conduz o tempo
    // no iPhone o volume de <audio> é fixo em 1
    if (iphone) Object.defineProperty(HTMLMediaElement.prototype, "volume", { get: () => 1, set() {} });
  }, iphone);
  if (process.env.THREE_LOCAL) await page.route("**/three@0.170.0/**", (r) => r.fulfill({ path: process.env.THREE_LOCAL }));
  await page.route("**/fonts.g*/**", (r) => r.abort());
  await page.goto("/3d/index.html");
  await expect(page.locator("#jogar")).toBeEnabled({ timeout: 60_000 });
  // sem placa de vídeo, desenhar em resolução cheia leva o teste ao limite de tempo; posição e lógica não dependem dela
  await page.evaluate(() => { __jogo.tela.px = 0.3; dispatchEvent(new Event("resize")); });
  return erros;
}
const toca = (page, isMobile, x, y) => (isMobile ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
const veterano = (page) => page.evaluate(() => { const J = __jogo; J.P.tudo = true; J.vaiMapa(); J.desenha(0.03); });

test("capa mostra o bruxo e a torre, sem nada por cima", async ({ page }) => {
  const erros = await abre(page);
  const r = await page.evaluate(() => {
    const J = __jogo; for (let i = 0; i < 200; i++) J.desenha(1 / 30);
    const t = document.querySelector("#capa h1").getBoundingClientRect(), [x, z] = [0, 6.3], a = J.tela.giro + 0.45, base = J.naTela(x, 0.5, z), topo = J.naTela(x, 5, z), b = J.naTela(x + Math.sin(a) * 2.5, 2, z + Math.cos(a) * 2.5);
    const livre = ([px, py]) => px > 0 && px < innerWidth && py > 0 && (innerWidth > innerHeight ? px > t.right : py < t.top);
    return [base, topo, b].map(livre);
  });
  expect(r).toEqual([true, true, true]);
  await page.locator("#jogar").click();
  expect(await page.evaluate(() => __jogo.modo)).toBe("jogo");
  expect(erros).toEqual([]);
});

test("quem nunca jogou aprende tocando só onde a luz mostra", async ({ page, isMobile }) => {
  const erros = await abre(page);
  await page.locator("#jogar").click();
  const passos = new Set();
  let fim = null;
  for (let v = 0; v < 700 && !fim; v++) {
    const e = await page.evaluate(() => {
      const J = __jogo;
      for (let i = 0; i < 6; i++) J.vive(1 / 30);
      J.desenha(1 / 30);
      if (!J.aula) return { fim: { modo: J.modo, vidas: J.g.vidas, saltos: J.g.saltos, torres: J.g.torres.length } };
      if (J.modo !== "jogo") return { nada: 1 };
      const f = document.getElementById("aFuro").getBoundingClientRect();
      return { preso: J.aula.preso && !document.getElementById("aula").hidden, passo: J.aula.passo, total: J.aula.total, x: f.x + f.width / 2, y: f.y + f.height / 2 };
    });
    if (e.fim) { fim = e.fim; break; }
    if (e.preso) { passos.add(e.passo); await toca(page, isMobile, e.x, e.y); }
  }
  expect(fim, "a aula não terminou; passos vistos: " + [...passos]).toBeTruthy();
  expect(passos.size).toBe(12);
  expect(fim.modo).toBe("fim");
  await expect(page.locator("#fCorpo")).toContainText("já é bruxo");
  expect(await page.evaluate(() => __jogo.g.torres.some((t) => t.nivel > 1))).toBe(true);
  await page.locator("#fCorpo .forte").click();
  expect(await page.evaluate(() => [__jogo.modo, !!__jogo.aula, __jogo.g.onda])).toEqual(["jogo", false, 0]);
  expect(fim.saltos).toBeGreaterThanOrEqual(2);
  expect(fim.vidas).toBeGreaterThanOrEqual(8);
  expect(erros).toEqual([]);
});

test("as 24 fases começam com torre-mãe e bruxo à vista, e o bruxo na frente dela", async ({ page }) => {
  await abre(page);
  await veterano(page);
  const ruins = await page.evaluate(() => {
    const J = __jogo, R = [], W = innerWidth, H = innerHeight;
    for (let n = 0; n < 24; n++) {
      J.inicia(n); J.desenha(0.03);
      const [mx, mz] = J.g.F.mae, a = J.tela.giro + 0.45, m = J.naTela(mx, 0, mz), b = J.naTela(mx + Math.sin(a) * 2.5, 0.9, mz + Math.cos(a) * 2.5);
      const dentro = ([x, y]) => x > 0 && x < W && y > 50 && y < H - 60;
      if (!dentro(m) || !dentro(b)) R.push(`${n}: fora da tela`);
      if (b[1] <= m[1]) R.push(`${n}: bruxo atrás da torre`);
      const reto = Math.abs(Math.sin(2 * J.tela.giro)); if (reto < 0.6) R.push(`${n}: câmera reta`);
      for (const [x, z] of J.g.F.lug) { const p = J.naTela(x, 0.2, z); if (p[0] < 0 || p[0] > W || p[1] < 50 || p[1] > H - 60) R.push(`${n}: lugar de torre fora`); }
    }
    return R;
  });
  expect(ruins).toEqual([]);
});

test("botões cabem na tela, não se cobrem e têm tamanho de dedo", async ({ page }) => {
  await abre(page);
  await veterano(page);
  const confere = (onde) => page.evaluate((onde) => {
    const B = [...document.querySelectorAll("button")].filter((b) => b.offsetWidth && !b.closest("#capa")).map((b) => ({ id: b.id || b.textContent || b.className, r: b.getBoundingClientRect() })), R = [];
    for (const { id, r } of B) { if (r.left < 0 || r.right > innerWidth + 1 || r.top < 0 || r.bottom > innerHeight + 1) R.push(`${onde}: ${id} sai da tela`); if (r.width < 44 || r.height < 44) R.push(`${onde}: ${id} pequeno (${r.width | 0}x${r.height | 0})`); }
    B.forEach((a, i) => B.slice(i + 1).forEach((b) => { if (a.r.left < b.r.right - 2 && b.r.left < a.r.right - 2 && a.r.top < b.r.bottom - 2 && b.r.top < a.r.bottom - 2) R.push(`${onde}: ${a.id} cobre ${b.id}`); }));
    return R;
  }, onde);
  expect(await confere("mapa")).toEqual([]);
  // última fase: todas as seis torres na loja
  await page.evaluate(() => { const J = __jogo; J.inicia(23); J.cur[0].lugar = 0; J.desenha(0.03); });
  expect(await confere("partida")).toEqual([]);
});

test("fim de fase soma os pontos, dá estrelas pela meta e guarda recorde e conquistas", async ({ page }) => {
  await abre(page);
  await veterano(page);
  const joga = (vidas, bum) => page.evaluate(async ([vidas, bum]) => {
    const J = __jogo; J.inicia(3); const g = J.g; Object.assign(g, { venceu: true, fase: "fim", vidas, maiorBum: 9, t: J.S.par(g.F) }); g.pts.bum = bum; g.almas = 0;
    const c = J.S.conta(g), e = J.S.estrelas(g); g.ev.push({ e: "fim" }); J.andar(1 / 60); for (let i = 0; i < 60; i++) J.vive(1 / 30);
    return { total: c.total, soma: c.cav + c.bum + c.tempo + c.vida + c.alma, e, est: J.P.est[3], rec: J.P.pts[3], strike: J.P.con.strike };
  }, [vidas, bum]);
  const ruim = await joga(1, 0);
  expect(ruim).toMatchObject({ e: 1, est: 1, strike: 1 }); expect(ruim.total).toBe(ruim.soma);
  const boa = await joga(10, 9999);
  expect(boa).toMatchObject({ e: 3, est: 3, rec: boa.total });
  expect(await joga(1, 0)).toMatchObject({ e: 1, est: 3, rec: boa.total }); // recorde não cai
  const cabe = await page.evaluate(() => { const r = document.querySelector("#fCorpo .forte").getBoundingClientRect(); return r.bottom <= innerHeight && r.right <= innerWidth; });
  expect(cabe).toBe(true);
});

for (const iphone of [false, true])
  test(`uma música por vez${iphone ? " no iPhone, onde o volume não muda" : ""}`, async ({ page }) => {
    await abre(page, { iphone });
    const vai = (f) => page.evaluate(async (f) => { const J = __jogo; if (f === "mapa") J.vaiMapa(); else J.inicia(f); await new Promise((r) => setTimeout(r, 400)); return J.tocando(); }, f);
    await page.evaluate(() => { __jogo.P.tudo = true; });
    expect(await vai("mapa")).toEqual(["menu"]);
    expect(await vai(3)).toEqual(["musica"]);
    expect(await vai("mapa")).toEqual(["menu"]);
    expect(await vai(4)).toEqual(["musica"]);
  });

test("dois controles: do mapa à partida sem mouse, cada um com o seu bruxo", async ({ page, isMobile }) => {
  test.skip(isMobile, "um projeto basta");
  await abre(page);
  await veterano(page);
  const r = await page.evaluate(async () => {
    const pad = (index) => ({ index, buttons: Array.from({ length: 17 }, () => ({ pressed: false })), axes: [0, 0, 0, 0] }), C = [pad(0), pad(1)];
    Object.defineProperty(navigator, "getGamepads", { value: () => C });
    const M = await import("./controles.js"), J = __jogo;
    const aperta = async (c, i) => { C[c].buttons[i].pressed = true; M.leControles(); C[c].buttons[i].pressed = false; M.leControles(); await new Promise((r) => setTimeout(r, 60)); };
    const A = 0, X = 2, START = 9;
    await aperta(0, X); // abre a dupla
    await aperta(0, A); // quem abriu não vira o jogador 2
    const cedo = M.ctl.p2;
    if (document.getElementById("folha").hidden) await aperta(0, X);
    await aperta(1, A);
    const entrou = M.ctl.p2;
    await aperta(0, A); // fecha o menu, sem desfazer a dupla
    const segue = M.ctl.p2;
    await aperta(0, A); // começa a fase
    const magos = J.g.magos.length; J.g.almas = 100;
    await aperta(0, A); await aperta(1, A); // cada um ergue
    const torres = J.g.torres.length;
    for (let i = 0; i < 70; i++) J.andar(1 / 60);
    await aperta(0, A); await aperta(1, A); // cada um salta
    for (let i = 0; i < 70; i++) J.andar(1 / 60);
    const onde = J.g.magos.map((m) => J.g.torres.indexOf(m.torre));
    const antes = JSON.stringify(J.cur.map((c) => [c.lugar, c.torre?.id]));
    C[1].axes = [1, 0]; M.leControles(); C[1].axes = [0, 0]; M.leControles();
    const moveu = antes !== JSON.stringify(J.cur.map((c) => [c.lugar, c.torre?.id]));
    await aperta(1, START);
    return { cedo, entrou, segue, magos, torres, onde, moveu, pausa: !document.getElementById("folha").hidden };
  });
  expect(r).toEqual({ cedo: null, entrou: "c1", segue: "c1", magos: 2, torres: 3, onde: [1, 2], moveu: true, pausa: true });
});

test("dupla no mesmo aparelho: cada um ergue e salta com o seu mago", async ({ page, isMobile }) => {
  test.skip(isMobile, "no celular a dupla precisa de controle");
  await abre(page);
  await veterano(page);
  await page.locator("#bCoop").click();
  await expect(page.locator("#fCorpo")).toContainText("Chama um amigo");
  await page.keyboard.press("Enter");
  await expect(page.locator("#fCorpo")).toContainText("Jogador 2 na área");
  const r = await page.evaluate(() => {
    const J = __jogo; J.inicia(3); J.g.almas = 100; const L = J.g.F.lug.map((_, i) => i);
    const a = J.comando(0, { a: "construir", tipo: "trevas", lugar: L[0] }), b = J.comando(1, { a: "construir", tipo: "gelo", lugar: L[1] });
    J.comando(0, { a: "saltar", id: J.g.torres[1].id }); J.comando(1, { a: "saltar", id: J.g.torres[2].id }); for (let i = 0; i < 60; i++) J.andar(1 / 60);
    return { a, b, magos: J.g.magos.map((m) => J.g.torres.indexOf(m.torre)) };
  });
  expect(r).toEqual({ a: true, b: true, magos: [1, 2] });
});

test("o cerco em dupla: dois controles, cada um na sua metade da tela", async ({ page, isMobile }) => {
  test.skip(isMobile, "a dupla é só no computador");
  const erros = [];
  page.on("pageerror", (e) => erros.push(e.message));
  await page.addInitScript(() => { window.__parar = 1; window.__cego = 1; });
  if (process.env.THREE_LOCAL) await page.route("**/three@0.170.0/**", (r) => r.fulfill({ path: process.env.THREE_LOCAL }));
  await page.route("**/fonts.g*/**", (r) => r.abort());
  await page.goto("/3d/cerco.html");
  await expect(page.locator("#jogar")).toBeEnabled({ timeout: 60_000 });
  await page.click("#jogarD");
  const r = await page.evaluate(() => {
    const novo = (index) => ({ index, id: "Xbox", buttons: Array.from({ length: 17 }, () => ({ pressed: false })), axes: [0, 0, 0, 0] }), C = [novo(0), novo(1)], J = __cerco;
    Object.defineProperty(navigator, "getGamepads", { value: () => C });
    const aperta = (c, i) => { C[c].buttons[i].pressed = true; J.quadro(1 / 60); C[c].buttons[i].pressed = false; J.quadro(1 / 60); }, roda = (s) => { for (let i = 0; i < s * 30; i++) J.quadro(1 / 30); };
    const A = 0, X = 2, RB = 5, START = 9;
    aperta(0, A); const um = J.disp.filter(Boolean).length; aperta(1, A); const cedo = J.modo; aperta(1, A);
    const g = J.g; g.almas = 200;
    g.hs.forEach((h, i) => { const t = J.S.lugares(g)[i]; h.yaw = Math.atan2(t.x - h.x, t.z - h.z); h.pitch = Math.atan2(t.y + 0.5 - h.y - 1.3, Math.hypot(t.x - h.x, t.z - h.z)); aperta(i, A); });
    roda(1.5); aperta(1, RB); aperta(0, X); aperta(1, X);
    const metades = document.querySelectorAll(".pn:not([hidden])").length, torres = g.torres.map((t) => t.tipo + t.lugar);
    aperta(1, START);
    return { um, cedo, metades, torres, modo: J.modo };
  });
  expect(r).toEqual({ um: 1, cedo: "entrada", metades: 2, torres: ["trevas0", "gelo1"], modo: "pausa" });
  await page.click("#p4");
  expect(await page.evaluate(() => [__cerco.modo, __cerco.dupla])).toEqual(["capa", false]);
  expect(erros).toEqual([]);
});

test("o cerco online: criar sala, entrar e jogar na mesma partida", async ({ browser, isMobile, baseURL }) => {
  test.skip(isMobile, "uma vez basta: são duas páginas abertas");
  const ctx = await browser.newContext({ baseURL }), erros = [];
  await ligaSala(ctx);
  if (process.env.THREE_LOCAL) await ctx.route("**/three@0.170.0/**", (r) => r.fulfill({ path: process.env.THREE_LOCAL }));
  await ctx.route("**/fonts.g*/**", (r) => r.abort());
  const abreOnline = async (nome) => {
    const p = await ctx.newPage();
    p.on("pageerror", (e) => erros.push(e.message));
    await p.addInitScript(() => { window.__cego = 1; });
    await p.goto("/3d/cerco.html?nome=" + nome);
    await expect(p.locator("#jogarO")).toBeVisible({ timeout: 60_000 });
    await p.click("#jogarO");
    return p;
  };
  const a = await abreOnline("Bia");
  await a.click("#s1");
  await expect(a.locator("#fc h2")).toHaveText(/Sala \d{4}/);
  const b = await abreOnline("Leo");
  await b.locator(".sala", { hasText: "Sala de Bia" }).click();
  await expect(a.locator("#o1")).toBeEnabled();
  await a.click("#o1");
  await b.waitForFunction(() => __cerco.modo === "jogo" && __cerco.on.eu === 1);
  await b.evaluate(() => { const J = __cerco; J.agir("salta", J.S.lugares(J.g)[0]); });
  await b.waitForFunction(() => __cerco.g.h.em?.lugar === 0);
  await b.evaluate(() => __cerco.agir("ergue", 0));
  await a.waitForFunction(() => __cerco.g.torres[0]?.lugar === 0 && __cerco.g.hs[1].em?.lugar === 0);
  await a.close();
  await expect(b.locator("#fc")).toContainText("fechou a sala", { timeout: 20_000 });
  expect(erros).toEqual([]);
  await ctx.close();
});
