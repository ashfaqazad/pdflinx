
export const metadata = {
  title: { absolute: 'Privacy Policy | PDF Linx' },
  description: 'Read how PDF Linx handles your data and files when you use our free PDF tools, including analytics, cookies, advertising and how to contact us.',
  alternates: {
    canonical: 'https://pdflinx.com/privacy-policy',
  },
  openGraph: {
    title: 'Privacy Policy | PDF Linx',
    description: 'Learn how PDF Linx protects your privacy and handles your data.',
    url: 'https://pdflinx.com/privacy-policy',
    siteName: 'PDF Linx',
    type: 'website',
    images: [{ url: '/og/pdflinx-og.png', width: 1200, height: 630, alt: 'PDF Linx — Free Online PDF Tools' }],
  },
};

export default function PrivacyPolicy() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Privacy Policy - PDF Linx',
    description: 'Learn how PDF Linx protects your privacy and handles your data.',
    url: 'https://pdflinx.com/privacy-policy',
    publisher: {
      '@type': 'Organization',
      name: 'PDF Linx',
      url: 'https://pdflinx.com',
    },
  };

  return (
    <>
      {/* JSON-LD Structured Data - safe for server rendering */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <div className="max-w-3xl mx-auto px-6 py-10 text-gray-800 leading-relaxed">
        <h1 className="text-3xl font-bold mb-2 text-center">Privacy Policy</h1>
        <p className="mb-6 text-center text-sm text-gray-500">Last updated: December 24, 2026</p>

        <p className="mb-4">
          Welcome to PDF Linx. Your privacy is very important to us. This Privacy
          Policy explains how we collect, use, and protect your personal
          information when you use our website and services.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">Information We Collect</h2>
        <p className="mb-4">
          We may collect basic information such as browser type, device details,
          and anonymous usage statistics to improve our website. When you use
          our contact form, the name, email address, topic and message you enter are sent to us.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">Your Files</h2>
        <p className="mb-4">
          Most of our tools process your files inside your browser. Those files are not uploaded to a server and do not leave your device.
        </p>
        <p className="mb-4">
          AI Summarize and Chat with PDF read your document in your browser, then send its text (for chat, your question and the matching passages) to our server and to Groq, a third-party AI service, to produce the result.
        </p>
        <p className="mb-4">
          PPT to PDF uploads your presentation to our conversion server. The embeddable compress, merge, split, image to PDF, PDF to JPG and PDF to Word widgets also upload files to a server.
        </p>
        <p className="mb-4">
          Please avoid using the server-based features for confidential documents.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">How We Use Your Information</h2>
        <p className="mb-4">
          The information collected is used to enhance user experience, analyze
          website performance, and improve our services. PDF Linx does not sell,
          rent, or share your personal information with third parties for
          marketing purposes.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">Analytics</h2>
        <p className="mb-4">
          We use Google Analytics to understand how visitors use the site, such as which pages are visited and what kind of device is used. Google Analytics uses cookies, and the data is processed by Google.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">Cookies</h2>
        <p className="mb-4">
          We use cookies, including Google Analytics cookies, to measure and improve website performance and to display relevant
          advertisements through Google AdSense. You can disable cookies in your
          browser settings at any time.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">Google AdSense</h2>
        <p className="mb-4">
          PDF Linx uses Google AdSense, a service for displaying advertisements.
          Google may use cookies or web beacons to show ads based on your visits to
          this and other websites. You can learn more about how Google uses data by visiting{' '}
          <a
            href="https://policies.google.com/technologies/ads"
            className="text-blue-600 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google&apos;s Advertising Policies
          </a>.
        </p>
        <p className="mb-4">
          Third-party vendors, including Google, use cookies to serve ads based on your
          prior visits to this website or other websites. Google&apos;s use of advertising
          cookies enables it and its partners to serve ads to you based on your visits to
          this site and/or other sites on the internet. You can opt out of personalized
          advertising by visiting{' '}
          <a
            href="https://adssettings.google.com"
            className="text-blue-600 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Ads Settings
          </a>. To learn how Google uses information from sites that use its services, see{' '}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            className="text-blue-600 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            How Google uses information from sites or apps that use our services
          </a>.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">Third-Party Links</h2>
        <p className="mb-4">
          Our website may contain links to third-party websites. PDF Linx is not
          responsible for the privacy practices or content of those external
          sites.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">Data Security</h2>
        <p className="mb-4">
          We take reasonable measures to protect your data. However, no method of
          transmission over the internet or electronic storage is 100% secure,
          and we cannot guarantee absolute security.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">Changes to This Policy</h2>
        <p className="mb-4">
          PDF Linx may update this Privacy Policy from time to time. Any changes
          will be posted on this page with an updated revision date.
        </p>

        <h2 className="text-xl font-semibold mt-6 mb-2">Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us
          at: <span className="font-medium">support@pdflinx.com</span>
        </p>
      </div>
    </>
  );
}