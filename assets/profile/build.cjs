// Offline SVG authoring. README uses only the generated assets.
const fs = require("fs");
const { color: C, layout: D, type: T, motion: M, surface } = require("./tokens.json");
const root = __dirname + "/",
  Y = C.yellow,
  W = C.text,
  S = C.secondary,
  B = C.base,
  L = C.border;
const { pad: P, inner: I, gap: G } = D,
  half = D.width / 2;
const esc = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const t = (x, y, s, z, c = W, b = 400, a = "") =>
  `<text class="${a.includes("monospace") ? "jetbrainsmono" : b > 500 ? "chakrapetch" : "inter"}" x="${x}" y="${y}" font-size="${z}" fill="${c}"  ${a}>${esc(s)}</text>\n`;
const mid = 'text-anchor="middle"',
  mono = 'font-family="monospace"';
const rect = (x, y, w, h, c, a = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${a}/>\n`;
const g = (s, a) => `<g ${a}>${s}</g>\n`;
const anim = (s, n, d = 500, l = 0) =>
  g(s, `style="animation:${n} ${d}ms ${M.ease} ${l}ms backwards"`);

const frame = (x, y, w, h, c = C.graphite, stroke = L) =>
  rect(
    x,
    y,
    w,
    h,
    c,
    `rx="${D.radius}" stroke="${stroke}" stroke-width="${D.stroke}"`,
  );
const icons = require("./source/icons.json");
const fontSets = require("./source/fonts.json");
const projects = require("./projects.json");
const source = (file, encoding = "base64") => fs.readFileSync(root + "source/" + file, encoding);
const imageData = id => source(id + ".webp");
function fontsFor(id) {
  return fontSets[id.replace(/-mobile$/, "")].map(key => {
    const family = key.split("-").at(-1);
    const data = source("fonts/" + key + ".woff2");
    return `@font-face{font-family:${family};src:url(data:font/woff2;base64,${data}) format("woff2")}\n.${family}{font-family:${family},sans-serif}`;
  });
}
for (const locale of ["tr", "en"]) build(locale);

function build(locale) {
  const l = require("./locales/" + locale + ".json");
  const english = locale === "en";
  const path = id => locale + "/" + id;
  const language = id => (english ? "en/lang-" : "shared/") + id;
  const mail = english ? "en/mail" : "contact/mail";
  const { intro, about, more, copy } = l;
  const jobs = ["ILGE Yapay Zekâ", "Teknopark İstanbul"].map((name, i) => [name, ...l.jobs[i]]);
  const glyphs = {
    [l.journey]:
      '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V4h8v3M2 12q10 5 20 0M12 13v3"/>',
    [l.interests]:
      '<circle cx="12" cy="7" r="4"/><path d="M3.5 21v-2a8.8 6 0 0 1 17 0v2Z"/>',
    [l.featured]:
      '<path d="m12 2 10 5-10 5L2 7ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',
    [l.skills]: '<path d="M7 6 1 12l6 6m10-12 6 6-6 6M14 3l-4 18"/>',
    [l.architecture]:
      '<path d="M9 2h6v6H9ZM2 16h6v6H2Zm14 0h6v6h-6ZM12 8v4m-7 4v-4h14v4"/>',
  };
  const symbolAt = (paths, x, y) =>
    g(
      paths,
      `transform="translate(${x} ${y})" stroke="${Y}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="none"`,
    );
  const head = (s, y, x = P) =>
    symbolAt(glyphs[s], x, y - 21) +
    t(x + 36, y, s, T.section, W, 700, 'letter-spacing="-.4"');
  const focusIcons = [
    glyphs[l.skills],
    glyphs[l.architecture],
    '<circle cx="6" cy="5" r="2.5"/><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><path d="M6 7.5v9M18 7.5v1Q18 12 14 12h-4q-4 0-4 4"/>',
  ];
  const metal = `<defs>
<linearGradient id="alloy" x2=".25" y2="1">
<stop stop-color="${C.metal}" stop-opacity=".91"/><stop offset=".52" stop-color="${C.graphite}" stop-opacity=".81"/><stop offset="1" stop-color="${C.surface}" stop-opacity=".93"/>
</linearGradient>
<linearGradient id="rim" x2=".72" y2="1">
<stop stop-color="${C.steel}"/><stop offset=".55" stop-color="${C.border}"/><stop offset="1" stop-color="${C.titanium}"/>
</linearGradient></defs>`;
  function panelFace(h, story = false) {
    const r = half - P,
      b = h - P,
      k = story ? 22 : 15;
    const path = `M${P} ${P}H${r - k}L${r} ${P + k}V${b}H${P}Z`;
    return `<path d="${path}" transform="translate(0 4)" fill="${C.black}" opacity=".46"/>
 <path d="${path}" fill="url(#alloy)" stroke="url(#rim)" stroke-width="${D.stroke}"/>
 <path d="M${P + 1} ${P + 2}H${r - k - 2}" stroke="white" opacity=".07"/>
 <path d="M${r - k} ${P}l${k} ${k}" stroke="${story ? Y : C.steel}" stroke-width="2"/>`;
  }
  function background(n, w, h) {
    if (!/^(en|tr)\/(story|projects\/|more|skills)/.test(n)) return "";
    const tile = imageData("vista/" + n.slice(3));
    let bg = `<image id="vista" width="${w}" height="${h}" preserveAspectRatio="none" href="data:image/webp;base64,${tile}" opacity="${M.vista}"/>`;
    if (n.slice(3).startsWith("story")) bg += veil("entry", w, 0, 58, true);
    if (n.slice(3).startsWith("skills")) {
      // Fade only the water behind the icon grid. Both tile edges stay unchanged.
      const gridEnd = h - (n.endsWith("-mobile") ? 260 : 180);
      bg += `<linearGradient id="water" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="${gridEnd+52}">
      <stop stop-color="${B}" stop-opacity="0"/>
      <stop offset="${56/(gridEnd+52)}" stop-color="${B}"/>
      <stop offset="${(gridEnd-18)/(gridEnd+52)}" stop-color="${B}"/>
      <stop offset="1" stop-color="${B}" stop-opacity="0"/></linearGradient>` +
        rect(0, 0, w, gridEnd+52, "url(#water)", `opacity="${surface.waterShade}"`) +
        veil("exit", w, h - 45, 45);
    }
    return metal + bg;
  }
  let alt = {};
  function save(n, w, h, title, desc, body, css = "") {
    const fonts = fontsFor(n);
    fs.mkdirSync(require("path").dirname(root + n), { recursive: true });
    alt[n] = esc(title + (desc ? " — " + desc : ""));
    fs.writeFileSync(
      root + n + ".svg",
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="title desc">
<title id="title">${esc(title)}</title><desc id="desc">${esc(desc || title)}</desc>
<style>
${fonts.join("\n")}
${css}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
${rect(0, 0, w, h, B)}${background(n, w, h)}${body}</svg>\n`,
    );
  }

  const img = (src, x, y, w, h, fit = "xMidYMid meet") =>
    `<image x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${fit}" href="data:image/webp;base64,${src}"/>\n`;
  const fade = (vertical, start, end) =>
    `<defs><linearGradient id="shade" ${vertical ? 'x2="0" y2="1"' : ""}><stop offset="${start}" stop-color="${B}"/><stop offset="${end}" stop-color="${B}" stop-opacity="0"/></linearGradient></defs>`;
  const lines = (a, x, y, z, dy) =>
    a.map((s, i) => t(x, y + dy * i, s, z, S)).join("");
  const drop =
    "@keyframes drop{from{transform:translateY(-24px);opacity:.42}78%{transform:translateY(.8px);opacity:1}to{transform:translateY(0)}}";
  const slide = "@keyframes slide{from{transform:translateX(-8px);opacity:.48}}";
  const grow = "@keyframes grow{from{transform:scaleX(0)}}";

  const light = "@keyframes light{from{opacity:.16}}";

  const drift = `@keyframes glass{0%,100%{opacity:0}18%,72%{opacity:.63}0%,12%{transform:translateY(0)}45%{transform:translateY(36px)}60%{transform:translateY(39px)}100%{transform:translateY(134px)}}
@keyframes boot{0%{opacity:.68}100%{opacity:0}}
@keyframes filament{0%{opacity:.05}60%{opacity:1}100%{opacity:.4}}`;
  // Coordinates are registered to the original 1672 × 941 window and bezels.
  function loft(m) {
    const drops = [
      [1015, 30],
      [1205, 10],
      [1283, 135],
      [1388, 26],
      [1510, 62],
      [1551, 153],
      [1630, 20],
    ];
    const rain = drops
      .map(([x, y], i) =>
        g(
          `<path d="M0 -6Q-4 4 0 4Q4 4 0 -6" fill="#CCD8E2" opacity="0" style="animation:glass ${M.ambient + i * 331}ms ease-in-out ${-i * 1963}ms infinite"/>`,
          `transform="translate(${x} ${y})"`,
        ),
      )
      .join("");
    const panels = [
      "M796 416 1035 416 1035 575 796 556Z",
      "M1046 417 1344 424 1344 609 1046 578Z",
      "M1357 431 1626 453 1626 657 1357 608Z",
    ];
    return g(
      `<defs><clipPath id="window"><path d="M860 300 1085 0H1162V388H860ZM1185 0H1672V400H1185Z"/></clipPath>
 <radialGradient id="bulb"><stop stop-color="#FFE299" stop-opacity=".6"/><stop offset="1" stop-color="#FFB02F" stop-opacity="0"/></radialGradient></defs>
 <g clip-path="url(#window)">${rain}</g>
 <ellipse cx="751" cy="374" rx="106" ry="69" fill="url(#bulb)" opacity="0" style="animation:filament 1800ms ease both"/>
 ${panels.map((path, i) => `<path d="${path}" fill="${C.black}" opacity="0" style="animation:boot ${M.boot}ms ease ${i * 180}ms backwards"/>`).join("")}`,
      m
        ? 'transform="translate(-67 406) scale(.2933)"'
        : 'transform="translate(0 -5) scale(.506)"',
    );
  }
  // A single envelope couples the rear lamps to their fragmented wet reflections.
  function coast(m) {
    const ground = source(m ? "pavement-mobile.txt" : "pavement.txt", "utf8").trim();
    return g(
      `<defs><radialGradient id="street"><stop stop-color="#FFDD95" stop-opacity=".35"/><stop offset="1" stop-color="#FFA546" stop-opacity="0"/></radialGradient></defs>
 <ellipse cx="1620" cy="110" rx="100" ry="105" fill="url(#street)" opacity="0" style="animation:street ${M.ambient}ms ease-in-out infinite"/>
 <g opacity="0" style="animation:lights ${M.lights}ms ease-out">
 <path d="M926 531h50v34h-50zM1169 532h61v35h-61z" fill="#FF2415" opacity=".35"/>
 <path d="M939 544h19v14h-19zM1184 544h23v14h-23z" fill="#FFAA65" opacity=".53"/>
 ${ground}
 </g>
 <path d="M651 428h25m-15 6h18m4 7h9m-56 13h24m52 -22h12m-45 30h16m-40 8h23m-8 12h10" stroke="#FFDBA2" stroke-width="2" opacity="0" style="animation:tide ${M.water}ms ease-in-out infinite"/>`,
      m
        ? 'transform="translate(-133 190) scale(.3134)"'
        : 'transform="translate(0 -47.5) scale(.477)"',
    );
  }
  const veil = (id, w, y, h, reverse = false) =>
    `<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${B}" stop-opacity="${reverse ? 1 : 0}"/><stop offset="1" stop-color="${B}" stop-opacity="${reverse ? 0 : 1}"/></linearGradient>` +
    rect(0, y, w, h, "url(#" + id + ")");
  const titleCSS =
    "@keyframes left{from{transform:translateX(-14px);opacity:.3}}@keyframes right{from{transform:translateX(54px);opacity:.3}}@keyframes pulse{0%{opacity:.08}20%,57%,100%{opacity:1}38%{opacity:.18}73%{opacity:.41}}@keyframes intro{from{opacity:.52;transform:translateY(7px)}}";
  // Symmetric insets allow every linked tile to wrap without side-specific artwork.
  for (const [i, {id, name}] of projects.entries()) {
    const desc = l.projects[id];
    const cover = imageData("projects/" + id);
    const x = P + I,
      cy = 74,
      cw = half - 2 * x,
      h = D.cover;
    let b = panelFace(D.card) + t(x, 53, name, T.card, W, 700);
    b += frame(
      x,
      cy,
      cw,
      h,
      id === "ltz" ? C.black : id === "colverano" ? "#101725" : C.surface,
      C.titanium,
    );
    if (id === "klauvie")
      b +=
        rect(x+1, cy+1, cw-2, h-2, "#251D32", `rx="${D.radius}" opacity="${surface.klauvieTint}"`) +
        img(cover, x + 31, cy + 12, 116, 108) +
        t(x + 169, cy + 60, "Your little", T.card, "#EADAFB", 700) +
        t(x + 169, cy + 85, "coding buddy.", T.card, "#EADAFB", 700);
    if (["pda", "colverano", "restofy", "pdf-reme"].includes(id)) {
      const size = id === "pda" ? 88 : id === "pdf-reme" ? 76 : 66;
      const labelWidth = { pda: 55, colverano: 136, restofy: 102, "pdf-reme": 139 }[id];
      const markWidth = id === "restofy" ? 78 : size;
      const left = x + (cw - markWidth - 22 - labelWidth) / 2;
      b +=
        (id === "restofy" ? frame(left, cy + 27, 78, 78, "white", "white") : "") +
        img(cover, left + (markWidth - size) / 2, cy + (h - size) / 2, size, size) +
        t(left + markWidth + 22, cy + 75, id === "pda" ? "PDA" : name, 28, W, 700);
    }
    if (id === "ltz") b += img(cover, x + 72, cy + 20, cw - 144, h - 40);
    b += lines(desc, x, cy + h + 25, T.secondary, T.leading);
    for (const suffix of ["", "-mobile"])
      save(
        path("projects/" + id) + suffix,
        half,
        D.card,
        name,
        desc.join(" "),
        anim(b, "drop", M.card, i * M.cardStep),
        drop,
      );
  }
  for (let m of [false, true]) {
    const w = m ? half : D.width,
      n = m ? "-mobile" : "",
      x = P,
      h = m ? 682 : 466;
    let bar = m ? 60 : 64,
      lang = w * 0.17;
    let typer = t(P, 39, ">", m ? 21 : 24, Y, 700, mono);
    for (let [i, c] of [..."alperrte.dev"].entries())
      typer += g(
        t(P + 22 + i * (m ? 12 : 14), 39, c, m ? 20 : 23, W, 700, mono),
        `style="animation:type 1ms steps(1) ${M.type[i]}ms backwards"`,
      );
    save(
      "shared/prompt" + n,
      w * 0.66,
      bar,
      "> alperrte.dev_",
      "",
      typer +
        anim(
          rect(P + 24 + 12 * (m ? 12 : 14), 42, 12, 2, Y),
          "type",
          1,
          M.type.at(-1),
        ),
      "@keyframes type{from{opacity:0}}",
    );
    for (let [i, s] of ["Türkçe", "English"].entries())
      save(
        language(["tr", "en"][i]) + n,
        lang,
        bar,
        s,
        "",
        t(lang / 2, 38, s, m ? 16 : T.button, Boolean(i) !== english ? S : Y, 700, mid) +
          rect(lang / 2 - 24, 48, 48, 2, Boolean(i) !== english ? C.titanium : Y),
      );
    let hero = img(
      imageData("hero" + n),
      m ? -62 : 0,
      m ? 406 : 0,
      m ? 485 : w,
      m ? 276 : h,
      "xMaxYMid slice",
    );
    hero += loft(m);
    hero +=
      fade(m, m ? 0.62 : 0.39, m ? 0.74 : 0.64) +
      rect(0, 0, w, h, "url(#shade)") +
      veil("upper", w, 0, 56, true) +
      veil("lower", w, h - 90, 90);
    hero += anim(
      t(
        x,
        40,
        l.system,
        T.system,
        Y,
        540,
        mono + ' letter-spacing="1.6"',
      ),
      "pulse",
      M.pulse,
    );
    for (let i = 0; i < 2; i++)
      hero += anim(
        t(
          x - 2,
          111 + i * 61,
          l.hero[i],
          T.display,
          i ? Y : W,
          700,
          'letter-spacing="-.9"',
        ),
        i ? "right" : "left",
        M.display,
        i * 80,
      );
    hero += anim(
      t(x, 226, l.hello, T.section, W, 700) +
        lines(intro[0], x, 260, T.body, 25) +
        lines(intro[1], x, 323, T.body, 25),
      "intro",
      M.intro,
      M.display + 80,
    );
    save(
      path("hero") + n,
      w,
      h,
      l.welcome,
      intro.flat().join(" "),
      hero,
      titleCSS + drift,
    );
    const panel = (s) =>
      panelFace(D.panel, true) +
      head(s, 63, P + I) +
      rect(P + I, 83, half - G - 2 * I, 1, C.border);
    let journey =
      panel(l.journey) +
      rect(42, 114, 2, 115, L) +
      rect(
        42,
        114,
        2,
        115,
        Y,
        `style="transform-origin:43px 114px;animation:wire ${M.signal}ms ease 260ms backwards"`,
      );
    journey += `<circle cx="43" cy="114" r="5" fill="${Y}" stroke="${W}" stroke-width="1.3" opacity="0" style="animation:travel ${M.signal}ms ease 260ms"/>`;
    for (let [i, [company, role, date]] of jobs.entries()) {
      const y = 114 + i * 115;
      journey +=
        anim(
          `<circle cx="43" cy="${y}" r="8" stroke="${Y}" stroke-width="1.5" fill="${B}"/><circle cx="43" cy="${y}" r="3" fill="${Y}"/><circle cx="43" cy="${y}" r="12" stroke="${Y}" fill="none" opacity="0" style="animation:ring 480ms ease ${i * (M.signal + 260)}ms"/>`,
          "light",
          260,
          i * (M.signal + 260),
        ) +
        t(64, y + 6, company, T.card, W, 700) +
        lines(
          role,
          64,
          y + 31,
          T.secondary,
          21,
        ) +
        t(64, y + (role.length === 1 ? 57 : 76), date, T.metadata, S);
    }
    const interests =
      panel(l.interests) +
      about
        .map((s, i) => {
          let y = 135 + 64 * i;
          return (
            anim(
              symbolAt(focusIcons[i], 34, y - 19),
              "light",
              M.focusIcon,
              i * M.focusStep,
            ) +
            anim(
              t(71, y, s, T.card, W, 700),
              "slide",
              M.focus,
              200 + i * M.focusStep,
            )
          );
        })
        .join("");
    save(
      path("story") + n,
      w,
      m ? D.panel * 2 : D.panel,
      l.story,
      jobs.map(([company, role, date]) => [company, role.join(" "), date]).flat().concat(about).join(" · "),
      journey +
        g(interests, `transform="translate(${m ? 0 : half} ${m ? D.panel : 0})"`),
      slide +
        light +
        "@keyframes ring{50%{opacity:.85}}@keyframes wire{from{transform:scaleY(0)}}@keyframes travel{0%,100%{opacity:0}10%,90%{opacity:1}to{transform:translateY(115px)}}",
    );
    save(
      path("projects/title") + n,
      w,
      D.section,
      l.featured,
      "",
      head(l.featured, 60) + rect(304, 51, w - P - 304, 1, C.steel),
    );
    save(
      path("more") + n,
      w,
      72,
      more,
      "",
      t(w / 2, 40, more, T.button, Y, 700, mid) + rect(w / 2 - 28, 54, 56, 1, Y),
    );
    let cols = m ? 3 : 7,
      sw = (w - P * 2 + 10) / cols,
      sy = D.section,
      ay = sy + Math.ceil(14 / cols) * 110 + 58,
      dy = 110;
    let tech = [
      "Java",
      "Spring Boot",
      "Python",
      "TypeScript",
      "Rust",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Tauri",
      "PostgreSQL",
      "SQLite",
      "Ollama",
      "GitHub",
      "Docker",
    ];
    let stack = head(l.skills, 55);
    for (let [i, label] of tech.entries()) {
      let id = label.toLowerCase().replace(/[ .]/g, ""),
        logo = icons[i];
      let x = P - 5 + ((i % cols) + (m && i >= 12 ? 0.5 : 0)) * sw,
        y = sy + Math.floor(i / cols) * dy;
      let color = id == "springboot" ? "#6DB33F" : id == "nextjs" ? "#000" : W;
      const size = D.icon + [9, 0, 0, -5, 0, 1, -2, 4, 0, 0, 1, 0, -3, 7][i];
      logo = logo.replace(
        "<svg ",
        `<svg x="${sw / 2 - size / 2}" y="${36 - size / 2}" width="${size}" height="${size}" fill="${color}" `,
      );
      stack += g(
        anim(
          g(frame(5, 0, sw - 10, 100, C.surface, L), 'opacity=".9"') +
            (id == "nextjs"
              ? `<circle cx="${sw / 2}" cy="36" r="22" fill="white"/>`
              : "") +
            logo +
            t(sw / 2, 83, label, T.metadata, W, 440, mid),
          "rise",
          M.tech,
          i * M.techStep,
        ),
        `transform="translate(${x} ${y})"`,
      );
    }
    stack += head(l.architecture, ay);
    for (let i of [0, 1]) {
      let x = P + (m ? 0 : half * i),
        y = ay + 24 + (m ? i * 80 : 0);
      let icon = i
        ? '<path d="M18 6 5 28H31Z" stroke-dasharray="80" style="animation:link 1200ms ease backwards"/><circle cx="18" cy="6" r="5" style="animation:light 420ms ease backwards"/><circle cx="5" cy="28" r="5" style="animation:light 420ms ease 300ms backwards"/><circle cx="31" cy="28" r="5" style="animation:light 420ms ease 620ms backwards"/>'
        : '<rect x="2" y="2" width="32" height="32" rx="3"/><path d="M2 16H34M15 16V34" stroke-dasharray="80" style="animation:link 1000ms ease backwards"/>';
      stack +=
        frame(x, y, half - G, 68, "url(#alloy)", "url(#rim)") +
        g(
          icon,
          `transform="translate(${x + I} ${y + 16})" fill="${C.graphite}" stroke="${Y}" stroke-width="2.3"`,
        ) +
        t(
          x + 72,
          y + 41,
          l.styles[i],
          T.card,
          W,
          700,
        );
    }
    save(
      path("skills") + n,
      w,
      ay + (m ? 202 : 122),
      l.skills,
      tech.join(", ") + ". " + l.architecture + " — " + l.styles.join(", ") + ".",
      stack,
      light +
        "@keyframes rise{from{transform:translateY(10px);opacity:.38}}@keyframes link{from{stroke-dashoffset:80}}",
    );

    let ch = m ? 468 : 328;
    let end = img(
      imageData("closing" + n),
      m ? -132 : 0,
      m ? 190 : 0,
      m ? 555 : w,
      m ? 278 : ch,
      "xMaxYMid slice",
    );
    end += coast(m);
    end +=
      fade(m, m ? 0.43 : 0.29, m ? 0.58 : 0.53) +
      rect(0, 0, w, ch, "url(#shade)") +
      veil("sky", w, 0, 58, true) +
      veil("road", w, ch - 26, 26);
    let y0 = m ? 65 : 114;
    end +=
      t(x, y0, l.closing[0], T.display, W, 700) +
      anim(t(x, y0 + 60, l.closing[1], T.display, Y, 700), "accent", M.accent);
    save(
      path("closing") + n,
      w,
      ch,
      l.end,
      copy.join(" "),
      end +
        rect(
          x,
          y0 + 74,
          72,
          2,
          Y,
          `style="transform-origin:${x}px 0;animation:grow ${M.accent}ms ${M.ease} backwards"`,
        ) +
        lines(copy, x, y0 + 100, T.body, 25),
      grow +
        "@keyframes accent{0%{opacity:.36}65%{fill:#FFE493}}@keyframes lights{0%,10%,100%{opacity:0}40%,67%{opacity:.84}}@keyframes street{0%,100%{opacity:.18}52%{opacity:.87}}@keyframes tide{0%,100%{opacity:.09}50%{opacity:.56;transform:translateY(3px)}}",
    );

    for (let [i, label] of ["LinkedIn", l.email, "CV"].entries()) {
      let icon = [
        '<path d="M1 7h4v13H1zm7 0h4v2q2-3 5-2 4 0 4 6v7h-4v-7q0-5-5-1v8H8Z"/><circle cx="3" cy="3" r="2.3"/>',
        '<path d="M1 4H23V20H1ZM1 5 12 14 23 5" fill="none" stroke="currentColor" stroke-width="2"/>',
        '<path d="M2 1H14L20 7V23H2ZM13 1V8H20M6 13H16M6 17H13" fill="none" stroke="currentColor" stroke-width="2"/>',
      ][i];

      let bw = w / 3,
        bh = 82,
        bsize = m ? 125 : 196;
      save(
        ["contact/linkedin", mail, "contact/cv"][i] + n,
        bw,
        bh,
        label,
        "",
        frame((bw - bsize) / 2, 12, bsize, 52, C.surface, Y) +
          g(
            icon,
            `transform="translate(${bw / 2 + (i == 2 ? -28 : -49)} 28) scale(.83)" fill="${Y}" color="${Y}"`,
          ) +
          t(bw / 2 + (i == 2 ? 0 : -20), 44, label, T.button, W, 700),
      );
    }
  }
  function image(n, width = "100%") {
    return `<img align="top" src="assets/profile/${n}.svg" width="${width}" alt="${alt[n]}">`;
  }
  function pic(n, width = "100%") {
    return `<picture><source media="(max-width: 1279px)" srcset="assets/profile/${n}-mobile.svg">${image(n, width)}</picture>`;
  }
  const link = (url, s) => `<a href="${url}">${s}</a>`;
  let cards = projects.map(({id, url}) =>
    link(
      url,
      `<picture><source media="(max-width: 1279px)" srcset="assets/profile/${locale}/projects/${id}-mobile.svg 0.5x">${image(path("projects/" + id), half).replace(' width="' + half + '"', "")}</picture>`,
    ),
  );
  let readme = [
    pic("shared/prompt", "66%") +
      link("README_TR.md", pic(language("tr"), "17%")) +
      link("README.md", pic(language("en"), "17%")),
    pic(path("hero")),
    pic(path("story")),
    pic(path("projects/title")),
    ...cards.reduce((rows, card, i) => {
      if (i % 2 === 0) rows.push("");
      rows[rows.length - 1] += card;
      return rows;
    }, []),
    link("https://github.com/alperrte?tab=repositories", pic(path("more"))),
    pic(path("skills")),
    pic(path("closing")),
    link(
      "https://www.linkedin.com/in/alpertemizz/",
      pic("contact/linkedin", "33.33333%"),
    ) +
      link("mailto:alpertemiz15@gmail.com", pic(mail, "33.33333%")) +
      link("assets/cv/Alper_Temiz_CV_EN.pdf", pic("contact/cv", "33.33333%")),
  ];
  fs.writeFileSync(
    root + (english ? "../../README.md" : "../../README_TR.md"),
    '<div align="center">\n' + readme.join("<br>\n") + "\n</div>\n",
  );
}
