import esbuild from "esbuild";
import path from "path";

const entry = path.resolve("src/client/index.js");

await esbuild.build({
  entryPoints: [entry],
  bundle: true,
  format: "esm",
  sourcemap: true,
  outfile: "public/assets/bundle.js",
  target: ["es2020"],
  logLevel: "info",
});

console.log("Built client assets to public/assets/bundle.js");
