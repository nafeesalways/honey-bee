// components/HeroSection.jsx
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/bg_honey.png"
          alt="Background"
          fill
          className="object-cover object-center"
          priority
        />
      </div>

      {/* Static bees - positioned exactly as in screenshot */}
      {/* Top right bee */}
      <div className="absolute top-12 right-32 z-20">
        <Image 
          src="/images/bee2.svg" 
          alt="Bee" 
          width={60} 
          height={60}
          className="object-contain"
        />
      </div>

      {/* Middle right bee */}
      <div className="absolute top-36 right-20 z-20">
        <Image 
          src="/images/bee3.svg" 
          alt="Bee" 
          width={65} 
          height={65}
          className="object-contain"
        />
      </div>

      {/* Main content container */}
      <div className="relative z-10 h-full">
        <div className="container mx-auto px-4 h-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
            
            {/* Left side - Text content */}
            <div className="flex flex-col justify-start pt-16 space-y-3 text-white">
              {/* Logo/Brand */}
              <div className="flex items-center gap-3">
                <Image 
                  src="/images/logo.svg" 
                  alt="Honey Logo" 
                  width={45} 
                  height={45}
                  className="object-contain"
                />
                <h1 className="text-2xl md:text-3xl font-bold text-yellow-400 tracking-wider">
                  HONEY
                </h1>
              </div>

              {/* Main headline in Bengali */}
              <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight text-yellow-300 pt-2">
                পুষ্টিগুণ বৃদ্ধি মধুময় বাদাম
              </h2>

              {/* Subheadline */}
              <div className="space-y-1">
                <p className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-semibold">
                  সেবনে অসংখ্য রোগবালাই
                </p>
                <p className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-semibold">
                  থেকে পরিত্রাণ পাওয়া যায়
                </p>
              </div>

              {/* Pricing */}
              <div className="space-y-1 pt-3">
                <p className="text-base md:text-lg line-through text-gray-300">
                  মূল্যঃ মূল্য: ১০৫০ টাকা
                </p>
                <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-red-500">
                  মূল্যঃ ১০০০ টাকা
                </p>
              </div>

              {/* CTA Button */}
              <div className="pt-2">
                <button className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-3 px-6 md:py-4 md:px-8 rounded-full flex items-center gap-3 transform transition hover:scale-105 shadow-2xl">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-5 w-5 md:h-6 md:w-6" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" 
                    />
                  </svg>
                  <span className="text-base md:text-lg lg:text-xl">অর্ডার করুন</span>
                </button>
              </div>
            </div>

            {/* Right side - Product image */}
            <div className="relative flex items-center justify-center lg:justify-end">
              <div className="relative w-full h-full max-w-2xl">
                <Image
                  src="/images/honeyFeature.png" 
                  alt="100% Organic Honey Product"
                  fill
                  className="object-contain object-center lg:object-right"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
