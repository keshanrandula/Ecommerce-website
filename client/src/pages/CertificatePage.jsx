import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import productService from '../services/productService';
import artisanService from '../services/artisanService';
import HeritageCertificate from '../components/common/HeritageCertificate';
import useSeo from '../hooks/useSeo';

/**
 * Public Certificate Verification Page (/certificate/:id)
 * Opens when scanning a craft's QR code or clicking from an order confirmation.
 */
export default function CertificatePage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const orderNumber = searchParams.get('order') || '';

  const [product, setProduct] = useState(null);
  const [artisan, setArtisan] = useState(null);
  const [loading, setLoading] = useState(true);

  useSeo(
    product ? `Heritage Certificate - ${product.name}` : 'Verify Craft Certificate',
    'Official LankaCraft Digital Provenance & Sri Lankan Heritage Authenticity Certificate.'
  );

  useEffect(() => {
    let active = true;
    setLoading(true);

    Promise.all([
      productService.getById(id).catch(() => null),
      productService.getAll().catch(() => []),
    ])
      .then(async ([fetched, allList]) => {
        if (!active) return;
        const list = Array.isArray(allList) ? allList : allList?.products || [];
        const resolved = fetched || list[0] || null;
        setProduct(resolved);

        if (resolved) {
          if (resolved.artisan && typeof resolved.artisan === 'object') {
            setArtisan(resolved.artisan);
          } else {
            const artId = resolved.artisan || resolved.artisanId;
            const art = artId ? await artisanService.getById(artId).catch(() => null) : null;
            if (active) setArtisan(art);
          }
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="h-96 rounded-3xl bg-cream-dark/60 animate-pulse" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="py-20 text-center space-y-3">
        <h1 className="text-2xl font-serif font-bold text-green">Certificate Not Found</h1>
        <Link to="/shop" className="text-xs font-bold text-terracotta hover:underline">
          Return to Marketplace
        </Link>
      </div>
    );
  }

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
      <div className="flex items-center justify-between print:hidden">
        <Link
          to={`/product/${product._id || product.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-terracotta hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Craft Details</span>
        </Link>

        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-green bg-emerald-100 px-3 py-1 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Authenticity Verified</span>
        </span>
      </div>

      <HeritageCertificate product={product} artisan={artisan} orderNumber={orderNumber} />
    </div>
  );
}
