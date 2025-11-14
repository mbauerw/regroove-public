import Link from 'next/link';

export const metadata = {
  title: 'Legal Policies | ReGroove',
  description: 'Legal policies and documents for ReGroove',
};

export default function LegalPage() {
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
          <h1 className="text-4xl font-bold text-white mb-4">Legal Policies</h1>
          <p className="text-gray-400">
            Learn about ReGroove's legal policies and your rights as a user
          </p>
        </div>

        {/* Policy Cards */}
        <div className="space-y-6">
          {/* Terms of Use Card */}
          <Link 
            href="/terms"
            className="block bg-gray-800/50 backdrop-blur-sm rounded-lg p-8 border border-gray-700 hover:border-gray-600 transition-all hover:shadow-lg hover:shadow-purple-500/10"
          >
            <h2 className="text-2xl font-semibold text-white mb-3">Terms of Use</h2>
            <p className="text-gray-300 mb-4">
              Read our terms and conditions for using ReGroove, including information about user 
              accounts, Spotify integration, prohibited uses, and your responsibilities as a user.
            </p>
            <span className="text-purple-400 hover:text-purple-300 inline-flex items-center">
              Read Terms of Use →
            </span>
          </Link>

          {/* Privacy Policy Card */}
          <Link 
            href="/privacy"
            className="block bg-gray-800/50 backdrop-blur-sm rounded-lg p-8 border border-gray-700 hover:border-gray-600 transition-all hover:shadow-lg hover:shadow-blue-500/10"
          >
            <h2 className="text-2xl font-semibold text-white mb-3">Privacy Policy</h2>
            <p className="text-gray-300 mb-4">
              Learn how we collect, use, and protect your personal information, including details 
              about data sharing, your privacy rights, and our security practices.
            </p>
            <span className="text-blue-400 hover:text-blue-300 inline-flex items-center">
              Read Privacy Policy →
            </span>
          </Link>

          {/* Spotify Disclaimer Card */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-8 border border-gray-700">
            <h2 className="text-2xl font-semibold text-white mb-3">Spotify Integration</h2>
            <p className="text-gray-300 mb-4">
              ReGroove uses the Spotify Web API to provide playlist functionality. By using our 
              Spotify integration features, you agree to{' '}
              <a 
                href="https://www.spotify.com/legal/end-user-agreement/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-green-400 hover:text-green-300"
              >
                Spotify's Terms of Service
              </a>
              {' '}and{' '}
              <a 
                href="https://www.spotify.com/legal/privacy-policy/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-green-400 hover:text-green-300"
              >
                Privacy Policy
              </a>.
            </p>
            <div className="bg-yellow-900/20 border border-yellow-700/50 rounded-md p-4">
              <p className="text-yellow-200 text-sm">
                <strong>Important:</strong> ReGroove is not endorsed, certified, or otherwise 
                approved by Spotify AB.
              </p>
            </div>
          </div>

          {/* Contact Card */}
          <div className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 backdrop-blur-sm rounded-lg p-8 border border-gray-700">
            <h2 className="text-2xl font-semibold text-white mb-3">Questions?</h2>
            <p className="text-gray-300 mb-4">
              If you have any questions about our legal policies or need assistance, please don't 
              hesitate to contact us.
            </p>
            <Link 
              href="/contact"
              className="inline-flex items-center px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Last Updated */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            All policies last updated: November 13, 2025
          </p>
        </div>
      </div>
    </div>
  );
}