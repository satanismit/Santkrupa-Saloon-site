import React, { useState } from 'react';
import { Check, Pencil, Plus, Scissors, Trash2, Upload, X } from 'lucide-react';
import { useSalon } from '../../context/SalonContext';
import { HAIRCUT_CATEGORIES } from '../../data/haircutData';
import type { HaircutCategory, HaircutStyle } from '../../types/salon';

const CATEGORIES_ONLY = HAIRCUT_CATEGORIES.filter((c): c is HaircutCategory => c !== 'All');

export const HaircutManagement: React.FC = () => {
  const { haircuts, addHaircut, updateHaircut, deleteHaircut } = useSalon();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<HaircutCategory>('Low Fade');
  const [shortDescription, setShortDescription] = useState('');
  const [imagePreview, setImagePreview] = useState('/images/haircuts/low-fade.jpg');

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setCategory('Low Fade');
    setShortDescription('');
    setImagePreview('/images/haircuts/low-fade.jpg');
  };

  const startEdit = (style: HaircutStyle) => {
    setEditingId(style.id);
    setName(style.name);
    setCategory(style.category);
    setShortDescription(style.shortDescription);
    setImagePreview(style.image);
  };

  const handleImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !shortDescription.trim()) return;

    if (editingId) {
      updateHaircut(editingId, {
        name: name.trim(),
        category,
        shortDescription: shortDescription.trim(),
        fullDescription: shortDescription.trim(),
        image: imagePreview,
      });
    } else {
      addHaircut({
        name: name.trim(),
        category,
        shortDescription: shortDescription.trim(),
        fullDescription: shortDescription.trim(),
        image: imagePreview,
        additionalImages: [imagePreview],
        maintenance: 'Medium',
        faceShapes: ['Oval', 'Square'],
        estimatedTime: '35 mins',
      });
    }
    resetForm();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#F4EBDD]">Haircut Style Management</h2>
        <p className="mt-1 text-sm text-[#F4EBDD]/75">
          Add, edit, or remove hairstyles. Changes update the public Haircut Showcase right away.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          className="glass-surface space-y-4 rounded-3xl p-6 lg:col-span-5"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-[#F4EBDD]">
              {editingId ? 'Edit Hairstyle' : 'Add New Hairstyle'}
            </h3>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex cursor-pointer items-center gap-1 text-xs text-[#F4EBDD]/75 hover:text-[#C6A66B]"
              >
                <X className="h-3.5 w-3.5" />
                Cancel
              </button>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#F4EBDD]/75">Style Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Textured Drop Fade"
              required
              className="w-full rounded-xl border border-[#8B7355]/45 bg-[#111315]/80 px-3.5 py-2.5 text-sm text-[#F4EBDD] outline-none focus:border-[#C6A66B]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#F4EBDD]/75">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as HaircutCategory)}
              className="w-full rounded-xl border border-[#8B7355]/45 bg-[#111315]/80 px-3.5 py-2.5 text-sm text-[#F4EBDD] outline-none focus:border-[#C6A66B]"
            >
              {CATEGORIES_ONLY.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#F4EBDD]/75">Description</label>
            <textarea
              rows={3}
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="Short description of the cut and styling..."
              required
              className="w-full rounded-xl border border-[#8B7355]/45 bg-[#111315]/80 px-3.5 py-2.5 text-sm text-[#F4EBDD] outline-none focus:border-[#C6A66B]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#F4EBDD]/75">
              Preview Image (Local File)
            </label>
            <div className="flex items-center gap-3">
              <img
                src={imagePreview}
                alt="Preview"
                className="h-16 w-14 rounded-xl border border-[#8B7355]/45 object-cover"
              />
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#C6A66B]/45 bg-[#111315]/80 px-3.5 py-2 text-xs font-semibold text-[#C6A66B] hover:bg-[#C6A66B] hover:text-[#111315]">
                <Upload className="h-3.5 w-3.5" />
                <span>Choose Image</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageFile}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="gold-gradient-btn inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition"
          >
            {editingId ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            <span>{editingId ? 'Save Changes' : 'Add Hairstyle'}</span>
          </button>
        </form>

        {/* Styles List */}
        <div className="glass-surface rounded-3xl p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-[#F4EBDD]">
              Active Styles ({haircuts.length})
            </h3>
            <Scissors className="h-4 w-4 text-[#C6A66B]" />
          </div>

          <div className="max-h-[520px] space-y-3 overflow-y-auto pr-1">
            {haircuts.map((style) => (
              <div
                key={style.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#8B7355]/30 bg-[#111315]/70 p-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <img
                    src={style.image}
                    alt={style.name}
                    className="h-14 w-12 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#F4EBDD]">{style.name}</p>
                    <p className="text-[11px] font-semibold text-[#C6A66B]">{style.category}</p>
                    <p className="truncate text-xs text-[#F4EBDD]/70">{style.shortDescription}</p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={`Edit ${style.name}`}
                    onClick={() => startEdit(style)}
                    className="cursor-pointer rounded-xl bg-[#292522] p-2 text-[#F4EBDD] transition hover:bg-[#C6A66B] hover:text-[#111315]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${style.name}`}
                    onClick={() => deleteHaircut(style.id)}
                    className="cursor-pointer rounded-xl bg-red-500/15 p-2 text-red-400 transition hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
