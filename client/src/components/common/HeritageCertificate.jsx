import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Award, ShieldCheck, MapPin, Printer, Download, Sparkles } from 'lucide-react';

/**
 * Digital Provenance & QR Authenticity Certificate Component
 * Displays an official Certificate of Sri Lankan Heritage with Artisan details,
 * Guild Seal, scannable QR code, and Print / Download actions.
 */
export default function HeritageCertificate({ product, artisan, orderNumber = '' }) {
  const [qrDataUrl, setQrDataUrl] = useState('');

  const pid = product?._id || product?.id || 'verified';
  const shortCode = String(pid).slice(-6).toUpperCase();
  const certificateNo = orderNumber ? `LC-${orderNumber}-${shortCode}` : `LC-GUILD-${shortCode}`;
  const originLocation = product?.location || artisan?.location || 'Sri Lanka';
  const studioName = artisan?.brandName || product?.brandName || `${product?.artisanName}'s Studio`;

  const verifyUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/certificate/${pid}${orderNumber ? `?order=${encodeURIComponent(orderNumber)}` : ''}`
      : `/certificate/${pid}`;

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(verifyUrl, {
      width: 180,
      margin: 1,
      color: {
        dark: '#1B4332',
        light: '#FAF7F0',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [verifyUrl]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-4">
      {/* Action Bar (hidden during print) */}
      <div className="flex flex-wrap items-center justify-end gap-2.5 print:hidden">
        {qrDataUrl && (
          <a
            href={qrDataUrl}
            download={`LankaCraft-QR-${shortCode}.png`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cream hover:bg-cream-dark border border-cream-dark text-xs font-bold text-green transition"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download QR</span>
          </a>
        )}
        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-green hover:bg-green-dark text-white text-xs font-bold transition shadow-sm"
        >
          <Printer className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      {/* Certificate Document */}
      <div className="bg-[#FAF7F0] p-4 sm:p-6 rounded-3xl border-2 border-gold/50 shadow-lg relative overflow-hidden">
        <div className="border-2 border-green/30 rounded-2xl p-6 sm:p-8 bg-white/90 space-y-6 relative">
          {/* Header */}
          <div className="text-center space-y-2 border-b border-cream-dark pb-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green text-gold text-[10px] font-bold uppercase tracking-[0.2em]">
              <Sparkles className="w-3 h-3" aria-hidden="true" />
              <span>Certified Sri Lankan Origin</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-green tracking-tight">
              Certificate of Living Heritage
            </h2>
            <p className="text-[11px] text-brandText-muted uppercase tracking-widest font-semibold">
              LankaCraft Digital Provenance Registry · {certificateNo}
            </p>
          </div>

          {/* Core Provenance Details + QR Code */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-4 text-left">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-brandText-light block">
                  Authenticated Handcrafted Piece
                </span>
                <p className="text-lg sm:text-xl font-serif font-bold text-green">
                  {product?.name}
                </p>
                <p className="text-xs font-semibold text-terracotta">
                  {product?.category}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-cream/70 border border-cream-dark">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-brandText-light block">
                    Master Artisan &amp; Studio
                  </span>
                  <p className="text-xs font-bold text-brandText mt-0.5">
                    {product?.artisanName || artisan?.name}
                  </p>
                  <p className="text-[11px] text-brandText-muted">{studioName}</p>
                </div>

                <div className="p-3 rounded-xl bg-cream/70 border border-cream-dark">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-brandText-light block">
                    Village Origin
                  </span>
                  <p className="text-xs font-bold text-brandText mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-terracotta shrink-0" aria-hidden="true" />
                    <span>{originLocation}</span>
                  </p>
                  <p className="text-[11px] text-brandText-muted">Sri Lanka</p>
                </div>
              </div>

              {Array.isArray(product?.materials) && product.materials.length > 0 && (
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-brandText-light block mb-1">
                    Authentic Materials
                  </span>
                  <p className="text-xs text-brandText-muted">
                    {product.materials.join(' · ')}
                  </p>
                </div>
              )}

              {orderNumber && (
                <p className="text-[11px] font-semibold text-green">
                  Order Reference: <span className="font-bold">{orderNumber}</span>
                </p>
              )}
            </div>

            {/* Right: QR Code + Guild Seal */}
            <div className="md:col-span-4 flex flex-col items-center justify-center space-y-3 bg-cream/60 p-4 rounded-2xl border border-cream-dark">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt={`QR Verification Code for ${product?.name}`}
                  className="w-36 h-36 rounded-xl border border-green/20 bg-[#FAF7F0] p-1.5"
                />
              ) : (
                <div className="w-36 h-36 rounded-xl bg-cream-dark animate-pulse" />
              )}
              <div className="text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-green">
                  Scan to Verify Origin
                </p>
                <p className="text-[10px] text-brandText-muted">
                  ID: {shortCode}
                </p>
              </div>
            </div>
          </div>

          {/* Footer Seal & Fair Trade Pledge */}
          <div className="pt-4 border-t border-cream-dark flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-brandText-muted">
            <div className="flex items-center gap-2 text-green font-semibold">
              <ShieldCheck className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
              <span>85%+ Fair-Trade Direct Remittance Verified</span>
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/15 border border-gold/40 text-green font-bold">
              <Award className="w-4 h-4 text-terracotta" aria-hidden="true" />
              <span>LankaCraft Official Guild Seal</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
