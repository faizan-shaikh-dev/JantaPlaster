// Structured Data (JSON-LD) for Google Search Rich Snippets & Local 3-Pack

export default function StructuredData() {
  const baseUrl = "https://jantaplaster.com";

  // 1. LocalBusiness / HomeAndConstructionBusiness Schema
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${baseUrl}/#business`,
    name: "Janta Plaster & Hardware",
    alternateName: ["Janta Plaster Jalgaon", "JP Hardware Jalgaon"],
    legalName: "Janta Plaster & Hardware Jalgaon",
    url: baseUrl,
    logo: `${baseUrl}/brand/jp-mark.svg`,
    image: [
      `${baseUrl}/images/hero-ceiling.jpg`,
      `${baseUrl}/images/service-gypsum.jpg`,
      `${baseUrl}/images/mat-gypsum-board.jpg`,
    ],
    description:
      "Jalgaon’s authorized dealer and contractor for Saint-Gobain Gyproc false ceilings, Sakarni POP, Heavy GI Channels, and Luxury UV Marble Panels since 1996. Wholesale and retail depot located in Mehrun, Jalgaon.",
    telephone: "+91-8624093996",
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI, Net Banking, Cheque",
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 6, Millat Nagar, Near Reliance Petrol Pump, Mehrun",
      addressLocality: "Jalgaon",
      addressRegion: "Maharashtra",
      postalCode: "425003",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 20.998,
      longitude: 75.5667,
    },
    hasMap: "https://maps.google.com/?q=Janta+Plaster+Hardware+Mehrun+Jalgaon",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "08:30",
        closes: "20:00",
      },
    ],
    areaServed: [
      { "@type": "City", name: "Jalgaon" },
      { "@type": "AdministrativeArea", name: "Mehrun" },
      { "@type": "City", name: "Bhusawal" },
      { "@type": "City", name: "Chopda" },
      { "@type": "City", name: "Pachora" },
      { "@type": "City", name: "Jamner" },
      { "@type": "City", name: "Yawal" },
    ],
    makesOffer: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "False Ceiling Installation",
          description:
            "Suspended gypsum false ceiling execution with laser-level precision and concealed LED cove lighting.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Saint-Gobain Gyproc Gypsum Boards",
          description:
            "Original factory-sealed 12.5mm regular and moisture-resistant gypsum plasterboards in Jalgaon.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Sakarni Superfine Plaster of Paris",
          description:
            "Grade-A superfine POP with high whiteness for architectural mouldings and smooth wall punning.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Heavy Galvanized Iron (GI) Framing Channels",
          description:
            "Rustproof 0.5mm heavy zinc-coated ceiling sections, perimeter channels, and suspension cleats.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "High-Gloss UV Marble & Fluted Louver Panels",
          description:
            "100% waterproof and termite-proof decorative cladding for TV feature walls and bed headboards.",
        },
      },
    ],
  };

  // 2. FAQPage Schema for Rich Snippets on Google Search
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Which is better for Jalgaon's climate: Gypsum Ceiling or POP Ceiling?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Both have great durability! Gypsum board false ceilings (Saint-Gobain) are faster to install (takes 2-3 days for a bedroom), lightweight, and provide a perfectly seamless modern finish with concealed LED cove lighting. Handcrafted POP ceiling work is ideal for decorative cornices, floral medallions, and heavy architectural mouldings. Many homeowners in Jalgaon use a hybrid: Gypsum false ceiling with POP decorative borders.",
        },
      },
      {
        "@type": "Question",
        name: "Do you only sell materials or do you also provide contractor installation services in Jalgaon?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We provide both! If you already have your own carpenter or contractor, you can buy genuine materials directly at wholesale & retail rates from our store in Mehrun. If you need complete turnkey execution, our team of skilled karigars will handle the entire framing, board fixing, jointing, and finishing.",
        },
      },
      {
        "@type": "Question",
        name: "How much time does it take to complete a false ceiling for a standard room in Jalgaon?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "For a standard 10x12 or 12x15 bedroom, a gypsum false ceiling installation typically takes 2 to 3 days (framing + boarding + tape jointing and smooth putty finish).",
        },
      },
      {
        "@type": "Question",
        name: "Are PVC Wall Panels and UV Marble Sheets 100% waterproof?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes! High-density PVC fluted panels and UV-coated PVC marble sheets are 100% waterproof, termite-proof, and washable. They are an excellent solution for damp walls, bathrooms, kitchen backsplashes, and luxury TV backdrops where traditional paint or wood veneers spoil.",
        },
      },
      {
        "@type": "Question",
        name: "Do you deliver materials to construction sites in Jalgaon and surrounding areas?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, we arrange prompt auto/pickup delivery of gypsum sheets, GI channels, POP bags, and hardware across Jalgaon city (Mehrun, MIDC, Ring Road, Ramanand Nagar, etc.) and nearby areas like Bhusawal.",
        },
      },
      {
        "@type": "Question",
        name: "How can I get an exact price quote for my house or shop false ceiling in Jalgaon?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Simply measure the length and width of your rooms, or take a picture of your floor plan, and message it to us on WhatsApp at +91 86240 93996. We will calculate the exact material requirement and quote within minutes!",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
