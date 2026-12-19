import { WEB_PORTFOLIO_URL } from "@/lib/storeProducts";

export type ServiceSlug =
  | "recording-studio-sandy-utah"
  | "mixing-mastering-services"
  | "websites-for-musicians"
  | "small-business-websites"
  | "epk-design-for-musicians"
  | "graphic-design"
  | "studio-rental"
  | "drum-lessons-sandy-utah";

export type ServiceExample = {
  label: string;
  description: string;
  to?: string;
  href?: string;
  external?: boolean;
};

export type ServicePricing = {
  label: string;
  price: string;
  note?: string;
  /** Optional pricing group for split sections (e.g. Single designs vs Packages). */
  group?: "singles" | "packages";
  /** When true, shows an Order control that opens the graphics order form. */
  orderable?: boolean;
};

export type ServiceHeroExtraCta = {
  label: string;
  /** In-page hash (e.g. #packages) or internal path */
  to: string;
};

export type ServiceSection = {
  heading: string;
  body: string;
  bullets?: string[];
};

export type ServiceFAQ = {
  question: string;
  answer: string;
};

export type Service = {
  slug: ServiceSlug;
  title: string;
  cardTitle: string;
  /** Shorter label for the top navigation menu. */
  navLabel: string;
  metaDescription: string;
  keywords: string[];
  icon: string;
  gradient: string;
  borderColor: string;
  cardDescription: string;
  /** Short homepage card copy without pricing — full details on the service page. */
  homeTeaser: string;
  heroSubtitle: string;
  /** Shown in the page hero (e.g. "Starting at $60/hr"). */
  startingPrice: string;
  intro: string;
  examples?: ServiceExample[];
  sections: ServiceSection[];
  pricing: ServicePricing[];
  faqs: ServiceFAQ[];
  primaryCta: { label: string; to: string };
  /** Jumps straight to the deposit and payment step. */
  depositCta?: { label: string; to: string };
  secondaryCta?: { label: string; href: string; external?: boolean };
  /** Extra hero buttons shown next to the primary CTA and Contact us. */
  heroExtraCtas?: ServiceHeroExtraCta[];
  /** Cross-promotion shown at the bottom of the service page. */
  relatedPrompt?: { text: string; to: string; linkLabel: string };
  /** When false, hidden from the homepage, services hub, and sitemap. */
  published?: boolean;
};

const ALL_SERVICES: Service[] = [
  {
    slug: "recording-studio-sandy-utah",
    cardTitle: "Recording",
    navLabel: "Recording",
    title: "Recording Studio Sandy Utah",
    metaDescription:
      "Recording studio in Sandy, Utah for bands, vocals, podcasts, and demos. Hourly, half-day, and full-day rates at 801 Family Studios near Salt Lake City.",
    keywords: [
      "recording studio Sandy Utah",
      "recording studio Salt Lake City",
      "band recording Utah",
      "vocal recording studio Sandy",
    ],
    icon: "🎙️",
    gradient: "from-teal-500/20 to-slate-500/20",
    borderColor: "border-teal-400/30",
    cardDescription:
      "$60/hr. Half Day (4 hrs): $200. Full Day (8 hrs): $400. Vocal, instrument, podcast, overdub, demo, or full band sessions.",
    homeTeaser:
      "Vocal, instrument, podcast, overdub, demo, or full band sessions in a focused, comfortable studio.",
    heroSubtitle: "Capture your sound with room, gear, and engineers who care about the performance.",
    startingPrice: "Starting at $60/hr · Half day $200 · Full day $400",
    intro:
      "Our recording sessions are built for artists who want a focused, comfortable environment — whether you are tracking a single vocal, a full band, a podcast, or layered overdubs. We help you get takes that feel right, not just levels that look right on a meter.",
    examples: [
      {
        label: "Featured artists",
        description: "Hear bands and artists who have recorded and released work with our studio.",
        to: "/featured-artists",
      },
      {
        label: "Upcoming shows",
        description: "See who is playing out from the 801 Family Studios community.",
        to: "/upcoming-shows",
      },
    ],
    sections: [
      {
        heading: "What we record",
        body: "From intimate vocal sessions to full-band live takes, we adapt the setup to your project.",
        bullets: [
          "Vocals, instruments, and full bands",
          "Podcasts and spoken-word projects",
          "Demos, overdubs, and multi-track sessions",
          "Session planning and basic arrangement support",
        ],
      },
      {
        heading: "Why record with us",
        body:
          "You get a real studio room, experienced support, and a workflow that respects your time and creative energy — without the pressure of a rushed session.",
      },
    ],
    pricing: [
      { label: "Hourly", price: "$60/hr" },
      { label: "Half day (4 hours)", price: "$200" },
      { label: "Full day (8 hours)", price: "$400" },
    ],
    faqs: [
      {
        question: "Do I need to bring my own engineer?",
        answer:
          "No. We provide studio support during your session. If you work with an outside engineer, coordinate with us when booking.",
      },
      {
        question: "Can I book a short demo session?",
        answer: "Yes. Hourly blocks work well for demos, overdubs, and quick vocal captures.",
      },
    ],
    primaryCta: { label: "Book a recording session", to: "/contact" },
    relatedPrompt: {
      text: "Need mixing/mastering after recording?",
      to: "/mixing-mastering-services",
      linkLabel: "Mixing & mastering services",
    },
  },
  {
    slug: "mixing-mastering-services",
    cardTitle: "Mixing & Mastering",
    navLabel: "Mix & Master",
    title: "Mixing and Mastering Services",
    metaDescription:
      "Mixing and mastering services in Utah — $150/song mix, $50/song master, or $175 combined with two revisions included at 801 Family Studios in Sandy.",
    keywords: [
      "mixing and mastering services",
      "mixing and mastering Utah",
      "song mixing Salt Lake City",
      "audio mastering Sandy Utah",
    ],
    icon: "🎚️",
    gradient: "from-green-500/20 to-teal-500/20",
    borderColor: "border-green-400/30",
    cardDescription:
      "All services include 2 revisions. Mix: $150/song. Mastering: $50/song. Mix + Master: $175/song.",
    homeTeaser:
      "Professional mixing and mastering with included revisions so your music translates on every speaker.",
    heroSubtitle: "Polish your tracks with clarity, punch, and balance that translate on every speaker.",
    startingPrice: "Mix $150/song · Master $50/song · Bundle $175/song",
    intro:
      "Great mixes give your music space to breathe. Our mixing and mastering services help your songs sound intentional — whether you recorded with us or at home. Every package includes two revisions so you can refine the final result with confidence.",
    examples: [
      {
        label: "Recorded at our studio",
        description: "Many mix projects start with sessions tracked in our Sandy recording room.",
        to: "/recording-studio-sandy-utah",
      },
      {
        label: "Featured artists",
        description: "Explore artists in our community with released music.",
        to: "/featured-artists",
      },
    ],
    sections: [
      {
        heading: "Mixing",
        body: "We balance levels, EQ, dynamics, and effects so each element sits in the mix where it belongs.",
        bullets: [
          "Vocal and instrument balance",
          "EQ, compression, and spatial effects",
          "Two included revisions per song",
        ],
      },
      {
        heading: "Mastering",
        body: "Mastering adds the final loudness, tone, and consistency your release needs for streaming and download platforms.",
        bullets: [
          "Final loudness and tonal balance",
          "Sequencing support for EPs and albums",
          "Delivery-ready exports",
        ],
      },
    ],
    pricing: [
      { label: "Mix (per song)", price: "$150", note: "2 revisions included" },
      { label: "Master (per song)", price: "$50", note: "2 revisions included" },
      { label: "Mix + Master (per song)", price: "$175", note: "2 revisions included" },
    ],
    faqs: [
      {
        question: "What files should I send?",
        answer:
          "Send organized stems or consolidated tracks with notes about references, tempo, and key. We will confirm format before starting.",
      },
      {
        question: "How long does turnaround take?",
        answer:
          "Turnaround depends on project size. Contact us with your track count and deadline for a realistic timeline.",
      },
    ],
    primaryCta: { label: "Start a mix project", to: "/contact" },
    relatedPrompt: {
      text: "Need recording first?",
      to: "/recording-studio-sandy-utah",
      linkLabel: "Recording studio Sandy Utah",
    },
  },
  {
    slug: "websites-for-musicians",
    cardTitle: "801 Family Websites",
    navLabel: "801 Family Websites",
    title: "801 Family Websites",
    metaDescription:
      "801 Family Websites for bands in Utah from $500 — custom bio, music, photos, shows, and booking pages. Mobile-first sites by 801 Family Studios in Sandy.",
    keywords: [
      "band website design Utah",
      "websites for musicians",
      "musician website Sandy",
      "custom artist website Salt Lake City",
    ],
    icon: "💻",
    gradient: "from-orange-500/20 to-red-500/20",
    borderColor: "border-orange-400/30",
    cardDescription:
      "801 Family Website: starting at $500 — one complete site with bio, music, photos, shows, contact, and links. Simple edits included free. Complex changes $25/hr.",
    homeTeaser:
      "801 Family Websites for bands start at $500 — bio, music, photos, shows, contact, and links. Simple edits included free. Complex changes $25/hr.",
    heroSubtitle:
      "A professional home base for your music, story, shows, and bookings.",
    startingPrice: "Starting at $500 · 801 Family Website + EPK $650",
    intro:
      "801 Family Websites are custom sites for bands and solo artists who need more than a link-in-bio or a generic template. Your site is the place fans, bookers, and press go for your story, music, photos, and upcoming shows.",
    examples: [
      {
        label: "801 Family Websites",
        description: "Browse sample band and artist websites we have built.",
        href: WEB_PORTFOLIO_URL,
        external: false,
      },
      {
        label: "How to order",
        description: "Complete the brief and send a 50% deposit via Stripe, PayPal, or Venmo.",
        to: "/store?product=website#order-brief",
      },
      {
        label: "801 Family Websites for business",
        description: "Need a site for a shop or service business instead of a band?",
        to: "/small-business-websites",
      },
    ],
    sections: [
      {
        heading: "Who this is for",
        body: "If social profiles are doing the job of a homepage, a band site gives you one link you control.",
        bullets: [
          "Bands launching or replacing an outdated site",
          "Solo artists who want bio, music, and dates in one place",
          "Artists who need one link for press, fans, and bookers",
        ],
      },
      {
        heading: "What your site includes",
        body: "Every 801 Family Website is built around how the music industry actually uses the web.",
        bullets: [
          "Custom design aligned with your brand",
          "Bio, music players, photos, and video embeds",
          "Show dates, contact, and social links",
          "Mobile-first layout and fast loading",
          "Simple content edits included free",
          "More complex changes at $25/hr",
        ],
      },
      {
        heading: "Why a custom site matters",
        body:
          "Streaming links and social profiles help people find you. Your website is where you own the layout, the story, and the next step — booking a show, joining a mailing list, or buying merch.",
      },
    ],
    pricing: [
      {
        label: "801 Family Website",
        price: "$500",
        note: "Starting price. 50% deposit ($250) to start. Simple edits included free.",
      },
      {
        label: "801 Family Website + EPK",
        price: "$650",
        note: "50% deposit ($325) to start. Save $50 vs ordering the site and EPK separately.",
      },
      {
        label: "801 Family Website for Business",
        price: "$2,000",
        note: "Starting price for a shop or service business. The deposit is invoiced and starts at $1,000.",
      },
      {
        label: "Complex edits",
        price: "$25/hr",
        note: "Simple content edits stay free after delivery.",
      },
    ],
    faqs: [
      {
        question: "Do I need to provide all content upfront?",
        answer:
          "We guide you through a project brief covering bio, links, photos, music, and design preferences. The more you share, the faster we deliver.",
      },
      {
        question: "How long does a website take?",
        answer:
          "After your 50% deposit and completed brief, allow 7–14 days for delivery by email.",
      },
      {
        question: "How do I pay?",
        answer:
          "Email your completed brief to websites@801familystudios.com and send a 50% deposit through Stripe, PayPal, or Venmo. An 801 Family Website deposit is $250. A small business site starts at $2,000, and that deposit is invoiced — it starts at $1,000. The balance is due when the site is ready.",
      },
      {
        question: "Can you help with a domain name?",
        answer:
          "Yes. Tell us whether you already own a domain or need help choosing one in your project brief.",
      },
    ],
    primaryCta: { label: "Order an 801 Family Website", to: "/store?product=website#order-brief" },
    secondaryCta: {
      label: "See 801 Family Websites",
      href: WEB_PORTFOLIO_URL,
      external: false,
    },
    relatedPrompt: {
      text: "Need an EPK too?",
      to: "/epk-design-for-musicians",
      linkLabel: "EPK design for musicians",
    },
  },
  {
    slug: "small-business-websites",
    cardTitle: "801 Family Websites for Business",
    navLabel: "Business Websites",
    title: "801 Family Websites for Business",
    metaDescription:
      "801 Family Websites for small businesses in Utah from $2,000 — services, hours, photos, location, and contact on a mobile-first site by 801 Family Studios in Sandy.",
    keywords: [
      "small business website Utah",
      "small business web design Salt Lake City",
      "local business website Sandy Utah",
      "custom small business website",
    ],
    icon: "🏢",
    gradient: "from-sky-500/20 to-teal-500/20",
    borderColor: "border-sky-400/30",
    cardDescription:
      "801 Family Website for Business: starting at $2,000 — services, hours, photos, location, and contact. Simple edits included free. Complex changes $25/hr.",
    homeTeaser:
      "801 Family Websites for businesses start at $2,000 — services, hours, photos, location, and contact. Simple edits included free. Complex changes $25/hr.",
    heroSubtitle:
      "A clear, trustworthy site so customers can find what you offer and get in touch.",
    startingPrice: "Starting at $2,000 · Deposit invoiced",
    intro:
      "801 Family Websites for businesses are custom sites for shops and services that need a professional home online. Your site explains what you do, where you are, and how to hire you, in a layout that works on a phone.",
    examples: [
      {
        label: "801 Family Websites",
        description: "Browse sample websites we have built.",
        href: WEB_PORTFOLIO_URL,
        external: false,
      },
      {
        label: "801 Family Websites",
        description: "Looking for a site with music, shows, and an EPK instead?",
        to: "/websites-for-musicians",
      },
    ],
    sections: [
      {
        heading: "Who this is for",
        body: "Local businesses that have outgrown a social page or a builder template and want one place customers can trust.",
        bullets: [
          "Shops, studios, and service businesses",
          "Owners who need hours, services, and contact in one link",
          "Teams replacing an outdated or hard-to-update site",
        ],
      },
      {
        heading: "What your site includes",
        body: "A small business website is organized around how customers decide to call, visit, or book.",
        bullets: [
          "Custom design aligned with your brand",
          "Home, about, services, and contact pages",
          "Hours, location, photos, and social links",
          "Mobile-first layout and fast loading",
          "Simple content edits included free",
          "More complex changes at $25/hr",
        ],
      },
      {
        heading: "How ordering works",
        body:
          "Tell us about the business in the brief on this page. It emails us your logo, photos, services, and the other details we need. Sites start at $2,000 and are often more. We email an invoice for 50% of the quoted price, and we start when that invoice is paid. The balance is invoiced when the site is ready.",
      },
    ],
    pricing: [
      {
        label: "801 Family Website for Business",
        price: "$2,000",
        note: "Starting price. We invoice 50% after reviewing your form. Simple edits included free. Delivery in 7–14 days after the deposit and your content.",
      },
      {
        label: "Complex edits",
        price: "$25/hr",
        note: "Simple content edits stay free after delivery.",
      },
      {
        label: "Larger custom sites",
        price: "Quoted",
        note: "Extra pages, booking tools, or custom features are priced after a short consult.",
      },
    ],
    faqs: [
      {
        question: "What do I need to send?",
        answer:
          "Business name, a short description, services, hours, location, photos, logo, and any links you want included. The more you send up front, the faster we can build.",
      },
      {
        question: "How long does a website take?",
        answer:
          "After your 50% deposit and completed content, allow 7–14 days for delivery by email.",
      },
      {
        question: "How do I pay?",
        answer:
          "Fill out the brief on this page. It emails us everything we need to quote the site. Sites start at $2,000, so the deposit starts at $1,000 and is higher when the site is larger. We email an invoice for half the quoted price, and the balance is invoiced when your site is ready.",
      },
      {
        question: "Can you help with a domain name?",
        answer:
          "Yes. Tell us whether you already own a domain or need help choosing one when you reach out.",
      },
      {
        question: "Is a business site the same as a band site?",
        answer:
          "An 801 Family Website for a band starts at $500 and is built around music, photos, shows, and booking. An 801 Family Website for a business starts at $2,000 and is built around services, hours, location, and customer contact.",
      },
    ],
    primaryCta: {
      label: "Fill out the small business brief",
      to: "/small-business-websites#order-brief",
    },
    secondaryCta: {
      label: "See samples",
      href: WEB_PORTFOLIO_URL,
      external: false,
    },
    relatedPrompt: {
      text: "Need a logo, one-sheet, or business cards too?",
      to: "/graphic-design",
      linkLabel: "Logos, one-sheets & graphics",
    },
  },
  {
    slug: "epk-design-for-musicians",
    cardTitle: "EPK Services",
    navLabel: "EPK",
    title: "EPK Design for Musicians",
    metaDescription:
      "EPK design for musicians and bands in Utah — press-ready bio, photos, music, video, and booking info from $200 at 801 Family Studios.",
    keywords: [
      "EPK design for musicians",
      "band EPK Utah",
      "electronic press kit design",
      "artist press kit Sandy Utah",
    ],
    icon: "📄",
    gradient: "from-amber-500/15 to-teal-500/20",
    borderColor: "border-amber-400/30",
    cardDescription:
      "Band EPK: starting at $200 — press-ready electronic press kit with bio, photos, music/video, and booking info.",
    homeTeaser:
      "EPKs start at $200 — press-ready bio, photos, music, video, and booking info in one shareable link. The deposit is $100.",
    heroSubtitle: "One professional link for venues, press, playlists, and industry contacts.",
    startingPrice: "Starting at $200 · 801 Family Website + EPK $650",
    intro:
      "An electronic press kit (EPK) is how bookers, bloggers, and promoters evaluate you quickly. We build press-ready EPKs that present your story, sound, visuals, and contact details in a format industry contacts expect — so you look prepared before the first email reply.",
    examples: [
      {
        label: "EPK & website samples",
        description: "See press kits and band sites from our portfolio.",
        href: WEB_PORTFOLIO_URL,
        external: false,
      },
      {
        label: "How to order",
        description: "Email your completed brief and send a 50% deposit via PayPal or Venmo.",
        to: "/store?product=epk#order-brief",
      },
    ],
    sections: [
      {
        heading: "What goes in your EPK",
        body: "We structure your materials so decision-makers find what they need in seconds.",
        bullets: [
          "Short and long-form bios",
          "High-quality photos and visual branding",
          "Music and video embeds",
          "Booking, press, and contact information",
          "One shareable link for your entire kit",
        ],
      },
      {
        heading: "When you need an EPK",
        body:
          "If you are pitching festivals, seeking press coverage, or emailing venues, a clean EPK increases your chances of a serious response.",
        bullets: [
          "Festival and venue submissions",
          "Press and blog outreach",
          "Playlist pitching and industry networking",
          "Pair with an 801 Family Website for a complete online presence",
        ],
      },
    ],
    pricing: [
      {
        label: "Band EPK",
        price: "$200",
        note: "Starting price. 50% deposit ($100) to start — simple edits included free",
      },
      {
        label: "801 Family Website + EPK",
        price: "$650",
        note: "50% deposit ($325) to start — best value for new bands",
      },
    ],
    faqs: [
      {
        question: "What is the difference between a website and an EPK?",
        answer:
          "A website is your public home base for fans and general visitors. An EPK is a focused package for industry contacts — often tighter, press-oriented, and easy to forward.",
      },
      {
        question: "What assets do I need to send?",
        answer:
          "Bio text, photos, music links, video links, and booking or press contacts. We will walk you through it in the order brief.",
      },
      {
        question: "How do I order and pay?",
        answer:
          "Fill out our brief form, email it to websites@801familystudios.com, and send a 50% deposit through PayPal or Venmo. The balance is due when your EPK is ready.",
      },
    ],
    primaryCta: { label: "Order a band EPK", to: "/store?product=epk#order-brief" },
    secondaryCta: {
      label: "See samples",
      href: WEB_PORTFOLIO_URL,
      external: false,
    },
    relatedPrompt: {
      text: "Need a one-sheet, logo, or other graphics to match?",
      to: "/graphic-design",
      linkLabel: "Logos, one-sheets & graphics",
    },
  },
  {
    slug: "graphic-design",
    cardTitle: "Logos, One-Sheets & Graphics",
    navLabel: "Graphics",
    title: "Logos, One-Sheets & Graphics",
    metaDescription:
      "Buy logos, one-sheets, flyers, album covers, business cards, and other graphics for bands and small businesses. Starting at $30 at 801 Family Studios in Sandy, Utah.",
    keywords: [
      "band logo design Utah",
      "one sheet design for musicians",
      "small business logo design Salt Lake City",
      "show flyer design Sandy Utah",
      "graphic design for bands",
    ],
    icon: "🎨",
    gradient: "from-amber-500/20 to-rose-500/20",
    borderColor: "border-amber-400/30",
    cardDescription:
      "Logos $100, one-sheets $75, flyers $50, and more. Graphics for bands and small businesses.",
    homeTeaser:
      "Buy logos, one-sheets, flyers, album covers, business cards, and other graphics for a band or small business.",
    heroSubtitle:
      "Print-ready and digital graphics you can order one piece at a time, or as a matching set.",
    startingPrice: "Single designs from $30 · Logos $100 · One-sheets $75",
    intro:
      "Bands and small businesses need the same kind of polished files: a logo people remember, a one-sheet that explains who you are, and the flyers, cards, and covers that go with them. Order a single graphic or a package. We design it, send proofs, and deliver files you can print, post, or hand to a venue, shop, or printer.",
    examples: [
      {
        label: "Poster and promo samples",
        description: "Browse show flyers, brand composites, and promo art from our portfolio.",
        href: `${WEB_PORTFOLIO_URL}#posters`,
        external: false,
      },
      {
        label: "EPK design",
        description: "Pair a one-sheet or logo with a press-ready EPK for venues and media.",
        to: "/epk-design-for-musicians",
      },
      {
        label: "801 Family Websites for business",
        description: "Need a site to go with your new logo and one-sheet?",
        to: "/small-business-websites",
      },
    ],
    sections: [
      {
        heading: "Who this is for",
        body: "Order graphics when you need files that look finished, whether you are booking shows or running a shop.",
        bullets: [
          "Bands and solo artists who need a logo, one-sheet, flyer, or cover art",
          "Small businesses that need a logo, sell sheet, business cards, or a menu",
          "Anyone replacing homemade graphics with files a printer or venue can use",
        ],
      },
      {
        heading: "What you can buy",
        body: "Each piece is designed for the place it will actually be used — print, email, a merch table, or a phone screen.",
        bullets: [
          "Logo or wordmark, plus a simplified mark when you need one",
          "One-sheet or sell sheet for venues, press, wholesale, or walk-in customers",
          "Show flyers, tour posters, event posters, and promo graphics",
          "Album or single covers, merch art, and stickers",
          "Business cards, menus, banners, and signs",
        ],
      },
      {
        heading: "Band Kit — $225",
        body: "A matching set for a band that needs the basics in one order.",
        bullets: [
          "Logo or wordmark",
          "One-sheet",
          "Show flyer",
          "Album or single cover",
          "Two revision rounds",
        ],
      },
      {
        heading: "Business Kit — $225",
        body: "A matching set for a shop or service that needs to look established.",
        bullets: [
          "Logo or wordmark",
          "One-sheet or sell sheet",
          "Business card design",
          "Flyer or promo graphic",
          "Two revision rounds",
        ],
      },
      {
        heading: "How ordering works",
        body:
          "Fill out the order form on this page. It emails us what you want, your deadline, and any logos, photos, or copy you already have. We confirm the order, send a proof, and deliver print-ready and digital files when the design is approved.",
      },
    ],
    pricing: [
      {
        label: "Logo or wordmark",
        price: "$100",
        group: "singles",
        note: "Primary mark for a band or business. Includes two revision rounds.",
        orderable: true,
      },
      {
        label: "One-sheet or sell sheet",
        price: "$75",
        group: "singles",
        note: "One-page PDF for venues, press, wholesale, or customers.",
        orderable: true,
      },
      {
        label: "Show flyer or event poster",
        price: "$50",
        group: "singles",
        orderable: true,
      },
      {
        label: "Promo graphic",
        price: "$30",
        group: "singles",
        note: "Square or story-sized graphic for a show, sale, or announcement.",
        orderable: true,
      },
      {
        label: "Album or single cover",
        price: "$75",
        group: "singles",
        orderable: true,
      },
      {
        label: "Tour poster",
        price: "$75",
        group: "singles",
        orderable: true,
      },
      {
        label: "Merch or T-shirt design",
        price: "$75",
        group: "singles",
        orderable: true,
      },
      {
        label: "Business card design",
        price: "$50",
        group: "singles",
        note: "Print-ready front, or front and back.",
        orderable: true,
      },
      {
        label: "Menu or price list",
        price: "$75",
        group: "singles",
        orderable: true,
      },
      {
        label: "Banner or sign",
        price: "$75",
        group: "singles",
        note: "Stage banner, storefront sign, or event banner layout.",
        orderable: true,
      },
      {
        label: "Sticker design",
        price: "$40",
        group: "singles",
        orderable: true,
      },
      {
        label: "Band Kit",
        price: "$225",
        group: "packages",
        note: "Logo, one-sheet, show flyer, album or single cover, two revision rounds",
        orderable: true,
      },
      {
        label: "Business Kit",
        price: "$225",
        group: "packages",
        note: "Logo, one-sheet or sell sheet, business cards, flyer, two revision rounds",
        orderable: true,
      },
      {
        label: "Show Promotion Package",
        price: "$100",
        group: "packages",
        note: "Main flyer, square version, and story-sized version",
        orderable: true,
      },
    ],
    faqs: [
      {
        question: "Can I buy one graphic, or do I need a package?",
        answer:
          "Either works. Single designs start at $30. Packages are the better value when you want a logo, one-sheet, and promo pieces that match.",
      },
      {
        question: "Do you design for small businesses as well as bands?",
        answer:
          "Yes. Logos, one-sheets, business cards, menus, flyers, banners, and signs are available for shops and service businesses as well as bands.",
      },
      {
        question: "What do I need to send?",
        answer:
          "Fill out the order form with your name, what you are ordering, the deadline, and any existing logo, photos, colors, or copy. For a one-sheet, include a short bio or business description, contact info, and the details you want on the page.",
      },
      {
        question: "What files do I get?",
        answer:
          "You get print-ready and digital files for the piece you ordered, such as PDF, PNG, or JPG, sized for print, email, or posting.",
      },
      {
        question: "How do I order and pay?",
        answer:
          "Use Order on any graphic or package, or fill out the order form on this page. The form emails us. We confirm the price and send payment instructions before design starts.",
      },
    ],
    primaryCta: { label: "Order graphics", to: "/graphic-design#order-form" },
    secondaryCta: {
      label: "See poster and promo samples",
      href: `${WEB_PORTFOLIO_URL}#posters`,
      external: false,
    },
    heroExtraCtas: [
      { label: "Packages", to: "#packages" },
      { label: "Single designs", to: "#single-designs" },
    ],
    relatedPrompt: {
      text: "Need a website or EPK to go with your new graphics?",
      to: "/websites-for-musicians",
      linkLabel: "801 Family Websites",
    },
  },
  {
    slug: "studio-rental",
    cardTitle: "Studio Rental & Rehearsal",
    navLabel: "Studio Rental",
    title: "Studio Rental Sandy Utah",
    metaDescription:
      "Studio rental in Sandy, Utah — rehearsal space from $25/hr with 3-hour minimum, setup help, and optional soundboard recording at 801 Family Studios.",
    keywords: [
      "studio rental Sandy Utah",
      "rehearsal space Salt Lake City",
      "studio rental Utah",
      "band rehearsal room Sandy",
    ],
    icon: "🎛️",
    gradient: "from-cyan-500/20 to-blue-500/20",
    borderColor: "border-cyan-400/30",
    cardDescription:
      "$25/hr (3-hour minimum). Rehearsal space, basic setup help, and basic rehearsal mix support. Add-ons: sound tech $25/hr, rehearsal soundboard recording $20/hr.",
    homeTeaser:
      "Rehearsal space with basic setup help and mix support — optional sound tech and soundboard recording add-ons.",
    heroSubtitle: "A comfortable room to rehearse, experiment, and tighten your set.",
    startingPrice: "Rehearsal $25/hr (3-hr min) · Soundboard recording add-on $20/hr",
    intro:
      "Need a dedicated space to practice without volume limits or living-room logistics? Our studio rental and rehearsal packages give bands and artists a ready room with basic setup support — plus optional add-ons when you want tech help or rehearsal soundboard recording.",
    examples: [
      {
        label: "Full recording sessions",
        description: "Ready to track demos or releases? Book our recording studio.",
        to: "/recording-studio-sandy-utah",
      },
    ],
    sections: [
      {
        heading: "Included with rental",
        body: "Every rehearsal block includes essentials so you can focus on playing.",
        bullets: [
          "Rehearsal room access",
          "Basic setup help",
          "Basic rehearsal mix support",
        ],
      },
      {
        heading: "Optional add-ons",
        body: "Scale up when your session needs extra hands or capture.",
        bullets: [
          "Sound tech support — $25/hr",
          "Rehearsal soundboard recording — $20/hr",
        ],
      },
    ],
    pricing: [
      { label: "Rehearsal / rental", price: "$25/hr", note: "3-hour minimum" },
      { label: "Sound tech support", price: "$25/hr", note: "Add-on" },
      { label: "Rehearsal soundboard recording", price: "$20/hr", note: "Add-on" },
    ],
    faqs: [
      {
        question: "Is there a minimum booking length?",
        answer: "Yes. Rehearsal and rental sessions require a 3-hour minimum.",
      },
    ],
    primaryCta: { label: "Reserve studio time", to: "/contact" },
    relatedPrompt: {
      text: "Want to record your rehearsal or book a full session?",
      to: "/recording-studio-sandy-utah",
      linkLabel: "Recording studio Sandy Utah",
    },
  },
  {
    slug: "drum-lessons-sandy-utah",
    cardTitle: "Drum Lessons",
    navLabel: "Drum Lessons",
    title: "Drum Lessons Sandy Utah",
    metaDescription:
      "Drum lessons in Sandy, Utah — $120/month for two 1-hour private lessons. Technique, timing, and confidence at 801 Family Studios.",
    keywords: [
      "drum lessons Sandy Utah",
      "drum teacher Sandy UT",
      "private drum lessons Salt Lake City",
      "beginner drum lessons Utah",
    ],
    icon: "🥁",
    gradient: "from-pink-500/20 to-rose-500/20",
    borderColor: "border-pink-400/30",
    cardDescription: "$120/month. Two 1-hour lessons per month.",
    homeTeaser:
      "Private drum lessons for beginners through advancing players — technique, timing, and musical confidence.",
    heroSubtitle: "Build technique, confidence, and musical feel behind the kit.",
    startingPrice: "$120/month — two 1-hour lessons",
    intro:
      "Our drum lessons are designed for students who want steady progress — whether you are picking up sticks for the first time or tightening skills you already have. Lessons take place at the studio in a focused, encouraging environment.",
    examples: [
      {
        label: "Studio rental",
        description: "Bands can rehearse in our room between lessons and shows.",
        to: "/studio-rental",
      },
    ],
    sections: [
      {
        heading: "What you will work on",
        body: "Lessons balance fundamentals with the music you actually want to play.",
        bullets: [
          "Technique, timing, and coordination",
          "Grooves, fills, and song structure",
          "Practice habits that stick",
          "Playing with other musicians",
        ],
      },
    ],
    pricing: [{ label: "Monthly package", price: "$120/month", note: "Two 1-hour lessons" }],
    faqs: [
      {
        question: "Do I need my own drum kit?",
        answer: "Contact us about practice setup — we can discuss what you need for lessons and home practice.",
      },
    ],
    primaryCta: { label: "Ask about lessons", to: "/contact" },
    relatedPrompt: {
      text: "Interested in recording or performance coaching?",
      to: "/recording-studio-sandy-utah",
      linkLabel: "Recording studio Sandy Utah",
    },
  },
];

/** Live on the site. */
export const SERVICES = ALL_SERVICES.filter((service) => service.published !== false);

export const getServiceBySlug = (slug: string): Service | undefined =>
  SERVICES.find((service) => service.slug === slug);

export const getServicePath = (slug: ServiceSlug) => `/${slug}`;

/** Slug from a service page pathname (e.g. /websites → websites). */
export const getServiceSlugFromPathname = (pathname: string): string =>
  pathname.replace(/^\//, "").split("/")[0];
