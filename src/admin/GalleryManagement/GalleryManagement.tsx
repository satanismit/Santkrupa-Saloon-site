import React, { useState } from 'react';
import { Image as ImageIcon, Plus, Trash2, Upload } from 'lucide-react';
import { useSalon } from '../../context/SalonContext';
import { GALLERY_CATEGORIES } from '../../data/galleryData';
import type { GalleryCategory } from '../../types/salon';

type GalleryUploadCategory = Exclude<GalleryCategory, 'All'>;
const UPLOAD_CATEGORIES = GALLERY_CATEGORIES.filter(
  (c): c is GalleryUploadCategory => c !== 'All'
);

export const GalleryManagement: React.FC = () => {
  const { gallery, addGalleryItem, deleteGalleryItem } = useSalon();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GalleryUploadCategory>('Haircuts');
  const [caption, setCaption] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string>('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!previewUrl || !title.trim()) return;
    addGalleryItem({
      title: title.trim(),
      category,
      image: previewUrl,
      caption: caption.trim() || 'Added via Owner Demo Dashboard',
    });
    setTitle('');
    setCaption('');
    setPreviewUrl('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#F4EBDD]">Gallery Management</h2>
        <p className="mt-1 text-sm text-[#F4EBDD]/75">
          Select a local image to preview and add it to the public Salon Portfolio (stored locally
          in browser demo state, no external upload).
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="glass-surface space-y-4 rounded-3xl p-6 lg:col-span-5"
        >
          <h3 className="font-display text-lg font-bold text-[#F4EBDD]">Add Portfolio Photo</h3>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#F4EBDD]/75">
              Select Local Image
            </label>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[#C6A66B]/45 bg-[#111315]/75 p-5 text-center transition hover:border-[#C6A66B]">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Selected preview"
                  className="max-h-40 rounded-xl object-cover"
                />
              ) : (
                <>
                  <Upload className="mb-2 h-6 w-6 text-[#C6A66B]" />
                  <span className="text-xs font-semibold text-[#F4EBDD]">
                    Click to select an image file
                  </span>
                  <span className="mt-1 text-[11px] text-[#F4EBDD]/65">
                    JPG, PNG, WebP (Local preview only)
                  </span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#F4EBDD]/75">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Clean Mid Taper"
              required
              className="w-full rounded-xl border border-[#8B7355]/45 bg-[#111315]/80 px-3.5 py-2.5 text-sm text-[#F4EBDD] outline-none focus:border-[#C6A66B]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#F4EBDD]/75">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as GalleryUploadCategory)}
              className="w-full rounded-xl border border-[#8B7355]/45 bg-[#111315]/80 px-3.5 py-2.5 text-sm text-[#F4EBDD] outline-none focus:border-[#C6A66B]"
            >
              {UPLOAD_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#F4EBDD]/75">Caption</label>
            <input
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Short styling note..."
              className="w-full rounded-xl border border-[#8B7355]/45 bg-[#111315]/80 px-3.5 py-2.5 text-sm text-[#F4EBDD] outline-none focus:border-[#C6A66B]"
            />
          </div>

          <button
            type="submit"
            disabled={!previewUrl}
            className="gold-gradient-btn inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Plus className="h-4 w-4" />
            Add to Gallery
          </button>
        </form>

        {/* Current Gallery Grid */}
        <div className="glass-surface rounded-3xl p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-[#F4EBDD]">
              Portfolio Items ({gallery.length})
            </h3>
            <ImageIcon className="h-4 w-4 text-[#C6A66B]" />
          </div>

          <div className="grid max-h-[520px] grid-cols-2 gap-3 overflow-y-auto pr-1 sm:grid-cols-3">
            {gallery.map((item) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-2xl border border-[#8B7355]/35 bg-[#111315]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-36 w-full object-cover"
                />
                <div className="p-2.5">
                  <p className="truncate text-xs font-semibold text-[#F4EBDD]">{item.title}</p>
                  <p className="text-[10px] font-medium text-[#C6A66B]">{item.category}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Delete ${item.title}`}
                  onClick={() => deleteGalleryItem(item.id)}
                  className="absolute right-2 top-2 cursor-pointer rounded-lg bg-[#111315]/85 p-1.5 text-red-400 backdrop-blur-sm transition hover:bg-red-600 hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
