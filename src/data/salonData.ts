export type CategoryId = 'hair' | 'makeup' | 'skin' | 'brows-nails';

export interface SalonMediaAsset {
  src: string;
  alt: string;
  position: string;
  scale?: number;
  toneClass?: string;
  width?: number;
  height?: number;
}

export interface ServiceItem {
  id: string;
  name: string;
  categoryId: CategoryId;
  shortDescription: string;
  duration: string;
  motif:
    | 'scissors'
    | 'wave'
    | 'comb'
    | 'braid'
    | 'drop'
    | 'spark'
    | 'brush'
    | 'eye'
    | 'petal'
    | 'hand'
    | 'brow'
    | 'lash'
    | 'nail';
  media: SalonMediaAsset;
}

export interface ServiceCategory {
  id: CategoryId;
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  cardImage: string;
  cardAlt: string;
  cardPosition: string;
  services: ServiceItem[];
}

export interface LookItem {
  id: string;
  title: string;
  category: CategoryId;
  categoryLabel: string;
  caption: string;
  highlight?: string;
  layoutClass: string;
  aspectClass: string;
  media: SalonMediaAsset;
}

export interface TransformationCase {
  id: string;
  title: string;
  subtitle: string;
  serviceTags: string;
  note: string;
  image: string;
  alt: string;
  mode: 'split-diptych' | 'grade-comparison';
  beforeLabel: string;
  afterLabel: string;
  beforeFilter?: string;
  afterFilter?: string;
  objectPosition?: string;
}

/**
 * 63 unique editorial photographs across the entire website:
 * - 1 preserved hero portrait (unchanged)
 * - 4 main category cards
 * - 2 About section photos
 * - 3 Before & After split diptychs
 * - 10 Looks Gallery portraits
 * - 41 individual service card photos (zero reuse anywhere)
 * - 1 luxury booking vanity / brushes background photograph
 * - 1 luxury Indian bridal footer editorial portrait
 */
export const IMAGES = {
  // Preserved original hero portrait (1)
  hero: '/src/assets/images/hero_arti_editorial_portrait_1798720304776.jpg',

  // Section editorial backgrounds (2)
  bookingVanity: '/src/assets/images/in_booking_vanity_luxury.jpg',
  footerBridal: '/src/assets/images/in_footer_bridal_editorial_1798726357129.jpg',

  // Category cards (4)
  catHair: '/src/assets/images/in_cat_hair_1798724090607.jpg',
  catMakeup: '/src/assets/images/in_cat_makeup_1798724093090.jpg',
  catSkin: '/src/assets/images/in_cat_skin_v2_1798724112192.jpg',
  catNails: '/src/assets/images/in_cat_nails_1798724090755.jpg',

  // About section (2)
  aboutMain: '/src/assets/images/in_about_main_1798724091582.jpg',
  aboutSpa: '/src/assets/images/in_about_spa_1798724094444.jpg',

  // Before & After split diptychs (3)
  baBalayage: '/src/assets/images/in_ba_balayage_1798724112667.jpg',
  baBridal: '/src/assets/images/in_ba_bridal_1798724114928.jpg',
  baKeratin: '/src/assets/images/in_ba_keratin_1798724113672.jpg',

  // Looks Gallery (10)
  look01BridalRed: '/src/assets/images/in_look_01_bridal_red_1798724113694.jpg',
  look02PastelBride: '/src/assets/images/in_look_02_pastel_bride_1798724114168.jpg',
  look03PartyGlam: '/src/assets/images/in_look_03_party_glam_1798724116268.jpg',
  look04Balayage: '/src/assets/images/in_look_04_balayage_1798724136257.jpg',
  look05ShortLob: '/src/assets/images/in_look_05_short_lob_1798724137282.jpg',
  look06FloralBraid: '/src/assets/images/in_look_06_floral_braid_v3_1798724178592.jpg',
  look07GlowFacial: '/src/assets/images/in_look_07_glow_facial_1798724138376.jpg',
  look08LashBrow: '/src/assets/images/in_look_08_lash_brow_1798724138226.jpg',
  look09BridalNails: '/src/assets/images/in_look_09_bridal_nails_1798724138264.jpg',
  look10Engagement: '/src/assets/images/in_look_10_engagement_1798724137548.jpg',

  // Hair services (12)
  srvHaircut: '/src/assets/images/in_srv_haircut_1798724156350.jpg',
  srvHairstyling: '/src/assets/images/in_srv_hairstyling_1798724156471.jpg',
  srvHairExtensions: '/src/assets/images/in_srv_hair_extensions_1798724158568.jpg',
  srvHairThreading: '/src/assets/images/in_srv_hair_threading_1798724158739.jpg',
  srvBlowDry: '/src/assets/images/in_srv_blow_dry_1798724157649.jpg',
  srvShampoo: '/src/assets/images/in_srv_shampoo_1798724158519.jpg',
  srvPerms: '/src/assets/images/in_srv_perms_1798724159112.jpg',
  srvDreadlocks: '/src/assets/images/in_srv_dreadlocks_1798724177475.jpg',
  srvBoxBraids: '/src/assets/images/in_srv_box_braids_1798724178944.jpg',
  srvBraids: '/src/assets/images/in_srv_braids_1798724178611.jpg',
  srvBalayage: '/src/assets/images/in_srv_balayage_1798724179829.jpg',
  srvKeratin: '/src/assets/images/in_srv_keratin_1798724180126.jpg',

  // Makeup & Bridal services (7)
  srvMakeup: '/src/assets/images/in_srv_makeup_1798724178160.jpg',
  srvMakeupServices: '/src/assets/images/in_srv_makeup_services_1798724179009.jpg',
  srvEyeMakeup: '/src/assets/images/in_srv_eye_makeup_1798724180450.jpg',
  srvAirbrush: '/src/assets/images/in_srv_airbrush_1798724200246.jpg',
  srvPermanentMakeup: '/src/assets/images/in_srv_permanent_makeup_1798724197918.jpg',
  srvWeddingPrep: '/src/assets/images/in_srv_wedding_prep_1798724200481.jpg',
  srvBridalServices: '/src/assets/images/in_srv_bridal_services_1798724200653.jpg',

  // Skin & Spa services (10)
  srvSkinCare: '/src/assets/images/in_srv_skin_care_1798724200265.jpg',
  srvFacials: '/src/assets/images/in_srv_facials_1798724200912.jpg',
  srvFacialSpa: '/src/assets/images/in_srv_facial_spa_1798724201830.jpg',
  srvAcneTreatments: '/src/assets/images/in_srv_acne_treatments_1798724201820.jpg',
  srvMassage: '/src/assets/images/in_srv_massage_1798724202101.jpg',
  srvSpaServices: '/src/assets/images/in_srv_spa_services_1798724249726.jpg',
  srvTanning: '/src/assets/images/in_srv_tanning_1798724248997.jpg',
  srvWaxing: '/src/assets/images/in_srv_waxing_1798724249666.jpg',
  srvBodyWaxing: '/src/assets/images/in_srv_body_waxing_1798724251194.jpg',
  srvBrazilianWaxing: '/src/assets/images/in_srv_brazilian_waxing_1798724251796.jpg',

  // Brows, Lashes & Nails services (12)
  srvBrowLamination: '/src/assets/images/in_srv_brow_lamination_1798724251749.jpg',
  srvEyebrowBeautification: '/src/assets/images/in_srv_eyebrow_beautification_1798724252773.jpg',
  srvEyebrowShaping: '/src/assets/images/in_srv_eyebrow_shaping_1798724252928.jpg',
  srvEyebrowThreading: '/src/assets/images/in_srv_eyebrow_threading_1798724251862.jpg',
  srvMicroblading: '/src/assets/images/in_srv_microblading_1798724269290.jpg',
  srvEyelashes: '/src/assets/images/in_srv_eyelashes_1798724268239.jpg',
  srvEyelashExtensions: '/src/assets/images/in_srv_eyelash_extensions_1798724271283.jpg',
  srvLashLift: '/src/assets/images/in_srv_lash_lift_1798724270110.jpg',
  srvLashPerms: '/src/assets/images/in_srv_lash_perms_1798724270365.jpg',
  srvManicure: '/src/assets/images/in_srv_manicure_1798724269763.jpg',
  srvPedicure: '/src/assets/images/in_srv_pedicure_1798724270979.jpg',
  srvAcrylicNails: '/src/assets/images/in_srv_acrylic_nails_1798724269984.jpg',
} as const;

export const ABOUT_IMAGES = {
  main: {
    src: IMAGES.aboutMain,
    alt: 'Serene Indian woman relaxing in a calm luxury beauty studio salon interior',
  },
  spa: {
    src: IMAGES.aboutSpa,
    alt: 'Soothing luxury Indian spa massage ritual with warm champagne linen and herbal oil',
  },
} as const;

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'hair',
    title: 'HAIR',
    shortTitle: 'Hair',
    eyebrow: 'Cut, Color & Texture',
    description: 'Precision cuts, dimensional balayage, silk blowouts & protective braids.',
    cardImage: IMAGES.catHair,
    cardAlt: 'Adult Indian beauty model showcasing rich glossy dark hair with sculpted salon waves',
    cardPosition: 'center 18%',
    services: [
      {
        id: 'haircut',
        name: 'Haircut',
        categoryId: 'hair',
        shortDescription: 'Tailored layered silhouettes and clean framing designed for natural movement.',
        duration: '45–60 min',
        motif: 'scissors',
        media: { src: IMAGES.srvHaircut, alt: 'Adult Indian woman with a precision layered salon haircut', position: 'center 20%' },
      },
      {
        id: 'hairstyling',
        name: 'Hairstyling',
        categoryId: 'hair',
        shortDescription: 'Signature waves, sleek editorial finishes, and occasion-ready updos.',
        duration: '45–75 min',
        motif: 'wave',
        media: { src: IMAGES.srvHairstyling, alt: 'Indian hairstylist finishing glossy waves on an adult client', position: 'center 20%' },
      },
      {
        id: 'hair-extensions',
        name: 'Hair extensions',
        categoryId: 'hair',
        shortDescription: 'Seamless added length and soft density matched carefully to your shade.',
        duration: '90–150 min',
        motif: 'wave',
        media: { src: IMAGES.srvHairExtensions, alt: 'Long voluminous dark hair extensions styled in soft waves on an Indian model', position: 'center 25%' },
      },
      {
        id: 'hair-threading',
        name: 'Hair threading',
        categoryId: 'hair',
        shortDescription: 'Gentle, precise cotton-thread finishing along delicate hairline contours.',
        duration: '20–30 min',
        motif: 'comb',
        media: { src: IMAGES.srvHairThreading, alt: 'Delicate forehead and hairline threading finish on an adult Indian woman', position: 'center 25%' },
      },
      {
        id: 'blow-dry',
        name: 'Blow dry',
        categoryId: 'hair',
        shortDescription: 'Bouncy, glossy round-brush volume with long-lasting salon polish.',
        duration: '35–50 min',
        motif: 'wave',
        media: { src: IMAGES.srvBlowDry, alt: 'Salon round-brush blow dry creating bouncy glossy volume on an Indian woman', position: 'center 20%' },
      },
      {
        id: 'shampoo-conditioning',
        name: 'Shampoo & conditioning',
        categoryId: 'hair',
        shortDescription: 'Soothing scalp cleanse paired with moisture-rich nourishing masks.',
        duration: '30–40 min',
        motif: 'drop',
        media: { src: IMAGES.srvShampoo, alt: 'Relaxing salon hair wash and conditioning ritual for an adult Indian client', position: 'center 30%' },
      },
      {
        id: 'perms',
        name: 'Perms',
        categoryId: 'hair',
        shortDescription: 'Soft, structured curls and modern body texture crafted to suit your length.',
        duration: '90–120 min',
        motif: 'wave',
        media: { src: IMAGES.srvPerms, alt: 'Adult Indian woman with soft bouncy salon-permed curls', position: 'center 20%' },
      },
      {
        id: 'dreadlocks',
        name: 'Dreadlocks',
        categoryId: 'hair',
        shortDescription: 'Mindful sectioning, start-ups, and clean loc retwisting maintenance.',
        duration: '120–180 min',
        motif: 'braid',
        media: { src: IMAGES.srvDreadlocks, alt: 'Artistic neat locs hairstyle worn by an adult Indian model', position: 'center 20%' },
      },
      {
        id: 'box-braids',
        name: 'Box braids',
        categoryId: 'hair',
        shortDescription: 'Crisp parted protective box braids finished neatly with balanced weight.',
        duration: '180–240 min',
        motif: 'braid',
        media: { src: IMAGES.srvBoxBraids, alt: 'Crisp neat protective box braids styled on an adult Indian woman', position: 'center 22%' },
      },
      {
        id: 'braids',
        name: 'Braids',
        categoryId: 'hair',
        shortDescription: 'Romantic woven accents, sleek festival rows, and classic braided styles.',
        duration: '45–120 min',
        motif: 'braid',
        media: { src: IMAGES.srvBraids, alt: 'Intricate woven romantic hair braid on an adult Indian woman', position: 'center 25%' },
      },
      {
        id: 'balayage',
        name: 'Balayage',
        categoryId: 'hair',
        shortDescription: 'Hand-painted sunlit caramel and honey ribbons with effortless grow-out.',
        duration: '120–180 min',
        motif: 'spark',
        media: { src: IMAGES.srvBalayage, alt: 'Warm caramel and honey balayage waves on an adult Indian beauty model', position: 'center 22%' },
      },
      {
        id: 'keratin-treatments',
        name: 'Keratin treatments',
        categoryId: 'hair',
        shortDescription: 'Smoothing gloss rituals designed to tame frizz and enhance natural shine.',
        duration: '120–150 min',
        motif: 'drop',
        media: { src: IMAGES.srvKeratin, alt: 'Silky mirror-shine smoothed dark hair after keratin treatment on an Indian woman', position: 'center 25%' },
      },
    ],
  },
  {
    id: 'makeup',
    title: 'MAKEUP & BRIDAL',
    shortTitle: 'Makeup & Bridal',
    eyebrow: 'Bridal, Party & Event',
    description: 'Luminous bridal glam, smoky rose party eyes, airbrush finish & wedding preparation.',
    cardImage: IMAGES.catMakeup,
    cardAlt: 'Editorial Indian bridal makeup portrait with luminous skin and rose-gold jewellery',
    cardPosition: 'center 15%',
    services: [
      {
        id: 'make-up',
        name: 'Make-up',
        categoryId: 'makeup',
        shortDescription: 'Soft, balanced glam tailored to your complexion and personal comfort.',
        duration: '60 min',
        motif: 'brush',
        media: { src: IMAGES.srvMakeup, alt: 'Soft luminous glam makeup applied on an adult Indian woman', position: 'center 22%' },
      },
      {
        id: 'make-up-services',
        name: 'Make-up services',
        categoryId: 'makeup',
        shortDescription: 'Custom daytime, party, and photoshoot applications using refined techniques.',
        duration: '60–90 min',
        motif: 'brush',
        media: { src: IMAGES.srvMakeupServices, alt: 'Makeup artist applying blush and highlight on an adult Indian client', position: 'center 22%' },
      },
      {
        id: 'eye-make-up',
        name: 'Eye make-up',
        categoryId: 'makeup',
        shortDescription: 'Rose-bronze blending, crisp liner architecture, and luminous inner highlights.',
        duration: '35–45 min',
        motif: 'eye',
        media: { src: IMAGES.srvEyeMakeup, alt: 'Close-up of rose-bronze blended eye makeup with crisp liner on an Indian model', position: 'center 35%' },
      },
      {
        id: 'airbrush-make-up',
        name: 'Airbrush make-up',
        categoryId: 'makeup',
        shortDescription: 'Weightless, fine-mist complexion coverage built for seamless camera wear.',
        duration: '75–90 min',
        motif: 'spark',
        media: { src: IMAGES.srvAirbrush, alt: 'Weightless fine-mist airbrush makeup session for an adult Indian bride', position: 'center 25%' },
      },
      {
        id: 'permanent-makeup',
        name: 'Permanent makeup',
        categoryId: 'makeup',
        shortDescription: 'Subtle cosmetic enhancement consultations tailored to soft, natural symmetry.',
        duration: '90–120 min',
        motif: 'brush',
        media: { src: IMAGES.srvPermanentMakeup, alt: 'Refined satin lip blush and defined brow artistry on an adult Indian woman', position: 'center 30%' },
      },
      {
        id: 'wedding-event-prep',
        name: 'Wedding and event preparation',
        categoryId: 'makeup',
        shortDescription: 'Coordinated hair, draping, and makeup timelines for calm celebration mornings.',
        duration: '120–180 min',
        motif: 'spark',
        media: { src: IMAGES.srvWeddingPrep, alt: 'Indian bridal saree draping and jewellery wedding preparation inside a calm studio', position: 'center 20%' },
      },
      {
        id: 'bridal-services',
        name: 'Bridal services',
        categoryId: 'makeup',
        shortDescription: 'Bespoke bridal trials and wedding-day beauty artistry crafted for lasting poise.',
        duration: '150–210 min',
        motif: 'petal',
        media: { src: IMAGES.srvBridalServices, alt: 'Radiant adult Indian bride finished with soft rose bridal glam and traditional jewellery', position: 'center 18%' },
      },
    ],
  },
  {
    id: 'skin',
    title: 'SKIN & SPA',
    shortTitle: 'Skin & Spa',
    eyebrow: 'Facials, Massage & Care',
    description: 'Restorative facials, calming spa massage, gentle grooming & quiet salon renewal.',
    cardImage: IMAGES.catSkin,
    cardAlt: 'Calm Indian esthetician performing a glowing skincare ritual with unbranded amber botanical oil',
    cardPosition: 'center 30%',
    services: [
      {
        id: 'skin-care',
        name: 'Skin care',
        categoryId: 'skin',
        shortDescription: 'Personalized cleansing, hydration, and barrier-comfort routines for everyday radiance.',
        duration: '45–60 min',
        motif: 'drop',
        media: { src: IMAGES.srvSkinCare, alt: 'Hydrating botanical skincare serum ritual on an adult Indian woman', position: 'center 25%' },
      },
      {
        id: 'facials',
        name: 'Facials',
        categoryId: 'skin',
        shortDescription: 'Layered botanical masks, steam prep, and gentle lifting massage.',
        duration: '60 min',
        motif: 'petal',
        media: { src: IMAGES.srvFacials, alt: 'Botanical soothing cream facial treatment on a relaxed Indian client', position: 'center 30%' },
      },
      {
        id: 'facial-spa',
        name: 'Facial Spa',
        categoryId: 'skin',
        shortDescription: 'Slow, restorative sanctuary session blending warm towels and aromatic oils.',
        duration: '75 min',
        motif: 'petal',
        media: { src: IMAGES.srvFacialSpa, alt: 'Warm aromatic facial spa steam and massage sanctuary for an Indian woman', position: 'center 30%' },
      },
      {
        id: 'acne-treatments',
        name: 'Acne treatments',
        categoryId: 'skin',
        shortDescription: 'Calming purifying facial care focused on gentle cleansing and oil balance.',
        duration: '50–60 min',
        motif: 'drop',
        media: { src: IMAGES.srvAcneTreatments, alt: 'Purifying gentle skincare mask treatment for balanced radiant skin', position: 'center 30%' },
      },
      {
        id: 'massage',
        name: 'Massage',
        categoryId: 'skin',
        shortDescription: 'Tension-easing head, neck, shoulder, and restorative body massage rituals.',
        duration: '45–75 min',
        motif: 'hand',
        media: { src: IMAGES.srvMassage, alt: 'Relaxing neck and shoulder massage ritual inside a warm Indian salon spa', position: 'center 35%' },
      },
      {
        id: 'spa-services',
        name: 'Spa services',
        categoryId: 'skin',
        shortDescription: 'Curated head-to-toe pampering packages designed for quiet seasonal renewal.',
        duration: '90–120 min',
        motif: 'petal',
        media: { src: IMAGES.srvSpaServices, alt: 'Serene luxury Indian spa suite with brass floral bowl and cream linen towels', position: 'center 45%' },
      },
      {
        id: 'tanning',
        name: 'Tanning',
        categoryId: 'skin',
        shortDescription: 'Even, sun-kissed bronzing tones blended softly for natural warmth.',
        duration: '30–45 min',
        motif: 'spark',
        media: { src: IMAGES.srvTanning, alt: 'Adult Indian woman with radiant sun-kissed bronzed glowing skin in golden light', position: 'center 22%' },
      },
      {
        id: 'waxing',
        name: 'Waxing',
        categoryId: 'skin',
        shortDescription: 'Hygienic, gentle hair removal with soothing post-care lotion.',
        duration: '20–45 min',
        motif: 'drop',
        media: { src: IMAGES.srvWaxing, alt: 'Gentle honey waxing skincare preparation beside smooth glowing arm on cream linen', position: 'center 50%' },
      },
      {
        id: 'body-waxing',
        name: 'Body waxing',
        categoryId: 'skin',
        shortDescription: 'Full arms, legs, and smooth body grooming tailored for delicate comfort.',
        duration: '45–75 min',
        motif: 'petal',
        media: { src: IMAGES.srvBodyWaxing, alt: 'Tasteful luxury body grooming spa scene with botanical soothing oil and towel', position: 'center 35%' },
      },
      {
        id: 'brazilian-waxing',
        name: 'Brazilian waxing',
        categoryId: 'skin',
        shortDescription: 'Discreet, hygienic precision service performed with calm professional care.',
        duration: '30–45 min',
        motif: 'petal',
        media: { src: IMAGES.srvBrazilianWaxing, alt: 'Discreet hygienic private beauty spa treatment room dressed in cream and blush linen', position: 'center 45%' },
      },
    ],
  },
  {
    id: 'brows-nails',
    title: 'BROWS, LASHES & NAILS',
    shortTitle: 'Brows & Nails',
    eyebrow: 'Fine Detail Artistry',
    description: 'Laminated brows, wispy lash extensions, glossy manicures & pearl nail art.',
    cardImage: IMAGES.catNails,
    cardAlt: 'Close-up editorial photograph of glossy blush almond manicure on graceful adult Indian hands',
    cardPosition: 'center 40%',
    services: [
      {
        id: 'brow-lamination',
        name: 'Brow lamination',
        categoryId: 'brows-nails',
        shortDescription: 'Feathered, lifted brow texture brushed smoothly into balanced arch lines.',
        duration: '45 min',
        motif: 'brow',
        media: { src: IMAGES.srvBrowLamination, alt: 'Macro portrait of feathered brushed-up laminated dark brows on an adult Indian woman', position: 'center 35%' },
      },
      {
        id: 'eyebrow-beautification',
        name: 'Eyebrow beautification',
        categoryId: 'brows-nails',
        shortDescription: 'Precision mapping, conditioning care, and subtle tinting to frame the eyes.',
        duration: '30 min',
        motif: 'brow',
        media: { src: IMAGES.srvEyebrowBeautification, alt: 'Indian esthetician mapping and brushing symmetrical eyebrows on a relaxed client', position: 'center 25%' },
      },
      {
        id: 'eyebrow-shaping',
        name: 'Eyebrow shaping',
        categoryId: 'brows-nails',
        shortDescription: 'Clean architectural shaping designed around your natural bone structure.',
        duration: '20 min',
        motif: 'brow',
        media: { src: IMAGES.srvEyebrowShaping, alt: 'Defined arched eyebrow sculpted with a fine brow brush on an Indian woman', position: 'center 30%' },
      },
      {
        id: 'eyebrow-threading',
        name: 'Eyebrow threading',
        categoryId: 'brows-nails',
        shortDescription: 'Crisp, chemical-free cotton-thread brow sculpting for sharp tidy edges.',
        duration: '15–20 min',
        motif: 'brow',
        media: { src: IMAGES.srvEyebrowThreading, alt: 'Precision cotton-thread eyebrow threading on a serene adult Indian woman', position: 'center 30%' },
      },
      {
        id: 'microblading',
        name: 'Microblading',
        categoryId: 'brows-nails',
        shortDescription: 'Fine hair-stroke consultation and brow design tailored to soft fullness.',
        duration: '90–120 min',
        motif: 'brow',
        media: { src: IMAGES.srvMicroblading, alt: 'Macro detail of fine natural hair-stroke microbladed eyebrows on an Indian woman', position: 'center 35%' },
      },
      {
        id: 'eyelashes',
        name: 'Eyelashes',
        categoryId: 'brows-nails',
        shortDescription: 'Custom lash styling and strip placement suited to subtle or evening looks.',
        duration: '20–30 min',
        motif: 'lash',
        media: { src: IMAGES.srvEyelashes, alt: 'Close-up of fluttering natural wispy styled eyelashes on an Indian model', position: 'center 35%' },
      },
      {
        id: 'eyelash-extensions',
        name: 'Eyelash extensions',
        categoryId: 'brows-nails',
        shortDescription: 'Lightweight classic or soft-volume sets placed carefully lash by lash.',
        duration: '90–120 min',
        motif: 'lash',
        media: { src: IMAGES.srvEyelashExtensions, alt: 'Lash artist gently applying classic wispy eyelash extensions on an Indian client', position: 'center 25%' },
      },
      {
        id: 'lash-lift',
        name: 'Lash lift',
        categoryId: 'brows-nails',
        shortDescription: 'Natural upward curl enhancing your own lashes with effortless definition.',
        duration: '45–60 min',
        motif: 'lash',
        media: { src: IMAGES.srvLashLift, alt: 'Macro side profile highlighting naturally lifted curled dark lashes on an Indian woman', position: 'center 35%' },
      },
      {
        id: 'lash-perms',
        name: 'Lash perms',
        categoryId: 'brows-nails',
        shortDescription: 'Soft, lasting lash curl created with gentle salon setting lotions.',
        duration: '45 min',
        motif: 'lash',
        media: { src: IMAGES.srvLashPerms, alt: 'Serene adult Indian woman resting with softly curled glossy tinted lashes', position: 'center 35%' },
      },
      {
        id: 'manicure',
        name: 'Manicure',
        categoryId: 'brows-nails',
        shortDescription: 'Detailed cuticle care, shaping, buffing, and blush-nude or glossy polish.',
        duration: '40 min',
        motif: 'nail',
        media: { src: IMAGES.srvManicure, alt: 'Nail technician shaping glossy blush-nude nails on graceful adult Indian hands', position: 'center 45%' },
      },
      {
        id: 'pedicure',
        name: 'Pedicure',
        categoryId: 'brows-nails',
        shortDescription: 'Warm soak, gentle exfoliation, tidy nail care, and relaxing foot massage.',
        duration: '50–60 min',
        motif: 'drop',
        media: { src: IMAGES.srvPedicure, alt: 'Relaxing Indian spa pedicure foot soak with rose petals and jasmine in a brass bowl', position: 'center 55%' },
      },
      {
        id: 'acrylic-nails',
        name: 'Acrylic nails',
        categoryId: 'brows-nails',
        shortDescription: 'Sculpted length and durable almond, oval, or pearl-accent editorial finishes.',
        duration: '75–90 min',
        motif: 'nail',
        media: { src: IMAGES.srvAcrylicNails, alt: 'Macro view of sculpted almond dusty-rose French acrylic nails with gold foil accents', position: 'center 50%' },
      },
    ],
  },
];

export const ALL_SERVICES: ServiceItem[] = SERVICE_CATEGORIES.flatMap((c) => c.services);

export const TRANSFORMATION_CASES: TransformationCase[] = [
  {
    id: 'balayage-blowout',
    title: 'Caramel Balayage & Blowout',
    subtitle: 'Illustrative split transformation comparing sleek natural hair against hand-painted caramel waves.',
    serviceTags: 'Balayage · Blow dry · Hairstyling',
    note: 'Demo editorial pair',
    image: IMAGES.baBalayage,
    alt: 'Side-by-side transformation of an Indian woman showing straight dark hair transformed into luminous caramel balayage waves',
    mode: 'split-diptych',
    beforeLabel: 'BEFORE',
    afterLabel: 'AFTER',
  },
  {
    id: 'bridal-radiance',
    title: 'Bridal Luminosity Edit',
    subtitle: 'Side-by-side bridal makeover transformation highlighting sculpted glow and rose-bronze wedding artistry.',
    serviceTags: 'Bridal services · Eye make-up · Airbrush make-up',
    note: 'Demo editorial pair',
    image: IMAGES.baBridal,
    alt: 'Side-by-side transformation of an Indian bride from natural fresh face to luminous traditional bridal glam',
    mode: 'split-diptych',
    beforeLabel: 'BEFORE',
    afterLabel: 'AFTER',
  },
  {
    id: 'keratin-gloss',
    title: 'Keratin Smooth & Gloss',
    subtitle: 'Side-by-side smoothing comparison showcasing frizz-free satin sheen and fluid length.',
    serviceTags: 'Keratin treatments · Shampoo & conditioning · Haircut',
    note: 'Demo editorial pair',
    image: IMAGES.baKeratin,
    alt: 'Side-by-side transformation of an Indian woman from frizzy textured hair to smooth mirror-gloss keratin hair',
    mode: 'split-diptych',
    beforeLabel: 'BEFORE',
    afterLabel: 'AFTER',
  },
];

export const LOOKS_GALLERY: LookItem[] = [
  {
    id: 'look-1',
    title: 'Crimson Bridal Heirloom',
    category: 'makeup',
    categoryLabel: 'Bridal',
    caption: 'Classic crimson wedding artistry balanced with sculpted gold shimmer eyes and luminous skin.',
    highlight: 'TRENDING',
    layoutClass: 'md:col-span-5 md:row-span-2',
    aspectClass: 'aspect-[3/4] md:aspect-auto md:h-full',
    media: { src: IMAGES.look01BridalRed, alt: 'Indian bride in crimson lehenga with luminous traditional bridal makeup', position: 'center 16%', width: 768, height: 1028 },
  },
  {
    id: 'look-2',
    title: 'Pastel Blush Bride',
    category: 'makeup',
    categoryLabel: 'Bridal',
    caption: 'Soft daytime blush veil pairing sheer rose glow, pearled shimmer, and effortless bridal poise.',
    layoutClass: 'md:col-span-4 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
    media: { src: IMAGES.look02PastelBride, alt: 'Modern Indian bride wearing pastel blush attire with soft radiant makeup', position: 'center 18%', width: 768, height: 1028 },
  },
  {
    id: 'look-3',
    title: 'Cocktail Party Glam',
    category: 'makeup',
    categoryLabel: 'Party Makeup',
    caption: 'Evening-ready bronze smoky lids and satin rosewood lips styled for festive receptions.',
    highlight: 'NEW LOOK',
    layoutClass: 'md:col-span-3 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
    media: { src: IMAGES.look03PartyGlam, alt: 'Indian model wearing festive cocktail party glam with smoky bronze eyes', position: 'center 20%', width: 768, height: 573 },
  },
  {
    id: 'look-4',
    title: 'Caramel Balayage Waves',
    category: 'hair',
    categoryLabel: 'Hair Color',
    caption: 'Hand-painted sunlit caramel ribbons sweeping cleanly through glossy deep brunette lengths.',
    layoutClass: 'md:col-span-3 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
    media: { src: IMAGES.look04Balayage, alt: 'Indian model with flowing caramel balayage wavy hair', position: 'center 22%', width: 768, height: 573 },
  },
  {
    id: 'look-5',
    title: 'Precision Layered Lob',
    category: 'hair',
    categoryLabel: 'Haircut',
    caption: 'Effortless shoulder-skimming layers sculpted for soft bounce and modern silk movement.',
    layoutClass: 'md:col-span-4 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
    media: { src: IMAGES.look05ShortLob, alt: 'Indian woman wearing a chic precision layered dark brunette lob haircut', position: 'center 18%', width: 768, height: 573 },
  },
  {
    id: 'look-6',
    title: 'Floral Mogra Braid',
    category: 'hair',
    categoryLabel: 'Bridal Hair',
    caption: 'Long woven wedding braid adorned delicately with fresh white mogra jasmine blossoms.',
    layoutClass: 'md:col-span-4 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
    media: { src: IMAGES.look06FloralBraid, alt: 'Traditional Indian bridal woven braid decorated with fresh white mogra jasmine flowers', position: 'center 24%', width: 768, height: 1028 },
  },
  {
    id: 'look-7',
    title: 'Rose-Quartz Glow Facial',
    category: 'skin',
    categoryLabel: 'Skin & Spa',
    caption: 'Restorative cooling jade-roller and hydrating botanical facial ritual for quiet luminosity.',
    layoutClass: 'md:col-span-4 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
    media: { src: IMAGES.look07GlowFacial, alt: 'Indian woman enjoying a soothing rose-quartz facial glow massage', position: 'center 32%', width: 768, height: 573 },
  },
  {
    id: 'look-8',
    title: 'Wispy Lash & Brow Lift',
    category: 'brows-nails',
    categoryLabel: 'Lashes & Brows',
    caption: 'Ultra-refined eyelash lift paired with feathered sculpted natural dark eyebrows.',
    layoutClass: 'md:col-span-4 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
    media: { src: IMAGES.look08LashBrow, alt: 'Macro portrait of sculpted eyebrows and wispy lifted lashes on an Indian woman', position: 'center 38%', width: 768, height: 573 },
  },
  {
    id: 'look-9',
    title: 'Bridal Pearl Nails',
    category: 'brows-nails',
    categoryLabel: 'Nail Art',
    caption: 'Sheer almond blush French tips finished delicately with champagne pearl bridal accents.',
    layoutClass: 'md:col-span-6 md:row-span-1',
    aspectClass: 'aspect-[16/10]',
    media: { src: IMAGES.look09BridalNails, alt: 'Adult Indian bride hands showcasing almond pearl bridal manicure art', position: 'center 48%', width: 768, height: 573 },
  },
  {
    id: 'look-10',
    title: 'Mauve Engagement Glam',
    category: 'makeup',
    categoryLabel: 'Engagement',
    caption: 'Soft dusty-mauve tones and satin skin crafted for dreamy twilight engagement portraits.',
    layoutClass: 'md:col-span-6 md:row-span-1',
    aspectClass: 'aspect-[16/10]',
    media: { src: IMAGES.look10Engagement, alt: 'Wide editorial portrait of an Indian woman wearing soft mauve engagement makeup', position: 'center 25%', width: 960, height: 536 },
  },
];

export const CONTACT_INFO = {
  brandName: 'ARTI',
  brandSubtitle: 'Makeovers & Beauty Salon',
  phonePlaceholder: '+91 00000 00000 (Add Salon Phone)',
  emailPlaceholder: 'hello@artimakeovers.example',
  addressPlaceholder: 'Your Studio Street, City, State (Add Address)',
  hoursPlaceholder: 'Tue – Sun · 10:00 AM – 8:00 PM (Edit Hours)',
  instagramHandle: '@artimakeovers.salon',
};
