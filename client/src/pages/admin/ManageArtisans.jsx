import React, { useState } from 'react';
import { artisans as initialArtisans } from '../../data/artisans';
import {
  Check,
  X,
  ShieldCheck,
  ShieldAlert,
  Search,
  Filter,
  Award,
  MapPin,
  ExternalLink,
  CheckCircle,
  Eye,
} from 'lucide-react';

/**
 * ManageArtisans Component
 * Admin moderation view to vet new artisan applications, grant/revoke verified master badges,
 * and review master maker profiles.
 */
export default function ManageArtisans() {
  // Combine verified artisans with mock pending applicants for realistic admin governance
  const [artisanList, setArtisanList] = useState([
    ...initialArtisans.map((a) => ({ ...a, status: 'Approved', isVerified: true })),
    {
      id: 'art-chandana',
      name: 'Chandana Wickramasinghe',
      brandName: 'Moratuwa Teak & Kolam Masks',
      craft: 'Traditional Wood Carving & Kolam Masks',
      location: 'Moratuwa, Western Province',
      rating: 4.8,
      reviewsCount: 14,
      status: 'Pending',
      isVerified: false,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      bio: 'Third generation wood carver from Moratuwa. Carving traditional Gurulu and Gara Raksha masks from cured Kaduru wood.',
    },
    {
      id: 'art-menaka',
      name: 'Menaka Alahakoon',
      brandName: 'Galle Heritage Beeralu Lace',
      craft: 'Handwoven Bobbin Lace (Beeralu)',
      location: 'Galle Fort, Southern Province',
      rating: 4.9,
      reviewsCount: 22,
      status: 'Pending',
      isVerified: false,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
      bio: 'Reviving centuries-old Portuguese-influenced bobbin lace weaving inside historic Galle Fort with 12 local women artisans.',
    },
  ]);

  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState(null);
  const [selectedArtisanForModal, setSelectedArtisanForModal] = useState(null);

  // Filtered List
  const filteredArtisans = artisanList.filter((a) => {
    const matchesSearch =
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.brandName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.craft.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab =
      activeTab === 'All'
        ? true
        : activeTab === 'Verified'
        ? a.isVerified
        : a.status.toLowerCase() === activeTab.toLowerCase();
    return matchesSearch && matchesTab;
  });

  // Action: Approve Application
  const handleApprove = (id, name) => {
    setArtisanList((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'Approved', isVerified: true } : a))
    );
    setToastMessage(`"${name}" has been approved as an authorized master maker.`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Action: Reject Application
  const handleReject = (id, name) => {
    setArtisanList((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'Rejected', isVerified: false } : a))
    );
    setToastMessage(`Application for "${name}" has been rejected.`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Action: Toggle Verified Badge
  const handleToggleVerified = (id, currentVal, name) => {
    setArtisanList((prev) =>
      prev.map((a) => (a.id === id ? { ...a, isVerified: !currentVal } : a))
    );
    setToastMessage(
      !currentVal
        ? `Granted "Verified Master Badge" to ${name}.`
        : `Revoked badge for ${name}.`
    );
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Toast Feedback */}
      {toastMessage && (
        <div className="p-3 bg-green text-white text-xs font-bold rounded-2xl shadow-md flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-gold" />
            <span>{toastMessage}</span>
          </div>
          <button onClick={() => setToastMessage(null)} className="text-white hover:text-gold text-xs">
            ✕
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-terracotta block mb-1">
            Guild Vetting
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-green tracking-tight">
            Manage Artisan Guild Members
          </h1>
          <p className="text-xs text-brandText-muted mt-0.5">
            Review lineage credentials, approve studio onboarding, and award Verified Master heritage badges
          </p>
        </div>
      </div>

      {/* Search & Filter Tabs */}
      <div className="bg-white p-4 rounded-2xl border border-cream-dark shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-brandText-light absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by artisan, studio or craft..."
            className="w-full pl-10 pr-4 py-2 bg-cream border border-cream-dark rounded-xl text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 focus:ring-terracotta"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
          {['All', 'Pending', 'Approved', 'Verified'].map((tab) => {
            const count =
              tab === 'All'
                ? artisanList.length
                : tab === 'Verified'
                ? artisanList.filter((a) => a.isVerified).length
                : artisanList.filter((a) => a.status.toLowerCase() === tab.toLowerCase()).length;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                  activeTab === tab
                    ? 'bg-green text-white shadow-sm'
                    : 'bg-cream text-brandText hover:bg-cream-dark border border-cream-dark'
                }`}
              >
                {tab} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* ARTISANS TABLE */}
      <div className="bg-white rounded-3xl border border-cream-dark shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-cream/60 text-brandText-muted uppercase tracking-wider font-bold text-[10px] border-b border-cream">
              <tr>
                <th className="py-4 px-5">Master Maker & Studio</th>
                <th className="py-4 px-4">Craft Discipline</th>
                <th className="py-4 px-4">Region / District</th>
                <th className="py-4 px-4">Heritage Badge</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-5 text-right">Moderation Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-cream">
              {filteredArtisans.map((a) => (
                <tr key={a.id} className="hover:bg-cream/30 transition group">
                  {/* Maker & Studio */}
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-3">
                      <img
                        src={a.avatar}
                        alt={a.name}
                        className="w-11 h-11 rounded-2xl object-cover border border-cream-dark bg-cream shrink-0"
                      />
                      <div>
                        <p className="font-bold text-brandText text-xs sm:text-sm group-hover:text-green transition">
                          {a.name}
                        </p>
                        <p className="text-[11px] text-terracotta font-semibold">{a.brandName}</p>
                      </div>
                    </div>
                  </td>

                  {/* Craft */}
                  <td className="py-4 px-4 font-semibold text-brandText">
                    {a.craft}
                  </td>

                  {/* Location */}
                  <td className="py-4 px-4 text-brandText-muted">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-terracotta shrink-0" />
                      <span>{a.location}</span>
                    </span>
                  </td>

                  {/* Verified Heritage Badge Toggle */}
                  <td className="py-4 px-4">
                    <button
                      type="button"
                      onClick={() => handleToggleVerified(a.id, a.isVerified, a.name)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border transition ${
                        a.isVerified
                          ? 'bg-gold/20 text-brandText border-gold/40 hover:bg-gold/30'
                          : 'bg-cream text-brandText-light border-cream-dark hover:text-brandText'
                      }`}
                      title="Click to toggle Verified Master status"
                    >
                      <Award className={`w-3.5 h-3.5 ${a.isVerified ? 'text-gold fill-gold' : 'text-brandText-light'}`} />
                      <span>{a.isVerified ? 'Verified Master' : 'Standard Maker'}</span>
                    </button>
                  </td>

                  {/* Status Pill */}
                  <td className="py-4 px-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                        a.status === 'Approved'
                          ? 'bg-green/10 text-green border-green/30'
                          : a.status === 'Pending'
                          ? 'bg-amber-100 text-amber-800 border-amber-300'
                          : 'bg-rose-100 text-rose-800 border-rose-300'
                      }`}
                    >
                      {a.status}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-5 text-right space-x-1.5">
                    {a.status === 'Pending' ? (
                      <>
                        <button
                          onClick={() => handleApprove(a.id, a.name)}
                          className="px-2.5 py-1 bg-green hover:bg-green-dark text-white text-[11px] font-bold rounded-lg transition inline-flex items-center gap-1"
                          title="Approve artisan application"
                        >
                          <Check className="w-3 h-3" />
                          <span>Approve</span>
                        </button>
                        <button
                          onClick={() => handleReject(a.id, a.name)}
                          className="px-2 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold rounded-lg transition inline-flex items-center gap-1"
                          title="Reject artisan application"
                        >
                          <X className="w-3 h-3" />
                          <span>Reject</span>
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => setSelectedArtisanForModal(a)}
                        className="px-3 py-1 bg-cream hover:bg-cream-dark text-brandText text-[11px] font-bold rounded-lg border border-cream-dark transition inline-flex items-center gap-1"
                      >
                        <Eye className="w-3 h-3 text-terracotta" />
                        <span>Inspect</span>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* DETAIL MODAL FOR INSPECTING ARTISAN */}
      {selectedArtisanForModal && (
        <div className="fixed inset-0 z-50 bg-brandText/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-cream-dark shadow-2xl space-y-5 animate-fade-in">
            <div className="flex items-center justify-between pb-3 border-b border-cream">
              <h2 className="font-serif font-bold text-lg text-green">
                Master Maker Credentials
              </h2>
              <button
                onClick={() => setSelectedArtisanForModal(null)}
                className="text-brandText-light hover:text-brandText text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <div className="flex items-center gap-4">
              <img
                src={selectedArtisanForModal.avatar}
                alt={selectedArtisanForModal.name}
                className="w-16 h-16 rounded-2xl object-cover border border-cream-dark"
              />
              <div>
                <h3 className="font-bold text-brandText text-base">{selectedArtisanForModal.name}</h3>
                <p className="text-xs font-semibold text-terracotta">{selectedArtisanForModal.brandName}</p>
                <p className="text-[11px] text-brandText-muted">{selectedArtisanForModal.location}</p>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <p className="font-bold text-brandText-muted uppercase text-[10px] tracking-wider">
                Craft Heritage & Bio
              </p>
              <p className="text-brandText leading-relaxed bg-cream/60 p-3 rounded-xl border border-cream-dark">
                {selectedArtisanForModal.bio || 'Authentic Sri Lankan artisan practicing registered ancestral craft techniques.'}
              </p>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedArtisanForModal(null)}
                className="px-5 py-2.5 bg-green text-white text-xs font-bold rounded-xl"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
