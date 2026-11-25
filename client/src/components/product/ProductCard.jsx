import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useCurrency } from '../../context/CurrencyContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { format } = useCurrency();
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <div className="group bg-white rounded-2xl border border-[#ded8cb] overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Photo Container */}
        <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Category Tag */}
          <span className="absolute bottom-2.5 left-2.5 bg-black/60 backdrop-blur-md text-white text-[10px] font-semibold px-2.5 py-1 rounded-md">
            {product.category}
          </span>

          {/* Wishlist Button */}
          <button
            onClick={() => setIsWishlisted(!isWishlisted)}
            className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-gray-600 hover:text-rose-600 transition shadow-sm"
          >
            <Heart
              className={`w-4 h-4 ${
                isWishlisted ? 'fill-rose-600 text-rose-600' : 'text-gray-600'
              }`}
            />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-1.5">
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="font-serif font-bold text-gray-900 text-sm hover:text-lanka-rust transition line-clamp-1">
              {product.name}
            </h3>
          </Link>

          <p className="text-[11px] text-gray-500 font-sans">
            By {product.artisanName} • {product.location || 'Sri Lanka'}
          </p>
        </div>
      </div>

      {/* Price & Cart Button */}
      <div className="p-4 pt-0 flex items-center justify-between border-t border-stone-100 mt-2">
        <div>
          <span className="text-sm font-black text-gray-900 font-serif">
            {format(product.price)}
          </span>
        </div>

        <button
          onClick={() => addToCart(product, 1)}
          className="w-8 h-8 rounded-full bg-lanka-rust hover:bg-lanka-rustHover text-white flex items-center justify-center transition shadow-sm active:scale-90"
          title="Add to Cart"
        >
          <ShoppingBag className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
