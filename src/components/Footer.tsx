import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-black backdrop-blur-sm border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
          {/* Main content - 10 columns */}
          <div className="sm:col-span-10">
            <p className="text-gray-400 text-sm mb-4">
              Time zone: <strong className="text-gray-300">America/Detroit</strong>
            </p>

            <div className="text-gray-400">
              <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm mb-4">
                <li>© 2025 <span className="text-gray-300">ReGroove</span>. All rights reserved</li>
                <li>
                  <Link href="/terms" className="hover:text-gray-300 transition-colors">
                    Terms of Use
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-gray-300 transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/legal" className="hover:text-gray-300 transition-colors">
                    Legal Policies
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-gray-300 transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
              
              <p className="text-xs text-gray-500">
                This application uses the Spotify Web API but is not endorsed, certified or otherwise approved by Spotify.
              </p>
            </div>
          </div>

          {/* Logo - 2 columns */}
          <div className="sm:col-span-2 text-center sm:text-right">
            
            <Image 
              src="/regroove-logo-transparent.png"
              priority
              height={40}
              width={100} 
              alt="ReGroove logo" 
              className="inline-block" 
              style={{ width: '100px', height: 'auto' }}
            />
            
          </div>
        </div>
      </div>
    </footer>
  );
}