import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import artisanService from '../../services/artisanService';
import {
  Check,
  X,
  Search,
  Award,
  MapPin,
  Eye,
} from 'lucide-react';

/**
 * ManageArtisans Component
 * Admin moderation view connected to GET /api/artisans?includeAll=true,
 * PATCH /api/artisans/:id/status, and PATCH /api/artisans/:id/verify.
 */
export default function ManageArtisans() {
  const [artisanList, setArtisanList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArtisanForModal, setSelectedArtisanForModal] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadArtisans() {
      try {
        setLoading(true);
        const data = await artisanService.getAll({ includeAll: true });
        if (isMounted) {
          setArtisanList(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (isMounted) {
          toast.error(err.message || 'Failed to load artisan profiles.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadArtisans();
    return () => {
      isMounted = false;
    };
  }, []);

  const getId = (a) => a._id || a.id;

  const filteredArtisans = artisanList.filter((a) => {
    const matchesSearch =
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (a.brandName || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (a.craft || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab =
      activeTab === 'All'
        ? true
        : activeTab === 'Verified'
        ? a.isVerified
        : (a.status || 'Approved').toLowerCase() === activeTab.toLowerCase();
    return matchesSearch && matchesTab;
  });

  const handleStatusUpdate = async (id, status, name) => {
    try {
      const updated = await artisanService.updateStatus(id, status);
      setArtisanList((prev) =>
        prev.map((a) =>
          getId(a) === id
            ? { ...a, status: updated.status || status, isVerified: updated.isVerified ?? (status === 'Approved') }
            : a
        )
      );
      if (status === 'Approved') {
        toast.success(`"${name}" approved as an authorized master maker.`);
      } else {
        toast.error(`Application for "${name}" marked as ${status}.`);
      }
    } catch (err) {
      toast.error(err.message || 'Failed to update artisan status.');
    }
  };

  const handleToggleVerified = async (id, currentVal, name) => {
    try {
      const updated = await artisanService.toggleVerified(id);
      const nextVal = updated?.isVerified !== undefined ? updated.isVerified : !currentVal;
      setArtisanList((prev) =>
        prev.map((a) => (getId(a) === id ? { ...a, isVerified: nextVal } : a))
      );
      if (nextVal) {
        toast.success(`Granted "Verified Master Badge" to ${name}.`);
      } else {
        toast.info(`Revoked badge for ${name}.`);
      }
    } catch (err) {
      toast.error(err.message || 'Failed to toggle verification badge.');
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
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

      <div className="bg-white p-4 rounded-2xl border border-cream-dark shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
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

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
          {['All', 'Pending', 'Approved', 'Verified'].map((tab) => {
            const count =
              tab === 'All'
                ? artisanList.length
                : tab === 'Verified'
                ? artisanList.filter((a) => a.isVerified).length
                : artisanList.filter((a) => (a.status || 'Approved').toLowerCase() === tab.toLowerCase()).length;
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

      <div className="bg-white rounded-3xl border border-cream-dark shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-16 text-center">
            <div className="w-8 h-8 border-4 border-green/20 border-t-green rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs text-brandText-muted">Loading artisan directory...</p>
          </div>
        ) : (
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
                {filteredArtisans.map((a) => {
                  const aid = getId(a);
                  const status = a.status || 'Approved';
                  return (
                    <tr key={aid} className="hover:bg-cream/30 transition group">
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-2xl border border-cream-dark bg-cream shrink-0 flex items-center justify-center font-bold text-green overflow-hidden">
                            {a.avatar ? (
                              <img src={a.avatar} alt={a.name} className="w-full h-full object-cover" />
                            ) : (
                              a.name?.charAt(0) || 'A'
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-brandText text-xs sm:text-sm group-hover:text-green transition">
                              {a.name}
                            </p>
                            <p className="text-[11px] text-terracotta font-semibold">{a.brandName}</p>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4 font-semibold text-brandText">{a.craft}</td>

                      <td className="py-4 px-4 text-brandText-muted">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-terracotta shrink-0" />
                          <span>{a.location}</span>
                        </span>
                      </td>

                      <td className="py-4 px-4">
                        <button
                          type="button"
                          onClick={() => handleToggleVerified(aid, a.isVerified, a.name)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border transition ${
                            a.isVerified
                              ? 'bg-gold/20 text-brandText border-gold/40 hover:bg-gold/30'
                              : 'bg-cream text-brandText-light border-cream-dark hover:text-brandText'
                          }`}
                        >
                          <Award className={`w-3.5 h-3.5 ${a.isVerified ? 'text-gold fill-gold' : 'text-brandText-light'}`} />
                          <span>{a.isVerified ? 'Verified Master' : 'Standard Maker'}</span>
                        </button>
                      </td>

                      <td className="py-4 px-4">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                            status === 'Approved'
                              ? 'bg-green/10 text-green border-green/30'
                              : status === 'Pending'
                              ? 'bg-amber-100 text-amber-800 border-amber-300'
                              : 'bg-rose-100 text-rose-800 border-rose-300'
                          }`}
                        >
                          {status}
                        </span>
                      </td>

                      <td className="py-4 px-5 text-right space-x-1.5">
                        {status === 'Pending' ? (
                          <>
                            <button
                              onClick={() => handleStatusUpdate(aid, 'Approved', a.name)}
                              className="px-2.5 py-1 bg-green hover:bg-green-dark text-white text-[11px] font-bold rounded-lg transition inline-flex items-center gap-1"
                            >
                              <Check className="w-3 h-3" />
                              <span>Approve</span>
                            </button>
                            <button
                              onClick={() => handleStatusUpdate(aid, 'Rejected', a.name)}
                              className="px-2 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold rounded-lg transition inline-flex items-center gap-1"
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
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedArtisanForModal && (
        <div className="fixed inset-0 z-50 bg-brandText/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-cream-dark shadow-2xl space-y-5 animate-fade-in">
            <div className="flex items-center justify-between pb-3 border-b border-cream">
              <h2 className="font-serif font-bold text-lg text-green">Master Maker Credentials</h2>
              <button
                onClick={() => setSelectedArtisanForModal(null)}
                className="text-brandText-light hover:text-brandText text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <div className="flex items-center gap-4">
              {selectedArtisanForModal.avatar && (
                <img
                  src={selectedArtisanForModal.avatar}
                  alt={selectedArtisanForModal.name}
                  className="w-16 h-16 rounded-2xl object-cover border border-cream-dark"
                />
              )}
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
