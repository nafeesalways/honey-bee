// components/WhyBuySection.jsx
'use client';

import Image from 'next/image';

const reasons = [
  "ফ্রি হোম ডেলিভারি সুবিধা।",
  "১০০% অরিজিনাল মধু ক্যাশব্যাক গ্যারান্টি",
  "পোড়াই হাতে পেয়ে কোয়ালিটি যাচাই করে পেমেন্ট করার সুবিধা।",
  "আমরা সুমত তরিকায় ব্যবসা করি",
  "ফ্রি হেলথ টিপস ।"
];

export default function WhyBuySection() {
  return (
    <>
      <style jsx>{`
        @keyframes gentle-float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          25% {
            transform: translateY(-15px) rotate(5deg);
          }
          50% {
            transform: translateY(-25px) rotate(0deg);
          }
          75% {
            transform: translateY(-10px) rotate(-5deg);
          }
        }

        .bee-float {
          animation: gentle-float 4s ease-in-out infinite;
        }
      `}</style>

      <section className="relative py-16 md:py-20 overflow-hidden bg-gray-50">
        
        {/* Background Image */}
        <div className="absolute inset-0 opacity-50">
          <Image
            src="/images/white_bg.png"
            alt="White background"
            fill
            className="object-cover"
          />
        </div>

        {/* Honey Dipper - Left Side (Static) */}
        <div className="absolute left-4 md:left-10 top-1/4 z-20 hidden md:block">
          <Image
            src="/images/honeyFeature.png"
            alt="Honey dipper"
            width={120}
            height={140}
            className="object-contain drop-shadow-lg"
          />
        </div>

        {/* Animated Bee - Right Side (Floating up and down) */}
        <div className="absolute right-8 md:right-16 bottom-1/4 z-20 bee-float">
          <Image
            src="/images/bee3.svg"
            alt="Floating Bee"
            width={90}
            height={90}
            className="object-contain drop-shadow-md"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          
          {/* Section Title */}
          <div className="text-center mb-10 max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-8">
              আমাদের থেকে কেন মধুময় বাদাম কিনবেন?
            </h2>

            {/* Benefits List with Custom Styling */}
            <div className="space-y-5 max-w-2xl mx-auto">
              {reasons.map((reason, index) => (
                <div 
                  key={index}
                  className="bg-white/80 backdrop-blur-sm border-l-4 border-yellow-500 p-4 rounded-r-lg shadow-md hover:shadow-lg transition-shadow"
                >
                  <p className="text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed">
                    {reason}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
