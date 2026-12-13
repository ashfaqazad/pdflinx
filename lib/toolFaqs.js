// FAQs shown on the main tool pages and used for their FAQPage JSON-LD.
// Every answer must match what the code actually does; update both together.
import { PROCESSING_COPY } from "@/lib/processingCopy";

const PRIVATE = PROCESSING_COPY.local.answer;

export const TOOL_FAQS = {
  "compress-pdf": [
    { q: "Is this free compress PDF tool really free?", a: "Yes. There is no charge, no account and no watermark." },
    { q: "How do I reduce PDF size?", a: "To simplify a PDF into a lighter file, add it, choose a compression level (high quality, recommended or maximum), press Compress and download the result. If it is still too large, run the original again at a stronger level." },
    { q: "Can I set an exact PDF document size, such as 100KB?", a: "No. The tool does not aim for an exact size. How small the file gets depends on what is inside it, so check the result after downloading." },
    { q: "Why did my file barely shrink?", a: "This PDF optimizer mainly re-encodes the images inside your file and tidies its structure. PDFs that are mostly text are already small, so there is little left to remove. You never get a file bigger than the original." },
    { q: "Does it resize PDF pages or change my text?", a: "Neither. It reduces the file size, not the page dimensions. Text and vector graphics stay as they are, while images may lose some detail at stronger levels." },
    { q: "Are my files private when I compress them?", a: PRIVATE },
  ],

  "excel-pdf": [
    { q: "How do I convert Excel to PDF?", a: "Add your .xlsx or .xls file, press Convert and download the PDF. You do not need Microsoft Excel installed." },
    { q: "Are all sheets in the workbook converted?", a: "Yes. Every sheet that contains data is added, each starting on a new page." },
    { q: "Are charts, images and cell colours kept?", a: "No. The converter writes your cell values into clean bordered tables. Charts, images, colours and other styling are not carried over." },
    { q: "What happens to wide spreadsheets?", a: "Sheets with many columns are laid out in landscape with smaller text, and very wide sheets can continue across more than one page." },
    { q: "Can I convert several Excel files at once?", a: "Yes. Add multiple files and they are downloaded together as a ZIP." },
    { q: "Is my spreadsheet uploaded anywhere?", a: PRIVATE },
  ],

  "pdf-to-word": [
    { q: "Is PDF to Word free to use?", a: "Yes. You can convert without paying, signing up or getting a watermark." },
    { q: "How do I download the Word file?", a: "After conversion, press the download button to save the DOCX. If you converted several PDFs, you download them together as a ZIP." },
    { q: "Will the layout look exactly like my PDF?", a: "Not exactly. The converter rebuilds text, paragraphs and simple table rows. Images and complex layouts are not reproduced, so review the document before using it." },
    { q: "Can I convert a scanned PDF?", a: "Yes, turn on the OCR option so the text in the page images can be read. Accuracy depends on how clear the scan is." },
    { q: "What if my PDF is password protected?", a: "Unlock it first with the Unlock PDF tool, using the password you know, then convert it." },
    { q: "Is my PDF uploaded to a server?", a: PRIVATE },
  ],

  "word-to-pdf": [
    { q: "How do I convert DOCX to PDF?", a: "Add your .docx file, press Convert and download the PDF. Microsoft Word is not needed." },
    { q: "Can I convert old .doc files?", a: "No. Only .docx is supported. Open the old file in Word or another editor, save it as .docx and try again." },
    { q: "Can I select or search the text in the PDF?", a: "No. This converter captures each page as an image to keep the look of the document, so the text in the PDF is not selectable. Use OCR PDF if you need searchable text." },
    { q: "Will the formatting be the same?", a: "It is usually close, but unusual fonts, text boxes or complex layouts can shift. Check the PDF before sending it." },
    { q: "Can I convert more than one document?", a: "Yes. Add several DOCX files and download the PDFs as a ZIP." },
    { q: "Does my document leave my device?", a: PRIVATE },
  ],

  "split-pdf": [
    { q: "What does this PDF splitter do?", a: "It separates one PDF into smaller files, either by page ranges you choose or page by page." },
    { q: "How do I split only certain pages?", a: "Add your PDF, enter or select the page range you need and download the new file." },
    { q: "How are multiple files downloaded?", a: "When splitting produces more than one PDF, they are packed into a ZIP." },
    { q: "Does splitting reduce quality?", a: "No. Pages are copied into new PDFs without being re-rendered." },
    { q: "Is there a watermark or signup?", a: "No. The PDF splitter is free, needs no account and adds no watermark." },
    { q: "Are my pages uploaded anywhere?", a: PRIVATE },
  ],

  "ppt-to-pdf": [
    { q: "How do I convert PPT to PDF?", a: "Add your presentation, press Convert and download the PDF when it is ready." },
    { q: "Does it work with PPTX files?", a: "Yes, both .ppt and .pptx presentations are accepted." },
    { q: "What happens to animations and transitions?", a: "A PDF is a static document, so animations and transitions are not included." },
    { q: "Will my fonts look the same?", a: "Fonts that are not available to the converter may be replaced, which can move text. Check the slides in the PDF before sharing." },
    { q: "Do I need an account?", a: "No signup is required and the tool is free." },
    { q: "Is my presentation uploaded?", a: PROCESSING_COPY.server.answer },
  ],

  "sign-pdf": [
    { q: "How do I sign PDF documents online?", a: "Open your PDF, draw, type or upload your signature, place it on the page and download the signed file." },
    { q: "Can I use a photo of my handwritten signature?", a: "Yes. Upload an image of your signature and position it on the page." },
    { q: "Is this a certificate-based digital signature?", a: "No. It places a visual signature on the page. If you need a legally certified, certificate-based signature, use a trust service provider." },
    { q: "Can I sign on a phone?", a: "Yes. You can draw your signature with your finger in a mobile browser." },
    { q: "Is it free and without watermarks?", a: "Yes. There is no charge, no account and no watermark." },
    { q: "Is my signature sent to a server?", a: PRIVATE },
  ],

  "pdf-to-jpg": [
    { q: "How do I convert a PDF to JPG for free?", a: "Click Choose File, select your PDF, then click Convert to JPG. A one-page PDF downloads as a single JPG, and a longer PDF downloads as a ZIP with one JPG per page. There is nothing to install, no account to create and no charge." },
    { q: "Is this PDF to JPG converter free?", a: "Yes. It is free, with no signup and no watermark on your images. There is no daily conversion limit either. Because the work happens in your browser, the practical limit is your device: very large PDFs take longer and may run out of memory on older phones." },
    { q: "Does every page become its own image?", a: "Yes. Each page is saved as a separate JPG, numbered in page order. The converter processes the whole document, so if you only need a few pages, extract or split them first and then convert that smaller PDF. A single-page PDF gives you one JPG directly." },
    { q: "What resolution are the JPG images?", a: "Pages are rendered at 144 DPI and saved at 92% JPEG quality, so an A4 page is about 1190 by 1684 pixels. There is no setting to change this, and the tool does not export 300 DPI. Very large pages are scaled down to 16 megapixels." },
    { q: "Can I convert multiple PDFs to JPG at once?", a: "Yes. Select several PDFs together in the file picker and click Convert to JPG. You get one ZIP file with a separate numbered folder for each PDF and one JPG per page inside. Big batches take longer because your device converts the files one after another." },
    { q: "Is my PDF uploaded to a server?", a: "No. Your PDF is read and rendered inside your own browser, so the file and the JPG images stay on your device. The page itself still loads scripts and visit analytics like most websites, but none of those requests contain your document or your converted pictures." },
    { q: "Should I use JPG or PNG?", a: "Use JPG for photos, scans and anything you plan to email or share, because the files are usually smaller. Use PNG for diagrams, line art or images you will edit again, since PNG is lossless. Our PDF to PNG converter works the same way if you need it." },
    { q: "Can I extract the photos embedded inside a PDF?", a: "No. The tool turns whole pages into images, including text, pictures and layout together. It does not pull out individual embedded photos at their original size. If you only need one picture, convert the page to JPG and then crop the image with any photo editor." },
  ],

  "unlock-pdf": [
    { q: "How to remove password from PDF files?", a: "Add the PDF, type its password, press Unlock and download the copy without the password." },
    { q: "Do I need to know the password?", a: "If the PDF needs a password to open, yes. This tool does not guess or crack unknown passwords." },
    { q: "Can it remove printing or copying restrictions?", a: "For files that open without a password but restrict actions, the restrictions can usually be removed. Only do this with documents you are allowed to change." },
    { q: "Will the content change?", a: "No. The pages stay the same; the encryption is removed." },
    { q: "Can I add a new password afterwards?", a: "Yes, use the Protect PDF tool on the unlocked file." },
    { q: "Is my password sent to you?", a: "No. " + PRIVATE },
  ],

  "rotate-pdf": [
    { q: "How do I rotate PDF pages?", a: "Add your PDF, turn the pages you want by 90, 180 or 270 degrees and download the result." },
    { q: "Can I rotate just one page?", a: "Yes. You can rotate single pages or the whole document." },
    { q: "Is the rotation saved permanently?", a: "Yes. The downloaded PDF keeps the new orientation when you open it again." },
    { q: "Does rotating affect quality?", a: "No. Only the page orientation changes." },
    { q: "Is it free?", a: "Yes, with no signup and no watermark." },
    { q: "Is my file uploaded?", a: PRIVATE },
  ],

  "crop-pdf": [
    { q: "How do I crop PDF pages?", a: "Add your PDF, set the area you want to keep, apply it and download the cropped file." },
    { q: "Can I use one crop for every page?", a: "Yes. The same crop area can be applied to all pages." },
    { q: "Is cropped content deleted from the file?", a: "Not necessarily. Cropping changes the visible page area, and hidden content may still be in the file. Use Redact PDF to remove sensitive information." },
    { q: "Will cropping make the file smaller?", a: "Usually not by much, because the hidden parts of the page are kept." },
    { q: "Do I need to sign up?", a: "No. The tool is free and adds no watermark." },
    { q: "Is my PDF uploaded?", a: PRIVATE },
  ],

  "text-to-pdf": [
    { q: "How do I convert TXT to PDF?", a: "Type or paste your text, or add a .txt file, then press the convert button and download the PDF." },
    { q: "Does long text run onto more pages?", a: "Yes. Text that does not fit on one page continues on the next." },
    { q: "Is formatting such as bold kept?", a: "Plain text files carry no formatting, so the PDF contains plain text." },
    { q: "Can I use it on a phone?", a: "Yes, it works in mobile browsers on iPhone and Android." },
    { q: "Is it free to use?", a: "Yes, with no account and no watermark." },
    { q: "Is my text uploaded?", a: PRIVATE },
  ],

  "image-to-pdf": [
    { q: "How do I convert PNG to PDF?", a: "Add your PNG images, arrange their order, press Convert and download the PDF." },
    { q: "Which image formats are supported?", a: "JPG, PNG and WebP." },
    { q: "Can I put several images into one PDF?", a: "Yes. Add multiple images and they are combined into one document." },
    { q: "Are large images resized?", a: "Very large images may be scaled down so your browser can process them." },
    { q: "Is it free and without a watermark?", a: "Yes. No signup is needed either." },
    { q: "Are my photos uploaded?", a: PRIVATE },
  ],
};
