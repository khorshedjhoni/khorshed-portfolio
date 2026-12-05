import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { env } from "../config/env.js";
import { buildResumePdf } from "../services/buildResumePdf.js";

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const defaultPdfPath = path.resolve(currentDir, "../../public/MdKhorshedulAlamFullStackDeveloper.pdf");
const downloadName = "Md_Khorshedul_Alam_FullStack_Developer_Resume.pdf";

export function downloadResume(req, res, next) {
  const pdfPath = env.resumeFile ? path.resolve(env.resumeFile) : defaultPdfPath;

  if (fs.existsSync(pdfPath) && fs.statSync(pdfPath).isFile()) {
    return res.download(pdfPath, downloadName, (error) => {
      if (error && !res.headersSent) next(error);
    });
  }

  try {
    res.status(200);
    res.type("application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${downloadName}"`);
    const document = buildResumePdf();
    document.on("error", next);
    document.pipe(res);
    document.end();
  } catch (error) {
    next(error);
  }
}
