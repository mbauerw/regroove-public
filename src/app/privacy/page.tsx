import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy | ReGroove',
  description: 'Privacy Policy for ReGroove - How we collect and use your data',
};

export default function PrivacyPolicyPage() {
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
          <h1 className="text-4xl font-bold text-white mb-4">Privacy Policy</h1>
          <p className="text-gray-400">Last Updated: November 13, 2025</p>
        </div>

        {/* Content */}
        <div className="prose prose-invert prose-gray max-w-none">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-8 border border-gray-700 space-y-8">
            
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">1. Introduction</h2>
              <p className="text-gray-300">
                ReGroove (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy 
                Policy explains how we collect, use, disclose, and safeguard your information when you 
                use our Service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">2. Information We Collect</h2>
              
              <h3 className="text-xl font-semibold text-gray-200 mb-3">2.1 Information You Provide</h3>
              <p className="text-gray-300 mb-2">
                <strong>Spotify Account Information:</strong> When you connect your Spotify account, we collect:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
                <li>Your Spotify username and user ID</li>
                <li>Profile information (display name, profile picture)</li>
                <li>Email address (if provided by Spotify)</li>
                <li>Playlist data you choose to upload</li>
              </ul>

              <p className="text-gray-300 mb-2">
                <strong>Playlist Information:</strong>
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
                <li>Song titles, artists, and metadata</li>
                <li>Playlist names and descriptions</li>
                <li>Creation and modification dates</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-200 mb-3">2.2 Automatically Collected Information</h3>
              <p className="text-gray-300 mb-2">
                <strong>Usage Data:</strong>
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
                <li>Pages visited and features used</li>
                <li>Time spent on the Service</li>
                <li>Browser type and version</li>
                <li>Device information</li>
                <li>IP address</li>
              </ul>

              <p className="text-gray-300 mb-2">
                <strong>Cookies and Tracking Technologies:</strong>
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
                <li>Session cookies for authentication</li>
                <li>Analytics cookies to understand usage patterns</li>
                <li>Preference cookies to remember your settings</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-200 mb-3">2.3 Third-Party Data</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>Data received from Spotify API in accordance with Spotify&apos;s Privacy Policy</li>
                <li>Authentication tokens for Spotify integration</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">3. How We Use Your Information</h2>
              <p className="text-gray-300 mb-2">We use the collected information to:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>Provide and maintain the Service</li>
                <li>Enable Spotify playlist integration</li>
                <li>Display your public playlists to other users</li>
                <li>Generate song recommendations from playlists</li>
                <li>Improve and personalize your experience</li>
                <li>Communicate with you about the Service</li>
                <li>Monitor and analyze usage patterns</li>
                <li>Detect and prevent technical issues or abuse</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">4. How We Share Your Information</h2>
              
              <h3 className="text-xl font-semibold text-gray-200 mb-3">4.1 Public Information</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
                <li>Playlists uploaded without a connected Spotify account are public by default</li>
                <li>Public playlists can be viewed by all Service users</li>
                <li>Your Spotify display name may be visible on connected playlists</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-200 mb-3">4.2 Third-Party Services</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
                <li><strong>Spotify:</strong> We share necessary authentication data with Spotify to enable integration</li>
                <li><strong>Analytics Providers:</strong> We may use services like Google Analytics to understand usage</li>
                <li><strong>Hosting Providers:</strong> Our Service is hosted on third-party servers</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-200 mb-3">4.3 Legal Requirements</h3>
              <p className="text-gray-300 mb-2">We may disclose your information if required to:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
                <li>Comply with legal obligations</li>
                <li>Protect our rights and property</li>
                <li>Prevent fraud or security issues</li>
                <li>Protect user safety</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-200 mb-3">4.4 Business Transfers</h3>
              <p className="text-gray-300">
                If ReGroove is involved in a merger, acquisition, or sale, your information may be 
                transferred to the new entity.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">5. Data Retention</h2>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>We retain your information as long as your account is active</li>
                <li>You can request deletion of your account and associated data at any time</li>
                <li>Some information may be retained for legal or operational purposes</li>
                <li>Public playlists may remain visible unless explicitly deleted</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">6. Your Privacy Rights</h2>
              <p className="text-gray-300 mb-2">Depending on your location, you may have the right to:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
                <li><strong>Access:</strong> Request a copy of your personal data</li>
                <li><strong>Correction:</strong> Update or correct inaccurate information</li>
                <li><strong>Deletion:</strong> Request deletion of your account and data</li>
                <li><strong>Portability:</strong> Receive your data in a portable format</li>
                <li><strong>Opt-Out:</strong> Decline certain data collection practices</li>
                <li><strong>Withdraw Consent:</strong> Revoke Spotify account connection</li>
              </ul>
              <p className="text-gray-300">
                To exercise these rights, contact us at{' '}
                <a href="mailto:max.bauer.wd@gmail.com" className="text-blue-400 hover:text-blue-300">
                  max.bauer.wd@gmail.com
                </a>
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">7. Data Security</h2>
              <p className="text-gray-300 mb-2">
                We implement reasonable security measures to protect your information, including:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
                <li>Encryption of data in transit (HTTPS)</li>
                <li>Secure storage of authentication tokens</li>
                <li>Regular security assessments</li>
                <li>Access controls and authentication</li>
              </ul>
              <p className="text-gray-300">
                However, no method of transmission over the Internet is 100% secure, and we cannot 
                guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">8. Children&apos;s Privacy</h2>
              <p className="text-gray-300">
                ReGroove is not intended for users under 13 years of age. We do not knowingly collect 
                personal information from children under 13. If you believe we have collected information 
                from a child under 13, please contact us immediately.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">9. Third-Party Links</h2>
              <p className="text-gray-300">
                Our Service may contain links to third-party websites (including Spotify). We are not 
                responsible for the privacy practices of these external sites. Please review their 
                privacy policies.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">10. International Data Transfers</h2>
              <p className="text-gray-300">
                Your information may be transferred to and processed in countries other than your own. 
                By using the Service, you consent to such transfers.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">11. California Privacy Rights (CCPA)</h2>
              <p className="text-gray-300 mb-2">
                If you are a California resident, you have additional rights under the California 
                Consumer Privacy Act:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>Right to know what personal information is collected</li>
                <li>Right to delete personal information</li>
                <li>Right to opt-out of sale of personal information (we do not sell your data)</li>
                <li>Right to non-discrimination for exercising your rights</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">12. European Privacy Rights (GDPR)</h2>
              <p className="text-gray-300 mb-2">
                If you are in the European Economic Area, you have rights under the General Data 
                Protection Regulation:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4">
                <li>Legal basis for processing (consent, legitimate interests)</li>
                <li>Right to data portability</li>
                <li>Right to lodge a complaint with a supervisory authority</li>
                <li>Right to object to processing</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">13. Cookies Policy</h2>
              <p className="text-gray-300 mb-2">We use the following types of cookies:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
                <li><strong>Essential Cookies:</strong> Required for the Service to function</li>
                <li><strong>Analytics Cookies:</strong> Help us understand how you use the Service</li>
                <li><strong>Preference Cookies:</strong> Remember your settings and choices</li>
              </ul>
              <p className="text-gray-300">
                You can control cookies through your browser settings, but disabling certain cookies 
                may affect functionality.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">14. Changes to This Privacy Policy</h2>
              <p className="text-gray-300 mb-4">
                We may update this Privacy Policy from time to time. We will notify you of material 
                changes by:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 ml-4 mb-4">
                <li>Posting the updated policy on this page</li>
                <li>Updating the &quot;Last Updated&quot; date</li>
                <li>Sending an email notification (if applicable)</li>
              </ul>
              <p className="text-gray-300">
                Your continued use of the Service after changes indicates acceptance of the updated policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">15. Contact Us</h2>
              <p className="text-gray-300 mb-2">
                If you have questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="bg-gray-700/30 rounded-md p-4 mt-4">
                <p className="text-gray-300"><strong>Email:</strong> <a href="mailto:max.bauer.wd@gmail.com" className="text-blue-400 hover:text-blue-300">max.bauer.wd@gmail.com</a></p>
                <p className="text-gray-300 mt-2"><strong>Website:</strong> <Link href="https://www.maxbauerw.com" className="text-blue-400 hover:text-blue-300">Contact Page</Link></p>
              </div>
            </section>

            <div className="pt-8 border-t border-gray-700">
              <p className="text-sm text-gray-400 italic">
                This Privacy Policy was last updated on November 13, 2025.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}