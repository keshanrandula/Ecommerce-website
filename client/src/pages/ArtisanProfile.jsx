import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import useSeo from '../hooks/useSeo';
import artisanService from '../services/artisanService';
import productService from '../services/productService';
import ProductCard from '../components/product/ProductCard';
import { MapPin, Award, Star, ArrowLeft } from 'lucide-react';

export default function ArtisanProfile() {
  const { id } = useParams();
  const [artisan, setArtisan] = useState(null);
  const [artisanProducts, setArtisanProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useSeo(
    artisan ? `${artisan.name} - ${artisan.brandName}` : 'Master Artisan Studio',
    artisan?.bio || artisan?.story?.slice(0, 155) || 'Meet Sri Lankan master artisans preserving ancestral village craft heritage.'
  );

  useEffect(() => {
    let active = true;
    setLoading(true);

    const loadArtisan = async () => {
      try {
        let profile = null;
        try {
          profile = await artisanService.getById(id);
        } catch {
          profile = null;
        }

        // Support legacy slug/demo links (e.g. /artisan/art-rohini) by matching from DB list
        if (!profile) {
          const allArtisans = await artisanService.getAll();
          if (Array.isArray(allArtisans) && allArtisans.length > 0) {
            const slug = id?.replace(/^art-/, '').toLowerCase() || '';
            profile =
              allArtisans.find((a) => a.name?.toLowerCase().includes(slug)) ||
              allArtisans[0];
          }
        }

        if (!active) return;
        setArtisan(profile);

        if (profile) {
          if (Array.isArray(profile.products)) {
            setArtisanProducts(profile.products);
          } else {
            const prods = await productService.getByArtisan(profile._id || profile.id);
            if (active && Array.isArray(prods)) {
              setArtisanProducts(prods);
            }
          }
        }
      } catch {
        // Handled by empty state below
      } finally {
        if (active) setLoading(false);
      }
    };

    loadArtisan();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="h-80 rounded-3xl bg-cream-dark/60 animate-pulse" />
      </div>
    );
  }

  if (!artisan) {
    return (
      <div className="py-20 text-center space-y-4">
        <h1 className="text-2xl font-serif font-bold text-green">Artisan Studio Not Found</h1>
        <Link to="/shop" className="text-xs font-bold text-terracotta hover:underline">
          Return to Marketplace
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Cover Banner */}
      <div className="relative h-64 sm:h-80 bg-green-dark overflow-hidden">
        {artisan.coverImage || artisan.studioImage ? (
          <img
            src={artisan.coverImage || artisan.studioImage}
            alt={artisan.brandName}
            className="w-full h-full object-cover opacity-60"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-green-dark via-green to-emerald-900" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        <div className="absolute top-6 left-6 sm:left-12">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md text-white px-3.5 py-1.5 rounded-full text-xs font-semibold hover:bg-white/30 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Marketplace</span>
          </Link>
        </div>
      </div>

      {/* Profile Header Card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            {artisan.avatar ? (
              <img
                src={artisan.avatar}
                alt={artisan.name}
                className="w-24 h-24 rounded-3xl object-cover ring-4 ring-white shadow-lg"
              />
            ) : (
              <div className="w-24 h-24 rounded-3xl bg-green text-gold flex items-center justify-center font-serif font-black text-3xl ring-4 ring-white shadow-lg">
                {(artisan.name || 'A').charAt(0)}
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-gray-900">{artisan.brandName}</h1>
                <Award className="w-5 h-5 text-emerald-600" />
              </div>
              <p className="text-xs font-semibold text-emerald-700">{artisan.craft}</p>
              <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-gray-400" />
                  {artisan.location}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 font-semibold text-gray-700">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  {artisan.rating} ({artisan.reviewsCount} reviews)
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {(artisan.badges || []).map((b, i) => (
              <span key={i} className="text-xs font-bold bg-stone-100 text-stone-700 px-3 py-1.5 rounded-xl">
                {b}
              </span>
            ))}
          </div>
        </div>

        {/* Bio & Story */}
        <div className="mt-8 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-gray-900">Artisan Studio Story</h2>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-3xl">
            {artisan.story || artisan.bio || `${artisan.brandName} is a Sri Lankan craft studio specializing in ${artisan.craft} based in ${artisan.location}.`}
          </p>
        </div>

        {/* Handcrafted Works by this Maker */}
        <div className="py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">
              Crafts by {artisan.brandName} ({artisanProducts.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {artisanProducts.map((p) => (
              <ProductCard key={p._id || p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
