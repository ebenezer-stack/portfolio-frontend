// Toutes les infos personnelles du portfolio sont centralisées ici.
// Remplace les liens sociaux, l'email et la photo par les tiens.

export interface NavLink {
  label: string
  to: string
}

export interface SocialLink {
  label: string
  to: string
}

export const profile = {
  fullName: 'AFANTSAO Komi Ebénezer Aménouvévé',
  shortName: 'Ebénezer Afantsao',
  initials: 'EA',
  role: 'Développeur Full-Stack Web & Mobile',
  city: 'Lomé',
  country: 'Togo',
  timezone: 'Africa/Lome',
  // Chemin vers ta photo dans /public (ex: '/portrait.jpg'). Laisse vide pour afficher le cadre par défaut.
  portrait: '',
  available: true,
  status: 'Disponible pour de nouveaux projets',
  headline: [
    'Je conçois des applications web',
    'et mobiles rapides et durables.'
  ],
  intro: 'Je suis AFANTSAO Komi Ebénezer Aménouvévé, développeur full-stack web & mobile basé à Lomé, Togo. Je conçois des solutions sur-mesure (web, mobile et backend) en choisissant toujours les technologies les plus adaptées aux besoins de chaque client.',
  email: 'contact@afantsao.dev',
  // Dépose ton fichier PDF dans /public/cv/cv.pdf
  cvUrl: '/cv/cv.pdf',
  cvFileName: 'CV-AFANTSAO-Komi-Ebenezer.pdf',
  socials: [
    { label: 'GitHub', to: 'https://github.com/' },
    { label: 'LinkedIn', to: 'https://www.linkedin.com/' },
    { label: 'X / Twitter', to: 'https://x.com/' }
  ] satisfies SocialLink[]
}

export const navLinks: NavLink[] = [
  { label: 'Accueil', to: '/' },
  { label: 'Projets', to: '/projets' },
  { label: 'À propos', to: '/a-propos' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' }
]
