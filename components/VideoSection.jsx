// components/VideoSection.jsx
'use client';

import Image from 'next/image';

export default function VideoSection() {
  return (
    <>
      <style jsx>{`
        @keyframes float-up-down {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-30px);
          }
        }

        .animate-float {
          animation: float-up-down 3s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-up-down 3s ease-in-out infinite 1.5s;
        }
      `}</style>

      <section className="relative py-16 md:py-20 bg-linear-to-b from-gray-50 to-white overflow-hidden">
        
        {/* Animated honeycomb - Left side */}
        <div className="absolute left-0 top-1/4 w-24 md:w-32 lg:w-40 animate-float">
          <Image
            src="/images/honeyFeature.png"
            alt="Honeycomb"
            width={160}
            height={200}
            className="object-contain"
          />
        </div>

        {/* Animated honeycomb - Right side */}
        <div className="absolute right-0 top-1/3 w-24 md:w-32 lg:w-40 animate-float-delayed">
          <Image
            src="/images/honeyFeature.png"
            alt="Honeycomb"
            width={160}
            height={200}
            className="object-contain"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          
          {/* Order Button */}
          <div className="text-center mb-8">
            <button className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-4 px-10 rounded-full text-lg md:text-xl shadow-2xl transform transition hover:scale-105">
              অর্ডার করতে এখানে ক্লিক করুন
            </button>
          </div>

          {/* Description Text */}
          <div className="text-center mb-10 max-w-4xl mx-auto">
            <p className="text-lg md:text-xl lg:text-2xl text-gray-800 leading-relaxed">
              আর নয় দুশ্চিন্তা, আপনার জন্য মধুময় বানামই যথেষ্ট! ১০০% <span className="font-bold text-yellow-600">কার্যকরী</span> ও পরীক্ষিত প্রডাক্ট!
            </p>
          </div>

          {/* YouTube Video Embed */}
          <div className="max-w-5xl mx-auto">
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/B5HE89TG_Co?si=HHYnkK9IyBq_TnZ9"
                title="Product Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
