"use client";
import { TOOL_FAQS } from "@/lib/toolFaqs";
import Script from "next/script";
import { useState } from "react";
import RelatedToolsSection from "@/components/RelatedTools";
import { useProgressBar } from "@/hooks/useProgressBar";
import { excelFilesToPdf } from "@/lib/clientPdfTools2";
import { useToolFlow } from "@/hooks/useToolFlow";
import ToolPageLayout from "@/components/ToolFlow/ToolPageLayout";

import {
  FileText,
  FileSpreadsheet,
  FileImage,
  Image as ImageIcon,
  Minimize2,
  GitMerge,
  Shield,
  Scan
} from "lucide-react";

// ── Config ───────────────────────────────────────────
// const DONE_LINKS = [
//   { label: "Merge PDF", href: "/merge-pdf", icon: <GitMerge className="h-4 w-4 text-purple-500" /> },
//   { label: "Compress PDF", href: "/compress-pdf", icon: <Minimize2 className="h-4 w-4 text-green-500" /> },
//   { label: "Word to PDF", href: "/word-to-pdf", icon: <FileText className="h-4 w-4 text-blue-500" /> },
//   { label: "PDF to Excel", href: "/pdf-to-excel", icon: <Table className="h-4 w-4 text-emerald-500" /> },
//   { label: "Protect PDF", href: "/protect-pdf", icon: <Lock className="h-4 w-4 text-red-500" /> },
// ];

const DONE_LINKS = [
  { label: "PDF to Excel", href: "/pdf-to-excel", icon: <FileSpreadsheet className="h-4 w-4 text-emerald-500" /> },
  { label: "Word to PDF", href: "/word-to-pdf", icon: <FileText className="h-4 w-4 text-blue-500" /> },
  // { label: "PPT to PDF",     href: "/ppt-to-pdf",     icon: <Presentation    className="h-4 w-4 text-orange-500"  /> },
  { label: "PPT to PDF", href: "/ppt-to-pdf", icon: <FileImage className="h-4 w-4 text-orange-500" /> },
  { label: "Image to PDF", href: "/image-to-pdf", icon: <ImageIcon className="h-4 w-4 text-pink-500" /> },
  { label: "Compress PDF", href: "/compress-pdf", icon: <Minimize2 className="h-4 w-4 text-green-500" /> },
  { label: "Merge PDF", href: "/merge-pdf", icon: <GitMerge className="h-4 w-4 text-purple-500" /> },
  { label: "Protect PDF", href: "/protect-pdf", icon: <Shield className="h-4 w-4 text-red-500" /> },
  { label: "OCR PDF", href: "/ocr-pdf", icon: <Scan className="h-4 w-4 text-violet-500" /> },
];


const SIDEBAR_NOTICE = (
  <>
    <p className="text-sm font-semibold text-emerald-800">
      ℹ️ XLS & XLSX Supported
    </p>
    <ul className="mt-3 list-disc space-y-2 pl-4 text-xs text-slate-600">
      <li>Both XLS and XLSX files work</li>
      <li>Single file → PDF directly</li>
      <li>Multiple files → ZIP with all PDFs</li>
    </ul>
  </>
);

const SIDEBAR_FEATURES = [
  "✓ No account",
  "✓ No watermark",
  "✓ Processed in your browser",
  "✓ 100% free",
  "✓ Batch conversion",
  "✓ Works on all devices",
];

const OPTIONS_SLOT = (
  <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
    <p className="font-semibold text-slate-800">📊 About this conversion</p>
    <ul className="space-y-1.5 text-xs text-slate-600">
      <li>✓ XLS & XLSX both supported</li>
      <li>✓ Every sheet with data included</li>
      <li>✓ Single file → PDF directly</li>
      <li>✓ Multiple files → ZIP download</li>
      <li>✓ Clean PDF output</li>
    </ul>
  </div>
);

// ───────────────────────────────────────────

export default function ExcelToPdf({ seo }) {
  const flow = useToolFlow();
  const { progress, startProgress, completeProgress, cancelProgress } =
    useProgressBar();

  const [downloadUrl, setDownloadUrl] = useState(null);
  const [downloadName, setDownloadName] = useState("converted.pdf");

  const handleRemoveFile = (index) => {
    const updated = flow.files.filter((_, i) => i !== index);
    if (updated.length === 0) flow.reset();
    else flow.selectFiles(updated);
  };

  const getDownloadName = () => {
    if (flow.files.length === 1) {
      return flow.files[0]?.name
        ? flow.files[0].name.replace(/\.(xlsx|xls)$/i, ".pdf")
        : "converted.pdf";
    }

    return "pdflinx-excel-pdf.zip";
  };

  // ── DOWNLOAD HANDLER ─────────────────────
  const handleDownload = async () => {
    if (!downloadUrl) return;

    try {
      const res = await fetch(downloadUrl);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = downloadName || getDownloadName();
      document.body.appendChild(a);
      a.click();
      a.remove();

      URL.revokeObjectURL(url);
    } catch (err) {
      alert("Download failed");
    }
  };

  // ── API LOGIC ────────────────────────────
  const handleConvert = async () => {
    if (!flow.files.length) {
      return alert("Please select an Excel file first!");
    }

    flow.startProcessing();
    startProgress();

    setDownloadUrl(null);

    try {
      // Runs fully in the browser — no server upload
      const { blob, filename } = await excelFilesToPdf(flow.files);
      setDownloadUrl(URL.createObjectURL(blob));
      setDownloadName(filename);

      completeProgress();
      flow.finishSuccess();
    } catch (err) {
      cancelProgress();
      flow.handleError(err.message || "Something went wrong, please try again.");
    }
  };

  return (
    <>

      {/* ==================== SEO SCHEMAS ==================== */}



      <ToolPageLayout
        title={seo?.h1 || "Excel to PDF Converter (Free & Online)"}
        tagline="No Signup · No Watermark · Instant Download"
        accept=".xlsx,.xls"
        multiple={true}
        convertLabel="Convert to PDF"
        flow={flow}
        progress={progress}
        onRemoveFile={handleRemoveFile}
        onConvert={handleConvert}
        onDownload={handleDownload}
        doneLinks={DONE_LINKS}
        sidebarLinks={DONE_LINKS}
        optionsTitle="Conversion options"
        showOutputFormat={false}
        showPreserveLayout={false}
        optionsSlot={OPTIONS_SLOT}
        optionSectionLabel=""
        processingTitle="Converting Excel to PDF"
        processingDescription="Please wait while we convert your spreadsheet into a PDF."
        processingStages={[
          "Uploading file",
          "Processing spreadsheet",
          "Generating PDF",
        ]}
        doneTitle="Your PDF is ready"
        doneDescription={
          flow.files.length > 1
            ? "Your Excel files have been converted successfully."
            : "Your Excel file has been converted to PDF successfully."
        }
        doneFileName={downloadName}
        downloadLabel={flow.files.length > 1 ? "Download ZIP" : "Download PDF"}
        resetLabel="Convert another file"
        sidebarTitle="Excel to PDF"
        sidebarIcon={<FileSpreadsheet className="h-5 w-5 text-emerald-500" />}
        sidebarDescription="Convert Excel spreadsheets to PDF instantly — XLS and XLSX supported."
        sidebarNotice={SIDEBAR_NOTICE}
        sidebarFeatures={SIDEBAR_FEATURES}

        // ============================================================
        // EXCEL TO PDF — uploadLanding content
        // PdfToWord.jsx pattern ke mutabiq — as-is paste karo
        // ============================================================

        uploadLanding={{
          content: {
            relatedTools: DONE_LINKS,
            eyebrow: "EXCEL TO PDF CONVERTER",

            breadcrumbCurrent: "Excel to PDF Converter",

            heroBadge: "✦ 100% Free · No Signup · No Watermark",

            // heroTitle: (
            //   <>
            //     Excel to PDF Converter —{" "}
            //     <em className="font-bold text-[#e8420a] sm:italic">
            //       Free, Online, Layout Preserved
            //     </em>
            //   </>
            // ),

            // heroDescription:
            //   "Convert Excel spreadsheets to PDF online for free. All sheets, tables, charts, and formatting preserved — no signup, no watermark, no software needed. Works on any device.",

            // pills: [
            //   "No watermark",
            //   "All sheets converted",
            //   "Works on any device",
            //   "Instant conversion",
            // ],

            heroTitle: (
              <>
                Excel to PDF Converter —{" "}
                <em className="font-bold text-[#e8420a] sm:italic">
                  XLS & XLSX to PDF Free Online
                </em>
              </>
            ),
            heroDescription:
              "Convert Excel to PDF free: XLS and XLSX cell data becomes clean PDF tables in your browser. No Excel installation needed. Charts, images and cell styling are not included.",
            pills: ["XLS & XLSX supported", "Clean tables", "No software needed", "No watermark"],


            uploadTitle: "Drop your Excel file here",
            uploadSubtitle: "or click to browse — .xls and .xlsx files supported",

            trustPills: ["100% Free", "No Sign Up", "No Watermark"],

            noticeTitle: "Excel to PDF Conversion",
            noticeItems: [
              "Supports .xls and .xlsx formats",
              "All sheets included in output",
              "Cell data shown as tables",
            ],

            rating: "4.9/5",
            ratingText: "Trusted by 50,000+ users monthly",

            pdfTypeSection: {
              enabled: false,
            },

            howToEyebrow: "How It Works",
            howToTitle: "How to Convert Excel to PDF — 3 Simple Steps",
            howToSubtitle:
              "No learning curve. Upload, convert, download — done in under 30 seconds.",

            howToSteps: [
              {
                n: "1",
                title: "Upload Your Excel File",
                desc: "Select your .xls or .xlsx file from your device. Drag and drop supported on all devices — mobile, tablet, and desktop. No file size tricks, no compression.",
                color: "bg-blue-600",
              },
              {
                n: "2",
                title: "Choose Options & Convert",
                desc: "Click Convert. Every sheet with data is turned into a table in the PDF. Charts, images and cell styling are not included.",
                color: "bg-purple-600",
              },
              {
                n: "3",
                title: "Download Your PDF",
                desc: "Your converted PDF is ready in seconds. Download it instantly — clean, properly formatted, and ready to share or submit without any watermark.",
                color: "bg-emerald-600",
              },
            ],

            whyTitle: "Why PDFLinx is the Best Free Excel to PDF Converter Online",

            seoBadge: "Excel to PDF Guide",
            seoTitle: "Complete Guide to Converting Excel to PDF Online",
            seoDescription:
              "Everything you need to know about converting Excel spreadsheets to PDF, free and without a watermark or signup.",

            seoSections: [
  {
    title: "Free Excel to PDF Converter — Convert XLS & XLSX to PDF Online",
    text: (
      <>
        Need to convert an Excel file to PDF? PDFLinx lets you convert Excel to PDF online for free — instantly, with no software installation required. Whether it is a simple spreadsheet, a financial table, or a multi-sheet workbook, PDFLinx converts it to a clean, readable PDF. If you ever need to extract data back into spreadsheets, try our <a href="/pdf-to-excel" className="text-blue-600 hover:underline font-medium">PDF to Excel converter</a>. No signup, no watermark, no hidden limits — works on Windows, Mac, iPhone, and Android.
      </>
    ),
  },
  {
    title: "What is Excel to PDF Conversion?",
    text: (
      <>
        Excel to PDF conversion turns your spreadsheet into a fixed-layout PDF document. Unlike an editable Excel file, a PDF cannot be accidentally modified, looks identical on every device, and is universally accepted for sharing and submission. Converting Excel to PDF is essential when sending financial reports, invoices, or data tables to someone without Excel installed. If you need to make quick text or layout adjustments after converting, check our <a href="/edit-pdf" className="text-blue-600 hover:underline font-medium">online PDF Editor</a>.
      </>
    ),
  },
  {
    title: "How to Convert Excel to PDF Without Losing Formatting",
    text: (
      <>
        The converter writes the values in your cells into bordered tables, one section per sheet. Column widths, merged cells, colours and charts are not reproduced, so check the PDF before sharing it. Wide sheets are laid out in landscape.
      </>
    ),
  },
  {
    title: "Why PDFLinx is the Best Free Excel to PDF Converter — No Watermark, No Limits",
    text: (
      <>
        Most free Excel to PDF converters add watermarks, restrict file sizes, or require account creation. PDFLinx does none of that — completely free, no signup, no watermark, and no daily conversion limit. Unlike iLovePDF free tier and Smallpdf free tier which restrict batch conversions behind paid plans, PDFLinx gives you unlimited conversions at zero cost.
      </>
    ),
  },
  {
    title: "Common Use Cases for Excel to PDF Conversion",
    text: (
      <>
        ✓ <strong>Finance & Accounting:</strong> Share financial reports, balance sheets, and budget summaries as locked PDFs.<br />
        ✓ <strong>Business Professionals:</strong> Send proposals, pricing tables, and project trackers that look polished. You can also <a href="/merge-pdf" className="text-blue-600 hover:underline font-medium">merge multiple PDF files</a> into a single report package.<br />
        ✓ <strong>Students & Researchers:</strong> Submit data analysis assignments and spreadsheets cleanly as PDF.<br />
        ✓ <strong>HR Teams:</strong> Distribute salary structures and attendance records securely.<br />
        ✓ <strong>Freelancers & Agencies:</strong> Send invoices and project cost sheets, then digitally <a href="/sign-pdf" className="text-blue-600 hover:underline font-medium">sign PDF documents online</a>.
      </>
    ),
  },
  {
    title: "Convert Excel to PDF on iPhone, Android, Mac & Windows — No App Needed",
    text: (
      <>
        PDFLinx works entirely in your browser — no download, no installation, no app required. On iPhone or Android, open your browser and upload your Excel file directly from your files app. On Mac or Windows, drag and drop and download the PDF in seconds. Unlike desktop software like Microsoft Excel or Adobe Acrobat, PDFLinx is fully online and free. Whether you need to convert Excel to PDF on mobile or desktop, PDFLinx works seamlessly on every device and operating system.
      </>
    ),
  },
  {
    title: "PDFLinx vs iLovePDF vs Smallpdf — Free Excel to PDF Converter Comparison",
    text: (
      <>
        iLovePDF and Smallpdf limit free Excel to PDF conversions per day and require sign-ups for advanced features. Adobe Acrobat requires an expensive monthly subscription. PDFLinx offers unlimited free conversions with no account and no watermark. Check our comprehensive <a href="/compare/pdflinx-vs-ilovepdf" className="text-blue-600 hover:underline font-medium">PDFLinx vs iLovePDF</a> and <a href="/compare/pdflinx-vs-smallpdf" className="text-blue-600 hover:underline font-medium">PDFLinx vs Smallpdf</a> comparisons for a full breakdown.
      </>
    ),
  },
  {
    title: "Privacy and File Security",
    text: (
      <>
        Your files are processed inside your browser. They are not uploaded to a server and do not leave your device. If your converted PDF contains sensitive financial data, you can lock it with a password using our <a href="/protect-pdf" className="text-blue-600 hover:underline font-medium">Protect PDF tool</a> or explore all options on our <a href="/free-pdf-tools" className="text-blue-600 hover:underline font-medium">free PDF tools directory</a>.
      </>
    ),
  },
  {
    title: "Excel to PDF vs Print to PDF — Why a Proper Converter Gives Better Results",
    text: (
      <>
        If you need the PDF to look exactly like your spreadsheet, including charts and styling, use the Save as PDF option in your spreadsheet program. This converter is for getting the data into a clean, readable PDF quickly.
      </>
    ),
  },
  {
    title: "Best For Professional Document Sharing",
    text: (
      <>
        Use converted PDFs for client deliverables, official submissions, and archiving. The final files are standard PDFs fully compatible with Adobe Acrobat, Chrome, and Preview. If your spreadsheet produces a file that is too large for email attachments, quickly <a href="/compress-pdf" className="text-blue-600 hover:underline font-medium">compress the PDF file size</a> before sending.
      </>
    ),
  },
],
            faqs: TOOL_FAQS["excel-pdf"],

            ctaTitle: (
              <>
                Convert Excel to PDF now —<br />
                free, private, no sign‑up.
              </>
            ),
            ctaDescription:
              "Join thousands who trust PDFLinx for fast, accurate Excel to PDF conversion every day.",
            ctaButton: "Choose Excel File",
          },
        }}


      />

    </>
  );
}

