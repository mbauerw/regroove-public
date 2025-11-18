import Link from 'next/link';

export const metadata = {
  title: 'Terms of Use | ReGroove',
  description: 'Terms of Use for ReGroove - Spotify playlist generator',
};

export default function TermsOfUsePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back to Home Link */}
        <Link 
          href="/" 
          className="inline-flex items-center text-gray-400 hover:text-gray-300 transition-colors mb-8"
        >
          ← Back to Home
        </Link>

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Terms of Use</h1>
          <p className="text-gray-400">Last Updated: November 13, 2025</p>
        </div>

        {/* Content */}
        <div className="prose prose-invert prose-gray max-w-none">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-8 border border-gray-700 space-y-8">
            
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">1. Acceptance of Terms</h2>
              <p className="text-gray-300">
                By accessing or using ReGroove (&quot;the Service&quot;), you agree to be bound by these Terms of Use. 
                If you do not agree to these terms, please do not use the Service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">2. Description of Service</h2>
              <p className="text-gray-300 mb-4">ReGroove is a web application that allows users to:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>Generate new songs from Spotify playlists</li>
                <li>Connect their Spotify account to upload playlists directly</li>
                <li>Upload playlists to a public account without Spotify connection</li>
                <li>View and browse publicly created playlists</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">3. Spotify Integration</h2>
              <p className="text-gray-300 mb-4">
                ReGroove uses the Spotify Web API to provide playlist functionality. By using our Spotify 
                integration features, you agree to:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>Spotify&apos;s Terms of Service and Privacy Policy</li>
                <li>Grant ReGroove limited access to your Spotify account data as requested</li>
                <li>Understand that ReGroove is not endorsed, certified, or approved by Spotify</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">4. User Accounts</h2>
              
              <h3 className="text-xl font-semibold text-gray-200 mb-3">4.1 Account Creation</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
                <li>You may use ReGroove with or without connecting a Spotify account</li>
                <li>You are responsible for maintaining the security of your account credentials</li>
                <li>You must provide accurate and complete information</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-200 mb-3">4.2 Account Responsibilities</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>You are responsible for all activities under your account</li>
                <li>You must notify us immediately of any unauthorized use</li>
                <li>You must be at least 13 years old to use the Service</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">5. User Content</h2>
              
              <h3 className="text-xl font-semibold text-gray-200 mb-3">5.1 Public Playlists</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
                <li>Playlists created without a connected Spotify account are public by default</li>
                <li>You retain ownership of any playlists you create</li>
                <li>By making playlists public, you grant ReGroove a license to display and share them</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-200 mb-3">5.2 Content Standards</h3>
              <p className="text-gray-300 mb-2">You agree not to upload or create playlists that:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>Violate any laws or regulations</li>
                <li>Infringe on intellectual property rights</li>
                <li>Contain harmful, offensive, or inappropriate content</li>
                <li>Attempt to manipulate or abuse the Service</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">6. Prohibited Uses</h2>
              <p className="text-gray-300 mb-2">You may not:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>Use the Service for any illegal purpose</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with or disrupt the Service</li>
                <li>Use automated systems to access the Service without permission</li>
                <li>Violate Spotify&apos;s terms of service</li>
                <li>Sell, transfer, or sublicense your access to the Service</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">7. Intellectual Property</h2>
              
              <h3 className="text-xl font-semibold text-gray-200 mb-3">7.1 Service Content</h3>
              <p className="text-gray-300 mb-4">
                ReGroove and its original content, features, and functionality are owned by ReGroove and 
                are protected by copyright, trademark, and other laws.
              </p>

              <h3 className="text-xl font-semibold text-gray-200 mb-3">7.2 Music Content</h3>
              <p className="text-gray-300">
                All music content, including song metadata and artwork, is provided through Spotify and 
                remains the property of respective rights holders.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">8. Disclaimers</h2>
              
              <h3 className="text-xl font-semibold text-gray-200 mb-3">8.1 Service Availability</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
                <li>The Service is provided &quot;as is&quot; without warranties of any kind</li>
                <li>We do not guarantee uninterrupted or error-free service</li>
                <li>We may modify or discontinue features at any time</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-200 mb-3">8.2 Spotify Integration</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>We are not responsible for Spotify service interruptions</li>
                <li>Spotify API changes may affect Service functionality</li>
                <li>Your Spotify account is subject to Spotify&apos;s terms</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">9. Limitation of Liability</h2>
              <p className="text-gray-300 mb-2">
                To the maximum extent permitted by law, ReGroove shall not be liable for:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>Any indirect, incidental, or consequential damages</li>
                <li>Loss of data or profits</li>
                <li>Service interruptions or errors</li>
                <li>Issues arising from Spotify API or third-party services</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">10. Termination</h2>
              <p className="text-gray-300 mb-4">We reserve the right to:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
                <li>Terminate or suspend your account at our discretion</li>
                <li>Remove content that violates these terms</li>
                <li>Modify or discontinue the Service</li>
              </ul>
              <p className="text-gray-300">You may stop using the Service at any time.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">11. Changes to Terms</h2>
              <p className="text-gray-300 mb-4">
                We may update these Terms of Use from time to time. We will notify users of material 
                changes by:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
                <li>Posting the updated terms on the Service</li>
                <li>Updating the &quot;Last Updated&quot; date</li>
              </ul>
              <p className="text-gray-300">
                Continued use of the Service after changes constitutes acceptance of the new terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">12. Governing Law</h2>
              <p className="text-gray-300">
                These Terms shall be governed by the laws of [Your Jurisdiction], without regard to 
                conflict of law provisions.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">13. Contact Us</h2>
              <p className="text-gray-300 mb-2">
                If you have questions about these Terms, please contact us at:
              </p>
              <ul className="list-none text-gray-300 space-y-2 ml-4">
                <li>Email: <a href="mailto:max.bauer.wd@gmail.com" className="text-blue-400 hover:text-blue-300">max.bauer.wd@gmail.com</a></li>
                <li>Website: <Link href="/contact" className="text-blue-400 hover:text-blue-300">Contact Page</Link></li>
              </ul>
            </section>

            <div className="pt-8 border-t border-gray-700">
              <p className="text-sm text-gray-400 italic">
                These Terms of Use were last updated on November 13, 2025.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}