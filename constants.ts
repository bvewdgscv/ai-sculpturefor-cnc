
import type { Material, Style, Resolution } from './types';

export const MATERIALS: Material[] = [
  { name: 'Classic Wood', id: 'classic-wood' },
  { name: 'Rosewood', id: 'rosewood' },
  { name: 'Russian Oak', id: 'russian-oak' },
  { name: 'Marbled Stone', id: 'marbled-stone' },
  { name: 'Veined Stone', id: 'veined-stone' },
  { name: 'Brown Clay', id: 'brown-clay' },
  { name: 'White Clay', id: 'white-clay' },
];

export const STYLES: Style[] = [
  { name: 'Baroque Carving', id: 'baroque' },
  { name: 'Art Deco Relief', id: 'art-deco' },
  { name: 'Modern Abstract', id: 'modern-abstract' },
  { name: 'Ancient Greek', id: 'ancient-greek' },
  { name: 'Gothic', id: 'gothic' },
];

export const RESOLUTIONS: Resolution[] = [
  { name: 'SD', id: 'sd' },
  { name: 'HD', id: 'hd' },
  { name: '4K', id: '4k' },
];
