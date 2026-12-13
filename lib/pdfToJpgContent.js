// Visible content of /pdf-to-jpg that also feeds its JSON-LD, so both always match.
// Every statement must match components/tools/PdfToJpg.jsx:
//   render scale 2 (= 144 DPI), JPEG quality 0.92, 16 megapixel cap per page,
//   no quality selector, no size limit in code, conversion runs in the browser.

export const PDF_TO_JPG_STEPS = [
  {
    n: "1",
    title: "Upload your PDF",
    desc: "Click Choose File and pick your PDF, or drag it onto the upload box. You can select several PDFs at once.",
    color: "bg-blue-600",
    image: {
      src: "/images/pdf-to-jpg/upload-pdf.webp",
      width: 774,
      height: 984,
      alt: "PDFLinx PDF to JPG upload box with a Choose File button for selecting PDF files",
    },
  },
  {
    n: "2",
    title: "Click Convert to JPG",
    desc: "Check the file list, then click Convert to JPG. There are no settings to choose: every page is rendered at 144 DPI.",
    color: "bg-purple-600",
    image: {
      src: "/images/pdf-to-jpg/convert-to-jpg.webp",
      width: 1200,
      height: 1040,
      alt: "Two selected PDF files listed above the Convert to JPG button",
    },
  },
  {
    n: "3",
    title: "Download the JPG or ZIP",
    desc: "A one-page PDF downloads as a single JPG. Several pages or several files download as one ZIP.",
    color: "bg-emerald-600",
    image: {
      src: "/images/pdf-to-jpg/download-zip.webp",
      width: 1200,
      height: 460,
      alt: "Finished conversion screen with a button to download the JPG images",
    },
  },
];

export const PDF_TO_JPG_SPECS = [
  ["Price", "Free"],
  ["Signup", "Not required"],
  ["File upload", "None. The PDF is converted inside your browser"],
  ["Watermark", "None"],
  ["Maximum file size", "No fixed limit; very large files depend on your device's memory"],
  ["Output format", "JPG (one image per page), ZIP for several pages or files"],
  ["Resolution", "144 DPI, pages over 16 megapixels are scaled down"],
  ["JPG quality", "92%, fixed (no quality or DPI selector)"],
  ["Batch conversion", "Yes, several PDFs into one ZIP"],
  ["Password-protected PDFs", "Unlock them first"],
];
