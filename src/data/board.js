// ─────────────────────────────────────────────────────────────────────────────
//  BOARD MEMBERS  (shown in this order; the FIRST one gets the big tile)
//
//  Photo:  public/images/crew/<img>     (same files as before)
//  fit:    { z, x, y } → zoom + shift so every face lands at the same size and
//          position on the tile, whatever the original framing.
//            z = zoom (1 = as-is)   x / y = shift in % of the tile
//          If you add a new member, start with  fit: { z: 1, x: 0, y: 0 }
//          and nudge until the face sits in the upper-middle of the tile.
//
//  Photos have a flat #ac1d21 background, so zooming out (z < 1) never shows a seam.
// ─────────────────────────────────────────────────────────────────────────────
export const board = [
  {
    id: 'mahar-fkih-hassen',
    first: 'Mahar',
    last: 'Fkih Hassen',
    role: { en: 'President', fr: 'Présidente' },
    img: 'mahar-fkih-hassen.jpg',
    fit: { z: 0.98, x: -1.7, y: 1.6 },
  },
  {
    id: 'isra-nasr',
    first: 'Isra',
    last: 'Nasr',
    role: { en: 'Sponsorship and Partnership Manager', fr: 'Responsable sponsoring et partenariats' },
    img: 'isra-nasr.jpg',
    fit: { z: 0.88, x: 8.8, y: -0.9 },
  },
  {
    id: 'sirine-cherni',
    first: 'Sirine',
    last: 'Cherni',
    role: { en: 'General Secretary', fr: 'Secrétaire générale' },
    img: 'sirine-cherni.jpg',
    fit: { z: 1.0, x: -7.9, y: 5.0 },
  },
  {
    id: 'ahmed-ben-mechria',
    first: 'Ahmed',
    last: 'Ben Mechria',
    role: { en: 'Logistics Manager', fr: 'Responsable logistique' },
    img: 'ahmed-ben-mechria.jpg',
    fit: { z: 1.14, x: 0.9, y: 11.7 },
  },
  {
    id: 'arwa-wardi',
    first: 'Arwa',
    last: 'Wardi',
    role: { en: 'Treasurer', fr: 'Trésorière' },
    img: 'arwa-wardi.jpg',
    fit: { z: 0.95, x: -2.6, y: 1.1 },
  },
  {
    id: 'issra-mrabet',
    first: 'Issra',
    last: 'Mrabet',
    role: { en: 'Media Manager', fr: 'Responsable média' },
    img: 'issra-mrabet.jpg',
    fit: { z: 1.02, x: 3.8, y: 5.4 },
  },
  {
    id: 'malak-chartaoui',
    first: 'Malak',
    last: 'Chartaoui',
    role: { en: 'Human Resources and Training Manager', fr: 'Responsable RH et formation' },
    img: 'malak-chartaoui.jpg',
    fit: { z: 1.08, x: 1.1, y: 4.4 },
  },
  {
    id: 'ahmed-cherif',
    first: 'Ahmed',
    last: 'Cherif',
    role: { en: 'Software Team Chief', fr: 'Chef de l’équipe logiciel' },
    img: 'ahmed-cherif.jpg',
    fit: { z: 1.15, x: 2.3, y: 10.5 },
  },
  {
    id: 'edriss-amamou',
    first: 'Edriss',
    last: 'Amamou',
    role: { en: 'Mechanical Team Chief', fr: 'Chef de l’équipe mécanique' },
    img: 'edriss-amamou.jpg',
    fit: { z: 1.12, x: 3.6, y: 3.8 },
  },
  {
    id: 'houssem-ksibi',
    first: 'Houssem',
    last: 'Ksibi',
    role: { en: 'Mechanical Team Chief', fr: 'Chef de l’équipe mécanique' },
    img: 'houssem-ksibi.jpg',
    fit: { z: 1.16, x: 0.3, y: 12.6 },
  },
  {
    id: 'farouk-mastouri',
    first: 'Farouk',
    last: 'Mastouri',
    role: { en: 'Technical Manager', fr: 'Responsable technique' },
    img: 'farouk-mastouri.jpg',
    fit: { z: 0.91, x: 2.5, y: 1.9 },
  },
]
