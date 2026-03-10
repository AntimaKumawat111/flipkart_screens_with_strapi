import { IndianRupee } from "lucide-react";

interface ProductCardProps {
  title: string;
  description: string;
  image: string;
  price: number;
  discountPercent?: number;
  hotDeal?: boolean;
  sponsered?: boolean;
  size?: string;
  onClick?: () => void;
}

function ProductCard({
  title,
  description,
  image,
  price,
  discountPercent,
  hotDeal,
  sponsered,
  onClick,
}: ProductCardProps) {
  return (
    <div
      className="relative w-40  sm:w-48 lg:w-60 bg-white p-3 shadow-sm hover:shadow-xl  flex flex-col hover:scale-105 transition-transform duration-300"
      onClick={onClick}
    >
      {/* Image Section */}

      <div className="w-full aspect-4/5 mb-3 overflow-hidden ">
        <img src={image} alt={title} className="w-full h-full object-cover " />
      </div>

      {/* Content Section */}
      <div className="flex flex-col">
        {sponsered && <span className="text-xs text-gray-500">Sponsered</span>}

        <span className="text-sm font-medium text-gray-800 line-clamp-1 truncate">
          {title}
        </span>

        <span className="text-xs sm:text-sm text-gray-500 truncate">
          {description}
        </span>

        {/* Price Section */}
        <div className="flex items-center gap-2 mt-1 mb-4">
          <span className="text-base sm:text-lg font-bold text-gray-900 flex items-center gap-1">
            <IndianRupee className="w-3 h-3 sm:w-4 sm:h-4" />
            {price}
          </span>

          {discountPercent && (
            <span className="text-xs sm:text-sm line-through text-gray-400 flex items-center gap-1">
              <IndianRupee className="w-3 h-3 sm:w-4 sm:h-4" />
              {discountPercent}%
            </span>
          )}
        </div>
      </div>

      {/* Hot Deal Badge */}
      {hotDeal && (
        <div className="absolute sm:top-auto md:bottom-2 left-3">
          <span className="text-sm text-green-600 font-medium bg-green-100 px-3 py-0.5 rounded-md">
            Hot Deal
          </span>
        </div>
      )}
    </div>
  );
}

export default ProductCard;
