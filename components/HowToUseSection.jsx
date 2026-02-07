// components/HowToUseSection.jsx
'use client';

import Image from 'next/image';

const benefits = [
  {
    id: 1,
    text: "মধু জালো শক্তি সৃদনকারী খাদ্য। মধু নেহে তাপ ও শক্তি জুগিয়ে শরীরকে সতেজ রাখে।"
  },
  {
    id: 2,
    text: "মধুতে যে শর্করা থাকে তা সহজেই হজম হয়।"
  },
  {
    id: 3,
    text: "হৃদপিন রোধে এবং ফুসফুসের যাবতীয় রোগ ও শ্বাসকষ্ট নিরাময়ে সহায়তাকারী।"
  },
  {
    id: 4,
    text: "মধু অসীলার আলো গুণ্য। রাতে শোয়ার আগে এক গ্লাস পানির সাথে দুই চা চামচ মধু মিশিয়ে খেলে আটি সতলা মুখ কাজ করে।"
  },
  {
    id: 5,
    text: "যৌবনের রূপচর্চার ক্ষেত্রে মাস্ক হিসাবে মধুর ব্যবহার বেশ জনপ্রিয়। মুখের ত্বকের মসৃণতা বৃদ্ধির জন্যই মধু ব্যবহত হয়।"
  }
];

export default function HowToUseSection() {
  return (
    <>
      <style jsx>{`
        @keyframes fly-diagonal {
          0% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 1;
          }
          50% {
            transform: translate(-100px, -150px) rotate(-15deg) scale(1.1);
            opacity: 0.8;
          }
          100% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 1;
          }
        }

        .bee-animated {
          animation: fly-diagonal 3s ease-in-out infinite;
        }
      `}</style>

      <section className="relative py-16 md:py-20 bg-linear-to-b from-white to-gray-50 overflow-hidden">
        
        {/* Animated Bee - Top Right */}
        <div className="absolute top-16 right-16 z-20 bee-animated">
          <Image
            src="/images/bee2.svg"
            alt="Flying Bee"
            width={60}
            height={60}
            className="object-contain"
          />
        </div>

        {/* Static Bee - Bottom Left */}
        <div className="absolute bottom-20 left-10 z-20">
          <Image
            src="/images/bee3.svg"
            alt="Bee"
            width={80}
            height={80}
            className="object-contain"
          />
        </div>

        {/* Static Bee - Bottom Right */}
        <div className="absolute bottom-24 right-10 z-20">
          <Image
            src="/images/bee2.svg"
            alt="Bee"
            width={70}
            height={70}
            className="object-contain"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          
          {/* Section Title */}
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 leading-tight">
              প্রতিদিন দুই চামচ মধুময় বাদাম আপনার
            </h2>
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">
              উপকার করবে
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            
            {/* Left Side - Honey Image */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md">
                <Image
                  src="/images/honeyFeature.png"
                  alt="Honey with honeycomb"
                  width={500}
                  height={500}
                  className="object-contain drop-shadow-2xl"
                />
              </div>
            </div>

            {/* Right Side - Benefits List */}
            <div className="space-y-4">
              {benefits.map((benefit) => (
                <div 
                  key={benefit.id}
                  className="flex items-start gap-3"
                >
                  {/* Yellow Circle Bullet */}
                  <div className="shrink-0 mt-1">
                    <div className="w-6 h-6 rounded-full bg-yellow-500 flex items-center justify-center shadow-md">
                      <div className="w-3 h-3 rounded-full bg-yellow-300"></div>
                    </div>
                  </div>
                  
                  {/* Benefit Text */}
                  <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                    {benefit.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Order Button and Price */}
          <div className="text-center mt-12 space-y-4">
            <button className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-4 px-10 rounded-full text-lg md:text-xl shadow-2xl transform transition hover:scale-105">
              অর্ডার করতে এখানে ক্লিক করুন
            </button>
            
            <div className="space-y-2">
              <p className="text-3xl md:text-4xl lg:text-5xl font-bold text-red-600">
                মূল্য- ১০০০ টাকা
              </p>
              <p className="text-lg md:text-xl text-gray-700">
                সারা দেশে ফ্রি হোম ডেলিভারি
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
