import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { productService } from '../../services/productService';
import { categories } from '../../data/products';

export default function AddProduct() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    category: 'Ceramics',
    price: '',
    countInStock: '5',
    image: '',
    description: '',
    materials: '',
    dimensions: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await productService.create({
      ...form,
      price: parseFloat(form.price),
      countInStock: parseInt(form.countInStock, 10),
      materials: form.materials.split(',').map((m) => m.trim()),
      artisanId: 'art-1',
      artisanName: 'Elena Rostova',
      brandName: 'Terra Clay Studios',
      image: form.image || 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80'
    });
    setLoading(false);
    navigate('/artisan/my-products');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">List a New Handcrafted Work</h1>
        <p className="text-xs text-gray-500 mt-1">Publish a newly thrown, woven, or forged creation to the marketplace</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200/80 shadow-sm space-y-4">
        <Input
          label="Piece Title"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="e.g. Stoneware Celadon Tea Bowl"
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 bg-white text-sm"
            >
              {categories.map((c) => (
                <option key={c.name} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          <Input
            label="Price ($ USD)"
            type="number"
            step="0.01"
            required
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            placeholder="75.00"
          />

          <Input
            label="Pieces Available"
            type="number"
            required
            value={form.countInStock}
            onChange={(e) => setForm({ ...form, countInStock: e.target.value })}
            placeholder="3"
          />
        </div>

        <Input
          label="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          placeholder="https://images.unsplash.com/..."
          helperText="Provide a direct link to studio photography"
        />

        <Input
          label="Handcrafted Materials (comma separated)"
          value={form.materials}
          onChange={(e) => setForm({ ...form, materials: e.target.value })}
          placeholder="Local Clay, Natural Ash Glaze, Bamboo"
        />

        <Input
          label="Dimensions / Specs"
          value={form.dimensions}
          onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
          placeholder="14cm diameter x 8cm height, 320g"
        />

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
            Artisan Story & Description
          </label>
          <textarea
            rows="4"
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
            placeholder="Describe the inspiration, firing or weaving process, and intended use..."
          />
        </div>

        <div className="pt-4 flex justify-end gap-3 border-t">
          <Button type="button" variant="outline" size="md" onClick={() => navigate('/artisan/my-products')}>
            Cancel
          </Button>
          <Button type="submit" size="md" isLoading={loading}>
            Publish Craft Listing
          </Button>
        </div>
      </form>
    </div>
  );
}
