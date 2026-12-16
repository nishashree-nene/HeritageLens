/**
 * Model Registry
 *
 * Each entry can point to:
 *   modelUrl  — a GLB/GLTF file (local public/ path or remote CDN)
 *   fallback  — "procedural" | "placeholder"
 *
 * Current status: No real GLB models are available.
 * All entries use the procedural fallback renderer in Heritage3DViewer.
 *
 * To add a real model:
 *   1. Drop the .glb file into /public/models/
 *   2. Set modelUrl: '/models/yourfile.glb'
 *
 * Free heritage models:
 *   - Sketchfab (CC0 / CC-BY): https://sketchfab.com/search?q=heritage&features=downloadable
 *   - Smithsonian Open Access: https://3d.si.edu/
 */

export interface ModelEntry {
  id:           string;
  name:         string;
  siteId:       string;
  modelUrl:     string | null;  // null = use procedural fallback
  thumbnailUrl: string;
  description:  string;
  period:       string;
  style:        string;
  scale:        number;
  yOffset:      number;
  annotations:  Annotation[];
  license?:     string;
  source?:      string;
  isHistoric?:  boolean;
}

export interface Annotation {
  id:       string;
  label:    string;
  position: [number, number, number];
  note:     string;
}

export const MODEL_REGISTRY: ModelEntry[] = [
  {
    id:           'mahabalipuram-procedural',
    name:         'Shore Temple, Mahabalipuram (3D)',
    siteId:       'site-002',
    modelUrl:     null,
    thumbnailUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Shore_Temple_2.jpg/640px-Shore_Temple_2.jpg',
    description:  'Procedural 3D representation of the Shore Temple at Mahabalipuram, showing the twin shikhara towers and the compound facing the Bay of Bengal.',
    period:       'Pallava Period — 700–728 CE',
    style:        'Early Dravidian (Pallava)',
    scale:        1,
    yOffset:      0,
    annotations: [
      { id: 'a1', label: 'Main Shikhara',  position: [0.8, 2.5, 0],  note: 'Tallest of the two towers, dedicated to Shiva (Somaskanda)' },
      { id: 'a2', label: 'Second Tower',   position: [-0.8, 1.5, 0], note: 'Smaller tower also dedicated to Shiva; unique double-tower plan' },
      { id: 'a3', label: 'Vishnu Shrine',  position: [0, 0.5, 1],    note: 'Recumbent Vishnu (Anantasayi) shrine — unusual combination with Shiva shrines' },
    ],
    source: 'Procedural model — UNESCO World Heritage Site (1984)',
  },
  {
    id:           'gingee-fort-procedural',
    name:         'Gingee Fort (3D)',
    siteId:       'site-003',
    modelUrl:     null,
    thumbnailUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Rajagiri_citadel_of_Gingee_Fort.jpg/640px-Rajagiri_citadel_of_Gingee_Fort.jpg',
    description:  'Procedural 3D representation of the Rajagiri citadel of Gingee Fort, showing the stepped granite hilltop fortification with watchtowers. Known as the "Troy of the East."',
    period:       'Multi-period: 9th–18th Century CE',
    style:        'Military fortification — multi-dynastic',
    scale:        1,
    yOffset:      0,
    annotations: [
      { id: 'a1', label: 'Rajagiri Citadel', position: [0, 3, 0],    note: 'The highest of the three hills — near-sheer cliffs on three sides' },
      { id: 'a2', label: 'Outer Walls',       position: [2, 0.5, 0],  note: 'Multi-phase defensive walls added by successive dynasties' },
      { id: 'a3', label: 'Granary',           position: [-1, 0.8, 1], note: 'Stored years of provisions — key to surviving the ~8-year Mughal siege' },
    ],
    source: 'Procedural model — ASI-protected monument',
  },
];

export function getModelForSite(siteId: string): ModelEntry | undefined {
  return MODEL_REGISTRY.find((m) => m.siteId === siteId);
}

export function getModelById(id: string): ModelEntry | undefined {
  return MODEL_REGISTRY.find((m) => m.id === id);
}
