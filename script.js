/* Sample Real Estate demo
   Edit siteConfig, translations, and the data arrays below to adapt this site. */

const { useEffect, useMemo, useState } = React;
const h = React.createElement;

const siteConfig = {
  companyName: "Sample Real Estate",
  telegramUrl: "https://t.me/sample_real_estate",
  messengerUrl: "https://m.me/sample.real.estate",
  phone: "+855 12 345 678",
  email: "info@samplerealestate.com",
  address: "Phnom Penh, Cambodia",
};

const translations = {
  en: {
    nav: {
      home: "Home",
      properties: "Properties",
      areas: "Areas",
      services: "Services",
      owners: "Owners",
      contact: "Contact",
    },
    actions: {
      telegram: "Ask on Telegram",
      messenger: "Message on Messenger",
      viewProperties: "View Properties",
      search: "Search",
      contactUs: "Contact Us",
      listProperty: "List Your Property",
      viewAll: "View all",
      sendInquiry: "Send Inquiry",
    },
    hero: {
      eyebrow: "Premium Phnom Penh Property Advisory",
      title: "Find Your Ideal Property in Phnom Penh",
      subtitle:
        "Apartments, condos, villas, and investment properties for expats, investors, and families.",
      stat1: "Curated homes",
      stat2: "Fast matching",
      stat3: "English support",
    },
    search: {
      location: "Location",
      type: "Property Type",
      budget: "Budget",
      bedrooms: "Bedrooms",
      allLocations: "All Locations",
      allTypes: "All Types",
      anyPrice: "Any Price",
      any: "Any",
      resultPrefix: "Demo search ready:",
      resultSuffix: "matching options would be sent by Telegram or email.",
    },
    sections: {
      featured: "Featured Properties",
      featuredText:
        "A focused selection of premium homes and investment ready properties.",
      areas: "Popular Areas",
      areasText: "Neighborhoods favored by expats, families, and investors.",
      services: "Our Services",
      servicesText:
        "Clear, responsive support across renting, buying, investing, and ownership.",
      customers: "Who We Help",
      customersText: "Property guidance tailored to each client situation.",
      why: "Why Choose Sample Real Estate?",
      flow: "Inquiry Flow",
      flowText: "Simple steps from first message to viewing or move-in.",
      reviews: "What Our Clients Say",
      ownersTitle: "List Your Property With Us",
      ownersText:
        "For owners who want to list apartments, condos, or villas with a premium international audience.",
      news: "Latest Market News",
      contact: "Contact Our Property Team",
      contactText:
        "Tell us what you need. We will suggest suitable Phnom Penh properties quickly and clearly.",
    },
    propertyLabels: {
      area: "Area",
      price: "Price",
      type: "Type",
      bedrooms: "Beds",
      baths: "Baths",
      size: "Size",
      features: "Features",
      perMonth: "/ month",
    },
    form: {
      name: "Your name",
      email: "Email or Telegram",
      interest: "Property interest",
      message: "Tell us your budget, timing, and preferred area",
      submitNote:
        "Demo form only. In a live site this would send the inquiry to the sales team.",
      success: "Thanks. This demo inquiry has been prepared for the sales team.",
      mapTitle: "Phnom Penh Service Area",
      mapText: "BKK1, Tonle Bassac, Daun Penh, Toul Kork, and surrounding districts.",
    },
    footer: {
      intro:
        "Your trusted real estate partner in Phnom Penh. We help clients find the right property with care and clarity.",
      quickLinks: "Quick Links",
      propertyTypes: "Property Types",
      contactInfo: "Contact Info",
      demo: "Demo concept",
      rights: "All rights reserved.",
    },
  },
  km: {
    nav: {
      home: "ទំព័រដើម",
      properties: "អចលនទ្រព្យ",
      areas: "តំបន់",
      services: "សេវាកម្ម",
      owners: "ម្ចាស់ផ្ទះ",
      contact: "ទំនាក់ទំនង",
    },
    actions: {
      telegram: "សួរតាម Telegram",
      messenger: "ផ្ញើសារ Messenger",
      viewProperties: "មើលអចលនទ្រព្យ",
      search: "ស្វែងរក",
      contactUs: "ទាក់ទងយើង",
      listProperty: "ដាក់បញ្ជីអចលនទ្រព្យ",
      viewAll: "មើលទាំងអស់",
      sendInquiry: "ផ្ញើសំណើ",
    },
    hero: {
      eyebrow: "ប្រឹក្សាអចលនទ្រព្យប្រណីតនៅភ្នំពេញ",
      title: "ស្វែងរកអចលនទ្រព្យសមរម្យរបស់អ្នកនៅភ្នំពេញ",
      subtitle:
        "អាផាតមិន ខុនដូ វីឡា និងអចលនទ្រព្យវិនិយោគ សម្រាប់ជនបរទេស អ្នកវិនិយោគ និងគ្រួសារ។",
      stat1: "ជម្រើសគុណភាព",
      stat2: "ផ្គូផ្គងរហ័ស",
      stat3: "គាំទ្រភាសាអង់គ្លេស",
    },
    search: {
      location: "ទីតាំង",
      type: "ប្រភេទអចលនទ្រព្យ",
      budget: "ថវិកា",
      bedrooms: "បន្ទប់គេង",
      allLocations: "គ្រប់ទីតាំង",
      allTypes: "គ្រប់ប្រភេទ",
      anyPrice: "តម្លៃណាមួយ",
      any: "ណាមួយ",
      resultPrefix: "ការស្វែងរកសាកល្បងរួចរាល់៖",
      resultSuffix: "ជម្រើសដែលសមស្របនឹងផ្ញើតាម Telegram ឬអ៊ីមែល។",
    },
    sections: {
      featured: "អចលនទ្រព្យពិសេស",
      featuredText:
        "ជម្រើសផ្ទះប្រណីត និងអចលនទ្រព្យដែលសមស្របសម្រាប់វិនិយោគ។",
      areas: "តំបន់ពេញនិយម",
      areasText: "សង្កាត់ដែលជនបរទេស គ្រួសារ និងអ្នកវិនិយោគពេញចិត្ត។",
      services: "សេវាកម្មរបស់យើង",
      servicesText:
        "ជំនួយច្បាស់លាស់ និងរហ័ស សម្រាប់ជួល ទិញ វិនិយោគ និងគ្រប់គ្រងអចលនទ្រព្យ។",
      customers: "យើងជួយអ្នកណា",
      customersText: "ការណែនាំអចលនទ្រព្យតាមតម្រូវការរបស់អតិថិជននីមួយៗ។",
      why: "ហេតុអ្វីជ្រើសរើស Sample Real Estate?",
      flow: "ដំណើរការសាកសួរ",
      flowText: "ជំហានងាយៗពីការផ្ញើសារដំបូង ដល់ការមើលផ្ទះ ឬចូលរស់នៅ។",
      reviews: "មតិយោបល់ពីអតិថិជន",
      ownersTitle: "ដាក់បញ្ជីអចលនទ្រព្យជាមួយយើង",
      ownersText:
        "សម្រាប់ម្ចាស់ផ្ទះដែលចង់ដាក់បញ្ជីអាផាតមិន ខុនដូ ឬវីឡា ទៅកាន់អតិថិជនអន្តរជាតិគុណភាពខ្ពស់។",
      news: "ព័ត៌មានទីផ្សារថ្មីៗ",
      contact: "ទាក់ទងក្រុមអចលនទ្រព្យ",
      contactText:
        "ប្រាប់យើងពីតម្រូវការរបស់អ្នក។ យើងនឹងណែនាំអចលនទ្រព្យនៅភ្នំពេញដែលសមរម្យឱ្យបានរហ័ស និងច្បាស់លាស់។",
    },
    propertyLabels: {
      area: "តំបន់",
      price: "តម្លៃ",
      type: "ប្រភេទ",
      bedrooms: "គេង",
      baths: "ទឹក",
      size: "ទំហំ",
      features: "លក្ខណៈពិសេស",
      perMonth: "/ ខែ",
    },
    form: {
      name: "ឈ្មោះរបស់អ្នក",
      email: "អ៊ីមែល ឬ Telegram",
      interest: "អចលនទ្រព្យដែលចាប់អារម្មណ៍",
      message: "សូមប្រាប់ថវិកា ពេលវេលា និងតំបន់ដែលអ្នកចង់បាន",
      submitNote:
        "នេះជាទម្រង់សាកល្បងប៉ុណ្ណោះ។ គេហទំព័រពិតនឹងផ្ញើសំណើទៅក្រុមលក់។",
      success: "អរគុណ។ សំណើសាកល្បងនេះត្រូវបានរៀបចំសម្រាប់ក្រុមលក់។",
      mapTitle: "តំបន់សេវាកម្មនៅភ្នំពេញ",
      mapText: "BKK1, Tonle Bassac, Daun Penh, Toul Kork និងតំបន់ជុំវិញ។",
    },
    footer: {
      intro:
        "ដៃគូអចលនទ្រព្យដែលអ្នកអាចទុកចិត្តបាននៅភ្នំពេញ។ យើងជួយអតិថិជនស្វែងរកអចលនទ្រព្យសមរម្យដោយការយកចិត្តទុកដាក់ និងភាពច្បាស់លាស់។",
      quickLinks: "តំណរហ័ស",
      propertyTypes: "ប្រភេទអចលនទ្រព្យ",
      contactInfo: "ព័ត៌មានទំនាក់ទំនង",
      demo: "គំរូសាកល្បង",
      rights: "រក្សាសិទ្ធិគ្រប់យ៉ាង។",
    },
  },
};

const properties = [
  {
    title: { en: "BKK1 Modern Apartment", km: "អាផាតមិនទំនើប BKK1" },
    image: "assets/property-modern-apartment.png",
    area: "BKK1",
    price: "$1,200",
    type: { en: "Apartment", km: "អាផាតមិន" },
    beds: 2,
    baths: 2,
    size: "85 sqm",
    badge: { en: "For Rent", km: "សម្រាប់ជួល" },
    features: {
      en: ["Serviced lobby", "City balcony", "Gym access"],
      km: ["ឡប់ប៊ីមានសេវា", "យ៉រមើលទីក្រុង", "ប្រើក្លឹបហាត់ប្រាណ"],
    },
  },
  {
    title: { en: "Tonle Bassac Condo", km: "ខុនដូ Tonle Bassac" },
    image: "assets/property-tonle-bassac-condo.png",
    area: "Tonle Bassac",
    price: "$220,000",
    type: { en: "Condo", km: "ខុនដូ" },
    beds: 1,
    baths: 1,
    size: "60 sqm",
    badge: { en: "For Sale", km: "សម្រាប់លក់" },
    features: {
      en: ["River view", "High floor", "Investment ready"],
      km: ["ទេសភាពទន្លេ", "ជាន់ខ្ពស់", "សមស្របសម្រាប់វិនិយោគ"],
    },
  },
  {
    title: { en: "Luxury 3 Bedroom Condo", km: "ខុនដូប្រណីត 3 បន្ទប់គេង" },
    image: "assets/property-luxury-condo.png",
    area: "Daun Penh",
    price: "$1,800",
    type: { en: "Condo", km: "ខុនដូ" },
    beds: 3,
    baths: 2,
    size: "120 sqm",
    badge: { en: "For Rent", km: "សម្រាប់ជួល" },
    features: {
      en: ["Family layout", "Quiet residence", "Full amenities"],
      km: ["ប្លង់សម្រាប់គ្រួសារ", "អគារស្ងប់ស្ងាត់", "សេវាកម្មពេញលេញ"],
    },
  },
  {
    title: { en: "Private Pool Villa", km: "វីឡាអាងហែលទឹកឯកជន" },
    image: "assets/property-villa-pool.png",
    area: "Chroy Changvar",
    price: "$450,000",
    type: { en: "Villa", km: "វីឡា" },
    beds: 4,
    baths: 4,
    size: "200 sqm",
    badge: { en: "For Sale", km: "សម្រាប់លក់" },
    features: {
      en: ["Private pool", "Garden terrace", "Secure parking"],
      km: ["អាងហែលទឹកឯកជន", "សួន និងរានហាល", "ចំណតមានសុវត្ថិភាព"],
    },
  },
];

const areas = [
  {
    name: "BKK1",
    image: "assets/area-bkk1.png",
    text: {
      en: "Luxury living in the heart of the city.",
      km: "ការរស់នៅប្រណីតនៅកណ្តាលទីក្រុង។",
    },
  },
  {
    name: "Tonle Bassac",
    image: "assets/area-tonle-bassac.png",
    text: {
      en: "Riverside area with great amenities.",
      km: "តំបន់ជិតទន្លេ មានសេវាកម្មងាយស្រួល។",
    },
  },
  {
    name: "Daun Penh",
    image: "assets/area-daun-penh.png",
    text: {
      en: "Historic district with character and charm.",
      km: "តំបន់ប្រវត្តិសាស្ត្រ មានអត្តសញ្ញាណ និងភាពទាក់ទាញ។",
    },
  },
  {
    name: "Toul Kork",
    image: "assets/area-toul-kork.png",
    text: {
      en: "Family-friendly area with schools and calm streets.",
      km: "តំបន់សមស្របសម្រាប់គ្រួសារ មានសាលា និងផ្លូវស្ងប់ស្ងាត់។",
    },
  },
];

const services = [
  {
    icon: "key",
    title: { en: "Rent", km: "ជួល" },
    text: {
      en: "Find apartments, condos, villas, and homes that fit your lifestyle.",
      km: "ស្វែងរកអាផាតមិន ខុនដូ វីឡា និងផ្ទះដែលសមនឹងរបៀបរស់នៅរបស់អ្នក។",
    },
  },
  {
    icon: "home",
    title: { en: "Buy", km: "ទិញ" },
    text: {
      en: "Compare trusted listings and move forward with confidence.",
      km: "ប្រៀបធៀបបញ្ជីអចលនទ្រព្យដែលអាចទុកចិត្តបាន ហើយសម្រេចចិត្តដោយទំនុកចិត្ត។",
    },
  },
  {
    icon: "chart",
    title: { en: "Investment Support", km: "ជំនួយវិនិយោគ" },
    text: {
      en: "Understand yield, location value, and long-term opportunities.",
      km: "យល់ពីផលចំណេញ តម្លៃទីតាំង និងឱកាសរយៈពេលវែង។",
    },
  },
  {
    icon: "shield",
    title: { en: "Property Management", km: "គ្រប់គ្រងអចលនទ្រព្យ" },
    text: {
      en: "Support for listings, tenants, inspections, and owner reporting.",
      km: "ជំនួយសម្រាប់ដាក់បញ្ជី អ្នកជួល ការត្រួតពិនិត្យ និងរបាយការណ៍ម្ចាស់ផ្ទះ។",
    },
  },
];

const customerTypes = [
  {
    title: { en: "For Expats", km: "សម្រាប់ជនបរទេស" },
    text: {
      en: "English-friendly guidance for neighborhoods, contracts, and move-in details.",
      km: "ការណែនាំជាភាសាអង់គ្លេសអំពីសង្កាត់ កិច្ចសន្យា និងព័ត៌មានចូលរស់នៅ។",
    },
  },
  {
    title: { en: "For Investors", km: "សម្រាប់អ្នកវិនិយោគ" },
    text: {
      en: "Focused recommendations for yield, resale potential, and tenant demand.",
      km: "ការណែនាំផ្តោតលើផលចំណេញ ឱកាសលក់បន្ត និងតម្រូវការអ្នកជួល។",
    },
  },
  {
    title: { en: "For Property Owners", km: "សម្រាប់ម្ចាស់អចលនទ្រព្យ" },
    text: {
      en: "Professional listing presentation and buyer or tenant matching.",
      km: "ការបង្ហាញបញ្ជីអចលនទ្រព្យប្រកបដោយវិជ្ជាជីវៈ និងការផ្គូផ្គងអ្នកទិញ ឬអ្នកជួល។",
    },
  },
];

const whyItems = [
  {
    en: "English-friendly support",
    km: "ការគាំទ្រជាភាសាអង់គ្លេស",
  },
  {
    en: "Trusted local network",
    km: "បណ្តាញក្នុងស្រុកដែលអាចទុកចិត្តបាន",
  },
  {
    en: "Fast property matching",
    km: "ផ្គូផ្គងអចលនទ្រព្យបានរហ័ស",
  },
  {
    en: "Clear communication",
    km: "ការទំនាក់ទំនងច្បាស់លាស់",
  },
];

const flowSteps = [
  {
    title: { en: "Tell us your needs", km: "ប្រាប់តម្រូវការរបស់អ្នក" },
    text: {
      en: "Share your preferred area, budget, move-in timing, and must-haves.",
      km: "ចែករំលែកតំបន់ ថវិកា ពេលចូលរស់នៅ និងលក្ខណៈសំខាន់ៗ។",
    },
  },
  {
    title: { en: "Receive matching properties", km: "ទទួលបានជម្រើសសមស្រប" },
    text: {
      en: "We shortlist properties with photos, details, and practical notes.",
      km: "យើងរៀបចំបញ្ជីអចលនទ្រព្យជាមួយរូបថត ព័ត៌មាន និងចំណុចគួរដឹង។",
    },
  },
  {
    title: { en: "Schedule a viewing", km: "កំណត់ពេលមើលអចលនទ្រព្យ" },
    text: {
      en: "Tour online or in person with clear guidance from our local team.",
      km: "មើលតាមអនឡាញ ឬផ្ទាល់ ដោយមានការណែនាំច្បាស់ពីក្រុមក្នុងស្រុក។",
    },
  },
  {
    title: { en: "Move in or invest", km: "ចូលរស់នៅ ឬវិនិយោគ" },
    text: {
      en: "Finalize terms, documentation, and the next step with confidence.",
      km: "បញ្ចប់លក្ខខណ្ឌ ឯកសារ និងជំហានបន្ទាប់ដោយទំនុកចិត្ត។",
    },
  },
];

const reviews = [
  {
    name: "John D.",
    role: { en: "Expat Client", km: "អតិថិជនជនបរទេស" },
    text: {
      en: "Very professional and helpful team. They found the perfect apartment for my family.",
      km: "ក្រុមការងារមានវិជ្ជាជីវៈ និងជួយបានច្រើន។ ពួកគេរកបានអាផាតមិនល្អសម្រាប់គ្រួសារខ្ញុំ។",
    },
  },
  {
    name: "Sophie L.",
    role: { en: "Investor", km: "អ្នកវិនិយោគ" },
    text: {
      en: "Clear experience from start to finish. Highly recommended.",
      km: "បទពិសោធន៍ច្បាស់លាស់ពីដើមដល់ចប់។ សូមណែនាំយ៉ាងខ្លាំង។",
    },
  },
  {
    name: "Kenji T.",
    role: { en: "Property Owner", km: "ម្ចាស់អចលនទ្រព្យ" },
    text: {
      en: "They manage my condo very well. I am completely satisfied.",
      km: "ពួកគេគ្រប់គ្រងខុនដូរបស់ខ្ញុំបានល្អណាស់។ ខ្ញុំពេញចិត្តពេញលេញ។",
    },
  },
];

const newsItems = [
  {
    title: {
      en: "Phnom Penh Condo Demand Stays Strong",
      km: "តម្រូវការខុនដូនៅភ្នំពេញនៅតែរឹងមាំ",
    },
    text: {
      en: "Central districts continue to attract renters and long-term investors.",
      km: "តំបន់កណ្តាលទីក្រុងនៅតែទាក់ទាញអ្នកជួល និងអ្នកវិនិយោគរយៈពេលវែង។",
    },
  },
  {
    title: {
      en: "What Expats Look For in BKK1 Rentals",
      km: "អ្វីដែលជនបរទេសស្វែងរកក្នុងការជួលនៅ BKK1",
    },
    text: {
      en: "Walkability, building security, and clear service support remain key.",
      km: "ភាពងាយដើរ សន្តិសុខអគារ និងសេវាគាំទ្រច្បាស់លាស់នៅតែសំខាន់។",
    },
  },
  {
    title: {
      en: "Owner Tips for Faster Tenant Matching",
      km: "គន្លឹះសម្រាប់ម្ចាស់ផ្ទះដើម្បីរកអ្នកជួលបានលឿន",
    },
    text: {
      en: "Better photos, accurate pricing, and prompt viewings increase inquiries.",
      km: "រូបថតល្អ តម្លៃត្រឹមត្រូវ និងការមើលផ្ទះរហ័ស ជួយបង្កើនសំណើ។",
    },
  },
];

const propertyTypeLinks = ["Apartments", "Condos", "Villas", "Houses", "Commercial"];

function text(value, lang) {
  if (typeof value === "string") return value;
  return value[lang] || value.en || "";
}

function Icon({ name }) {
  const icons = {
    key: "M7 14l5-5m0 0a3 3 0 1 0-2-2l-6 6v3h3v-2h2v-2h3z",
    home: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
    chart: "M4 19V5m4 14v-7m4 7V8m4 11v-4m4 4H3",
    shield: "M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z",
  };

  return h(
    "svg",
    {
      className: "line-icon",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.7",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
    },
    h("path", { d: icons[name] || icons.home })
  );
}

function Button({ children, className = "", href, onClick, type = "button" }) {
  if (href) {
    return h("a", { className: `btn ${className}`, href, onClick }, children);
  }
  return h("button", { className: `btn ${className}`, onClick, type }, children);
}

function LanguageSwitch({ language, setLanguage }) {
  return h(
    "div",
    { className: "language-switch", "aria-label": "Language switch" },
    ["en", "km"].map((lang) =>
      h(
        "button",
        {
          key: lang,
          className: language === lang ? "active" : "",
          onClick: () => setLanguage(lang),
          type: "button",
        },
        lang === "en" ? "EN" : "KM"
      )
    )
  );
}

function Header({ t, language, setLanguage }) {
  const [open, setOpen] = useState(false);
  const navItems = [
    ["home", t.nav.home],
    ["properties", t.nav.properties],
    ["areas", t.nav.areas],
    ["services", t.nav.services],
    ["owners", t.nav.owners],
    ["contact", t.nav.contact],
  ];

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  const goTo = (event, id) => {
    event.preventDefault();
    scrollToSection(id);
    setOpen(false);
  };

  return h(
    "header",
    { className: "site-header" },
    h(
      "div",
      { className: "container header-inner" },
      h(
        "a",
        { className: "brand", href: "#home", onClick: (event) => goTo(event, "home") },
        h("span", { className: "brand-mark" }, "S"),
        h(
          "span",
          { className: "brand-copy" },
          h("strong", null, siteConfig.companyName),
          h("small", null, "Real Estate")
        )
      ),
      h(
        "nav",
        { className: `site-nav ${open ? "is-open" : ""}` },
        navItems.map(([id, label]) =>
          h("a", { key: id, href: `#${id}`, onClick: (event) => goTo(event, id) }, label)
        ),
        h("div", { className: "mobile-language" }, h(LanguageSwitch, { language, setLanguage })),
        h(
          Button,
          {
            href: siteConfig.telegramUrl,
            className: "btn-gold nav-cta",
          },
          t.actions.telegram
        )
      ),
      h(
        "div",
        { className: "header-actions" },
        h(LanguageSwitch, { language, setLanguage }),
        h(
          Button,
          { href: siteConfig.telegramUrl, className: "btn-gold" },
          t.actions.telegram
        ),
        h(
          "button",
          {
            className: `menu-toggle ${open ? "is-open" : ""}`,
            onClick: () => setOpen((value) => !value),
            type: "button",
            "aria-label": open ? "Close menu" : "Open menu",
            "aria-expanded": open,
          },
          h("span", null),
          h("span", null),
          h("span", null)
        )
      )
    )
  );
}

function Hero({ t }) {
  return h(
    "section",
    { id: "home", className: "hero" },
    h(
      "div",
      { className: "hero-bg", role: "img", "aria-label": "Luxury Phnom Penh apartment interior" }
    ),
    h("div", { className: "hero-shade" }),
    h(
      "div",
      { className: "container hero-content" },
      h(
        "div",
        { className: "hero-copy reveal" },
        h("p", { className: "eyebrow" }, t.hero.eyebrow),
        h("h1", null, t.hero.title),
        h("p", { className: "hero-subtitle" }, t.hero.subtitle),
        h(
          "div",
          { className: "hero-buttons" },
          h(Button, { href: siteConfig.telegramUrl, className: "btn-gold btn-large" }, t.actions.telegram),
          h(
            Button,
            {
              className: "btn-outline btn-large",
              onClick: () => scrollToSection("properties"),
            },
            t.actions.viewProperties
          )
        ),
        h(
          "div",
          { className: "hero-stats", "aria-label": "Service highlights" },
          [t.hero.stat1, t.hero.stat2, t.hero.stat3].map((item) =>
            h("span", { key: item }, item)
          )
        )
      ),
      h(SearchBar, { t })
    )
  );
}

function SearchBar({ t }) {
  const [values, setValues] = useState({
    location: t.search.allLocations,
    type: t.search.allTypes,
    budget: t.search.anyPrice,
    bedrooms: t.search.any,
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    setValues({
      location: t.search.allLocations,
      type: t.search.allTypes,
      budget: t.search.anyPrice,
      bedrooms: t.search.any,
    });
    setMessage("");
  }, [t]);

  const options = {
    location: [t.search.allLocations, "BKK1", "Tonle Bassac", "Daun Penh", "Toul Kork"],
    type: [t.search.allTypes, "Apartment", "Condo", "Villa", "Investment"],
    budget: [t.search.anyPrice, "$800 - $1,500", "$1,500 - $3,000", "$200k - $500k"],
    bedrooms: [t.search.any, "1", "2", "3", "4+"],
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const chosen = [values.location, values.type, values.budget, values.bedrooms].join(" / ");
    setMessage(`${t.search.resultPrefix} ${chosen}. ${t.search.resultSuffix}`);
    window.setTimeout(() => scrollToSection("properties"), 180);
  };

  return h(
    "form",
    { className: "search-panel reveal reveal-delay", onSubmit },
    h(
      "div",
      { className: "search-grid" },
      h(SearchSelect, {
        label: t.search.location,
        value: values.location,
        options: options.location,
        onChange: (value) => setValues({ ...values, location: value }),
      }),
      h(SearchSelect, {
        label: t.search.type,
        value: values.type,
        options: options.type,
        onChange: (value) => setValues({ ...values, type: value }),
      }),
      h(SearchSelect, {
        label: t.search.budget,
        value: values.budget,
        options: options.budget,
        onChange: (value) => setValues({ ...values, budget: value }),
      }),
      h(SearchSelect, {
        label: t.search.bedrooms,
        value: values.bedrooms,
        options: options.bedrooms,
        onChange: (value) => setValues({ ...values, bedrooms: value }),
      }),
      h(
        "button",
        { className: "search-button", type: "submit" },
        h("span", { className: "search-lens", "aria-hidden": "true" }),
        t.actions.search
      )
    ),
    message && h("p", { className: "search-message", role: "status" }, message)
  );
}

function SearchSelect({ label, value, options, onChange }) {
  return h(
    "label",
    { className: "search-field" },
    h("span", null, label),
    h(
      "select",
      { value, onChange: (event) => onChange(event.target.value) },
      options.map((option) => h("option", { key: option, value: option }, option))
    )
  );
}

function SectionHeading({ eyebrow, title, text: body, action }) {
  return h(
    "div",
    { className: "section-heading" },
    h(
      "div",
      null,
      eyebrow && h("p", { className: "eyebrow light" }, eyebrow),
      h("h2", null, title),
      body && h("p", null, body)
    ),
    action
  );
}

function FeaturedProperties({ t, language }) {
  return h(
    "section",
    { id: "properties", className: "section section-warm" },
    h(
      "div",
      { className: "container" },
      h(SectionHeading, {
        title: t.sections.featured,
        text: t.sections.featuredText,
        action: h(
          "a",
          { className: "text-link", href: siteConfig.telegramUrl },
          `${t.actions.viewAll} →`
        ),
      }),
      h(
        "div",
        { className: "property-grid" },
        properties.map((property) =>
          h(PropertyCard, { key: property.title.en, property, t, language })
        )
      )
    )
  );
}

function PropertyCard({ property, t, language }) {
  return h(
    "article",
    { className: "property-card reveal" },
    h(
      "div",
      { className: "property-image-wrap" },
      h("img", { src: property.image, alt: text(property.title, language), loading: "lazy" }),
      h("span", { className: "property-badge" }, text(property.badge, language))
    ),
    h(
      "div",
      { className: "property-body" },
      h("p", { className: "property-area" }, property.area),
      h("h3", null, text(property.title, language)),
      h(
        "div",
        { className: "property-price" },
        property.price,
        text(property.badge, language).toLowerCase().includes("rent") || property.badge.en === "For Rent"
          ? h("span", null, ` ${t.propertyLabels.perMonth}`)
          : null
      ),
      h(
        "div",
        { className: "property-meta" },
        h("span", null, `${property.beds} ${t.propertyLabels.bedrooms}`),
        h("span", null, `${property.baths} ${t.propertyLabels.baths}`),
        h("span", null, property.size)
      ),
      h(
        "ul",
        { className: "feature-list" },
        property.features[language].map((feature) => h("li", { key: feature }, feature))
      ),
      h(Button, { href: siteConfig.telegramUrl, className: "btn-dark btn-card" }, t.actions.telegram)
    )
  );
}

function Areas({ t, language }) {
  return h(
    "section",
    { id: "areas", className: "section" },
    h(
      "div",
      { className: "container" },
      h(SectionHeading, {
        title: t.sections.areas,
        text: t.sections.areasText,
        action: h("a", { className: "text-link", href: "#contact", onClick: (e) => {
          e.preventDefault();
          scrollToSection("contact");
        } }, `${t.actions.viewAll} →`),
      }),
      h(
        "div",
        { className: "area-grid" },
        areas.map((area) =>
          h(
            "article",
            { className: "area-card reveal", key: area.name },
            h("img", { src: area.image, alt: area.name, loading: "lazy" }),
            h(
              "div",
              { className: "area-card-body" },
              h("h3", null, area.name),
              h("p", null, text(area.text, language))
            )
          )
        )
      )
    )
  );
}

function Services({ t, language }) {
  return h(
    "section",
    { id: "services", className: "section section-border" },
    h(
      "div",
      { className: "container" },
      h(SectionHeading, { title: t.sections.services, text: t.sections.servicesText }),
      h(
        "div",
        { className: "service-grid" },
        services.map((service) =>
          h(
            "article",
            { className: "service-card reveal", key: service.title.en },
            h("div", { className: "service-icon" }, h(Icon, { name: service.icon })),
            h("h3", null, text(service.title, language)),
            h("p", null, text(service.text, language))
          )
        )
      )
    )
  );
}

function CustomerTypes({ t, language }) {
  return h(
    "section",
    { className: "section section-navy" },
    h(
      "div",
      { className: "container" },
      h(SectionHeading, { title: t.sections.customers, text: t.sections.customersText }),
      h(
        "div",
        { className: "customer-grid" },
        customerTypes.map((item) =>
          h(
            "article",
            { className: "customer-card", key: item.title.en },
            h("span", null),
            h("h3", null, text(item.title, language)),
            h("p", null, text(item.text, language))
          )
        )
      )
    )
  );
}

function WhyChoose({ t, language }) {
  return h(
    "section",
    { className: "section why-section" },
    h(
      "div",
      { className: "container why-grid" },
      h(
        "div",
        { className: "why-image reveal" },
        h("img", { src: "assets/property-luxury-condo.png", alt: "Luxury condo living room" })
      ),
      h(
        "div",
        { className: "why-copy reveal reveal-delay" },
        h("p", { className: "eyebrow light" }, siteConfig.companyName),
        h("h2", null, t.sections.why),
        h(
          "ul",
          { className: "check-list" },
          whyItems.map((item) => h("li", { key: item.en }, text(item, language)))
        ),
        h(Button, { href: "#contact", className: "btn-gold", onClick: (event) => {
          event.preventDefault();
          scrollToSection("contact");
        } }, t.actions.contactUs)
      )
    )
  );
}

function InquiryFlow({ t, language }) {
  return h(
    "section",
    { className: "section section-warm" },
    h(
      "div",
      { className: "container" },
      h(SectionHeading, { title: t.sections.flow, text: t.sections.flowText }),
      h(
        "div",
        { className: "flow-grid" },
        flowSteps.map((step, index) =>
          h(
            "article",
            { className: "flow-card reveal", key: step.title.en },
            h("span", { className: "flow-number" }, `0${index + 1}`),
            h("h3", null, text(step.title, language)),
            h("p", null, text(step.text, language))
          )
        )
      )
    )
  );
}

function Reviews({ t, language }) {
  return h(
    "section",
    { className: "section" },
    h(
      "div",
      { className: "container" },
      h(SectionHeading, {
        title: t.sections.reviews,
        action: h("a", { className: "text-link", href: "#contact", onClick: (event) => {
          event.preventDefault();
          scrollToSection("contact");
        } }, `${t.actions.viewAll} →`),
      }),
      h(
        "div",
        { className: "review-grid" },
        reviews.map((review) =>
          h(
            "article",
            { className: "review-card reveal", key: review.name },
            h("div", { className: "stars", "aria-label": "5 star review" }, "★★★★★"),
            h("p", null, `“${text(review.text, language)}”`),
            h(
              "div",
              { className: "review-person" },
              h("span", null, review.name.charAt(0)),
              h("div", null, h("strong", null, review.name), h("small", null, text(review.role, language)))
            )
          )
        )
      )
    )
  );
}

function OwnerCTA({ t }) {
  return h(
    "section",
    { id: "owners", className: "owner-cta" },
    h(
      "div",
      { className: "container owner-cta-inner" },
      h("div", null, h("h2", null, t.sections.ownersTitle), h("p", null, t.sections.ownersText)),
      h(Button, { href: siteConfig.telegramUrl, className: "btn-gold btn-large" }, t.actions.listProperty)
    )
  );
}

function News({ t, language }) {
  return h(
    "section",
    { className: "section" },
    h(
      "div",
      { className: "container" },
      h(SectionHeading, { title: t.sections.news }),
      h(
        "div",
        { className: "news-grid" },
        newsItems.map((item, index) =>
          h(
            "article",
            { className: "news-card reveal", key: item.title.en },
            h("span", { className: "news-date" }, `2026.05.${String(index + 8).padStart(2, "0")}`),
            h("h3", null, text(item.title, language)),
            h("p", null, text(item.text, language)),
            h("a", { href: "#contact", onClick: (event) => {
              event.preventDefault();
              scrollToSection("contact");
            } }, `${t.actions.contactUs} →`)
          )
        )
      )
    )
  );
}

function Contact({ t }) {
  const [sent, setSent] = useState(false);
  return h(
    "section",
    { id: "contact", className: "section contact-section" },
    h(
      "div",
      { className: "container contact-grid" },
      h(
        "div",
        { className: "contact-copy" },
        h(SectionHeading, { title: t.sections.contact, text: t.sections.contactText }),
        h(
          "div",
          { className: "contact-buttons" },
          h(Button, { href: siteConfig.telegramUrl, className: "btn-gold btn-large" }, t.actions.telegram),
          h(Button, { href: siteConfig.messengerUrl, className: "btn-blue btn-large" }, t.actions.messenger)
        ),
        h(
          "form",
          {
            className: "contact-form",
            onSubmit: (event) => {
              event.preventDefault();
              setSent(true);
            },
          },
          h("input", { placeholder: t.form.name, required: true }),
          h("input", { placeholder: t.form.email, required: true }),
          h("input", { placeholder: t.form.interest }),
          h("textarea", { placeholder: t.form.message, rows: 5 }),
          h(Button, { className: "btn-dark", type: "submit" }, t.actions.sendInquiry),
          h("p", { className: "form-note", role: "status" }, sent ? t.form.success : t.form.submitNote)
        )
      ),
      h(
        "div",
        { className: "map-card", "aria-label": t.form.mapTitle },
        h("div", { className: "map-lines" }),
        h("div", { className: "map-pin" }),
        h("div", { className: "map-label" }, h("h3", null, t.form.mapTitle), h("p", null, t.form.mapText))
      )
    )
  );
}

function Footer({ t }) {
  const navItems = [
    ["home", t.nav.home],
    ["properties", t.nav.properties],
    ["areas", t.nav.areas],
    ["services", t.nav.services],
    ["owners", t.nav.owners],
    ["contact", t.nav.contact],
  ];

  return h(
    "footer",
    { className: "site-footer" },
    h(
      "div",
      { className: "container footer-grid" },
      h(
        "div",
        { className: "footer-brand" },
        h("div", { className: "brand footer-logo" }, h("span", { className: "brand-mark" }, "S"), h("span", { className: "brand-copy" }, h("strong", null, siteConfig.companyName), h("small", null, "Real Estate"))),
        h("p", null, t.footer.intro),
        h("p", { className: "demo-note" }, t.footer.demo)
      ),
      h(
        "div",
        null,
        h("h3", null, t.footer.quickLinks),
        navItems.map(([id, label]) =>
          h("a", { key: id, href: `#${id}`, onClick: (event) => {
            event.preventDefault();
            scrollToSection(id);
          } }, label)
        )
      ),
      h(
        "div",
        null,
        h("h3", null, t.footer.propertyTypes),
        propertyTypeLinks.map((item) => h("a", { key: item, href: "#properties", onClick: (event) => {
          event.preventDefault();
          scrollToSection("properties");
        } }, item))
      ),
      h(
        "div",
        null,
        h("h3", null, t.footer.contactInfo),
        h("p", null, siteConfig.address),
        h("p", null, siteConfig.phone),
        h("p", null, siteConfig.email),
        h("p", null, "Mon - Sat 9:00 AM - 6:00 PM")
      )
    ),
    h(
      "div",
      { className: "footer-bottom" },
      `© 2026 ${siteConfig.companyName}. ${t.footer.rights}`
    )
  );
}

function scrollToSection(id) {
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function App() {
  const [language, setLanguage] = useState(() => localStorage.getItem("sampleRealEstateLanguage") || "en");
  const t = translations[language] || translations.en;

  useEffect(() => {
    localStorage.setItem("sampleRealEstateLanguage", language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const revealElements = Array.from(document.querySelectorAll(".reveal"));
    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  });

  const page = useMemo(
    () =>
      h(
        React.Fragment,
        null,
        h(Header, { t, language, setLanguage }),
        h("main", null,
          h(Hero, { t }),
          h(FeaturedProperties, { t, language }),
          h(Areas, { t, language }),
          h(Services, { t, language }),
          h(CustomerTypes, { t, language }),
          h(WhyChoose, { t, language }),
          h(InquiryFlow, { t, language }),
          h(Reviews, { t, language }),
          h(OwnerCTA, { t }),
          h(News, { t, language }),
          h(Contact, { t })
        ),
        h(Footer, { t })
      ),
    [t, language]
  );

  return page;
}

ReactDOM.createRoot(document.getElementById("root")).render(h(App));
