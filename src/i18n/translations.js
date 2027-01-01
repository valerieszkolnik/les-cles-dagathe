export const LOCALE_TAGS = {
  fr: 'fr-FR',
  en: 'en-GB',
  de: 'de-DE',
}

export const TRANSLATIONS = {
  fr: {
    nav: {
      services: 'Services',
      app: "L'App",
      guestAccess: 'Accès Voyageur',
      ownerAccess: 'Accès Propriétaire',
      installApp: "Installer l'app",
      ctaEstimate: 'Estimer mes revenus',
      menuCollection: 'Collection',
      menuServicesVip: 'Services VIP',
      menuNiveaux: '3 Niveaux',
      menuSimulateur: 'Simulateur',
      menuFaq: 'FAQ',
    },
    hero: {
      kicker: "Cap d'Agde · Conciergerie privée",
      title: "L'art de valoriser votre résidence au Cap d'Agde",
      subtitle:
        'Gestion intégrale, sélection rigoureuse des voyageurs et conciergerie privée 7j/7.',
      cta: 'Simuler mes revenus',
    },
    simulator: {
      kicker: 'Simulateur',
      title: 'Estimez vos revenus locatifs',
      neighborhoodLabel: 'Quartier',
      propertyTypeLabel: 'Type de bien',
      capacityLabel: 'Capacité voyageurs',
      periodLabel: 'Période confiée',
      resultLabel: 'Revenus nets annuels estimés',
      perNight: '/nuit',
      soit: 'Soit ~',
      commissionNotePrefix: 'Estimation nette après commission de gestion de',
      commissionNoteSuffix:
        '% HT — frais de ménage réglés directement par les voyageurs',
      namePlaceholder: 'Nom',
      phonePlaceholder: 'Téléphone',
      emailPlaceholder: 'Email',
      formError: 'Une erreur est survenue, merci de réessayer.',
      submit: 'Recevoir mon étude détaillée & mon audit offert',
      reassurance:
        '✓ Audit sur place & shooting photo offerts • Sans engagement • Réponse sous 2h',
      submitting: 'Envoi en cours…',
      confirmedBadge: 'Demande transmise',
      confirmedThanks: 'Merci,',
      confirmedBody:
        'Votre estimation privée a été transmise à notre conciergerie. Un conseiller vous recontacte sous 24h.',
      recapNeighborhood: 'Quartier',
      recapPropertyType: 'Type de bien',
      recapRevenue: 'Revenus estimés',
      neighborhoods: {
        'mont-saint-martin': 'Mont Saint-Martin',
        'la-conque': 'La Conque & Falaises',
        richelieu: 'Richelieu',
        rochelongue: 'Rochelongue',
        'port-marinas': 'Le Port / Marinas',
        'la-roquille': 'La Roquille',
      },
      propertyTypes: {
        'appartement-mer': 'Appartement vue mer',
        'maison-marina': 'Maison / Marina',
        'villa-piscine': 'Villa avec piscine',
      },
      seasons: {
        ete: 'Été uniquement (Juil–Août)',
        'avril-octobre': 'Avril à Octobre',
        'toute-annee': "Toute l'année",
      },
    },
    collections: {
      kicker: 'Notre Collection',
      title: "Cap d'Agde",
      bedroomsShort: 'ch.',
      bedroomsLong: 'chambres',
      peopleShort: 'pers.',
      upTo: "Jusqu'à",
      people: 'personnes',
      pool: 'Piscine',
      poolPrivate: 'Piscine privée',
      brescouView: 'Vue Brescou',
      brescouViewLong: 'Vue sur le fort de Brescou',
      from: 'Dès',
      perWeek: '/ semaine',
      viewDetails: 'Voir la fiche',
      amenitiesLabel: 'Équipements & prestations',
      requestAvailability: 'Demander une disponibilité',
      properties: {
        'villa-horizon': {
          name: 'Villa Horizon',
          location: 'Mont Saint-Martin',
          tagline: 'Panorama absolu sur le fort de Brescou',
          description:
            "Perchée sur les hauteurs de Mont Saint-Martin, la Villa Horizon déroule une vue imprenable sur le fort de Brescou et la grande bleue. Cinq suites raffinées, piscine à débordement et terrasses en teck en font la propriété la plus demandée de la collection.",
          amenities: [
            'Piscine à débordement chauffée',
            'Vue directe sur le fort de Brescou',
            '5 suites climatisées avec salle de bain privative',
            "Cuisine d'été équipée et plancha",
            'Jacuzzi et solarium panoramique',
          ],
        },
        'residence-marina-ponton': {
          name: 'Résidence Marina & Ponton',
          location: 'Le Port',
          tagline: 'Ponton privé, pieds dans l\'eau',
          description:
            "Au cœur du Port du Cap d'Agde, cette résidence offre un ponton privé pour votre bateau et un accès direct aux marinas. Décoration contemporaine épurée, terrasse filante vue port : l'adresse idéale pour les amateurs de navigation.",
          amenities: [
            "Ponton privé (jusqu'à 8m)",
            'Terrasse filante vue marina',
            '3 chambres, décoration contemporaine',
            'Accès direct aux commerces du Port',
            'Climatisation réversible intégrale',
          ],
        },
        'villa-des-pins': {
          name: 'Villa des Pins',
          location: 'Richelieu',
          tagline: 'Jardin ombragé de pins centenaires',
          description:
            "Nichée dans un écrin de pins parasols à Richelieu, la Villa des Pins offre calme et intimité à quelques minutes des plages. Sa piscine entourée de bois exotique et son jardin paysager en font une retraite familiale très prisée.",
          amenities: [
            'Piscine privée entourée de bois exotique',
            'Jardin paysager ombragé, pins centenaires',
            '4 chambres, literie 5 étoiles',
            "Barbecue et salon d'extérieur couvert",
            'Quartier résidentiel calme et sécurisé',
          ],
        },
      },
    },
    manifesto: {
      kicker: "L'Exigence Les Clés d'Agathé",
      quote:
        "Nous ne gérons pas des locations. Nous prenons soin de résidences qu'on nous confie, pour des voyageurs qu'on choisit.",
      author: 'Valérie, fondatrice',
      commitments: {
        'shooting-redaction': {
          title: 'Shooting photo & rédaction sur-mesure',
          description:
            "Un photographe professionnel met en lumière votre bien, accompagné d'une rédaction éditoriale qui raconte son histoire.",
        },
        'linge-5-etoiles': {
          title: 'Linge de maison 5 étoiles fourni',
          description:
            'Parure hôtelière haut de gamme, renouvelée à chaque séjour, pour une expérience irréprochable.',
        },
        'selection-voyageurs': {
          title: 'Sélection rigoureuse des voyageurs',
          description:
            "Chaque demande est étudiée avec soin : vérification d'identité, avis vérifiés, dépôt de garantie systématique.",
        },
        'intendance-technique': {
          title: 'Intendance technique & piscine 7j/7',
          description:
            "Un intendant dédié veille sur la villa, la piscine et les équipements toute l'année, week-ends compris.",
        },
      },
    },
    faq: {
      kicker: 'Rejoindre la Collection',
      title: 'Confiez-nous votre résidence',
      onboardingSteps: {
        'estimation-visite': {
          title: 'Estimation & visite conseil',
          description:
            "Un conseiller visite votre bien, affine l'estimation de revenus et définit le positionnement tarifaire.",
        },
        'shooting-mise-en-ligne': {
          title: 'Shooting photo & mise en ligne',
          description:
            "Séance photo professionnelle, rédaction de l'annonce et diffusion sur nos canaux de distribution sélectifs.",
        },
        'gestion-versements': {
          title: 'Gestion complète & versements mensuels',
          description:
            'Réservations, voyageurs, ménage et entretien gérés de A à Z ; revenus nets versés chaque mois.',
        },
      },
      questionsTitle: 'Questions fréquentes',
      items: {
        'disponibilite-personnelle': {
          question: 'Puis-je récupérer ma villa quand je le souhaite ?',
          answer:
            "Oui. Depuis votre Espace Propriétaire, vous bloquez vos propres séjours en un clic, sans limite, tant que la période n'est pas déjà réservée par un voyageur.",
        },
        'assurance-sejours': {
          question: 'Mon bien est-il assuré pendant les séjours ?',
          answer:
            "Chaque réservation est couverte par une assurance responsabilité civile voyageurs et un dépôt de garantie systématiquement collecté avant l'arrivée.",
        },
        'selection-voyageurs-faq': {
          question: 'Comment sont sélectionnés les voyageurs ?',
          answer:
            "Vérification d'identité, historique d'avis et dépôt de garantie sont systématiques. Nous refusons toute demande ne correspondant pas à l'esprit de la villa.",
        },
        'engagement-duree': {
          question: "Quelle est la durée d'engagement avec Les Clés d'Agathé ?",
          answer:
            'Aucun engagement de longue durée : un préavis court suffit si vous souhaitez reprendre la pleine gestion de votre bien.',
        },
        'securite-financiere-versements': {
          question:
            'Sécurité financière & versements : comment sont payés les loyers ?',
          answer:
            "Les loyers sont versés directement sur votre compte bancaire, via Stripe Connect et les virements directs des plateformes — aucun fonds ne transite jamais par un compte tiers. Les Clés d'Agathé facture uniquement sa prestation de conciergerie, à hauteur de 25 % HT, dans le cadre d'un mandat de prestation écrit.",
        },
      },
    },
    guest: {
      back: 'Retour à la vitrine',
      personalizedStay: 'Séjour personnalisé',
      loadingStay: 'Chargement du séjour…',
      callConcierge: 'Appeler la conciergerie',
      whatsappDirect: 'WhatsApp direct',
      tabs: {
        access: 'Accès & Maison',
        concierge: 'Conciergerie VIP',
        addresses: 'Carnet secret',
      },
      access: {
        depositLabel: 'Caution digitale',
        unlockTitle: "Codes d'accès — Sécurité J-2",
        unlockBodyPrefix:
          'Pour votre sécurité, le code du portail et le Wi-Fi se déverrouillent automatiquement',
        unlockBodySuffix: '(48h avant votre arrivée).',
        unlockBodyOn: 'le',
        lockedUntil: "Verrouillé jusqu'à J-2",
        portalLabel: 'Code Portail / Boîte à clés',
        wifiLabel: 'Code Wi-Fi',
        copy: 'Copier',
        copied: 'Copié',
        quickGuidesLabel: 'Guides rapides',
        quickGuides: {
          'clim-volets': {
            title: 'Climatisation & Volets',
            content:
              "La télécommande de la climatisation est sur la table du salon (mode auto conseillé, 24°C). Les volets électriques se commandent via les interrupteurs muraux près de chaque baie vitrée ; maintenir 2 secondes pour l'ouverture complète.",
          },
          'piscine-jacuzzi': {
            title: 'Piscine & Jacuzzi',
            content:
              "Le jacuzzi se met en route via le panneau situé côté terrasse (chauffe en 30 min). La piscine est traitée au sel, pensez à rincer les pieds avant d'y accéder. Bâche à relancer le soir pour conserver la chaleur.",
          },
          'consignes-depart': {
            title: 'Consignes de départ',
            content:
              "Merci de laisser la vaisselle propre, fermer volets et fenêtres, régler la climatisation sur 26°C et déposer les clés dans la boîte à clés. Un dernier rapport photo vous sera envoyé après notre passage.",
          },
        },
      },
      concierge: {
        namePlaceholder: 'Nom',
        contactPlaceholder: 'Téléphone ou WhatsApp',
        book: 'Réserver',
        confirm: 'Confirmer la demande',
        sending: 'Envoi en cours…',
        error: 'Une erreur est survenue, merci de réessayer.',
        requestSent: 'Demande transmise',
        requestSentBodyPrefix:
          'Votre conciergerie vous recontacte rapidement au sujet de votre demande pour',
        extras: {
          'frigo-rempli': {
            title: "Frigo rempli à l'arrivée",
            description:
              'Produits frais et essentiels sélectionnés, livrés avant votre arrivée.',
            priceLabel: '85 €',
          },
          'chef-prive': {
            title: 'Chef privé à la villa',
            description:
              'Un chef à domicile pour un dîner sur-mesure, en famille ou entre amis.',
            priceLabel: 'à partir de 140 €',
          },
          'location-bateau': {
            title: 'Location bateau sans permis / skipper',
            description:
              "Au Port du Cap d'Agde, avec ou sans skipper selon votre envie.",
            priceLabel: '290 €',
          },
          'menage-intermediaire': {
            title: 'Ménage intermédiaire',
            description: 'Un passage de ménage complet en cours de séjour.',
            priceLabel: '65 €',
          },
          'transfert-gare-aeroport': {
            title: 'Transfert Gare TGV Agde / Aéroport Béziers',
            description: 'Prise en charge privée, aller simple.',
            priceLabel: '45 €',
          },
        },
      },
      addresses: {
        'plage-conque-falaises': {
          category: 'Plage',
          name: 'Plage de la Conque',
          description:
            "Crique de sable noir unique, nichée au pied des falaises volcaniques — coucher de soleil inoubliable face au fort de Brescou.",
        },
        'plage-privee': {
          category: 'Plage',
          name: 'Crique de la Roquille',
          description:
            "Une plage confidentielle à l'écart des foules, accès discret conseillé tôt le matin.",
        },
        'restaurant-vue-mer': {
          category: 'Restaurant',
          name: "L'Horizon",
          description:
            'Table vue mer réputée pour ses poissons grillés, réservation recommandée.',
        },
        'vignoble-etang-thau': {
          category: 'Vignoble',
          name: 'Domaine des Salins',
          description: "Dégustation en bord de l'Étang de Thau, visite sur rendez-vous.",
        },
        'ostreiculture-etang-thau': {
          category: 'Ostréiculture',
          name: 'Cabane de Léon',
          description:
            "Huîtres et dégustation directement sur les tables de l'Étang de Thau.",
        },
      },
    },
    owner: {
      back: 'Retour à la vitrine',
      spaceTitle: 'Espace Propriétaire',
      codePlaceholder: 'Code propriétaire',
      demoCodeLabel: 'Code de démonstration :',
      unknownCode: 'Code inconnu, merci de vérifier et réessayer.',
      verifying: 'Vérification…',
      accessButton: 'Accéder à mon espace',
      statsNetRevenue: 'Revenus nets versés',
      statsOccupancy: "Taux d'occupation",
      statsRating: 'Note voyageurs',
      cleaning: {
        title: 'Rapport photo — Contrôle ménage',
        validatedPrefix: 'Contrôle validé',
        conform: 'Conforme',
        toReview: 'À revoir',
        noteLabel: "Note de l'intendant",
        defaultNote:
          "RAS après le départ des voyageurs : literie changée, piscine traitée, aucun dommage constaté. Villa prête pour la prochaine arrivée.",
        defaultValidatedLabel: "Contrôle validé — Aujourd'hui à 14h20",
        checklist: {
          'salon-sejour': 'Salon & Séjour',
          'piscine-plage': 'Piscine & Plage immergée',
          'terrasse-mer': 'Terrasse vue mer',
          'suite-parentale': 'Suite parentale',
          'cuisine-electromenagers': 'Cuisine & Électroménagers',
        },
      },
      calendar: {
        title: 'Calendrier & Séjours',
        blockButton: 'Bloquer une période personnelle',
        loadingCalendar: 'Chargement du calendrier…',
        noBookings: 'Aucun séjour pour le moment.',
        blocked: 'Bloqué',
        confirmed: 'Confirmé',
        unblockAria: 'Débloquer cette période',
        personalStay: 'Séjour personnel (vous)',
      },
    },
    marketing: {
      lifestyle: {
        kicker: "L'Art de Vivre",
        title: 'Conciergerie & expériences réservées',
        experiences: {
          'sortie-brescou': {
            title: 'Sortie privée vers le Fort de Brescou',
            description:
              "Embarquement privatisé pour explorer l'îlot volcanique et son fort historique, au large du Cap d'Agde.",
          },
          'chef-prive-villa': {
            title: 'Chef privé à la villa',
            description:
              'Un chef dresse une table gastronomique sur votre terrasse, au rythme de produits locaux et de saison.',
          },
          'accueil-caves-herault': {
            title: "Accueil personnalisé & caves de l'Hérault",
            description:
              "Accueil en villa suivi d'une découverte des domaines viticoles confidentiels de l'arrière-pays héraultais.",
          },
        },
      },
      bestSellers: {
        kicker: 'Nos Best-Sellers',
        title: "Services d'Exception",
        items: {
          'transferts-prives': {
            title: 'Transferts privés',
            description: 'Gare TGV Agde / Aéroport Béziers',
          },
          'chef-prive-domicile': {
            title: 'Chef privé à domicile',
            description: 'Une table gastronomique sur votre terrasse',
          },
          'location-bateau-port': {
            title: 'Location de bateau',
            description: "Au Port du Cap d'Agde, avec ou sans skipper",
          },
          'courses-rangees': {
            title: "Courses rangées avant l'arrivée",
            description: 'Votre réfrigérateur garni à votre goût',
          },
          'baby-sitter': {
            title: 'Baby-sitter de confiance',
            description: "Une garde d'enfants vérifiée et discrète",
          },
          'massage-spa': {
            title: 'Massage & Spa à la villa',
            description: 'Un soin signature sans quitter la villa',
          },
        },
      },
      testimonials: {
        kicker: 'Témoignages',
        title: 'Des Souvenirs Précieux',
        items: {
          'mr-b-villa-saint-martin': {
            quote:
              'Le frigo était rempli à notre arrivée, exactement comme demandé. Une attention qui donne le ton de tout le séjour.',
            author: 'Mr B.',
            location: 'Villa Saint-Martin',
          },
          'mrs-d-bastide-richelieu': {
            quote:
              "Le dîner avec le chef privé restera le souvenir de nos vacances. Un service digne d'une grande maison.",
            author: 'Mrs D.',
            location: 'Bastide Richelieu',
          },
          'mr-l-penthouse-port': {
            quote:
              "L'application mobile a rendu chaque échange d'une fluidité remarquable, du code d'accès jusqu'aux extras réservés en un clic.",
            author: 'Mr L.',
            location: 'Le Port',
          },
        },
      },
      trust: {
        kicker: 'Sérénité & Technologie',
        title: "Une tranquillité d'esprit totale",
        items: {
          'photo-report': {
            title: 'Rapport photo horodaté',
            description:
              'Après chaque ménage, recevez un reportage photo daté confirmant la propreté irréprochable de votre bien.',
          },
          'vip-concierge': {
            title: 'Conciergerie VIP voyageurs',
            description:
              'Location de bateau, chef à domicile, courses livrées : une expérience sur-mesure pour vos locataires.',
          },
          'pool-upkeep': {
            title: 'Entretien piscine & villa',
            description:
              "Suivi technique et entretien de la piscine et du jardin toute l'année, même hors saison.",
          },
        },
      },
      tiers: {
        kicker: '3 Collections',
        title: '3 Niveaux de Conciergerie',
        highlightedBadge: 'Notre sélection',
        cta: 'Estimer mes revenus',
        payoutNote:
          "Encaissement direct : vos loyers sont versés sur votre compte bancaire via Stripe Connect et les virements directs des plateformes, sans transit par un compte tiers. Les Clés d'Agathé facture uniquement sa prestation de conciergerie (25 % HT), encadrée par un mandat de prestation écrit.",
        items: {
          essentielle: {
            name: 'Collection Essentielle',
            tagline: "L'intendance qui protège votre bien",
            features: [
              'Ménage complet entre chaque séjour',
              'Rapport photo après chaque passage',
              'Sélection standard des voyageurs',
              'Versements mensuels des revenus nets',
            ],
          },
          signature: {
            name: 'Collection Signature',
            tagline: 'Notre niveau de gestion le plus demandé',
            features: [
              'Tout le niveau Essentielle, et :',
              'Linge de maison 5 étoiles fourni',
              'Intendance technique & piscine 7j/7',
              'Shooting photo & rédaction sur-mesure',
            ],
          },
          iconique: {
            name: 'Collection Iconique',
            tagline: 'Une conciergerie privée, sans compromis',
            features: [
              'Tout le niveau Signature, et :',
              'Conciergerie VIP voyageurs dédiée',
              'Accueil personnalisé à chaque arrivée',
              'Conseiller patrimonial attitré',
            ],
          },
        },
        prestige: {
          'caution-digitale': 'Caution digitale sécurisée',
          'inventaire-photo':
            'Inventaire photographique horodaté après chaque départ',
          'intendance-hivernale': "Forfait d'intendance hivernale hors saison",
          'clause-discretion': 'Clause de discrétion inscrite au mandat',
          'equipe-locale':
            "Équipe locale basée à l'année au Cap d'Agde (< 20 min)",
        },
      },
      footer: {
        copyrightSuffix: "Conciergerie privée, Cap d'Agde",
      },
    },
    quickCallback: {
      floatingLabel: 'Rappel 2h',
      title: 'Rappel Express',
      subtitle: 'Laissez-nous votre numéro, on vous rappelle.',
      slotLabel: 'Créneau souhaité',
      slots: {
        asap: 'Dès que possible',
        midday: '12h – 14h',
        evening: '18h – 20h',
      },
      submit: 'Être rappelé',
      sending: 'Envoi en cours…',
      close: 'Fermer',
      confirmed: 'Merci, nous vous rappelons très vite !',
    },
    conversionBanner: {
      title: 'Vous possédez une villa ou un appartement vue mer au Cap d\'Agde ?',
      callLabel: 'Appeler directement',
    },
  },

  en: {
    nav: {
      services: 'Services',
      app: 'The App',
      guestAccess: 'Guest Access',
      ownerAccess: 'Owner Access',
      installApp: 'Install the app',
      ctaEstimate: 'Estimate my income',
      menuCollection: 'Collection',
      menuServicesVip: 'VIP Services',
      menuNiveaux: '3 Tiers',
      menuSimulateur: 'Estimator',
      menuFaq: 'FAQ',
    },
    hero: {
      kicker: "Cap d'Agde · Private concierge",
      title: 'The art of enhancing your home in Cap d\'Agde',
      subtitle:
        'Full-service management, rigorous guest screening and private concierge, 7 days a week.',
      cta: 'Estimate my income',
    },
    simulator: {
      kicker: 'Estimator',
      title: 'Estimate your rental income',
      neighborhoodLabel: 'Neighbourhood',
      propertyTypeLabel: 'Property type',
      capacityLabel: 'Guest capacity',
      periodLabel: 'Managed period',
      resultLabel: 'Estimated annual net income',
      perNight: '/night',
      soit: 'That is ~',
      commissionNotePrefix: 'Net estimate after a management commission of',
      commissionNoteSuffix:
        '% excl. VAT — cleaning fees paid directly by guests',
      namePlaceholder: 'Name',
      phonePlaceholder: 'Phone',
      emailPlaceholder: 'Email',
      formError: 'Something went wrong, please try again.',
      submit: 'Get my detailed report & free audit',
      reassurance:
        '✓ Free on-site audit & photo shoot • No commitment • Reply within 2h',
      submitting: 'Sending…',
      confirmedBadge: 'Request sent',
      confirmedThanks: 'Thank you,',
      confirmedBody:
        'Your private estimate has been sent to our concierge team. An advisor will contact you within 24h.',
      recapNeighborhood: 'Neighbourhood',
      recapPropertyType: 'Property type',
      recapRevenue: 'Estimated income',
      neighborhoods: {
        'mont-saint-martin': 'Mont Saint-Martin',
        'la-conque': 'La Conque & Cliffs',
        richelieu: 'Richelieu',
        rochelongue: 'Rochelongue',
        'port-marinas': 'The Port / Marinas',
        'la-roquille': 'La Roquille',
      },
      propertyTypes: {
        'appartement-mer': 'Sea-view apartment',
        'maison-marina': 'House / Marina',
        'villa-piscine': 'Villa with pool',
      },
      seasons: {
        ete: 'Summer only (Jul–Aug)',
        'avril-octobre': 'April to October',
        'toute-annee': 'Year-round',
      },
    },
    collections: {
      kicker: 'Our Collection',
      title: "Cap d'Agde",
      bedroomsShort: 'bed.',
      bedroomsLong: 'bedrooms',
      peopleShort: 'guests',
      upTo: 'Up to',
      people: 'guests',
      pool: 'Pool',
      poolPrivate: 'Private pool',
      brescouView: 'Brescou view',
      brescouViewLong: 'View of Fort Brescou',
      from: 'From',
      perWeek: '/ week',
      viewDetails: 'View details',
      amenitiesLabel: 'Amenities & services',
      requestAvailability: 'Request availability',
      properties: {
        'villa-horizon': {
          name: 'Villa Horizon',
          location: 'Mont Saint-Martin',
          tagline: 'Absolute panorama over Fort Brescou',
          description:
            "Perched on the heights of Mont Saint-Martin, Villa Horizon offers an unobstructed view of Fort Brescou and the sea. Five refined suites, an infinity pool and teak terraces make it the most sought-after property in the collection.",
          amenities: [
            'Heated infinity pool',
            'Direct view of Fort Brescou',
            '5 air-conditioned suites with en-suite bathroom',
            'Equipped summer kitchen with plancha',
            'Jacuzzi and panoramic sun deck',
          ],
        },
        'residence-marina-ponton': {
          name: 'Marina & Jetty Residence',
          location: 'The Port',
          tagline: 'Private jetty, right by the water',
          description:
            "In the heart of Cap d'Agde's marina, this residence offers a private jetty for your boat and direct access to the marinas. Sleek contemporary decor and a long terrace with marina views: the ideal address for boating enthusiasts.",
          amenities: [
            'Private jetty (up to 8m)',
            'Long terrace with marina view',
            '3 bedrooms, contemporary decor',
            'Direct access to Port shops',
            'Full reversible air conditioning',
          ],
        },
        'villa-des-pins': {
          name: 'Villa des Pins',
          location: 'Richelieu',
          tagline: 'Shaded garden of century-old pines',
          description:
            "Nestled in a grove of parasol pines in Richelieu, Villa des Pins offers peace and privacy just minutes from the beaches. Its pool surrounded by exotic wood decking and landscaped garden make it a highly sought-after family retreat.",
          amenities: [
            'Private pool with exotic wood decking',
            'Shaded landscaped garden, century-old pines',
            '4 bedrooms, 5-star linen',
            'Barbecue and covered outdoor lounge',
            'Quiet, secure residential neighbourhood',
          ],
        },
      },
    },
    manifesto: {
      kicker: "The Les Clés d'Agathé Standard",
      quote:
        "We don't manage rentals. We take care of homes entrusted to us, for guests we carefully choose.",
      author: 'Valérie, founder',
      commitments: {
        'shooting-redaction': {
          title: 'Bespoke photo shoot & copywriting',
          description:
            "A professional photographer showcases your property, paired with editorial copywriting that tells its story.",
        },
        'linge-5-etoiles': {
          title: '5-star linen provided',
          description:
            'Premium hotel-grade linen, renewed for every stay, for a flawless experience.',
        },
        'selection-voyageurs': {
          title: 'Rigorous guest screening',
          description:
            'Every request is carefully reviewed: ID verification, verified reviews, systematic security deposit.',
        },
        'intendance-technique': {
          title: 'Technical & pool upkeep, 7 days a week',
          description:
            'A dedicated property manager looks after the villa, pool and equipment all year round, weekends included.',
        },
      },
    },
    faq: {
      kicker: 'Join the Collection',
      title: 'Entrust us with your home',
      onboardingSteps: {
        'estimation-visite': {
          title: 'Estimate & advisory visit',
          description:
            'An advisor visits your property, refines the income estimate and defines the pricing position.',
        },
        'shooting-mise-en-ligne': {
          title: 'Photo shoot & listing launch',
          description:
            'Professional photo shoot, listing copywriting and distribution across our selective channels.',
        },
        'gestion-versements': {
          title: 'Full management & monthly payouts',
          description:
            'Bookings, guests, cleaning and upkeep handled end to end; net income paid out every month.',
        },
      },
      questionsTitle: 'Frequently asked questions',
      items: {
        'disponibilite-personnelle': {
          question: 'Can I use my villa whenever I want?',
          answer:
            "Yes. From your Owner Space, you can block your own stays in one click, with no limit, as long as the period is not already booked by a guest.",
        },
        'assurance-sejours': {
          question: 'Is my property insured during stays?',
          answer:
            'Every booking is covered by guest liability insurance, and a security deposit is systematically collected before arrival.',
        },
        'selection-voyageurs-faq': {
          question: 'How are guests selected?',
          answer:
            'ID verification, review history and a security deposit are systematic. We decline any request that does not match the spirit of the villa.',
        },
        'engagement-duree': {
          question: "What is the commitment period with Les Clés d'Agathé?",
          answer:
            'No long-term commitment: a short notice period is all it takes if you wish to resume full management of your property.',
        },
        'securite-financiere-versements': {
          question: 'Financial security & payouts: how are rents paid?',
          answer:
            "Rents are paid directly into your bank account, via Stripe Connect and direct platform transfers — funds never transit through a third-party account. Les Clés d'Agathé only charges for its concierge service, at 25% excl. VAT, under a written service agreement.",
        },
      },
    },
    guest: {
      back: 'Back to the homepage',
      personalizedStay: 'Personalised stay',
      loadingStay: 'Loading your stay…',
      callConcierge: 'Call the concierge',
      whatsappDirect: 'Direct WhatsApp',
      tabs: {
        access: 'Access & Home',
        concierge: 'VIP Concierge',
        addresses: 'Secret address book',
      },
      access: {
        depositLabel: 'Digital deposit',
        unlockTitle: 'Access codes — 48h security',
        unlockBodyPrefix:
          'For your security, the gate code and Wi-Fi unlock automatically',
        unlockBodySuffix: '(48h before your arrival).',
        unlockBodyOn: 'on',
        lockedUntil: 'Locked until 48h before arrival',
        portalLabel: 'Gate code / key box',
        wifiLabel: 'Wi-Fi code',
        copy: 'Copy',
        copied: 'Copied',
        quickGuidesLabel: 'Quick guides',
        quickGuides: {
          'clim-volets': {
            title: 'Air conditioning & shutters',
            content:
              "The air conditioning remote is on the living-room table (auto mode recommended, 24°C). Electric shutters are controlled via the wall switches next to each bay window; hold for 2 seconds for full opening.",
          },
          'piscine-jacuzzi': {
            title: 'Pool & Jacuzzi',
            content:
              'The jacuzzi starts via the panel on the terrace side (heats up in 30 min). The pool is salt-treated, please rinse your feet before entering. Re-cover it in the evening to retain heat.',
          },
          'consignes-depart': {
            title: 'Check-out instructions',
            content:
              'Please leave the dishes clean, close the shutters and windows, set the air conditioning to 26°C and drop the keys in the key box. A final photo report will be sent to you after our visit.',
          },
        },
      },
      concierge: {
        namePlaceholder: 'Name',
        contactPlaceholder: 'Phone or WhatsApp',
        book: 'Book',
        confirm: 'Confirm request',
        sending: 'Sending…',
        error: 'Something went wrong, please try again.',
        requestSent: 'Request sent',
        requestSentBodyPrefix:
          'Your concierge team will contact you shortly regarding your request for',
        extras: {
          'frigo-rempli': {
            title: 'Fridge stocked on arrival',
            description:
              'Fresh groceries and essentials selected and delivered before your arrival.',
            priceLabel: '€85',
          },
          'chef-prive': {
            title: 'Private chef at the villa',
            description:
              'An in-home chef for a bespoke dinner, with family or friends.',
            priceLabel: 'from €140',
          },
          'location-bateau': {
            title: 'Boat rental, licence-free / with skipper',
            description:
              "At the Port of Cap d'Agde, with or without a skipper as you prefer.",
            priceLabel: '€290',
          },
          'menage-intermediaire': {
            title: 'Mid-stay cleaning',
            description: 'A full cleaning visit during your stay.',
            priceLabel: '€65',
          },
          'transfert-gare-aeroport': {
            title: 'Agde TGV station / Béziers airport transfer',
            description: 'Private pick-up, one-way.',
            priceLabel: '€45',
          },
        },
      },
      addresses: {
        'plage-conque-falaises': {
          category: 'Beach',
          name: 'La Conque cove',
          description:
            "A unique black-sand cove nestled at the foot of volcanic cliffs — an unforgettable sunset facing Fort Brescou.",
        },
        'plage-privee': {
          category: 'Beach',
          name: 'La Roquille cove',
          description:
            'A discreet cove away from the crowds, best visited early in the morning.',
        },
        'restaurant-vue-mer': {
          category: 'Restaurant',
          name: "L'Horizon",
          description:
            'Renowned sea-view restaurant for its grilled fish, booking recommended.',
        },
        'vignoble-etang-thau': {
          category: 'Vineyard',
          name: 'Domaine des Salins',
          description: 'Tastings on the shores of the Thau lagoon, visits by appointment.',
        },
        'ostreiculture-etang-thau': {
          category: 'Oyster farm',
          name: "Cabane de Léon",
          description:
            'Oysters and tastings served directly on the oyster tables of the Thau lagoon.',
        },
      },
    },
    owner: {
      back: 'Back to the homepage',
      spaceTitle: 'Owner Space',
      codePlaceholder: 'Owner code',
      demoCodeLabel: 'Demo code:',
      unknownCode: 'Unknown code, please check and try again.',
      verifying: 'Checking…',
      accessButton: 'Access my space',
      statsNetRevenue: 'Net income paid out',
      statsOccupancy: 'Occupancy rate',
      statsRating: 'Guest rating',
      cleaning: {
        title: 'Photo report — Cleaning check',
        validatedPrefix: 'Check validated',
        conform: 'Compliant',
        toReview: 'Needs review',
        noteLabel: "Property manager's note",
        defaultNote:
          'All clear after guest departure: linen changed, pool treated, no damage found. Villa ready for the next arrival.',
        defaultValidatedLabel: 'Check validated — Today at 2:20 PM',
        checklist: {
          'salon-sejour': 'Living & dining room',
          'piscine-plage': 'Pool & sun deck',
          'terrasse-mer': 'Sea-view terrace',
          'suite-parentale': 'Master suite',
          'cuisine-electromenagers': 'Kitchen & appliances',
        },
      },
      calendar: {
        title: 'Calendar & Stays',
        blockButton: 'Block a personal period',
        loadingCalendar: 'Loading calendar…',
        noBookings: 'No stays yet.',
        blocked: 'Blocked',
        confirmed: 'Confirmed',
        unblockAria: 'Unblock this period',
        personalStay: 'Personal stay (you)',
      },
    },
    marketing: {
      lifestyle: {
        kicker: 'The Art of Living',
        title: 'Concierge & exclusive experiences',
        experiences: {
          'sortie-brescou': {
            title: 'Private trip to Fort Brescou',
            description:
              "Private boat departure to explore the volcanic island and its historic fort, off the coast of Cap d'Agde.",
          },
          'chef-prive-villa': {
            title: 'Private chef at the villa',
            description:
              'A chef prepares a gourmet table on your terrace, built around local, seasonal produce.',
          },
          'accueil-caves-herault': {
            title: 'Personal welcome & Hérault wine cellars',
            description:
              'An in-villa welcome followed by a visit to exclusive wine estates in the Hérault hinterland.',
          },
        },
      },
      bestSellers: {
        kicker: 'Our Best-Sellers',
        title: 'Exceptional Services',
        items: {
          'transferts-prives': {
            title: 'Private transfers',
            description: 'Agde TGV station / Béziers airport',
          },
          'chef-prive-domicile': {
            title: 'Private chef at home',
            description: 'A gourmet table on your terrace',
          },
          'location-bateau-port': {
            title: 'Boat rental',
            description: "At the Port of Cap d'Agde, with or without a skipper",
          },
          'courses-rangees': {
            title: 'Groceries stocked before arrival',
            description: 'Your fridge filled to your taste',
          },
          'baby-sitter': {
            title: 'Trusted babysitting',
            description: 'Vetted, discreet childcare',
          },
          'massage-spa': {
            title: 'Massage & Spa at the villa',
            description: 'A signature treatment without leaving the villa',
          },
        },
      },
      testimonials: {
        kicker: 'Testimonials',
        title: 'Cherished Memories',
        items: {
          'mr-b-villa-saint-martin': {
            quote:
              'The fridge was stocked on arrival, exactly as requested. A touch that set the tone for the whole stay.',
            author: 'Mr B.',
            location: 'Villa Saint-Martin',
          },
          'mrs-d-bastide-richelieu': {
            quote:
              'Dinner with the private chef will remain the highlight of our holiday. Service worthy of a grand house.',
            author: 'Mrs D.',
            location: 'Bastide Richelieu',
          },
          'mr-l-penthouse-port': {
            quote:
              'The mobile app made every exchange remarkably smooth, from the access code to booking extras in one click.',
            author: 'Mr L.',
            location: 'The Port',
          },
        },
      },
      trust: {
        kicker: 'Peace of Mind & Technology',
        title: 'Total peace of mind',
        items: {
          'photo-report': {
            title: 'Timestamped photo report',
            description:
              'After every cleaning, receive a dated photo report confirming your property is spotless.',
          },
          'vip-concierge': {
            title: 'VIP guest concierge',
            description:
              'Boat rental, private chef, grocery delivery: a bespoke experience for your guests.',
          },
          'pool-upkeep': {
            title: 'Pool & villa upkeep',
            description:
              'Technical monitoring and upkeep of the pool and garden all year round, even off-season.',
          },
        },
      },
      tiers: {
        kicker: '3 Collections',
        title: '3 Concierge Tiers',
        highlightedBadge: 'Our pick',
        cta: 'Estimate my income',
        payoutNote:
          "Direct payouts: your rent is paid into your bank account via Stripe Connect and direct platform transfers, with no funds ever passing through a third-party account. Les Clés d'Agathé only charges for its concierge service (25% excl. VAT), under a written service agreement.",
        items: {
          essentielle: {
            name: 'Essential Collection',
            tagline: 'Upkeep that protects your property',
            features: [
              'Full cleaning between every stay',
              'Photo report after every visit',
              'Standard guest screening',
              'Monthly net income payouts',
            ],
          },
          signature: {
            name: 'Signature Collection',
            tagline: 'Our most requested management level',
            features: [
              'Everything in Essential, plus:',
              '5-star linen provided',
              'Technical & pool upkeep, 7 days a week',
              'Bespoke photo shoot & copywriting',
            ],
          },
          iconique: {
            name: 'Iconic Collection',
            tagline: 'Uncompromising private concierge',
            features: [
              'Everything in Signature, plus:',
              'Dedicated VIP guest concierge',
              'Personal welcome on every arrival',
              'Dedicated wealth advisor',
            ],
          },
        },
        prestige: {
          'caution-digitale': 'Secure digital deposit',
          'inventaire-photo':
            'Timestamped photo inventory after every departure',
          'intendance-hivernale': 'Off-season winter upkeep package',
          'clause-discretion': 'Discretion clause written into the agreement',
          'equipe-locale':
            "Local team based year-round in Cap d'Agde (< 20 min)",
        },
      },
      footer: {
        copyrightSuffix: "Private concierge, Cap d'Agde",
      },
    },
    quickCallback: {
      floatingLabel: 'Callback in 2h',
      title: 'Express Callback',
      subtitle: "Leave us your number, we'll call you back.",
      slotLabel: 'Preferred time',
      slots: {
        asap: 'As soon as possible',
        midday: '12pm – 2pm',
        evening: '6pm – 8pm',
      },
      submit: 'Request a callback',
      sending: 'Sending…',
      close: 'Close',
      confirmed: "Thank you, we'll call you back shortly!",
    },
    conversionBanner: {
      title: 'Do you own a villa or sea-view apartment in Cap d\'Agde?',
      callLabel: 'Call us directly',
    },
  },

  de: {
    nav: {
      services: 'Leistungen',
      app: 'Die App',
      guestAccess: 'Gästezugang',
      ownerAccess: 'Eigentümerzugang',
      installApp: 'App installieren',
      ctaEstimate: 'Einnahmen schätzen',
      menuCollection: 'Kollektion',
      menuServicesVip: 'VIP-Services',
      menuNiveaux: '3 Stufen',
      menuSimulateur: 'Rechner',
      menuFaq: 'FAQ',
    },
    hero: {
      kicker: "Cap d'Agde · Private Concierge",
      title: 'Die Kunst, Ihre Immobilie in Cap d\'Agde zur Geltung zu bringen',
      subtitle:
        'Vollständige Verwaltung, sorgfältige Gästeauswahl und privater Concierge-Service, 7 Tage die Woche.',
      cta: 'Einnahmen schätzen',
    },
    simulator: {
      kicker: 'Rechner',
      title: 'Schätzen Sie Ihre Mieteinnahmen',
      neighborhoodLabel: 'Viertel',
      propertyTypeLabel: 'Immobilientyp',
      capacityLabel: 'Gästekapazität',
      periodLabel: 'Verwalteter Zeitraum',
      resultLabel: 'Geschätzte jährliche Nettoeinnahmen',
      perNight: '/Nacht',
      soit: 'Das entspricht ~',
      commissionNotePrefix: 'Nettoschätzung nach einer Verwaltungsgebühr von',
      commissionNoteSuffix:
        '% zzgl. MwSt. — Reinigungskosten direkt von den Gästen getragen',
      namePlaceholder: 'Name',
      phonePlaceholder: 'Telefon',
      emailPlaceholder: 'E-Mail',
      formError: 'Ein Fehler ist aufgetreten, bitte versuchen Sie es erneut.',
      submit: 'Meine detaillierte Analyse & kostenlosen Audit erhalten',
      reassurance:
        '✓ Kostenloser Vor-Ort-Audit & Fotoshooting • Unverbindlich • Antwort innerhalb von 2 Std.',
      submitting: 'Wird gesendet…',
      confirmedBadge: 'Anfrage gesendet',
      confirmedThanks: 'Vielen Dank,',
      confirmedBody:
        'Ihre private Schätzung wurde an unser Concierge-Team übermittelt. Ein Berater meldet sich innerhalb von 24 Std. bei Ihnen.',
      recapNeighborhood: 'Viertel',
      recapPropertyType: 'Immobilientyp',
      recapRevenue: 'Geschätzte Einnahmen',
      neighborhoods: {
        'mont-saint-martin': 'Mont Saint-Martin',
        'la-conque': 'La Conque & Klippen',
        richelieu: 'Richelieu',
        rochelongue: 'Rochelongue',
        'port-marinas': 'Der Hafen / Marinas',
        'la-roquille': 'La Roquille',
      },
      propertyTypes: {
        'appartement-mer': 'Apartment mit Meerblick',
        'maison-marina': 'Haus / Marina',
        'villa-piscine': 'Villa mit Pool',
      },
      seasons: {
        ete: 'Nur Sommer (Jul–Aug)',
        'avril-octobre': 'April bis Oktober',
        'toute-annee': 'Ganzjährig',
      },
    },
    collections: {
      kicker: 'Unsere Kollektion',
      title: "Cap d'Agde",
      bedroomsShort: 'Zi.',
      bedroomsLong: 'Schlafzimmer',
      peopleShort: 'Pers.',
      upTo: 'Bis zu',
      people: 'Personen',
      pool: 'Pool',
      poolPrivate: 'Privater Pool',
      brescouView: 'Blick auf Brescou',
      brescouViewLong: 'Blick auf das Fort Brescou',
      from: 'Ab',
      perWeek: '/ Woche',
      viewDetails: 'Details ansehen',
      amenitiesLabel: 'Ausstattung & Leistungen',
      requestAvailability: 'Verfügbarkeit anfragen',
      properties: {
        'villa-horizon': {
          name: 'Villa Horizon',
          location: 'Mont Saint-Martin',
          tagline: 'Absoluter Panoramablick auf das Fort Brescou',
          description:
            "Auf den Höhen von Mont Saint-Martin gelegen, bietet die Villa Horizon einen uneingeschränkten Blick auf das Fort Brescou und das Meer. Fünf stilvolle Suiten, ein Infinity-Pool und Teakholzterrassen machen sie zur begehrtesten Immobilie der Kollektion.",
          amenities: [
            'Beheizter Infinity-Pool',
            'Direkter Blick auf das Fort Brescou',
            '5 klimatisierte Suiten mit eigenem Bad',
            'Ausgestattete Sommerküche mit Plancha-Grill',
            'Whirlpool und Panorama-Sonnenterrasse',
          ],
        },
        'residence-marina-ponton': {
          name: 'Residenz Marina & Steg',
          location: 'Der Hafen',
          tagline: 'Privater Bootssteg, direkt am Wasser',
          description:
            "Im Herzen des Hafens von Cap d'Agde gelegen, bietet diese Residenz einen privaten Steg für Ihr Boot und direkten Zugang zu den Marinas. Klares, modernes Design und eine lange Terrasse mit Hafenblick: die ideale Adresse für Wassersportliebhaber.",
          amenities: [
            'Privater Bootssteg (bis 8m)',
            'Lange Terrasse mit Marinablick',
            '3 Schlafzimmer, modernes Design',
            'Direkter Zugang zu den Geschäften am Hafen',
            'Vollständige Reversibel-Klimaanlage',
          ],
        },
        'villa-des-pins': {
          name: 'Villa des Pins',
          location: 'Richelieu',
          tagline: 'Schattiger Garten mit jahrhundertealten Pinien',
          description:
            "Eingebettet in ein Wäldchen aus Schirmpinien in Richelieu, bietet die Villa des Pins Ruhe und Privatsphäre nur wenige Minuten von den Stränden entfernt. Ihr von exotischem Holz umgebener Pool und der angelegte Garten machen sie zu einem gefragten Familienrückzugsort.",
          amenities: [
            'Privater Pool mit Terrassendielen aus Tropenholz',
            'Schattiger, angelegter Garten mit jahrhundertealten Pinien',
            '4 Schlafzimmer, 5-Sterne-Bettwäsche',
            'Grill und überdachte Außenlounge',
            'Ruhiges, sicheres Wohnviertel',
          ],
        },
      },
    },
    manifesto: {
      kicker: "Der Anspruch von Les Clés d'Agathé",
      quote:
        'Wir verwalten keine Mietobjekte. Wir kümmern uns um Residenzen, die man uns anvertraut, für Gäste, die wir sorgfältig auswählen.',
      author: 'Valérie, Gründerin',
      commitments: {
        'shooting-redaction': {
          title: 'Maßgeschneidertes Fotoshooting & Texterstellung',
          description:
            'Ein professioneller Fotograf rückt Ihre Immobilie ins rechte Licht, begleitet von redaktionellen Texten, die ihre Geschichte erzählen.',
        },
        'linge-5-etoiles': {
          title: '5-Sterne-Bettwäsche inklusive',
          description:
            'Hochwertige Hotelwäsche, bei jedem Aufenthalt erneuert, für ein makelloses Erlebnis.',
        },
        'selection-voyageurs': {
          title: 'Sorgfältige Gästeauswahl',
          description:
            'Jede Anfrage wird sorgfältig geprüft: Identitätsprüfung, verifizierte Bewertungen, systematische Kaution.',
        },
        'intendance-technique': {
          title: 'Technische Betreuung & Pool, 7 Tage die Woche',
          description:
            'Ein fester Hausverwalter kümmert sich das ganze Jahr über um Villa, Pool und Ausstattung, auch am Wochenende.',
        },
      },
    },
    faq: {
      kicker: 'Der Kollektion beitreten',
      title: 'Vertrauen Sie uns Ihre Immobilie an',
      onboardingSteps: {
        'estimation-visite': {
          title: 'Schätzung & Beratungsbesuch',
          description:
            'Ein Berater besichtigt Ihre Immobilie, verfeinert die Einnahmenschätzung und legt die Preispositionierung fest.',
        },
        'shooting-mise-en-ligne': {
          title: 'Fotoshooting & Veröffentlichung',
          description:
            'Professionelles Fotoshooting, Erstellung des Inserats und Verbreitung über unsere ausgewählten Vertriebskanäle.',
        },
        'gestion-versements': {
          title: 'Vollständige Verwaltung & monatliche Auszahlungen',
          description:
            'Buchungen, Gäste, Reinigung und Instandhaltung werden komplett übernommen; Nettoeinnahmen werden monatlich ausgezahlt.',
        },
      },
      questionsTitle: 'Häufig gestellte Fragen',
      items: {
        'disponibilite-personnelle': {
          question: 'Kann ich meine Villa nutzen, wann ich möchte?',
          answer:
            'Ja. Über Ihren Eigentümerbereich blockieren Sie Ihre eigenen Aufenthalte mit einem Klick, ohne Einschränkung, solange der Zeitraum noch nicht von einem Gast gebucht wurde.',
        },
        'assurance-sejours': {
          question: 'Ist meine Immobilie während der Aufenthalte versichert?',
          answer:
            'Jede Buchung ist durch eine Gäste-Haftpflichtversicherung abgedeckt, und vor der Ankunft wird systematisch eine Kaution erhoben.',
        },
        'selection-voyageurs-faq': {
          question: 'Wie werden die Gäste ausgewählt?',
          answer:
            'Identitätsprüfung, Bewertungsverlauf und Kaution sind obligatorisch. Wir lehnen jede Anfrage ab, die nicht zum Charakter der Villa passt.',
        },
        'engagement-duree': {
          question: "Wie lange läuft die Zusammenarbeit mit Les Clés d'Agathé?",
          answer:
            'Keine langfristige Bindung: Eine kurze Kündigungsfrist genügt, wenn Sie die vollständige Verwaltung Ihrer Immobilie wieder übernehmen möchten.',
        },
        'securite-financiere-versements': {
          question: 'Finanzielle Sicherheit & Auszahlungen: Wie werden die Mieten bezahlt?',
          answer:
            "Die Mieten werden über Stripe Connect und direkte Überweisungen der Plattformen direkt auf Ihr Bankkonto ausgezahlt — es fließt nie Geld über ein Drittkonto. Les Clés d'Agathé berechnet ausschließlich die Concierge-Leistung in Höhe von 25 % zzgl. MwSt., geregelt durch einen schriftlichen Dienstleistungsvertrag.",
        },
      },
    },
    guest: {
      back: 'Zurück zur Startseite',
      personalizedStay: 'Persönlicher Aufenthalt',
      loadingStay: 'Aufenthalt wird geladen…',
      callConcierge: 'Concierge anrufen',
      whatsappDirect: 'Direkt per WhatsApp',
      tabs: {
        access: 'Zugang & Haus',
        concierge: 'VIP-Concierge',
        addresses: 'Geheimes Adressbuch',
      },
      access: {
        depositLabel: 'Digitale Kaution',
        unlockTitle: 'Zugangscodes — Sicherheit 48 Std.',
        unlockBodyPrefix:
          'Zu Ihrer Sicherheit werden der Torcode und das WLAN automatisch freigeschaltet',
        unlockBodySuffix: '(48 Std. vor Ihrer Ankunft).',
        unlockBodyOn: 'am',
        lockedUntil: 'Gesperrt bis 48 Std. vor Ankunft',
        portalLabel: 'Torcode / Schlüsselbox',
        wifiLabel: 'WLAN-Code',
        copy: 'Kopieren',
        copied: 'Kopiert',
        quickGuidesLabel: 'Kurzanleitungen',
        quickGuides: {
          'clim-volets': {
            title: 'Klimaanlage & Rollläden',
            content:
              'Die Fernbedienung der Klimaanlage liegt auf dem Wohnzimmertisch (Automatikmodus empfohlen, 24°C). Die elektrischen Rollläden werden über die Wandschalter neben jedem Fenster bedient; 2 Sekunden gedrückt halten für die vollständige Öffnung.',
          },
          'piscine-jacuzzi': {
            title: 'Pool & Whirlpool',
            content:
              'Der Whirlpool wird über das Bedienfeld auf der Terrassenseite gestartet (Aufheizzeit 30 Min.). Der Pool wird mit Salz aufbereitet, bitte spülen Sie Ihre Füße vor dem Betreten ab. Abends die Abdeckung wieder anbringen, um die Wärme zu halten.',
          },
          'consignes-depart': {
            title: 'Abreisehinweise',
            content:
              'Bitte hinterlassen Sie das Geschirr sauber, schließen Sie Rollläden und Fenster, stellen Sie die Klimaanlage auf 26°C und legen Sie die Schlüssel in die Schlüsselbox. Ein abschließender Fotobericht wird Ihnen nach unserem Besuch zugesandt.',
          },
        },
      },
      concierge: {
        namePlaceholder: 'Name',
        contactPlaceholder: 'Telefon oder WhatsApp',
        book: 'Buchen',
        confirm: 'Anfrage bestätigen',
        sending: 'Wird gesendet…',
        error: 'Ein Fehler ist aufgetreten, bitte versuchen Sie es erneut.',
        requestSent: 'Anfrage gesendet',
        requestSentBodyPrefix:
          'Unser Concierge-Team meldet sich in Kürze bezüglich Ihrer Anfrage für',
        extras: {
          'frigo-rempli': {
            title: 'Gefüllter Kühlschrank bei Ankunft',
            description:
              'Frische Lebensmittel und Grundausstattung, ausgewählt und vor Ihrer Ankunft geliefert.',
            priceLabel: '85 €',
          },
          'chef-prive': {
            title: 'Privatkoch in der Villa',
            description:
              'Ein Koch bei Ihnen zu Hause für ein maßgeschneidertes Abendessen mit Familie oder Freunden.',
            priceLabel: 'ab 140 €',
          },
          'location-bateau': {
            title: 'Bootsverleih führerscheinfrei / mit Skipper',
            description:
              "Am Hafen von Cap d'Agde, mit oder ohne Skipper, ganz nach Wunsch.",
            priceLabel: '290 €',
          },
          'menage-intermediaire': {
            title: 'Zwischenreinigung',
            description: 'Eine vollständige Reinigung während Ihres Aufenthalts.',
            priceLabel: '65 €',
          },
          'transfert-gare-aeroport': {
            title: 'Transfer TGV-Bahnhof Agde / Flughafen Béziers',
            description: 'Privater Transfer, einfache Fahrt.',
            priceLabel: '45 €',
          },
        },
      },
      addresses: {
        'plage-conque-falaises': {
          category: 'Strand',
          name: 'Bucht von La Conque',
          description:
            'Einzigartige Schwarzsandbucht am Fuße vulkanischer Klippen — unvergesslicher Sonnenuntergang mit Blick auf das Fort Brescou.',
        },
        'plage-privee': {
          category: 'Strand',
          name: 'Bucht von La Roquille',
          description:
            'Eine diskrete Bucht abseits der Menschenmassen, am besten früh morgens zu besuchen.',
        },
        'restaurant-vue-mer': {
          category: 'Restaurant',
          name: "L'Horizon",
          description:
            'Renommiertes Restaurant mit Meerblick, bekannt für gegrillten Fisch, Reservierung empfohlen.',
        },
        'vignoble-etang-thau': {
          category: 'Weingut',
          name: 'Domaine des Salins',
          description: 'Weinproben am Ufer der Lagune von Thau, Besuche nach Vereinbarung.',
        },
        'ostreiculture-etang-thau': {
          category: 'Austernzucht',
          name: 'Cabane de Léon',
          description:
            'Austern und Verkostung direkt auf den Austerntischen der Lagune von Thau.',
        },
      },
    },
    owner: {
      back: 'Zurück zur Startseite',
      spaceTitle: 'Eigentümerbereich',
      codePlaceholder: 'Eigentümercode',
      demoCodeLabel: 'Demo-Code:',
      unknownCode: 'Unbekannter Code, bitte überprüfen und erneut versuchen.',
      verifying: 'Überprüfung…',
      accessButton: 'Zu meinem Bereich',
      statsNetRevenue: 'Ausgezahlte Nettoeinnahmen',
      statsOccupancy: 'Auslastungsquote',
      statsRating: 'Gästebewertung',
      cleaning: {
        title: 'Fotobericht — Reinigungskontrolle',
        validatedPrefix: 'Kontrolle bestätigt',
        conform: 'Konform',
        toReview: 'Zu prüfen',
        noteLabel: 'Notiz des Hausverwalters',
        defaultNote:
          'Alles in Ordnung nach Abreise der Gäste: Bettwäsche gewechselt, Pool behandelt, kein Schaden festgestellt. Villa bereit für die nächste Ankunft.',
        defaultValidatedLabel: 'Kontrolle bestätigt — Heute um 14:20 Uhr',
        checklist: {
          'salon-sejour': 'Wohn- & Esszimmer',
          'piscine-plage': 'Pool & Liegedeck',
          'terrasse-mer': 'Terrasse mit Meerblick',
          'suite-parentale': 'Hauptsuite',
          'cuisine-electromenagers': 'Küche & Geräte',
        },
      },
      calendar: {
        title: 'Kalender & Aufenthalte',
        blockButton: 'Persönlichen Zeitraum blockieren',
        loadingCalendar: 'Kalender wird geladen…',
        noBookings: 'Noch keine Aufenthalte.',
        blocked: 'Blockiert',
        confirmed: 'Bestätigt',
        unblockAria: 'Diesen Zeitraum freigeben',
        personalStay: 'Persönlicher Aufenthalt (Sie)',
      },
    },
    marketing: {
      lifestyle: {
        kicker: 'Die Kunst des Lebens',
        title: 'Concierge & exklusive Erlebnisse',
        experiences: {
          'sortie-brescou': {
            title: 'Private Ausfahrt zum Fort Brescou',
            description:
              "Private Bootsfahrt zur Erkundung der vulkanischen Insel und ihres historischen Forts vor der Küste von Cap d'Agde.",
          },
          'chef-prive-villa': {
            title: 'Privatkoch in der Villa',
            description:
              'Ein Koch bereitet ein gastronomisches Diner auf Ihrer Terrasse zu, mit lokalen, saisonalen Produkten.',
          },
          'accueil-caves-herault': {
            title: 'Persönlicher Empfang & Weingüter im Hérault',
            description:
              'Empfang in der Villa mit anschließendem Besuch exklusiver Weingüter im Hinterland des Hérault.',
          },
        },
      },
      bestSellers: {
        kicker: 'Unsere Bestseller',
        title: 'Außergewöhnliche Leistungen',
        items: {
          'transferts-prives': {
            title: 'Private Transfers',
            description: 'TGV-Bahnhof Agde / Flughafen Béziers',
          },
          'chef-prive-domicile': {
            title: 'Privatkoch zu Hause',
            description: 'Ein gastronomisches Diner auf Ihrer Terrasse',
          },
          'location-bateau-port': {
            title: 'Bootsverleih',
            description: "Am Hafen von Cap d'Agde, mit oder ohne Skipper",
          },
          'courses-rangees': {
            title: 'Eingeräumte Einkäufe vor Ankunft',
            description: 'Ihr Kühlschrank nach Ihrem Geschmack gefüllt',
          },
          'baby-sitter': {
            title: 'Vertrauenswürdige Kinderbetreuung',
            description: 'Geprüfte, diskrete Kinderbetreuung',
          },
          'massage-spa': {
            title: 'Massage & Spa in der Villa',
            description: 'Eine Signature-Behandlung, ohne die Villa zu verlassen',
          },
        },
      },
      testimonials: {
        kicker: 'Erfahrungsberichte',
        title: 'Unvergessliche Erinnerungen',
        items: {
          'mr-b-villa-saint-martin': {
            quote:
              'Der Kühlschrank war bei unserer Ankunft gefüllt, genau wie gewünscht. Eine Aufmerksamkeit, die den Ton für den gesamten Aufenthalt vorgab.',
            author: 'Mr B.',
            location: 'Villa Saint-Martin',
          },
          'mrs-d-bastide-richelieu': {
            quote:
              'Das Abendessen mit dem Privatkoch bleibt die Erinnerung an unseren Urlaub. Ein Service, der eines großen Hauses würdig ist.',
            author: 'Mrs D.',
            location: 'Bastide Richelieu',
          },
          'mr-l-penthouse-port': {
            quote:
              'Die mobile App machte jeden Austausch bemerkenswert einfach, vom Zugangscode bis zur Buchung von Extras mit einem Klick.',
            author: 'Mr L.',
            location: 'Der Hafen',
          },
        },
      },
      trust: {
        kicker: 'Gelassenheit & Technologie',
        title: 'Vollkommene Gelassenheit',
        items: {
          'photo-report': {
            title: 'Datierter Fotobericht',
            description:
              'Nach jeder Reinigung erhalten Sie einen datierten Fotobericht, der die makellose Sauberkeit Ihrer Immobilie bestätigt.',
          },
          'vip-concierge': {
            title: 'VIP-Concierge für Gäste',
            description:
              'Bootsverleih, Privatkoch, Einkaufslieferung: ein maßgeschneidertes Erlebnis für Ihre Gäste.',
          },
          'pool-upkeep': {
            title: 'Pool- & Villa-Pflege',
            description:
              'Technische Überwachung und Pflege von Pool und Garten das ganze Jahr über, auch außerhalb der Saison.',
          },
        },
      },
      tiers: {
        kicker: '3 Kollektionen',
        title: '3 Concierge-Stufen',
        highlightedBadge: 'Unsere Empfehlung',
        cta: 'Einnahmen schätzen',
        payoutNote:
          "Direkte Auszahlung: Ihre Miete wird über Stripe Connect und direkte Überweisungen der Plattformen auf Ihr Bankkonto ausgezahlt, ohne dass Gelder über ein Drittkonto laufen. Les Clés d'Agathé berechnet ausschließlich die Concierge-Leistung (25 % zzgl. MwSt.), geregelt durch einen schriftlichen Dienstleistungsvertrag.",
        items: {
          essentielle: {
            name: 'Kollektion Essentiell',
            tagline: 'Die Betreuung, die Ihre Immobilie schützt',
            features: [
              'Vollständige Reinigung zwischen jedem Aufenthalt',
              'Fotobericht nach jedem Besuch',
              'Standard-Gästeauswahl',
              'Monatliche Auszahlung der Nettoeinnahmen',
            ],
          },
          signature: {
            name: 'Kollektion Signature',
            tagline: 'Unsere gefragteste Verwaltungsstufe',
            features: [
              'Alles aus Essentiell, und:',
              '5-Sterne-Bettwäsche inklusive',
              'Technische Betreuung & Pool, 7 Tage die Woche',
              'Maßgeschneidertes Fotoshooting & Texterstellung',
            ],
          },
          iconique: {
            name: 'Kollektion Iconique',
            tagline: 'Ein kompromissloser privater Concierge-Service',
            features: [
              'Alles aus Signature, und:',
              'Eigener VIP-Concierge für Gäste',
              'Persönlicher Empfang bei jeder Ankunft',
              'Fester Vermögensberater',
            ],
          },
        },
        prestige: {
          'caution-digitale': 'Sichere digitale Kaution',
          'inventaire-photo': 'Datiertes Fotoinventar nach jeder Abreise',
          'intendance-hivernale': 'Winterbetreuungspaket außerhalb der Saison',
          'clause-discretion': 'Diskretionsklausel im Mandat festgehalten',
          'equipe-locale':
            "Lokales Team, ganzjährig vor Ort in Cap d'Agde (< 20 Min.)",
        },
      },
      footer: {
        copyrightSuffix: "Private Concierge, Cap d'Agde",
      },
    },
    quickCallback: {
      floatingLabel: 'Rückruf in 2 Std.',
      title: 'Express-Rückruf',
      subtitle: 'Hinterlassen Sie uns Ihre Nummer, wir rufen Sie zurück.',
      slotLabel: 'Gewünschter Zeitraum',
      slots: {
        asap: 'So schnell wie möglich',
        midday: '12–14 Uhr',
        evening: '18–20 Uhr',
      },
      submit: 'Rückruf anfordern',
      sending: 'Wird gesendet…',
      close: 'Schließen',
      confirmed: 'Vielen Dank, wir rufen Sie in Kürze zurück!',
    },
    conversionBanner: {
      title: 'Besitzen Sie eine Villa oder Meerblick-Wohnung in Cap d\'Agde?',
      callLabel: 'Direkt anrufen',
    },
  },
}
