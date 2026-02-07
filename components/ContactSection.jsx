// components/ContactSection.jsx
import Image from 'next/image';

export default function ContactSection() {
  return (
    <section className="relative w-full py-16 bg-linear-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="relative bg-linear-to-r from-yellow-300 via-yellow-400 to-yellow-300 rounded-3xl shadow-2xl overflow-hidden">
          
          {/* Background honeycomb pattern on left */}
          <div className="absolute left-0 top-0 bottom-0 w-50 opacity-40">
            <Image
              src="/images/honey_layer.svg"  // Changed to .svg
              alt="Honeycomb pattern"
              fill
              className="object-cover"
            />
          </div>

          {/* Background honeycomb pattern on right */}
          <div className="absolute right-0 top-0 bottom-0 w-50 opacity-40">
            <Image
              src="/images/honey_layer.svg"  // Changed to .svg
              alt="Honeycomb pattern"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 p-8 md:p-12">
            
            {/* Left decorative bee */}
            <div className="shrink-0">
              <Image
                src="/images/bee3.svg"  // Changed to .svg
                alt="Bee"
                width={120}
                height={120}
                className="object-contain"
              />
            </div>
            
            {/* Center text content */}
            <div className="text-center flex-1">
              <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-3">
                যে কোন প্রয়োজনে কল করুন
              </p>
              <a 
                href="tel:01600-324567"
                className="inline-block text-3xl md:text-4xl lg:text-5xl font-bold text-red-600 hover:text-red-700 transition-colors duration-300"
              >
                হটলাইন: 01600-324567
              </a>
            </div>

            {/* Right decorative honeycomb */}
            <div className="hidden lg:block shrink-0">
              <Image
                src="/images/honeyFeature.png"  
                alt="Honey dipper"
                width={120}
                height={120}
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
