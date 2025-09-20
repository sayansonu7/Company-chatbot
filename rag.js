// import { indexTheDocument } from "./prepare";

// const filePath = "./docs/Resume-fullstack.pdf";
// async function main() {
//   await indexTheDocument(filePath);
// }
// main();

import { indexTheDocument } from "./prepare.js";
import fs from "fs";
import path from "path";

const pdfDirectory = "./"; // Or "./docs/" if you create a dedicated folder

async function indexAllPDFs() {
  try {
    const files = fs.readdirSync(pdfDirectory);
    const pdfFiles = files.filter(
      (file) => path.extname(file).toLowerCase() === ".pdf"
    );

    if (pdfFiles.length === 0) {
      console.log("No PDF files found in the directory.");
      return;
    }

    for (const pdfFile of pdfFiles) {
      const filePath = path.join(pdfDirectory, pdfFile);
      console.log(`Indexing: ${filePath}`);
      await indexTheDocument(filePath);
    }
    console.log("All PDFs indexed successfully.");
  } catch (error) {
    console.error("Error indexing PDFs:", error);
  }
}

indexAllPDFs();
