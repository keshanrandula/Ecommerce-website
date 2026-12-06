import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CurrencyProvider } from '../context/CurrencyContext';
import SriLankaCraftMap from '../components/common/SriLankaCraftMap';

vi.mock('../services/craftRegionService', () => ({
  default: {
    getAll: vi.fn().mockResolvedValue([
      {
        id: 'kandy',
        slug: 'kandy',
        name: 'Kandy & Dumbara Valley',
        province: 'Central Province',
        coords: { x: 162, y: 214 },
        tagline: 'UNESCO Living Heritage Looms',
        description: 'Dumbara geometric cotton tapestries.',
        signatureCrafts: ['Dumbara Weaving'],
        categoryFilter: 'Dumbara Weaving',
        keywords: ['dumbara', 'kandy'],
      },
      {
        id: 'ambalangoda',
        slug: 'ambalangoda',
        name: 'Ambalangoda',
        province: 'Southern Province',
        coords: { x: 112, y: 312 },
        tagline: 'Raksha & Kolam Masks',
        description: 'Kaduru wood carving.',
        signatureCrafts: ['Raksha Masks'],
        categoryFilter: 'Wood Carving & Masks',
        keywords: ['ambalangoda', 'mask'],
      },
    ]),
  },
}));

vi.mock('../services/productService', () => ({
  default: {
    getAll: vi.fn().mockResolvedValue([
      {
        _id: 'p1',
        name: 'Traditional Gurulu Raksha Mask',
        category: 'Wood Carving & Masks',
        location: 'Ambalangoda, Southern Coast',
        price: 14500,
        image: 'https://example.com/mask.jpg',
      },
    ]),
  },
}));

vi.mock('../services/artisanService', () => ({
  default: {
    getAll: vi.fn().mockResolvedValue([
      {
        _id: 'art1',
        name: 'Bandara Wijesinghe',
        brandName: 'Ruhunu Traditional Masks',
        craft: 'Kaduru Wood Carving',
        location: 'Ambalangoda, Southern Sri Lanka',
        avatar: 'https://example.com/bandara.jpg',
        rating: 4.9,
        experience: '31 years',
      },
    ]),
  },
}));

describe('SriLankaCraftMap Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('switches region details on click and dispatches AI Concierge event', async () => {
    const askBotSpy = vi.fn();
    window.addEventListener('lankacraft:ask-bot', askBotSpy);

    render(
      <MemoryRouter>
        <CurrencyProvider>
          <SriLankaCraftMap />
        </CurrencyProvider>
      </MemoryRouter>
    );

    // Default region is Kandy (wait for async data load to settle)
    expect(await screen.findByText('Kandy & Dumbara Valley')).toBeInTheDocument();

    // Click Ambalangoda SVG pin on the map
    fireEvent.click(screen.getByRole('button', { name: 'Select Ambalangoda' }));
    expect(screen.getByRole('heading', { name: 'Ambalangoda' })).toBeInTheDocument();

    // Click Ask AI button and verify event payload
    fireEvent.click(screen.getByRole('button', { name: /Ask AI About Ambalangoda/i }));
    expect(askBotSpy).toHaveBeenCalledTimes(1);
    expect(askBotSpy.mock.calls[0][0].detail.regionName).toBe('Ambalangoda');

    window.removeEventListener('lankacraft:ask-bot', askBotSpy);
  });
});
