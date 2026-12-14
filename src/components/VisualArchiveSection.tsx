import { Camera, Compass, Dumbbell, Plus, Shield, Upload } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { useStudio, type UploadSlotTarget } from '../context/StudioContext';
import type { MediaSlotCategory } from '../types/studio';

interface SlotMeta {
  id: MediaSlotCategory;
  index: string;
  label: string;
  aspectLabel: string;
  description: string;
  icon: typeof Camera;
}

const GALLERY_SLOTS: SlotMeta[] = [
  {
    id: 'martial_arts',
    index: '01',
    label: 'Martial Arts & Competition',
    aspectLabel: 'Taekwondo · Self-Defence · Tournament Floor',
    description:
      'Kicking mechanics, sparring posture, Delhi Olympic & National championship stage moments.',
    icon: Shield,
  },
  {
    id: 'gym_coaching',
    index: '02',
    label: 'Gym & Coaching Floor',
    aspectLabel: 'Safdarjung Enclave · Strength & Conditioning',
    description:
      '1-on-1 personal training form cues, barbell strength progression, and functional group conditioning.',
    icon: Dumbbell,
  },
  {
    id: 'everest',
    index: '03',
    label: 'Everest Base Camp (5,364m)',
    aspectLabel: 'Nepal Himalayas · High-Altitude Expedition',
    description:
      'Sagarmatha National Park ascent to Everest Base Camp (5,364m) and Kala Patthar (5,644m).',
    icon: Compass,
  },
];

export default function VisualArchiveSection() {
  const { studio, openStudioManager } = useStudio();
  const [activeFilter, setActiveFilter] = useState<'all' | MediaSlotCategory>('all');

  const fieldPhotos = studio.mediaItems.filter((item) => item.slot !== 'portrait');
  const visiblePhotos =
    activeFilter === 'all'
      ? fieldPhotos
      : fieldPhotos.filter((item) => item.slot === activeFilter);

  const visibleSlots =
    activeFilter === 'all'
      ? GALLERY_SLOTS
      : GALLERY_SLOTS.filter((slot) => slot.id === activeFilter);

  const handleUploadTrigger = (slot: UploadSlotTarget) => {
    openStudioManager('media', slot);
  };

  return (
    <section
      aria-labelledby="visual-archive-heading"
      className="hairline-crosshair-light border-b border-black/10 bg-white py-20 text-[#111312] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-black/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#2D4A22] uppercase">
              03. Visual Field &amp; Media Spaces
            </p>
            <h2
              id="visual-archive-heading"
              className="font-editorial mt-2 text-3xl leading-[1.08] font-medium tracking-tight text-[#111312] sm:text-5xl"
            >
              On the Mat, Under the Bar &amp; at 5,364m.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => handleUploadTrigger('martial_arts')}
            className="bracket-frame inline-flex shrink-0 items-center gap-2 border border-black/25 bg-[#F6F7F4] px-5 py-3 text-xs font-bold tracking-[0.12em] text-[#111312] uppercase transition-colors hover:border-black hover:bg-[#C8F31D]"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            Upload Coaching Photos
          </button>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter visual photography spaces"
          className="mt-7 flex flex-wrap gap-2"
        >
          {(
            [
              { id: 'all', label: 'All Spaces' },
              { id: 'martial_arts', label: 'Martial Arts & Competition' },
              { id: 'gym_coaching', label: 'Gym & Coaching' },
              { id: 'everest', label: 'Everest Base Camp' },
            ] as const
          ).map((tab) => {
            const active = activeFilter === tab.id;
            const count =
              tab.id === 'all'
                ? fieldPhotos.length
                : fieldPhotos.filter((m) => m.slot === tab.id).length;

            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`border px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors whitespace-nowrap ${
                  active
                    ? 'border-[#111312] bg-[#111312] text-[#C8F31D]'
                    : 'border-black/15 bg-[#F6F7F4] text-[#525C4F] hover:border-black hover:text-[#111312]'
                }`}
              >
                {tab.label}
                {count > 0 && (
                  <span className="font-mono ml-1.5 text-[11px] opacity-80 tabular-nums">
                    ({count})
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Render Uploaded Photos Grid if any exist */}
        {visiblePhotos.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visiblePhotos.map((photo, idx) => (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.06, 0.25) }}
                className="group overflow-hidden border border-black/15 bg-[#F6F7F4]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-white">
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="border-t border-black/10 p-4">
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-wider text-[#2D4A22] uppercase">
                    <span>{photo.slot.replace('_', ' ')}</span>
                    <span>{photo.tag}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-[#111312]">{photo.caption}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        )}

        {/* Dedicated Reserved Photography Frame Slots */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {visibleSlots.map((slot, index) => {
            const Icon = slot.icon;
            const slotPhotos = fieldPhotos.filter((m) => m.slot === slot.id);

            return (
              <motion.div
                key={slot.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="flex flex-col justify-between border border-black/15 bg-[#F6F7F4] p-6"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-black/10 pb-3">
                    <span className="font-mono text-xs font-semibold text-[#2D4A22]">
                      {slot.index} · MEDIA FRAME
                    </span>
                    <Icon className="h-4 w-4 text-[#111312]" aria-hidden="true" />
                  </div>

                  <h3 className="font-editorial mt-4 text-2xl font-medium text-[#111312]">
                    {slot.label}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-[#525C4F]">{slot.aspectLabel}</p>
                  <p className="mt-3 text-xs leading-relaxed text-[#2A2F28]">{slot.description}</p>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between border border-dashed border-black/25 bg-white px-4 py-3 text-xs">
                    <span className="font-mono text-[11px] text-[#525C4F] tabular-nums">
                      {slotPhotos.length > 0
                        ? `${slotPhotos.length} verified photo${slotPhotos.length > 1 ? 's' : ''} live`
                        : 'Dedicated frame ready for photos'}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleUploadTrigger(slot.id)}
                      className="inline-flex items-center gap-1 font-bold tracking-wider text-[#111312] uppercase transition-colors hover:text-[#2D4A22]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      {slotPhotos.length > 0 ? 'Add More' : 'Add Photo'}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
