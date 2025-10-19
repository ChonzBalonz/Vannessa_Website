export default function About() {
  return (
    <section className="relative min-h-screen">
      {/* Hero Section with Fade Effect */}
      <div className="relative pt-20 pb-12 lg:pt-32 lg:pb-20">
        <div className="absolute inset-0 hero-fade-overlay"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 drop-shadow-lg">
              Bronze Brows & Brazilians
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
              About Us
            </p>
          </div>
        </div>
      </div>

      {/* About Section with Minimal Background */}
      <div className="minimal-bg relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="content-fade-bg rounded-2xl shadow-lg p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                About Bronze Brows & Brazilians
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Welcome to Bronze Brows & Brazilians, where luxury meets expertise in the world of beauty. 
                  We specialize in providing premium eyebrow artistry and Brazilian waxing services that 
                  enhance your natural beauty and boost your confidence.
                </p>
                <p>
                  Our skilled technicians are trained in the latest techniques and use only the highest 
                  quality products to ensure you receive exceptional results every time. We believe that 
                  beauty is an art form, and we&apos;re passionate about helping you look and feel your absolute best.
                </p>
                <p>
                  With years of experience in the beauty industry, we&apos;ve perfected our craft to deliver 
                  services that are not only effective but also comfortable and relaxing. Our clean, 
                  professional environment is designed to make your visit a truly luxurious experience.
                </p>
              </div>
              
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gradient mb-2">5+</div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gradient mb-2">1000+</div>
                  <div className="text-gray-600">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gradient mb-2">100%</div>
                  <div className="text-gray-600">Satisfaction</div>
                </div>
              </div>
            </div>

            {/* Image/Visual */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <div className="aspect-[4/3] bg-gradient-to-br from-amber-100 to-orange-200 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-amber-300 to-amber-500 rounded-full flex items-center justify-center">
                      <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-amber-800 font-semibold text-lg">Professional Beauty Services</p>
                  </div>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}