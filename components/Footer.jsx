// components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-200">
      <div className="container mx-auto px-4 py-6">
        
        {/* Top Row - Address and Links */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pb-4 border-b border-gray-300">
          
          {/* Address with Location Icon */}
          <div className="flex items-center gap-2 text-gray-700">
            <svg 
              className="w-5 h-5 shrink-0" 
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path 
                fillRule="evenodd" 
                d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" 
                clipRule="evenodd" 
              />
            </svg>
            <span className="text-sm md:text-base">
              Kuril, Vatara, Dhaka-1229, Bangladesh
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-4 md:gap-6">
            <a 
              href="#privacy" 
              className="text-sm md:text-base text-gray-700 hover:text-gray-900 transition-colors"
            >
              Privacy Policy
            </a>
            <a 
              href="#terms" 
              className="text-sm md:text-base text-gray-700 hover:text-gray-900 transition-colors"
            >
              Terms & Conditions
            </a>
          </div>
        </div>

        {/* Bottom Row - Copyright */}
        <div className="pt-4 text-center">
          <p className="text-sm md:text-base text-gray-600">
            © 2026 All Rights Reserved Designed by{' '}
            <a 
              href="https://funnelliner.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-semibold text-gray-800 hover:text-yellow-600 transition-colors"
            >
              Funnel Liner
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
