import React from 'react';
import SriLankaCraftMap from '../components/common/SriLankaCraftMap';

/**
 * Dedicated Craft Map Page (/craft-map)
 * Wraps the interactive Sri Lanka Craft Map in a full-page storefront view.
 */
export default function CraftMapPage() {
  return (
    <div className="bg-cream">
      <SriLankaCraftMap />
    </div>
  );
}
