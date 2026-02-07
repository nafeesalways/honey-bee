// components/CheckoutSection.jsx
'use client';

import Image from 'next/image';

export default function CheckOutSection() {
  return (
    <>
      <style jsx>{`
        @keyframes gradient-shift {
          0% {
            color: #f59e0b;
          }
          25% {
            color: #dc2626;
          }
          50% {
            color: #ea580c;
          }
          75% {
            color: #f59e0b;
          }
          100% {
            color: #f59e0b;
          }
        }

        .animated-text {
          animation: gradient-shift 3s ease-in-out infinite;
          font-weight: bold;
        }
      `}</style>

      <section className="py-16 md:py-20 bg-linear-to-b from-white to-gray-100">
        <div className="container mx-auto px-4 max-w-7xl">
          
          {/* Animated Title */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl text-center mb-12 animated-text">
            তাই আর দেরি না করে আজই অর্ডার করুন
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Left Side - Billing Details */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
                Billing details
              </h3>

              <form className="space-y-4">
                {/* Name Input */}
                <div>
                  <input
                    type="text"
                    placeholder="আপনার নাম লিখুন *"
                    className="w-full text-gray-400 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  />
                </div>

                {/* Mobile Number Input */}
                <div>
                  <input
                    type="tel"
                    placeholder="আপনার মোবাইল নাম্বার লিখুন *"
                    className="w-full text-gray-400 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  />
                </div>

                {/* Full Address Input */}
                <div>
                  <input
                    type="text"
                    placeholder="আপনার সম্পূর্ণ ঠিকানা লিখুন *"
                    className="w-full text-gray-400 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  />
                </div>

                {/* Payment Section */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <h4 className="text-lg md:text-xl font-bold text-gray-800 mb-4">
                    Payment
                  </h4>
                  
                  <div className="flex items-center gap-3 mb-4">
                    <input
                      type="radio"
                      id="cod"
                      name="payment"
                      defaultChecked
                      className="w-5 h-5 text-yellow-500"
                    />
                    <label htmlFor="cod" className="text-base md:text-lg text-gray-700">
                      ক্যাশ অন ডেলিভারি
                    </label>
                  </div>

                  <button
                    type="button"
                    className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-4 px-6 rounded-lg text-lg transition-colors shadow-lg"
                  >
                    Pay with cash on delivery
                  </button>
                </div>
              </form>
            </div>

            {/* Right Side - Order Summary */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
                Your order
              </h3>

              {/* Product Info */}
              <div className="border-b border-gray-200 pb-4 mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-gray-700">Product</span>
                  <span className="font-semibold text-gray-700">Subtotal</span>
                </div>
                
                <div className="flex items-start gap-4 mt-4">
                  <div className="shrink-0">
                    <Image
                      src="/images/product.svg"
                      alt="Product"
                      width={60}
                      height={60}
                      className="object-contain rounded-lg border border-gray-200"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">
                      Flower Of Story Mens Perfume Set Boss
                    </p>
                  </div>
                  <div className="shrink-0">
                    <p className="font-semibold text-gray-800">৳ 1,690</p>
                  </div>
                </div>
              </div>

              {/* Subtotal */}
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="text-gray-700">Subtotal</span>
                <span className="font-semibold text-gray-800">1,690.00</span>
              </div>

              {/* Shipping */}
              <div className="py-4 border-b border-gray-200">
                <p className="text-gray-700 mb-3">Shipping</p>
                <div className="space-y-2 ml-4">
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      id="inside-dhaka"
                      name="shipping"
                      className="w-4 h-4"
                    />
                    <label htmlFor="inside-dhaka" className="text-sm text-gray-600">
                      Inside Dhaka: ৳ 60.00
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      id="outside-dhaka"
                      name="shipping"
                      defaultChecked
                      className="w-4 h-4"
                    />
                    <label htmlFor="outside-dhaka" className="text-sm text-gray-600">
                      Outside Dhaka: ৳ 100.00
                    </label>
                  </div>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center py-4 mb-6">
                <span className="text-xl font-bold text-gray-800">Total</span>
                <span className="text-xl font-bold text-gray-800">1,690.00</span>
              </div>

              {/* Place Order Button */}
              <button
                type="button"
                className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-4 px-6 rounded-lg text-lg transition-colors shadow-lg flex items-center justify-center gap-2"
              >
                <svg 
                  className="w-6 h-6" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" 
                  />
                </svg>
                Place Order BDT 1,690.00
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
