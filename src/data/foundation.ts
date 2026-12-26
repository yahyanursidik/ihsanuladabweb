/**
 * Legal and contact facts of the foundation, copied from its official documents:
 * the Minister of Law decree (21 May 2025), notarial deed no. 11 (19 May 2025)
 * and the NIB (28 May 2025).
 *
 * Do not add the documents themselves to `public/`: they contain the national ID
 * numbers (NIK) of the board members.
 */
export const foundation = {
  legalName: 'Yayasan Pendidikan Ihsanul Adab',
  decree: 'AHU-0008837.AH.01.04.Tahun 2025',
  register: 'AHU-0014592.AH.01.12.Tahun 2025',
  deed: '11',
  notary: 'Refi Juwono Ranadi, S.H., M.Kn.',
  nib: '2805250031712',
  kbli: '85500',
  established: '2025-05-21',
  registryUrl: 'https://ahu.go.id/pencarian/profil-yayasan',
  ossUrl: 'https://oss.go.id',
  address: {
    street: 'Grand Sariwangi Kav. I No. 33, Sariwangi, Parongpong',
    locality: 'Kabupaten Bandung Barat',
    region: 'Jawa Barat',
    postalCode: '40559',
    country: 'ID',
  },
  email: 'salam@ihsanuladab.or.id',
  phone: '+62 851-7967-6003',
  whatsapp: 'https://wa.me/6285179676003',
  links: 'https://berbagi.link/ypihsanuladab',
  lms: 'https://hub.ihsanuladab.or.id/',
  instagram: 'https://www.instagram.com/ypihsanuladab/',
  linkedin: 'https://www.linkedin.com/company/yayasan-pendidikan-ihsanul-adab',
  // Organs of the foundation as listed in the annex of the decree.
  board: [
    { name: 'Yahya Nursidik', role: 'trustee' },
    { name: 'Muhammad Bisri Mustofa', role: 'chair' },
    { name: 'Taufik Rendi Anggara', role: 'secretary' },
    { name: 'Agus Gunawan', role: 'treasurer' },
    { name: 'Darizki Pratama', role: 'supervisor' },
  ],
} as const;

/** WhatsApp link with the message already written. Opening it sends nothing. */
export const contactUrl = (message: string) => `${foundation.whatsapp}?text=${encodeURIComponent(message)}`;

export type BoardRole = (typeof foundation.board)[number]['role'];
