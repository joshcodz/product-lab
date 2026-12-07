const fs = require("node:fs");
const path = require("node:path");

const pdfJsBuildPath = path.dirname(require.resolve("pdfjs-dist"));
const workerPath = path.join(pdfJsBuildPath, "pdf.worker.min.mjs");
const publicWorkerPath = path.join(process.cwd(), "public", "pdf.worker.min.mjs");

fs.copyFileSync(workerPath, publicWorkerPath);
