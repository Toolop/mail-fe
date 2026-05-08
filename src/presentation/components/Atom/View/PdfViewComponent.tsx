/* eslint-disable @typescript-eslint/no-explicit-any */
import { Viewer, Worker } from "@react-pdf-viewer/core";
import React from "react";
import "@react-pdf-viewer/core/lib/styles/index.css";
import { ReplaceUrlUtils } from "../../../../data/utils/replace_url_utlils";
// @ts-expect-error: Missing type declarations for pdfjs-dist worker
import pdfjsWorker from "pdfjs-dist/build/pdf.worker.min.js";

interface PdfViewProps {
  data: any;
}
const PdfViewComponent: React.FC<PdfViewProps> = ({ data }) => {
  return (
    <div className="w-full h-full border">
      {data ? (
        <div className="w-full h-full">
          <Worker workerUrl={pdfjsWorker}>
            <Viewer fileUrl={ReplaceUrlUtils(data)} />
          </Worker>
        </div>
      ) : (
        <div className="w-full h-full bg-grey2 p-5 flex items-center justify-center">
          <p className="text-center">File Not Found</p>
        </div>
      )}
    </div>
  );
};

export default PdfViewComponent;
