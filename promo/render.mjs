// node render.mjs [out.mp4]            -> full video
// node render.mjs --stills 1.2,4,8     -> PNG stills in ./stills
import puppeteer from "puppeteer-core";
import {spawn} from "node:child_process";
import fs from "node:fs";
import {pathToFileURL, fileURLToPath} from "node:url";
const FPS = 30;
const here = p => fileURLToPath(new URL(p, import.meta.url));
const args = process.argv.slice(2);
const browser = await puppeteer.launch({executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", headless: true, userDataDir: "C:/Users/Hamza/AppData/Local/Temp/claude/s/431479681219/scratchpad/edge-" + Date.now(), args: ["--no-first-run", "--disable-extensions", "--hide-scrollbars", "--force-color-profile=srgb"]});
const page = await browser.newPage();
await page.setViewport({width: 1920, height: 1080, deviceScaleFactor: 1});
await page.goto(pathToFileURL(here("./video.html")).href, {waitUntil: "networkidle0", timeout: 60000});
await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))); return init(); });
const DUR = await page.evaluate(() => DUR);
if (args[0] === "--stills") {
  fs.mkdirSync(here("./stills"), {recursive: true});
  for (const t of args[1].split(",").map(Number)) {
    await page.evaluate(t => seek(t), t);
    await page.screenshot({path: here(`./stills/t${String(t).replace(".", "_")}.png`)});
  }
} else {
  const out = args[0] || "free-ai-vault-promo.mp4";
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-i", "-", "-c:v", "libx264", "-preset", "slow", "-crf", "16", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out], {stdio: ["pipe", "inherit", "inherit"]});
  const N = Math.round(DUR * FPS);
  for (let f = 0; f < N; f++) {
    await page.evaluate(t => seek(t), f / FPS);
    const buf = await page.screenshot({type: "jpeg", quality: 95, optimizeForSpeed: true});
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once("drain", r));
    if (f % 90 === 0) console.log(`frame ${f}/${N}`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on("close", r));
  console.log("wrote", out);
}
await browser.close();
