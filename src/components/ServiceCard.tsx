interface ServiceCardProps {
  name: string;
  price: string;
  description: string;
  duration?: string;
  isPopular?: boolean;
}

export default function ServiceCard({ 
  name, 
  price, 
  description, 
  duration, 
  isPopular = false 
}: ServiceCardProps) {
  return (
    <div className={`card-luxury group hover:scale-105 transition-transform duration-300 ${isPopular ? 'ring-2 ring-amber-300' : ''}`}>
      {isPopular && (
        <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white text-center py-2 text-sm font-semibold">
          Most Popular
        </div>
      )}
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-semibold text-gray-900 group-hover:text-amber-700 transition-colors duration-200">
            {name}
          </h3>
          <div className="text-right">
            <div className="text-2xl font-bold text-gradient">
              {price}
            </div>
            {duration && (
              <div className="text-sm text-gray-500">
                {duration}
              </div>
            )}
          </div>
        </div>
        
        <p className="text-gray-600 leading-relaxed mb-6">
          {description}
        </p>
        
        <button className="w-full btn-secondary group-hover:btn-primary transition-all duration-300">
          Book Now
        </button>
      </div>
    </div>
  );
}
