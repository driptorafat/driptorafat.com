/* =============================================================
   আপনার সাইটের সব কন্টেন্ট এখানে। শুধু এই ফাইল এডিট করলেই হবে।
   - ছবি রাখুন: images/photos/ (ফটোগ্রাফি), images/work/ (প্রজেক্ট)
   - কোনো কিছুর link না থাকলে "" রাখুন, তাহলে সেটা ক্লিক করা যাবে না
   ============================================================= */

window.SITE = {
  name: "Rafat Khan",
  role: "Export manager, tool builder, photographer",
  location: "Dhaka, Bangladesh",
  heroLead:
    "I help handmade baskets and home goods from Bangladesh reach buyers abroad, build small software tools that make the work easier, and carry a camera when I travel.",
  email: "", // পাবলিক ইমেইল দিন, যেমন "you@example.com"। খালি থাকলে বাটন দেখাবে না

  about: {
    photo: "", // নিজের ছবি: "images/me.jpg"। খালি থাকলে নামের অক্ষর দেখাবে
    paragraphs: [
      "I'm Rafat Khan, General Manager (Export) at Hand Touch, a Bangladeshi maker and exporter of handicrafts. Since 2016 I have looked after export sales, buyer relationships, documentation, shipping and production follow-up.",
      "Along the way I started building my own software: tools for tracking orders and production, running a factory, planning cartons and following my investments. Outside work I read, travel, take photographs and am learning the bamboo flute.",
    ],
    skills: [
      "Export management", "International trade", "Buyer relations", "Logistics & shipping",
      "Production planning", "Pricing & negotiation", "Web tools", "Photography",
    ],
  },

  // ---------- কাজ / প্রজেক্ট ----------
  work: [
    {
      title: "Hand Touch",
      tag: "Export · since 2016",
      description: "Handmade baskets, mats and home décor in seagrass, jute, cane and bamboo, made by rural artisans and exported from Bangladesh. I lead the export side.",
      image: "images/photos/thumb/basket-weaver.jpg",
      link: "https://handtouchbd.com",
    },
    {
      title: "Export & Production Manager",
      tag: "Business software",
      description: "A pair of connected apps that follow an export order from raw material to shipment: production board, supplier shares, weekly progress and deadlines.",
      cover: "Order → Production → Shipment",
      link: "",
    },
    {
      title: "Factory Manager",
      tag: "Business software",
      description: "Factory management in Bangla that works offline: attendance, payroll, production, stock, purchases, sales and accounts in one place.",
      cover: "ফ্যাক্টরি ম্যানেজার",
      link: "",
    },
    {
      title: "Portfolio Manager",
      tag: "Finance tool · 2026",
      description: "Tracks Dhaka Stock Exchange holdings, trades and dividends, and compares the result with the same money in the DSEX index.",
      image: "images/work/portfolio-manager.png",
      link: "",
    },
    {
      title: "Taka Tools",
      tag: "Finance calculators",
      description: "Free calculators for savers and investors in Bangladesh: brokerage fees, Sanchayapatra, FDR, DPS and average-down, in English and Bangla.",
      image: "images/work/taka-tools.png",
      link: "",
    },
    {
      title: "Carton Tools",
      tag: "Export utility",
      description: "Enter a carton size to see its board cost and how many fit in each shipping container.",
      image: "images/work/carton-tools.png",
      link: "",
    },
  ],

  // ---------- ফটোগ্রাফি ----------
  // file: images/photos/ এর ফাইলের নাম। category দিয়ে ফিল্টার হয়। ratio = চওড়া/লম্বা
  photos: [
    { file: "great-wall-descent.jpg", caption: "The wall, winding down", category: "China", ratio: "2/3" },
    { file: "watchtower-in-mist.jpg", caption: "Watchtower in the mist", category: "China", ratio: "3/2" },
    { file: "great-wall-tower.jpg", caption: "Great Wall tower", category: "China", ratio: "2/3" },
    { file: "basket-weaver.jpg", caption: "Weaving a basket by hand", category: "Craft", ratio: "2/3" },
    { file: "valley-of-clouds.jpg", caption: "Clouds settling in the valley", category: "China", ratio: "3/2" },
    { file: "wild-bloom.jpg", caption: "Wild bloom", category: "Nature", ratio: "3/2" },
    { file: "great-wall-steps.jpg", caption: "Up the Great Wall", category: "China", ratio: "3/2" },
    { file: "finished-baskets.jpg", caption: "Finished baskets, stacked", category: "Craft", ratio: "3/2" },
    { file: "rock-face.jpg", caption: "Rock face", category: "Nature", ratio: "2/3" },
    { file: "stone-gate.jpg", caption: "Stone gate and red lanterns", category: "China", ratio: "3/2" },
    { file: "winter-fields.jpg", caption: "Fields in haze", category: "Nature", ratio: "3/2" },
    { file: "great-wall-watchtower.jpg", caption: "Watchtower on the ridge", category: "China", ratio: "3/2" },
    { file: "quiet-road.jpg", caption: "Quiet road", category: "China", ratio: "3/2" },
  ],

  // ---------- অভিজ্ঞতা / শিক্ষা ----------
  experience: [
    { when: "2016 to now", title: "General Manager (Export)", org: "Hand Touch, Dhaka", note: "Export sales, compliance and documents, logistics, buyer support, and on-time production." },
    { when: "2024 to now", title: "MBA, International Business", org: "Independent University, Bangladesh", note: "" },
    { when: "2011", title: "Master of Business Studies, Management", org: "M.M. College, Jashore (National University)", note: "" },
    { when: "2010", title: "Bachelor of Business Studies (Hons), Management", org: "M.M. College, Jashore (National University)", note: "" },
  ],

  // ---------- অন্যান্য: ট্রেনিং, লেখা, ভিডিও, শখ ----------
  more: [
    { type: "Training", title: "Diploma in Computer Networking, IDB-BISEW (2014 to 2015)", link: "" },
    { type: "Training", title: "New Product Development and Design, SWITCH-Asia / CARE (2016)", link: "" },
    { type: "Learning", title: "Bamboo flute", link: "" },
    { type: "Code", title: "My GitHub", link: "https://github.com/driptorafat" },
  ],

  // ---------- সোশ্যাল লিংক ----------
  socials: [
    { label: "GitHub", url: "https://github.com/driptorafat" },
    { label: "Hand Touch", url: "https://handtouchbd.com" },
  ],
};
