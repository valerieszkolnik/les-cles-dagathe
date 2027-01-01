export const BRAND_NAME = "Les Clés d'Agathé"

export const EMAILJS_CONFIG = {
  serviceId: "service_623ltbh",
  adminTemplateId: "template_gdo3ix3",
  clientTemplateId: "template_bryiu78",
  publicKey: "fA_-5irP2ejKTj9Xz",
}

export const SUPABASE_URL = "https://rbdkzakbqomiphfqqkir.supabase.co"
export const SUPABASE_ANON_KEY = "sb_publishable_GZYooJ5e2lWDvoUVxH6UuA_ecofuWMr"

export const DEFAULT_STAY_ACCESS_CODE = "MARTIN26"
export const CHECKIN_CODE_REVEAL_HOURS = 48

export const NEIGHBORHOODS = [
  { id: 'mont-saint-martin', label: 'Mont Saint-Martin', multiplier: 1.25 },
  { id: 'la-conque', label: 'La Conque & Falaises', multiplier: 1.22 },
  { id: 'richelieu', label: 'Richelieu', multiplier: 1.15 },
  { id: 'rochelongue', label: 'Rochelongue', multiplier: 1.15 },
  { id: 'port-marinas', label: 'Le Port / Marinas', multiplier: 1.10 },
  { id: 'la-roquille', label: 'La Roquille', multiplier: 1.00 },
]

export const PROPERTY_TYPES = [
  { id: 'appartement-mer', label: 'Appartement vue mer', basePrice: 110 },
  { id: 'maison-marina', label: 'Maison / Marina', basePrice: 185 },
  { id: 'villa-piscine', label: 'Villa avec piscine', basePrice: 340 },
]

export const SEASON_PERIODS = [
  { id: 'ete', label: 'Été uniquement (Juil–Août)', nights: 62 },
  { id: 'avril-octobre', label: 'Avril à Octobre', nights: 214 },
  { id: 'toute-annee', label: "Toute l'année", nights: 300 },
]

export const PRICE_PER_EXTRA_GUEST = 12
export const BASE_CAPACITY = 2
export const MIN_CAPACITY = 2
export const MAX_CAPACITY = 10
export const COMMISSION_RATE = 0.25
export const OCCUPANCY_LOW = 0.55
export const OCCUPANCY_HIGH = 0.78

export const GUEST_STAY = {
  propertyName: 'Villa Saint-Martin',
  location: "Cap d'Agde",
  checkIn: '2027-07-18',
  checkOut: '2027-07-25',
  conciergePhone: '+33467000000',
  conciergeWhatsapp: '33611223344',
}

export const ACCESS_CODES = {
  portal: { label: 'Code Portail / Boîte à clés', value: '4892#' },
  wifi: { label: 'Code Wi-Fi', value: 'VillaSM-2027!' },
}

export const QUICK_GUIDES = [
  {
    id: 'clim-volets',
    title: 'Climatisation & Volets',
    content:
      "La télécommande de la climatisation est sur la table du salon (mode auto conseillé, 24°C). Les volets électriques se commandent via les interrupteurs muraux près de chaque baie vitrée ; maintenir 2 secondes pour l'ouverture complète.",
  },
  {
    id: 'piscine-jacuzzi',
    title: 'Piscine & Jacuzzi',
    content:
      "Le jacuzzi se met en route via le panneau situé côté terrasse (chauffe en 30 min). La piscine est traitée au sel, pensez à rincer les pieds avant d'y accéder. Bâche à relancer le soir pour conserver la chaleur.",
  },
  {
    id: 'consignes-depart',
    title: 'Consignes de départ',
    content:
      "Merci de laisser la vaisselle propre, fermer volets et fenêtres, régler la climatisation sur 26°C et déposer les clés dans la boîte à clés. Un dernier rapport photo vous sera envoyé après notre passage.",
  },
]

export const CONCIERGE_EXTRAS = [
  {
    id: 'frigo-rempli',
    title: "Frigo rempli à l'arrivée",
    description:
      'Produits frais et essentiels sélectionnés, livrés avant votre arrivée.',
    price: 85,
    priceLabel: '85 €',
  },
  {
    id: 'chef-prive',
    title: 'Chef privé à la villa',
    description: 'Un chef à domicile pour un dîner sur-mesure, en famille ou entre amis.',
    price: 140,
    priceLabel: 'à partir de 140 €',
  },
  {
    id: 'location-bateau',
    title: 'Location bateau sans permis / skipper',
    description: "Au Port du Cap d'Agde, avec ou sans skipper selon votre envie.",
    price: 290,
    priceLabel: '290 €',
  },
  {
    id: 'menage-intermediaire',
    title: 'Ménage intermédiaire',
    description: 'Un passage de ménage complet en cours de séjour.',
    price: 65,
    priceLabel: '65 €',
  },
  {
    id: 'transfert-gare-aeroport',
    title: 'Transfert Gare TGV Agde / Aéroport Béziers',
    description: 'Prise en charge privée, aller simple.',
    price: 45,
    priceLabel: '45 €',
  },
]

export const SIGNATURE_PROPERTIES = [
  {
    id: 'villa-horizon',
    name: 'Villa Horizon',
    location: 'Mont Saint-Martin',
    bedrooms: 5,
    capacity: 10,
    hasPool: true,
    brescouView: true,
    priceFromWeek: 4200,
    gradient:
      'linear-gradient(155deg, #F4EFE6 0%, #E2CDA8 30%, #9FBDB5 65%, #4F7A74 100%)',
    tagline: 'Panorama absolu sur le fort de Brescou',
    description:
      "Perchée sur les hauteurs de Mont Saint-Martin, la Villa Horizon déroule une vue imprenable sur le fort de Brescou et la grande bleue. Cinq suites raffinées, piscine à débordement et terrasses en teck en font la propriété la plus demandée de la collection.",
    amenities: [
      'Piscine à débordement chauffée',
      'Vue directe sur le fort de Brescou',
      '5 suites climatisées avec salle de bain privative',
      'Cuisine d\'été équipée et plancha',
      'Jacuzzi et solarium panoramique',
    ],
  },
  {
    id: 'residence-marina-ponton',
    name: 'Résidence Marina & Ponton',
    location: 'Le Port',
    bedrooms: 3,
    capacity: 6,
    hasPool: false,
    brescouView: false,
    priceFromWeek: 2600,
    gradient:
      'linear-gradient(155deg, #EFEAE0 0%, #C9D6D2 35%, #7FA3A8 70%, #335C66 100%)',
    tagline: 'Ponton privé, pieds dans l\'eau',
    description:
      "Au cœur du Port du Cap d'Agde, cette résidence offre un ponton privé pour votre bateau et un accès direct aux marinas. Décoration contemporaine épurée, terrasse filante vue port : l'adresse idéale pour les amateurs de navigation.",
    amenities: [
      'Ponton privé (jusqu\'à 8m)',
      'Terrasse filante vue marina',
      '3 chambres, décoration contemporaine',
      'Accès direct aux commerces du Port',
      'Climatisation réversible intégrale',
    ],
  },
  {
    id: 'villa-des-pins',
    name: 'Villa des Pins',
    location: 'Richelieu',
    bedrooms: 4,
    capacity: 8,
    hasPool: true,
    brescouView: false,
    priceFromWeek: 3400,
    gradient:
      'linear-gradient(155deg, #F2EEE3 0%, #D9C9A3 30%, #8FAE8A 65%, #3F5C42 100%)',
    tagline: 'Jardin ombragé de pins centenaires',
    description:
      "Nichée dans un écrin de pins parasols à Richelieu, la Villa des Pins offre calme et intimité à quelques minutes des plages. Sa piscine entourée de bois exotique et son jardin paysager en font une retraite familiale très prisée.",
    amenities: [
      'Piscine privée entourée de bois exotique',
      'Jardin paysager ombragé, pins centenaires',
      '4 chambres, literie 5 étoiles',
      'Barbecue et salon d\'extérieur couvert',
      'Quartier résidentiel calme et sécurisé',
    ],
  },
]

export const MANIFESTO_QUOTE = {
  text: "Nous ne gérons pas des locations. Nous prenons soin de résidences qu'on nous confie, pour des voyageurs qu'on choisit.",
  author: 'Valérie, fondatrice',
}

export const HOTEL_COMMITMENTS = [
  {
    id: 'shooting-redaction',
    title: 'Shooting photo & rédaction sur-mesure',
    description:
      "Un photographe professionnel met en lumière votre bien, accompagné d'une rédaction éditoriale qui raconte son histoire.",
  },
  {
    id: 'linge-5-etoiles',
    title: 'Linge de maison 5 étoiles fourni',
    description:
      'Parure hôtelière haut de gamme, renouvelée à chaque séjour, pour une expérience irréprochable.',
  },
  {
    id: 'selection-voyageurs',
    title: 'Sélection rigoureuse des voyageurs',
    description:
      'Chaque demande est étudiée avec soin : vérification d\'identité, avis vérifiés, dépôt de garantie systématique.',
  },
  {
    id: 'intendance-technique',
    title: 'Intendance technique & piscine 7j/7',
    description:
      "Un intendant dédié veille sur la villa, la piscine et les équipements toute l'année, week-ends compris.",
  },
]

export const LIFESTYLE_EXPERIENCES = [
  {
    id: 'sortie-brescou',
    title: 'Sortie privée vers le Fort de Brescou',
    description:
      "Embarquement privatisé pour explorer l'îlot volcanique et son fort historique, au large du Cap d'Agde.",
  },
  {
    id: 'chef-prive-villa',
    title: 'Chef privé à la villa',
    description:
      'Un chef dresse une table gastronomique sur votre terrasse, au rythme de produits locaux et de saison.',
  },
  {
    id: 'accueil-caves-herault',
    title: 'Accueil personnalisé & caves de l\'Hérault',
    description:
      "Accueil en villa suivi d'une découverte des domaines viticoles confidentiels de l'arrière-pays héraultais.",
  },
]

export const ONBOARDING_STEPS = [
  {
    id: 'estimation-visite',
    title: 'Estimation & visite conseil',
    description:
      'Un conseiller visite votre bien, affine l\'estimation de revenus et définit le positionnement tarifaire.',
  },
  {
    id: 'shooting-mise-en-ligne',
    title: 'Shooting photo & mise en ligne',
    description:
      "Séance photo professionnelle, rédaction de l'annonce et diffusion sur nos canaux de distribution sélectifs.",
  },
  {
    id: 'gestion-versements',
    title: 'Gestion complète & versements mensuels',
    description:
      'Réservations, voyageurs, ménage et entretien gérés de A à Z ; revenus nets versés chaque mois.',
  },
]

export const FAQ_ITEMS = [
  {
    id: 'disponibilite-personnelle',
    question: 'Puis-je récupérer ma villa quand je le souhaite ?',
    answer:
      "Oui. Depuis votre Espace Propriétaire, vous bloquez vos propres séjours en un clic, sans limite, tant que la période n'est pas déjà réservée par un voyageur.",
  },
  {
    id: 'assurance-sejours',
    question: 'Mon bien est-il assuré pendant les séjours ?',
    answer:
      "Chaque réservation est couverte par une assurance responsabilité civile voyageurs et un dépôt de garantie systématiquement collecté avant l'arrivée.",
  },
  {
    id: 'selection-voyageurs-faq',
    question: 'Comment sont sélectionnés les voyageurs ?',
    answer:
      "Vérification d'identité, historique d'avis et dépôt de garantie sont systématiques. Nous refusons toute demande ne correspondant pas à l'esprit de la villa.",
  },
  {
    id: 'engagement-duree',
    question: 'Quelle est la durée d\'engagement avec Les Clés d\'Agathé ?',
    answer:
      'Aucun engagement de longue durée : un préavis court suffit si vous souhaitez reprendre la pleine gestion de votre bien.',
  },
  {
    id: 'securite-financiere-versements',
    question: 'Sécurité financière & versements : comment sont payés les loyers ?',
    answer:
      "Les loyers sont versés directement sur votre compte bancaire, via Stripe Connect et les virements directs des plateformes — aucun fonds ne transite jamais par un compte tiers. Les Clés d'Agathé facture uniquement sa prestation de conciergerie, à hauteur de 25 % HT, dans le cadre d'un mandat de prestation écrit.",
  },
]

export const PAYOUT_TRANSPARENCY_NOTE =
  "Encaissement direct : vos loyers sont versés sur votre compte bancaire via Stripe Connect et les virements directs des plateformes, sans transit par un compte tiers. Les Clés d'Agathé facture uniquement sa prestation de conciergerie (25 % HT), encadrée par un mandat de prestation écrit."

export const PRESTIGE_COMMITMENTS = [
  { id: 'caution-digitale', label: 'Caution digitale sécurisée' },
  {
    id: 'inventaire-photo',
    label: 'Inventaire photographique horodaté après chaque départ',
  },
  {
    id: 'intendance-hivernale',
    label: "Forfait d'intendance hivernale hors saison",
  },
  { id: 'clause-discretion', label: 'Clause de discrétion inscrite au mandat' },
  {
    id: 'equipe-locale',
    label: "Équipe locale basée à l'année au Cap d'Agde (< 20 min)",
  },
]

export const OWNER_PROPERTY = {
  name: 'Villa Saint-Martin',
  location: "Cap d'Agde",
}

export const OWNER_FINANCIALS = {
  netRevenue: 18450,
  occupancyRate: 0.84,
  guestRating: 4.96,
}

export const CLEANING_REPORT = {
  validatedLabel: 'Contrôle validé — Aujourd\'hui à 14h20',
  housekeeperNote:
    "RAS après le départ des voyageurs : literie changée, piscine traitée, aucun dommage constaté. Villa prête pour la prochaine arrivée.",
  checkpoints: [
    { id: 'salon-sejour', title: 'Salon & Séjour', status: 'Conforme' },
    {
      id: 'piscine-plage',
      title: 'Piscine & Plage immergée',
      status: 'Conforme',
    },
    { id: 'terrasse-mer', title: 'Terrasse vue mer', status: 'Conforme' },
    { id: 'suite-parentale', title: 'Suite parentale', status: 'Conforme' },
  ],
}

export const UPCOMING_BOOKINGS = [
  {
    id: 'booking-1',
    guestName: 'Famille Dubreuil',
    checkIn: '2027-07-18',
    checkOut: '2027-07-25',
    status: 'Confirmé',
  },
  {
    id: 'booking-2',
    guestName: 'M. & Mme Hartmann',
    checkIn: '2027-08-02',
    checkOut: '2027-08-16',
    status: 'Confirmé',
  },
  {
    id: 'booking-3',
    guestName: 'Famille Costa',
    checkIn: '2027-08-20',
    checkOut: '2027-08-27',
    status: 'Confirmé',
  },
]

export const ADDRESS_BOOK = [
  {
    id: 'plage-conque-falaises',
    category: 'Plage',
    name: 'Plage de la Conque',
    description:
      "Crique de sable noir unique, nichée au pied des falaises volcaniques — coucher de soleil inoubliable face au fort de Brescou.",
  },
  {
    id: 'plage-privee',
    category: 'Plage',
    name: 'Crique de la Roquille',
    description:
      "Une plage confidentielle à l'écart des foules, accès discret conseillé tôt le matin.",
  },
  {
    id: 'restaurant-vue-mer',
    category: 'Restaurant',
    name: "L'Horizon",
    description: 'Table vue mer réputée pour ses poissons grillés, réservation recommandée.',
  },
  {
    id: 'vignoble-etang-thau',
    category: 'Vignoble',
    name: 'Domaine des Salins',
    description: "Dégustation en bord de l'Étang de Thau, visite sur rendez-vous.",
  },
  {
    id: 'ostreiculture-etang-thau',
    category: 'Ostréiculture',
    name: 'Cabane de Léon',
    description: "Huîtres et dégustation directement sur les tables de l'Étang de Thau.",
  },
]

export const BEST_SELLER_SERVICES = [
  {
    id: 'transferts-prives',
    title: 'Transferts privés',
    description: 'Gare TGV Agde / Aéroport Béziers',
  },
  {
    id: 'chef-prive-domicile',
    title: 'Chef privé à domicile',
    description: 'Une table gastronomique sur votre terrasse',
  },
  {
    id: 'location-bateau-port',
    title: 'Location de bateau',
    description: 'Au Port du Cap d\'Agde, avec ou sans skipper',
  },
  {
    id: 'courses-rangees',
    title: 'Courses rangées avant l\'arrivée',
    description: 'Votre réfrigérateur garni à votre goût',
  },
  {
    id: 'baby-sitter',
    title: 'Baby-sitter de confiance',
    description: 'Une garde d\'enfants vérifiée et discrète',
  },
  {
    id: 'massage-spa',
    title: 'Massage & Spa à la villa',
    description: 'Un soin signature sans quitter la villa',
  },
]

export const CONCIERGE_TIERS = [
  {
    id: 'essentielle',
    name: 'Collection Essentielle',
    tagline: 'L\'intendance qui protège votre bien',
    highlighted: false,
    features: [
      'Ménage complet entre chaque séjour',
      'Rapport photo après chaque passage',
      'Sélection standard des voyageurs',
      'Versements mensuels des revenus nets',
    ],
  },
  {
    id: 'signature',
    name: 'Collection Signature',
    tagline: 'Notre niveau de gestion le plus demandé',
    highlighted: false,
    features: [
      'Tout le niveau Essentielle, et :',
      'Linge de maison 5 étoiles fourni',
      'Intendance technique & piscine 7j/7',
      'Shooting photo & rédaction sur-mesure',
    ],
  },
  {
    id: 'iconique',
    name: 'Collection Iconique',
    tagline: 'Une conciergerie privée, sans compromis',
    highlighted: true,
    features: [
      'Tout le niveau Signature, et :',
      'Conciergerie VIP voyageurs dédiée',
      'Accueil personnalisé à chaque arrivée',
      'Conseiller patrimonial attitré',
    ],
  },
]

export const TESTIMONIALS = [
  {
    id: 'mr-b-villa-saint-martin',
    author: 'Mr B.',
    location: 'Villa Saint-Martin',
    quote:
      "Le frigo était rempli à notre arrivée, exactement comme demandé. Une attention qui donne le ton de tout le séjour.",
  },
  {
    id: 'mrs-d-bastide-richelieu',
    author: 'Mrs D.',
    location: 'Bastide Richelieu',
    quote:
      "Le dîner avec le chef privé restera le souvenir de nos vacances. Un service digne d'une grande maison.",
  },
  {
    id: 'mr-l-penthouse-port',
    author: 'Mr L.',
    location: 'Le Port',
    quote:
      "L'application mobile a rendu chaque échange d'une fluidité remarquable, du code d'accès jusqu'aux extras réservés en un clic.",
  },
]

export const SEO_SECTORS = [
  'Mont Saint-Martin',
  'Falaises de la Conque',
  'Plage Richelieu',
  'Rochelongue',
  'Le Port & Marinas',
  "Le Grau-d'Agde",
  'Marseillan-Plage',
]

export const SEO_FOOTER_TEXT =
  "Les Clés d'Agathé accompagne propriétaires et voyageurs sur tout le littoral agathois : gestion locative saisonnière, intendance de villa avec piscine et conciergerie Airbnb haut de gamme, du Mont Saint-Martin à Marseillan-Plage."

export const ADMIN_PIN = "34300"
export const DEMO_OWNER_CODE = "PRO-MARTIN"

export const CLEANING_CHECKLIST_ITEMS = [
  { id: 'salon-sejour', label: 'Salon & Séjour' },
  { id: 'piscine-plage', label: 'Piscine & Plage immergée' },
  { id: 'terrasse-mer', label: 'Terrasse vue mer' },
  { id: 'suite-parentale', label: 'Suite parentale' },
  { id: 'cuisine-electromenagers', label: 'Cuisine & Électroménagers' },
]
