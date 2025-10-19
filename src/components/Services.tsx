import ServiceCard from './ServiceCard';

const services = [
  {
    name: "Eyebrow Sculpting",
    price: "$25",
    duration: "30 min",
    description: "Professional eyebrow shaping with your choice of threading or waxing. Includes brow mapping for perfect symmetry.",
    isPopular: false
  },
  {
    name: "Eyebrow Sculpting + Tint",
    price: "$35",
    duration: "45 min",
    description: "Complete eyebrow service with shaping and hybrid stain that lasts 7-10 days on the skin.",
    isPopular: true
  },
  {
    name: "Eyebrow Lamination + Shape",
    price: "$75",
    duration: "70 min",
    description: "Luxury lamination treatment to relax and redirect brow hairs for a thicker, fluffier look with professional shaping.",
    isPopular: false
  },
  {
    name: "Brow Lamination + Shaping + Tint",
    price: "$85",
    duration: "85 min",
    description: "Our premium service combining lamination, shaping, and tinting for the ultimate eyebrow transformation.",
    isPopular: false
  },
  {
    name: "Brazilian Wax",
    price: "$65",
    duration: "45 min",
    description: "Professional Brazilian waxing service in a comfortable, hygienic environment with premium products.",
    isPopular: true
  },
  {
    name: "Bikini Line Wax",
    price: "$35",
    duration: "30 min",
    description: "Precise bikini line waxing for a clean, smooth finish perfect for any occasion.",
    isPopular: false
  },
  {
    name: "Full Legs Wax",
    price: "$55",
    duration: "60 min",
    description: "Complete leg waxing from thigh to ankle for silky smooth skin that lasts weeks.",
    isPopular: false
  },
  {
    name: "Underarm Wax",
    price: "$20",
    duration: "20 min",
    description: "Quick and effective underarm waxing for smooth, hair-free results.",
    isPopular: false
  }
];

export default function Services() {
  return (
    <section className="relative min-h-screen">
      {/* Hero Section with Fade Effect */}
      <div className="relative pt-20 pb-12 lg:pt-32 lg:pb-20">
        <div className="absolute inset-0 hero-fade-overlay"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 drop-shadow-lg">
              Bronze Brows & Brazilians
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-md">
              Luxury Beauty Services
            </p>
          </div>
        </div>
      </div>

      {/* Services Section with Minimal Background */}
      <div className="minimal-bg relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="content-fade-bg rounded-2xl shadow-lg p-8 lg:p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover our comprehensive range of beauty services designed to enhance your natural beauty 
              and boost your confidence. Each treatment is performed by our skilled professionals using 
              premium products and techniques.
            </p>
          </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              name={service.name}
              price={service.price}
              duration={service.duration}
              description={service.description}
              isPopular={service.isPopular}
            />
          ))}
        </div>

            {/* Call to Action */}
            <div className="text-center mt-12">
              <div className="bg-amber-50 rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Ready to Book Your Appointment?
                </h3>
                <p className="text-gray-600 mb-6">
                  Schedule your beauty treatment today and experience the luxury you deserve.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="btn-primary">
                    Book Online
                  </button>
                  <button className="btn-secondary">
                    Call (555) 123-4567
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
