// What we tell visitors about where their files go. Keep this in step with the code:
//   local  - the tool runs fully in the browser, nothing is uploaded
//   ai     - the document text is sent to our server and an AI service
//   server - the file itself is uploaded to our conversion server
export const PROCESSING_COPY = {
  local: {
    note: "🔒 Processed in your browser. Your file is not uploaded.",
    featureTitle: "Stays on Your Device",
    featureDesc: "Processed in your browser",
    answer:
      "Your files are processed inside your browser. They are not uploaded to a server and do not leave your device.",
  },
  ai: {
    note: "Your document text is sent to a server for AI processing.",
    featureTitle: "AI Processing",
    featureDesc: "Text is sent to a server",
    answer:
      "The text of your document is read in your browser and then sent to our server and an AI service to produce the result. Avoid using it for confidential documents.",
  },
  server: {
    note: "Your file is uploaded to our server for conversion.",
    featureTitle: "Server Conversion",
    featureDesc: "File is uploaded to convert",
    answer:
      "This tool uploads your file to our conversion server. Avoid using it for confidential documents.",
  },
};
