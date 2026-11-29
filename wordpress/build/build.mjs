import { readFile, writeFile, mkdir, mkdtemp, rm } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import nextWebpack from "next/dist/compiled/webpack/webpack.js";
import terser from "next/dist/compiled/terser/bundle.min.js";
import postcss from "postcss";
import tailwind from "@tailwindcss/postcss";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
const preview = process.argv.includes("--vorschau");
const assets = preview ? await mkdtemp(resolve(root, "vorschau/.build-")) : resolve(here, "../sig-anfrage/assets");
await mkdir(assets, { recursive: true });

const compiler = nextWebpack.webpack({
  mode: "production",
  context: root,
  entry: resolve(here, preview ? "vorschau.tsx" : "entry.tsx"),
  output: { path: assets, filename: "formular.js" },
  resolve: { extensions: [".tsx", ".ts", ".js", ".mjs"], alias: { "@": root } },
  module: { rules: [{ test: /\.tsx?$/, exclude: /node_modules/, use: resolve(here, "typescript-loader.cjs") }] },
  performance: { hints: false },
  optimization: { minimize: false },
});

await new Promise((done, fail) => {
  compiler.run((error, stats) => {
    compiler.close(() => {
      if (error || stats.hasErrors()) fail(error ?? new Error(stats.toString({ all: false, errors: true })));
      else done();
    });
  });
});

const scriptFile = resolve(assets, "formular.js");
const minified = await terser.minify(await readFile(scriptFile, "utf8"));
await writeFile(scriptFile, minified.code);

const globals = resolve(root, "app/globals.css");
const css = (await readFile(globals, "utf8")).replace('@import "tailwindcss";',
  '@import "tailwindcss" source(none);\n@source "./anfrage/AnfrageWizard.tsx";\n@source "./anfrage/ObjektFragen.tsx";') + `
  :host { display: block; color-scheme: light; }
  .sig-formular { --tw-border-style: solid; margin-inline: auto; max-width: 52rem; padding: clamp(.75rem, 3vw, 2rem);
    color: #081c3f; background: white; font: 400 1rem/1.5 system-ui, sans-serif; text-align: left; }
  .sig-formular button:enabled { cursor: pointer; }
  .sig-formular :focus-visible { outline: 3px solid #081c3f; outline-offset: 3px; }
  @media (prefers-reduced-motion: reduce) {
    .sig-formular *, .sig-formular *::before, .sig-formular *::after { transition-duration: 0s; animation-duration: 0s; }
  }`;
const result = await postcss([tailwind({ base: root, optimize: true })]).process(css, { from: globals });
if (preview) {
  const template = await readFile(resolve(here, "vorschau.html"), "utf8");
  const html = template.replace("/* FORMULAR_CSS */", () => result.css)
    .replace("/* FORMULAR_JS */", () => minified.code.replace(/<\/script/gi, "<\\/script"));
  await writeFile(resolve(root, "vorschau/Geruestanfrage.html"), html);
  await rm(assets, { recursive: true });
} else {
  await writeFile(resolve(assets, "formular.css"), result.css);
}
