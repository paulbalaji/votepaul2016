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
    .replace("<html>", '<html lang="en">')
    .replace(/<!--\[if[^]*?<!\[endif\]-->/g, "")
    .replace(
      "</head>",
      `<meta name="description" content="Paul Balaji’s 2016 DoCSoc Vice President campaign at Imperial College London.">
<link rel="canonical" href="https://votepaul2016.pbio.xyz/">
<link rel="stylesheet" href="archive.css">
<script defer src="archive.js"></script></head>`,
    )
    .replace("Social Media", "Archive")
    .replace(
      "<h1>",
      `<div class="archive"><a href="https://code.pbio.xyz/">← Paul Balaji</a> / DoCSoc elections / 2016 archive</div><h1>`,
    )
    .replaceAll('<a href="#" class="image">', '<div class="image">')
    .replaceAll(" /></a>", " /></div>") +
  `<section id="three" class="wrapper style6">
<div class="inner"><h2>About this archive</h2>
<p>Paul Balaji’s 2016 campaign for DoCSoc Vice President at Imperial College London. The election is over. The original photos, manifesto and jokes are still here.</p>
<p><a href="https://github.com/paulbalaji/votepaul2016/tree/7c5363446ec3a88fcbadcd2ef3d8f15c4e43c6e6">Original site on GitHub</a> · <a href="https://code.pbio.xyz/">More projects</a></p>
<img src="images/election_footer.png" alt="2016 elections" width="100%">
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
  "flash.ico",
  "LICENSE.txt",
  "README.txt",
])
  cpSync("../" + file, "dist/" + file, { recursive: true });
for (const file of ["archive.css", "archive.js"]) cpSync(file, "dist/" + file);
writeFileSync("dist/index.html", html);
