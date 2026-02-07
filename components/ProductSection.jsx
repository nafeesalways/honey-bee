// components/ProductsSection.jsx
import Image from "next/image";

const products = [
  {
    id: 1,

    image: "/images/jar1.png",
  },
  {
    id: 2,

    image: "/images/jar2.png",
  },
  {
    id: 3,

    image: "/images/jar3.png",
  },
  {
    id: 4,

    image: "/images/jar4.png",
  },
];

export default function ProductSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            আমাদের পণ্য সমূহ
          </h2>
          <p className="text-lg md:text-xl text-gray-600">
            ১০০% খাঁটি ও প্রাকৃতিক মধু
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-gray-50 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Product Image Container */}
              <div className="relative h-80 bg-white flex items-center justify-center p-6">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={250}
                  height={300}
                  className="object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
