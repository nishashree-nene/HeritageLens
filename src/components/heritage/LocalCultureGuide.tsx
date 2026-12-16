/**
 * LocalCultureGuide — Discover Local Shops, Experiences & Food
 *
 * Renders three tabbed sections for a given heritage site:
 *   - Shops      : category-based shop recommendations with map links
 *   - Experiences: cultural activities and heritage walks
 *   - Food       : local and regional food suggestions
 *
 * Honesty design principles:
 *   - No invented shop names, addresses, ratings, or hours
 *   - All map links open live Google Maps searches
 *   - Each card shows a clear data-caveat badge
 *   - "verified" flag only shown for permanent, well-documented attractions
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag, Sparkles, Utensils, MapPin, ExternalLink,
  Navigation, Info, CheckCircle, Clock, ChevronRight,
  AlertCircle, ZoomIn, X, Star,
} from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { getLocalCultureForSite } from '../../data/localCulture';
import type {
  LocalShopSuggestion,
  CulturalExperience,
  LocalFoodSuggestion,
} from '../../data/localCulture';

// ─── Section tab ids ─────────────────────────────────────────────────────────

type DiscoverTab = 'shops' | 'experiences' | 'food';

// ─── Image lightbox ──────────────────────────────────────────────────────────

function ImageLightbox({
  src,
  alt,
  credit,
  onClose,
}: {
  src: string;
  alt: string;
  credit?: string;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
        className="relative max-w-3xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          aria-label="Close image"
        >
          <X className="h-5 w-5" />
        </button>
        <img
          src={src}
          alt={alt}
          className="w-full rounded-2xl object-contain max-h-[75vh]"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Shore_Temple_2.jpg/640px-Shore_Temple_2.jpg';
          }}
        />
        {credit && (
          <p className="mt-2 text-center text-stone-500 text-xs">{credit}</p>
        )}
      </motion.div>
    </motion.div>
  );
}

// ─── Shop card ───────────────────────────────────────────────────────────────

function ShopCard({ shop }: { shop: LocalShopSuggestion }) {
  const [lightbox, setLightbox] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="heritage-card overflow-hidden flex flex-col"
      >
        {/* Image */}
        <div className="relative h-44 overflow-hidden flex-shrink-0 group">
          <img
            src={imgError
              ? 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Shore_Temple_2.jpg/640px-Shore_Temple_2.jpg'
              : shop.imageUrl}
            alt={shop.imageAlt}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={() => setImgError(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          {/* Zoom button */}
          <button
            onClick={() => setLightbox(true)}
            className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100"
            aria-label="View larger image"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>

          {/* Category pill */}
          <div className="absolute bottom-2 left-2">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-yellow-500/90 text-black">
              {shop.categoryName.split(' ')[0]}
            </span>
          </div>

          {/* Verified badge */}
          {shop.verified && (
            <div className="absolute top-2 left-2">
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 border border-emerald-500/30 text-emerald-300">
                <CheckCircle className="h-2.5 w-2.5" />Verified
              </span>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-4 flex flex-col flex-1">
          <h3 className="font-serif text-stone-100 font-semibold text-sm leading-snug mb-1">
            {shop.categoryName}
          </h3>

          {shop.approxDistanceKm !== undefined && (
            <div className="flex items-center gap-1 text-yellow-500 text-xs mb-2">
              <Navigation className="h-3 w-3" />
              <span>~{shop.approxDistanceKm} km from monument</span>
            </div>
          )}

          <p className="text-stone-400 text-xs leading-relaxed mb-3 flex-1">
            {shop.description}
          </p>

          {/* Examples */}
          <div className="flex flex-wrap gap-1 mb-3">
            {shop.examples.slice(0, 4).map((ex) => (
              <span
                key={ex}
                className="px-2 py-0.5 rounded-full text-[10px] bg-stone-800 border border-stone-700 text-stone-400"
              >
                {ex}
              </span>
            ))}
          </div>

          {shop.priceContext && (
            <p className="text-stone-600 text-xs mb-3 flex items-center gap-1">
              <Star className="h-3 w-3 text-yellow-700" />
              {shop.priceContext}
            </p>
          )}

          {/* Honesty note */}
          <div className="flex items-start gap-1.5 p-2 rounded-lg bg-amber-500/5 border border-amber-500/15 mb-3">
            <AlertCircle className="h-3 w-3 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-amber-700 text-[10px] leading-relaxed">{shop.note}</p>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <a
              href={shop.mapSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 hover:bg-yellow-500/20 transition-colors text-xs font-semibold"
              aria-label={`Search for ${shop.categoryName} on map`}
            >
              <MapPin className="h-3.5 w-3.5" />
              View on Map
            </a>
            {shop.imageCredit && (
              <button
                onClick={() => setLightbox(true)}
                className="px-3 py-2 rounded-xl border border-stone-700 text-stone-400 hover:text-stone-200 hover:border-stone-600 transition-colors text-xs"
                aria-label="View photo"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {shop.imageCredit && (
            <p className="text-stone-700 text-[10px] mt-2 leading-tight">
              📷 {shop.imageCredit}
            </p>
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {lightbox && (
          <ImageLightbox
            src={shop.imageUrl}
            alt={shop.imageAlt}
            credit={shop.imageCredit}
            onClose={() => setLightbox(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Experience card ─────────────────────────────────────────────────────────

const AVAILABILITY_STYLE: Record<string, { color: string; label: string }> = {
  permanent:    { color: 'text-emerald-400', label: 'Always Available' },
  seasonal:     { color: 'text-yellow-400',  label: 'Seasonal'         },
  bookable:     { color: 'text-blue-400',    label: 'Bookable'         },
  spontaneous:  { color: 'text-purple-400',  label: 'Drop-in'         },
};

function ExperienceCard({ exp }: { exp: CulturalExperience }) {
  const [expanded, setExpanded] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  const [imgError, setImgError] = useState(false);
  const avail = AVAILABILITY_STYLE[exp.availability] ?? AVAILABILITY_STYLE.permanent;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="heritage-card overflow-hidden"
      >
        {/* Image */}
        <div className="relative h-44 overflow-hidden group">
          <img
            src={imgError
              ? 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Shore_Temple_2.jpg/640px-Shore_Temple_2.jpg'
              : exp.imageUrl}
            alt={exp.imageAlt}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={() => setImgError(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          <button
            onClick={() => setLightbox(true)}
            className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100"
            aria-label="View larger image"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>

          <div className="absolute top-2 left-2 flex gap-1.5">
            {exp.verified && (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 border border-emerald-500/30 text-emerald-300">
                <CheckCircle className="h-2.5 w-2.5" />Verified
              </span>
            )}
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
              exp.availability === 'permanent'
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                : exp.availability === 'seasonal'
                  ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400'
                  : 'bg-blue-500/10 border-blue-500/20 text-blue-400'
            }`}>
              {avail.label}
            </span>
          </div>

          <div className="absolute bottom-2 left-2">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-stone-800/80 text-stone-300 border border-stone-700">
              {exp.categoryLabel}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-4">
          <h3 className="font-serif text-stone-100 font-semibold text-sm leading-snug mb-0.5">
            {exp.title}
          </h3>

          {exp.title_ta && (
            <p className="text-stone-600 text-[10px] mb-2">{exp.title_ta}</p>
          )}

          <div className="flex flex-wrap gap-3 mb-2">
            {exp.location && (
              <span className="flex items-center gap-1 text-stone-500 text-xs">
                <MapPin className="h-3 w-3 flex-shrink-0" />{exp.location}
              </span>
            )}
            {exp.estimatedDuration && (
              <span className="flex items-center gap-1 text-stone-500 text-xs">
                <Clock className="h-3 w-3 flex-shrink-0" />{exp.estimatedDuration}
              </span>
            )}
          </div>

          <p className="text-stone-400 text-xs leading-relaxed mb-3">
            {exp.description}
          </p>

          {/* Expandable: cultural background + etiquette */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-1 pb-3 space-y-3">
                  <div className="p-3 rounded-xl bg-stone-900/60 border border-stone-800">
                    <p className="text-yellow-600 text-[10px] font-bold uppercase tracking-wider mb-1">
                      Cultural Background
                    </p>
                    <p className="text-stone-400 text-xs leading-relaxed">
                      {exp.culturalBackground}
                    </p>
                  </div>
                  {exp.etiquetteNote && (
                    <div className="p-3 rounded-xl bg-blue-500/5 border border-blue-500/15">
                      <p className="text-blue-400 text-[10px] font-bold uppercase tracking-wider mb-1">
                        Visitor Etiquette
                      </p>
                      <p className="text-stone-400 text-xs leading-relaxed">
                        {exp.etiquetteNote}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Actions */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-700 text-stone-400 hover:text-stone-200 hover:border-stone-600 transition-colors text-xs"
            >
              <Info className="h-3.5 w-3.5" />
              {expanded ? 'Less' : 'Cultural Context'}
              <ChevronRight className={`h-3 w-3 transition-transform ${expanded ? 'rotate-90' : ''}`} />
            </button>

            {exp.mapSearchUrl && (
              <a
                href={exp.mapSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 hover:bg-yellow-500/20 transition-colors text-xs font-semibold"
                aria-label={`Find ${exp.title} on map`}
              >
                <Navigation className="h-3.5 w-3.5" />
                Directions
              </a>
            )}

            {exp.externalUrl && (
              <a
                href={exp.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-700 text-stone-400 hover:text-stone-200 transition-colors text-xs"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Learn More
              </a>
            )}
          </div>

          {exp.imageCredit && (
            <p className="text-stone-700 text-[10px] mt-2">
              📷 {exp.imageCredit}
            </p>
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {lightbox && (
          <ImageLightbox
            src={exp.imageUrl}
            alt={exp.imageAlt}
            credit={exp.imageCredit}
            onClose={() => setLightbox(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Food card ───────────────────────────────────────────────────────────────

function FoodCard({ food }: { food: LocalFoodSuggestion }) {
  const [expanded, setExpanded] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="heritage-card overflow-hidden"
      >
        {/* Image */}
        <div className="relative h-40 overflow-hidden group">
          <img
            src={imgError
              ? 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Shore_Temple_2.jpg/640px-Shore_Temple_2.jpg'
              : food.imageUrl}
            alt={food.imageAlt}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={() => setImgError(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          <button
            onClick={() => setLightbox(true)}
            className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100"
            aria-label="View larger image"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>

          {food.dietaryNote && (
            <div className="absolute bottom-2 left-2">
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                food.dietaryNote.toLowerCase().includes('vegetarian') || food.dietaryNote.toLowerCase().includes('vegan')
                  ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300'
                  : 'bg-orange-500/20 border-orange-500/30 text-orange-300'
              }`}>
                {food.dietaryNote.split(' ')[0]}
              </span>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-serif text-stone-100 font-semibold text-sm leading-snug">
              {food.name}
            </h3>
            {food.verified && (
              <CheckCircle className="h-3.5 w-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
            )}
          </div>

          {food.name_ta && (
            <p className="text-stone-600 text-[10px] mb-2">{food.name_ta}</p>
          )}

          <p className="text-stone-400 text-xs leading-relaxed mb-2">
            {food.description}
          </p>

          {food.priceContext && (
            <p className="text-stone-600 text-xs mb-2 flex items-center gap-1">
              <Star className="h-3 w-3 text-yellow-700" />{food.priceContext}
            </p>
          )}

          {/* Where to find */}
          <div className="flex items-start gap-1.5 p-2 rounded-lg bg-stone-900/50 border border-stone-800 mb-3">
            <MapPin className="h-3 w-3 text-yellow-600 flex-shrink-0 mt-0.5" />
            <p className="text-stone-500 text-xs">{food.whereToFind}</p>
          </div>

          {/* Expandable cultural context */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="pb-3">
                  <div className="p-3 rounded-xl bg-stone-900/60 border border-stone-800">
                    <p className="text-yellow-600 text-[10px] font-bold uppercase tracking-wider mb-1">
                      Cultural Context
                    </p>
                    <p className="text-stone-400 text-xs leading-relaxed">
                      {food.culturalContext}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Actions */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-700 text-stone-400 hover:text-stone-200 hover:border-stone-600 transition-colors text-xs"
            >
              <Info className="h-3.5 w-3.5" />
              {expanded ? 'Less' : 'Why Try It?'}
              <ChevronRight className={`h-3 w-3 transition-transform ${expanded ? 'rotate-90' : ''}`} />
            </button>

            <a
              href={food.mapSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 hover:bg-yellow-500/20 transition-colors text-xs font-semibold"
              aria-label={`Find ${food.name} on map`}
            >
              <MapPin className="h-3.5 w-3.5" />
              Find Nearby
            </a>
          </div>

          {food.imageCredit && (
            <p className="text-stone-700 text-[10px] mt-2">
              📷 {food.imageCredit}
            </p>
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {lightbox && (
          <ImageLightbox
            src={food.imageUrl}
            alt={food.imageAlt}
            credit={food.imageCredit}
            onClose={() => setLightbox(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Main component ──────────────────────────────────────────────────────────

interface LocalCultureGuideProps {
  siteId: string;
}

export function LocalCultureGuide({ siteId }: LocalCultureGuideProps) {
  const [activeTab, setActiveTab] = useState<DiscoverTab>('shops');
  const data = getLocalCultureForSite(siteId);

  if (!data) {
    return (
      <div className="py-16 text-center">
        <div className="text-4xl mb-3">🗺️</div>
        <p className="text-stone-500 text-sm">
          Local discovery content coming soon for this site.
        </p>
      </div>
    );
  }

  const tabs: { id: DiscoverTab; label: string; icon: typeof ShoppingBag; count: number }[] = [
    { id: 'shops',       label: 'Local Shops',   icon: ShoppingBag, count: data.shops.length },
    { id: 'experiences', label: 'Experiences',   icon: Sparkles,    count: data.experiences.length },
    { id: 'food',        label: 'Local Food',    icon: Utensils,    count: data.food.length },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="heritage-card p-5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center flex-shrink-0">
            <MapPin className="h-5 w-5 text-yellow-500" />
          </div>
          <div>
            <h2 className="font-serif text-stone-100 text-lg font-semibold mb-1">
              Discover Local Culture
            </h2>
            <p className="text-stone-400 text-sm leading-relaxed">
              {data.areaIntro}
            </p>
          </div>
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all border flex-shrink-0 ${
                active
                  ? 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30'
                  : 'text-stone-500 border-stone-700 hover:text-stone-300 hover:border-stone-600 hover:bg-white/5'
              }`}
              aria-pressed={active}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                active ? 'bg-yellow-500/20 text-yellow-300' : 'bg-stone-800 text-stone-500'
              }`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Honesty disclaimer */}
      <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-stone-900/50 border border-stone-800">
        <AlertCircle className="h-4 w-4 text-stone-500 flex-shrink-0 mt-0.5" />
        <p className="text-stone-500 text-xs leading-relaxed">
          <span className="text-stone-400 font-semibold">About these suggestions: </span>
          {data.dataCaveat}
        </p>
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        {activeTab === 'shops' && (
          <motion.div
            key="shops"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {data.shops.map((shop) => (
              <ShopCard key={shop.id} shop={shop} />
            ))}
          </motion.div>
        )}

        {activeTab === 'experiences' && (
          <motion.div
            key="experiences"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {data.experiences.map((exp) => (
              <ExperienceCard key={exp.id} exp={exp} />
            ))}
          </motion.div>
        )}

        {activeTab === 'food' && (
          <motion.div
            key="food"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {data.food.map((f) => (
              <FoodCard key={f.id} food={f} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Visitor tips */}
      <div className="heritage-card p-5">
        <h3 className="font-serif text-stone-100 text-base font-semibold mb-4 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-yellow-500" />
          Visitor Tips for {data.siteName.split(',')[0]}
        </h3>
        <ul className="space-y-2.5">
          {data.visitorTips.map((tip, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <div className="w-5 h-5 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-yellow-500 text-[10px] font-bold">{i + 1}</span>
              </div>
              <p className="text-stone-400 text-xs leading-relaxed">{tip}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Maps CTA */}
      <div className="heritage-card p-5 flex flex-col sm:flex-row items-center gap-4 justify-between">
        <div>
          <h3 className="font-serif text-stone-100 text-sm font-semibold mb-0.5">
            Explore the full area on Google Maps
          </h3>
          <p className="text-stone-500 text-xs">
            Find shops, restaurants, and attractions in real time near {data.siteName.split(',')[0]}.
          </p>
        </div>
        <a
          href={`https://www.google.com/maps/search/things+to+do+near+${encodeURIComponent(data.siteName)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0"
          aria-label="Explore full area on Google Maps"
        >
          <Button variant="gold" size="sm" icon={<ExternalLink className="h-3.5 w-3.5" />}>
            Open in Google Maps
          </Button>
        </a>
      </div>
    </div>
  );
}
