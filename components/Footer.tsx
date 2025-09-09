'use client';

import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
          <div className="max-w-md">
            <h3 className="font-semibold text-gray-900 mb-2">HexaQuant AI</h3>
            <p className="text-sm text-gray-600">
              Automations & analytics that give your time back.
            </p>
          </div>
          
          <div className="flex items-center space-x-6 text-sm">
            <Link href="/privacy" className="text-gray-600 hover:text-sky-500 transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-gray-600 hover:text-sky-500 transition-colors">
              Terms
            </Link>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-gray-600 hover:text-sky-500 transition-colors"
            >
              Back to top
            </button>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-100">
          <p className="text-sm text-gray-500">
            © {currentYear} HexaQuant AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}