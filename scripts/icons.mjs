import { Resvg } from "@resvg/resvg-js";
import { readFileSync, writeFileSync } from "node:fs";

const svg = readFileSync("icon.svg", "utf8");
for (const width of [180, 192, 512]) {
  writeFileSync("icon-" + width + ".png", new Resvg(svg, {fitTo: {mode: "width", value: width}}).render().asPng());
}

// Use the same silhouette for the little feedback expressions.
const eyes = '<rect x="168" y="215" width="28" height="40" rx="14"/>';
const smile = 'M256 288v14m-53 6q22 25 53-6 31 31 53 6';
const variants = {
  cheer: svg.replace(eyes,'<path d="M162 241q19-37 40 0" stroke="#15362e" stroke-width="15" fill="none" stroke-linecap="round"/>')
    .replace(smile,"M256 288v10m-49 8q46 76 98 0q-43 26-98 0"),
  think: svg.replace(eyes,'<ellipse cx="172" cy="227" rx="16" ry="21"/>')
    .replace(smile,"M256 288v13m-20 20q20-10 40 0")
};
for (const [key,source] of Object.entries(variants)) {
  writeFileSync("assets/tiger-"+key+".svg",source);
}
