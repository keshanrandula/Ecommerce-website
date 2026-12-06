import React from 'react';
import useSeo from '../hooks/useSeo';
import SriLankaCraftMap from '../components/common/SriLankaCraftMap';

/**
 * Dedicated Craft Map Page (/craft-map)
 * Wraps the interactive Sri Lanka Craft Map in a full-page storefront view.
 */
export default function CraftMapPage() {
  useSeo(
    'Interactive Sri Lanka Craft Map',
    'Explore traditional Sri Lankan crafts and master village artisans by province and city: Kandy, Matale, Nuwara Eliya, Kelaniya, Ambalangoda, and Galle.'
  );
  return (
    <div className="bg-cream">
      <SriLankaCraftMap />
    </div>
  );
}
