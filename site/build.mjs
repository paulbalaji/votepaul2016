import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

process.chdir(fileURLToPath(new URL(".", import.meta.url)));
const source = readFileSync("../index.html", "utf8");
const bookmark = source.indexOf("<!-- Three -->");
assert(bookmark > 0);
const html =
  source
    .slice(0, bookmark)
    .replace('rel="shortcut icon" href="flash.ico"', 'rel="icon" type="image/svg+xml" href="/ballot.svg"')
    .replace("<html>", '<html lang="en">')
    .replace(/<!--\[if[^]*?<!\[endif\]-->/g, "")
    .replace(
      "</head>",
      `<meta name="description" content="Paul Balaji’s 2016 DoCSoc Vice President campaign at Imperial College London.">
<meta property="og:title" content="Vote Paul · 2016 DoCSoc campaign archive">
<meta property="og:description" content="Paul Balaji’s 2016 DoCSoc Vice President campaign at Imperial College London. Read the original manifesto and see the campaign photos.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://votepaul2016.pbio.xyz/">
<meta property="og:image" content="https://votepaul2016.pbio.xyz/preview.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Vote Paul 2016 campaign archive with Paul Balaji wearing a virtual reality headset.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://votepaul2016.pbio.xyz/preview.jpg">
<meta name="twitter:image:alt" content="Vote Paul 2016 campaign archive with Paul Balaji wearing a virtual reality headset.">
<link rel="canonical" href="https://votepaul2016.pbio.xyz/">
<link rel="stylesheet" href="archive.css">
<script defer src="archive.js"></script></head>`,
    )
    .replace("Social Media", "Archive")
    .replace(
      "<h1>",
      `<div class="archive"><a href="https://code.pbio.xyz/">← Paul Balaji</a> <a class="stamp" href="#three">DoCSoc elections <span>2016 archive ↘</span></a></div><h1>`,
    )
    .replaceAll('<a href="#" class="image">', '<div class="image">')
    .replaceAll('<img src="images/', '<img loading="lazy" decoding="async" src="images/')
    .replaceAll(" /></a>", " /></div>") +
  `<section id="three" class="wrapper style6">
<div class="inner"><h2>About this archive</h2>
<p>Paul Balaji’s 2016 campaign for DoCSoc Vice President at Imperial College London. The election is over. The original photos, manifesto and jokes are still here.</p>
<p><a href="https://github.com/paulbalaji/votepaul2016/tree/7c5363446ec3a88fcbadcd2ef3d8f15c4e43c6e6">Original site on GitHub</a> · <a href="https://code.pbio.xyz/">More projects</a></p>
<nav class="classmates" aria-label="More Imperial projects">
<a href="https://arm-snake.pbio.xyz/">ARM Snake ↗</a>
<a href="https://wacc.pbio.xyz/">WACC playground ↗</a>
</nav>
<img loading="lazy" src="images/election_footer.png" alt="2016 elections" width="100%">
<p>© 2016 Paul Balaji. Adapted from Hyperspace by <a href="https://html5up.net/">HTML5 UP</a> under <a href="LICENSE.txt">CC BY 3.0</a>. <a href="README.txt">Credits</a>.</p>
</div></section></div></body></html>`;
assert(!/mailto:|@imperial|jquery|\.min\.js/.test(html));
assert.equal(html.match(/class="image"/g)?.length, 3);
rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");
for (const file of [
  "assets/css",
  "assets/fonts",
  "images/pp.jpg",
  "images/ppgroup.jpg",
  "images/ppzoom.jpg",
  "images/election_footer.png",
  "LICENSE.txt",
  "README.txt",
])
  cpSync("../" + file, "dist/" + file, { recursive: true });
for (const file of ["archive.css", "archive.js", "preview.jpg", "ballot.svg"]) cpSync(file, "dist/" + file);
writeFileSync("dist/index.html", html);
