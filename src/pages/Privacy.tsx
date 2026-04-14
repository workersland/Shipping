export default function Privacy() {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-slate-900 p-8 md:p-16 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
          <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
          <p className="text-slate-500 mb-8 italic">Last updated: April 13, 2026</p>

          <div className="prose dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                At PrimeFreight Logistics Ltd ("we", "our", "us"), we are committed to protecting and respecting your privacy. This policy explains how we collect, use, and protect your personal data when you visit our website or use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">2. Data We Collect</h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                We may collect and process the following data about you:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-400">
                <li>Contact information (name, email, phone number, address)</li>
                <li>Shipment details (origin, destination, cargo type, weight)</li>
                <li>Technical data (IP address, browser type, cookies)</li>
                <li>Communication history between you and our support team</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">3. How We Use Your Data</h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                We use your information to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-400">
                <li>Provide and manage our logistics services</li>
                <li>Process your quotes and shipment requests</li>
                <li>Provide real-time tracking updates</li>
                <li>Improve our website and customer experience</li>
                <li>Comply with legal and regulatory requirements</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">4. Data Security</h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                We implement robust security measures to protect your personal data from unauthorized access, alteration, or disclosure. This includes encryption, secure servers, and regular security audits.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">5. Your Rights</h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Under the GDPR, you have the right to access, rectify, or erase your personal data. You also have the right to object to processing and the right to data portability. To exercise these rights, please contact us at info@primefreightcargos.com.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">6. Cookies</h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Our website uses cookies to distinguish you from other users and provide a better browsing experience. You can manage your cookie preferences through your browser settings.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
