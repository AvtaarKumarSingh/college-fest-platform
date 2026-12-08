import fs from "node:fs/promises";

const base = "https://res.cloudinary.com/domaovjhf/image/upload/";
const assets = {
  "hero-scene": [1920, "v1767961258/nitrutsav-2026/yssv3mevatrv7pipoiqo.png"],
  "hero-scene-mobile": [800, "v1767961259/nitrutsav-2026/xanfrbskqruq6kbg4et1.png"],
  "hero-performer": [900, "v1767961257/nitrutsav-2026/opkpmuqo9jsf4chhfgbv.png"],
  "hero-wordmark": [1100, "v1767961263/nitrutsav-2026/bfh824fnvifwdlpuf8vn.png"],
  "hero-feathers": [650, "v1767961260/nitrutsav-2026/rav1lsbvo1unchh4ty5b.webp"],
  "hero-owl": [650, "v1767961261/nitrutsav-2026/l9yqzy8xgeu9w9ds4rrw.webp"],
  "hero-peacock": [650, "v1767961262/nitrutsav-2026/xc5dbtscmo7gnbso2dvf.webp"],
  "intro-paper": [1200, "v1767961264/loading_pm1kpp.jpg"],
  "nav-mark": [96, "v1767961267/nitrutsav-2026/hdzotlxl2ecnwa1xtaxs.webp"],
  "footer-mandala": [650, "v1767961268/nitrutsav-2026/nan0mcln4so6jjjaq6ci.png"],
  "carnival-texture": [1600, "v1767961230/nitrutsav-2026/lctuphktorvjn1sgtdyd.webp"],
  "sponsors-texture": [1600, "v1767961232/nitrutsav-2026/ggdb93tvuuukh6csh745.webp"],
};

await fs.mkdir("public/images", { recursive: true });
for (const [name, [width, source]] of Object.entries(assets)) {
  const response = await fetch(`${base}f_webp,q_80,c_limit,w_${width}/${source}`, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`${name}: ${response.status}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  await fs.writeFile(`public/images/${name}.webp`, bytes);
  console.log(`${name}: ${(bytes.length / 1024).toFixed(1)} KB`);
}