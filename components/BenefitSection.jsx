// components/BenefitsSection.jsx
import Image from 'next/image';

const benefits = [
  {
    id: 1,
    title: "হজমে সহায়তা",
    description: "এতে যে শর্করা থাকে, তা সহজেই হজম হয়। কারণ, এতে যে ডেক্সট্রিন থাকে, তা সরাসরি রক্তে প্রবেশ করে।"
  },
  {
    id: 2,
    title: "শক্তি প্রদায়ী",
    description: "মধু ভালো শক্তি প্রদায়ী খাদ্য। তাপ ও শক্তির ভালো উৎস। মধু দেহে তাপ ও শক্তি জুগিয়ে শরীরকে সুস্থ রাখে।"
  },
  {
    id: 3,
    title: "কোষ্টকাঠিন্য দূর করে",
    description: "মধুতে রয়েছে ভিটামিন বি-কমপ্লেক্স। খাঁটি মধু ভোরবেলা পান করলে এটি ডায়রিয়া ও কোষ্ঠকাঠিন্য দূর করে।"
  },
  {
    id: 4,
    title: "রক্তশূন্যতায়",
    description: "মধু রক্তের হিমোগ্লোবিন গঠনে সহায়তা করে বলে এটি রক্তশূন্যতায় বেশ ফলদায়ক। এতে থাকে খুব বেশি লৌহ ও ম্যাঙ্গানিজ।"
  },
  {
    id: 5,
    title: "মৌন দুর্বলতায়",
    description: "পুরুষদের মধ্যে যাঁদের যৌন দুর্বলতা রয়েছে, তাঁরা যদি প্রতিদিন মধু ও ছোলা মিশিয়ে খান, তাহলে বেশ উপকার পাবেন।"
  },
  {
    id: 6,
    title: "পাকস্থলীর মুক্ততায়",
    description: "মধু পাকস্থলীর কাজকে জোরালো করে এবং হজমের গোলমাল দূর করে। এর ব্যবহার হাইড্রোক্রলিক অ্যাসিড ক্ষরণ কমিয়ে দেয়"
  },
  {
    id: 7,
    title: "পানিশূন্যতায়",
    description: "ডায়রিয়া হলে এক লিটার পানিতে ৫০ মিলিলিটার মধু মিশিয়ে খেলে দেহে পানিশূন্যতা রোধ করা যায়।"
  },
  {
    id: 8,
    title: "দৃষ্টিশক্তি বাড়াতে",
    description: "চোখের জন্য ভালো। গাজরের রসের সঙ্গে মধু মিশিয়ে খেলে দৃষ্টিশক্তি বাড়ে।"
  }
];

export default function BenefitSection() {
  return (
    <section className="relative py-16 md:py-20 overflow-hidden">
      
      {/* Background Image with wavy honey design */}
      <div className="absolute inset-0">
        <Image
          src="/images/yellow_bg.png"
          alt="Yellow honey background"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Wavy honey drips on left side */}
      <div className="absolute left-0 top-0 bottom-0 w-32 md:w-40 lg:w-48 opacity-30">
        <div className="relative h-full">
          <Image
            src="/images/honey_layer.jpg"
            alt="Honey drip"
            fill
            className="object-contain object-left"
          />
        </div>
      </div>

      {/* Wavy honey drips on right side */}
      <div className="absolute right-0 top-0 bottom-0 w-32 md:w-40 lg:w-48 opacity-30">
        <div className="relative h-full">
          <Image
            src="/images/honey_layer.jpg"
            alt="Honey drip"
            fill
            className="object-contain object-right"
          />
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 leading-tight">
            মধুময় বাদাম খাওয়া ফলে যে সকল সমস্যার
          </h2>
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">
            সমাধান করবে
          </h3>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {benefits.map((benefit) => (
            <div 
              key={benefit.id}
              className="bg-white/80 backdrop-blur-sm border-2 border-yellow-600 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Benefit Title */}
              <h4 className="text-lg md:text-xl font-bold text-gray-800 text-center mb-3">
                {benefit.title}
              </h4>
              
              {/* Benefit Description */}
              <p className="text-sm md:text-base text-gray-700 text-center leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
