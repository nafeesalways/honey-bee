// components/ReviewsSection.jsx
import Image from 'next/image';

const reviews = [
  {
    id: 1,
    avatar: "/images/customer-review1.png",
    rating: 5,
    name: "Virat Kohli",
    review: "অসাধারণ মধু! আমি নিয়মিত এটি ব্যবহার করছি। স্বাস্থ্যের জন্য খুবই উপকারী। ডেলিভারিও সময়মতো পেয়েছি।"
  },
  {
    id: 2,
    avatar: "/images/customer-review3.png",
    rating: 5,
    name: "The Fizz",
    review: "১০০% খাঁটি মধু। স্বাদ এবং গন্ধ দুটোই চমৎকার। পরিবারের সবাই খুব পছন্দ করেছে। ধন্যবাদ।"
  },
  {
    id: 3,
    avatar: "/images/customer-review2.png",
    rating: 4,
    name: "Kane W.",
    review: "খুব ভালো মানের মধু। দাম অনুযায়ী পণ্যটি অনেক ভালো। সবার কাছে সুপারিশ করছি।"
  },
  {
    id: 4,
    avatar: "/images/customer-review1-1.png",
    rating: 5,
    name: "Rishad Hossain",
    review: "দারুণ পণ্য! ক্যাশ অন ডেলিভারি সুবিধা পেয়ে খুবই খুশি। মধুর কোয়ালিটিও খুব ভালো।"
  }
];

export default function ReviewsSection() {
  return (
    <section className="py-16 md:py-20 bg-linear-to-b from-gray-100 to-white">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Section Title */}
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center text-gray-800 mb-12">
          আমাদের কাস্টমার রিভিউ
        </h2>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {reviews.map((review) => (
            <div 
              key={review.id}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="shrink-0">
                  <div className="relative w-20 h-20 md:w-24 md:h-24">
                    <Image
                      src={review.avatar}
                      alt={review.name}
                      fill
                      className="object-cover rounded-full"
                    />
                  </div>
                </div>

                {/* Review Content */}
                <div className="flex-1">
                  {/* Name (placeholder for now) */}
                  <div className="h-6 bg-gray-200 rounded w-32 mb-2"></div>

                  {/* Star Rating */}
                  <div className="flex gap-1 mb-3">
                    {[...Array(review.rating)].map((_, index) => (
                      <svg
                        key={index}
                        className="w-5 h-5 md:w-6 md:h-6 fill-yellow-400"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>

                  {/* Review Text Placeholder */}
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-200 rounded w-full"></div>
                    <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                    <div className="h-3 bg-gray-200 rounded w-full"></div>
                    <div className="h-3 bg-gray-200 rounded w-4/5"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
