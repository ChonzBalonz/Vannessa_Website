export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-amber-50 to-orange-50 py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Bronze Brows & Brazilians
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-6 max-w-3xl mx-auto">
            Luxury Beauty Services
          </p>
          
          {/* Hero Image */}
          <div className="relative max-w-4xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-[16/9] bg-gradient-to-br from-amber-100 to-orange-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-amber-300 to-amber-500 rounded-full flex items-center justify-center">
                    <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-amber-800 font-semibold text-lg">Premium Beauty Services</p>
                  <p className="text-amber-700 text-sm">Image placeholder - you can customize this</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-20 h-20 bg-amber-100 rounded-full opacity-30"></div>
        <div className="absolute top-20 right-20 w-16 h-16 bg-orange-100 rounded-full opacity-40"></div>
        <div className="absolute bottom-10 left-1/4 w-12 h-12 bg-amber-200 rounded-full opacity-25"></div>
      </div>
    </section>
  );
}
