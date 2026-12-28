const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding brand-new English Hujur Academy V18 database...");

  // 1. Admin account from .env
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@englishhujuracademy.com").trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "ChangeMeToAStrongPassword123!";
  const adminName = process.env.ADMIN_NAME || "Hafez Kawsar";
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { name: adminName, role: "ADMIN" },
    create: { name: adminName, email: adminEmail, passwordHash, role: "ADMIN" },
  });

  // 2. Books (Spoken, Reading, Kids, Vocabulary, Combo)
  const books = [
    {
      slug: "spoken-english-full-video-course",
      title: "SPOKEN ENGLISH — ফুল ভিডিও কোর্স",
      category: "Spoken",
      badge: "Most Selling",
      price: 500,
      oldPrice: 700,
      edition: "১ম সংস্করণ (প্রিন্টেড)",
      pages: "২৪০ পৃষ্ঠা",
      description: "একদম শূন্য থেকে ইংরেজি শেখার পূর্ণাঙ্গ প্রিন্টেড বই ও প্রতিটি লেকচারের সঙ্গে ভিডিও ক্লাস।",
      highlights: ["প্রতিটি অধ্যায়ের সঙ্গে ভিডিও ক্লাস গাইড", "সহজ বাংলায় বাক্য তৈরির সূত্র", "দৈনন্দিন কথোপকথন প্র্যাকটিস", "সারা বাংলাদেশে ফ্রি হোম ডেলিভারি"],
      chapters: ["অধ্যায় ১: শূন্য থেকে বাক্য তৈরির কৌশল", "অধ্যায় ২: ১০০+ স্পোকেন ফর্মুলা", "অধ্যায় ৩: বাস্তব কথোপকথন", "অধ্যায় ৪: আত্মবিশ্বাস ও উচ্চারণ অনুশীলন"],
      status: "Publish",
      sortOrder: 1,
    },
    {
      slug: "sohoj-banglay-english-reading-guide",
      title: "সহজ বাংলায় ইংরেজি রিডিং গাইড",
      category: "Reading",
      badge: "Best Value",
      price: 450,
      oldPrice: 600,
      edition: "আপডেটেড সংস্করণ",
      pages: "১৯৬ পৃষ্ঠা",
      description: "অক্ষরের সাউন্ড, ফনিক্স ও বড় শব্দ ভেঙে সঠিক উচ্চারণে ইংরেজি রিডিং শেখার সহজ বই।",
      highlights: ["A–Z প্রতিটি অক্ষরের সহজ বাংলা সাউন্ড", "বড় শব্দ ভেঙে পড়ার নিয়ম", "গল্প ও অনুচ্ছেদ অনুশীলন", "ক্যাশ অন ডেলিভারি সুবিধা"],
      chapters: ["অধ্যায় ১: Vowel ও Consonant সাউন্ড", "অধ্যায় ২: ছোট শব্দ গঠন", "অধ্যায় ৩: দীর্ঘ শব্দ ভেঙে পড়া", "অধ্যায় ৪: রিডিং প্র্যাকটিস"],
      status: "Publish",
      sortOrder: 2,
    },
    {
      slug: "kids-phonics-english-starter",
      title: "কিডস ফনিক্স ও ইংলিশ স্টার্টার",
      category: "Kids",
      badge: "New",
      price: 380,
      oldPrice: 500,
      edition: "রঙিন সংস্করণ",
      pages: "১৬০ পৃষ্ঠা",
      description: "ছোটদের খেলার ছলে ইংরেজি অক্ষরের সাউন্ড, শব্দভাণ্ডার ও ছোট বাক্য শেখানোর বিশেষ বই।",
      highlights: ["ছোটদের উপযোগী বড় ফন্ট ও সহজ ভাষা", "বাংলা উচ্চারণ ও অর্থসহ শব্দ", "অভিভাবকদের জন্য গাইডলাইন", "মজাদার প্র্যাকটিস শিট"],
      chapters: ["অধ্যায় ১: ফনিক্স ও অক্ষর পরিচিতি", "অধ্যায় ২: ২০০+ দৈনন্দিন শব্দ", "অধ্যায় ৩: ছোটদের সহজ সংলাপ"],
      status: "Publish",
      sortOrder: 3,
    },
    {
      slug: "daily-spoken-vocabulary-handbook",
      title: "দৈনন্দিন স্পোকেন ভোকাবুলারি হ্যান্ডবুক",
      category: "Vocabulary",
      badge: "",
      price: 350,
      oldPrice: 450,
      edition: "পকেট সংস্করণ",
      pages: "১৮০ পৃষ্ঠা",
      description: "প্রতিদিনের কথোপকথনে সবচেয়ে বেশি ব্যবহৃত ১৫০০+ শব্দ ও উদাহরণ বাক্যের সংকলন।",
      highlights: ["বিষয়ভিত্তিক ১৫০০+ শব্দ", "উচ্চারণ ও বাস্তব উদাহরণ", "মুখস্থ নয়—বাক্যে ব্যবহার শেখা", "চাকরি ও ভ্রমণের জন্য উপযোগী"],
      chapters: ["অধ্যায় ১: Daily Action Verbs", "অধ্যায় ২: অফিস ও ব্যবসা", "অধ্যায় ৩: Phrasal Verbs ও Idioms"],
      status: "Publish",
      sortOrder: 4,
    },
    {
      slug: "spoken-reading-kids-combo",
      title: "Spoken, Reading & Kids Combo Pack",
      category: "Combo",
      badge: "Best Seller",
      price: 990,
      oldPrice: 1330,
      edition: "৩টি বইয়ের সেট",
      pages: "৫৯৬ পৃষ্ঠা (মোট)",
      description: "একসাথে স্পোকেন, রিডিং ও কিডস ফনিক্স—তিনটি বইয়ে বিশেষ ছাড় এবং ফ্রি ডেলিভারি।",
      highlights: ["এক অর্ডারে ৩টি প্রিন্টেড বই", "আলাদা কেনার চেয়ে ৳৩৪০ সাশ্রয়", "পুরো পরিবারের জন্য উপযোগী", "ক্যাশ অন ডেলিভারি ও অনলাইন পেমেন্ট"],
      chapters: ["বই ১: Spoken English", "বই ২: ইংরেজি রিডিং গাইড", "বই ৩: কিডস ফনিক্স স্টার্টার"],
      status: "Publish",
      sortOrder: 5,
    },
  ];
  for (const b of books) {
    await prisma.book.upsert({ where: { slug: b.slug }, update: b, create: b });
  }

  // 3. Courses
  const courses = [
    {
      slug: "special-spoken-batch-11",
      title: "SPECIAL SPOKEN BATCH – 11",
      category: "Live Course",
      price: 1000,
      oldPrice: 2000,
      shortDesc: "জিরো থেকে আত্মবিশ্বাসের সাথে ইংরেজিতে কথা বলার লাইভ ব্যাচ।",
      learningScopes: ["দৈনন্দিন কথোপকথন", "বাক্য তৈরির সহজ কৌশল", "লাইভ স্পিকিং প্র্যাকটিস"],
      sortOrder: 1,
    },
    {
      slug: "vip-5-star-spoken-batch-3",
      title: "VIP 5-STAR SPOKEN ENGLISH — BATCH 3",
      category: "Live Course",
      price: 10000,
      oldPrice: 15000,
      shortDesc: "ছোট ব্যাচে নিবিড় মেন্টরশিপ ও প্র্যাকটিক্যাল ফ্লুয়েন্সি ট্রেনিং।",
      learningScopes: ["পার্সোনাল ফিডব্যাক", "প্রেজেন্টেশন ও ইন্টারভিউ প্রস্তুতি", "সাপ্তাহিক লাইভ টেস্ট"],
      sortOrder: 2,
    },
    {
      slug: "probashi-english-vip-one-to-one",
      title: "প্রবাসী ইংলিশ — ভিআইপি ওয়ান-টু-ওয়ান কোর্স",
      category: "1-to-1 Coaching",
      price: 30000,
      oldPrice: 35000,
      shortDesc: "প্রবাসী ভাইবোনদের সুবিধামতো সময়ে সরাসরি ১-টু-১ ব্যক্তিগত কোচিং।",
      learningScopes: ["পছন্দমতো সময় ও রুটিন", "সরাসরি শিক্ষকের সাথে লাইভ ক্লাস", "কাজের জায়গার বাস্তব ইংরেজি"],
      sortOrder: 3,
    },
    {
      slug: "english-reading-recorded",
      title: "ইংলিশ রিডিং পারি না — রেকর্ডেড কোর্স",
      category: "Video Course",
      price: 1000,
      oldPrice: 1500,
      shortDesc: "নিজের সুবিধামতো সময়ে অক্ষরের সাউন্ড ও রিডিং শেখার রেকর্ডেড ক্লাস।",
      learningScopes: ["ফনিক্স ও বানান কৌশল", "সহজ বাংলায় ব্যাখ্যা", "লাইফটাইম এক্সেস"],
      sortOrder: 4,
    },
  ];
  for (const c of courses) {
    await prisma.course.upsert({ where: { slug: c.slug }, update: c, create: c });
  }

  // 4. PDFs
  const pdfs = [
    { slug: "all-social-class-pdfs", title: "ফেসবুক ও ইউটিউব ক্লাসের সকল PDF একসাথে", category: "ক্লাস নোটস", price: 10, oldPrice: 50, shortDesc: "সব ফ্রি ক্লাসের নোট ও শিট এক ফাইলে।" },
    { slug: "30-day-english-routine", title: "৩০ দিনে ইংরেজি শেখার প্র্যাকটিক্যাল রুটিন | PDF", category: "স্টাডি রুটিন", price: 50, oldPrice: 100, shortDesc: "প্রতিদিন ৩০ মিনিটের বাস্তবভিত্তিক স্টাডি প্ল্যান।" },
    { slug: "english-for-digital-marketers", title: "English For Digital Marketers", category: "পেশাগত ইংরেজি", price: 99, oldPrice: 199, shortDesc: "ক্লায়েন্ট কমিউনিকেশন ও ফ্রিল্যান্সিং ইংরেজি গাইড।" },
  ];
  for (const p of pdfs) {
    await prisma.pdfItem.upsert({ where: { slug: p.slug }, update: p, create: p });
  }

  // 5. Default Site Settings
  const defaultSettings = {
    siteName: "English Hujur Academy",
    heroBadge: "সহজ ও বাস্তবভিত্তিক ইংরেজি শিক্ষা প্ল্যাটফর্ম",
    heroTitle: "ইংরেজির ভয় দূর করুন, আত্মবিশ্বাসের সাথে কথা বলুন",
    heroSubtitle: "Listening, Speaking, Reading এবং Writing—এই চারটি দক্ষতা সহজ বাংলা ও বাস্তব অনুশীলনের মাধ্যমে শিখুন।",
    heroVideoUrl: "",
    statStudents: "৩,২৮৬+",
    statBatches: "৫০+",
    statRating: "৪.৯/৫",
    marqueeEnabled: true,
    marqueeText: "নতুন ব্যাচে ভর্তি চলছে! স্পেশাল বান্ডেল অফারে আজই যুক্ত হোন",
    marqueeBg: "#b91c1c",
    marqueeTextColor: "#ffffff",
    whatsappNumber: "01627-726956",
    contactEmail: "englishhujuracademy@gmail.com",
  };
  await prisma.siteSetting.upsert({
    where: { key: "site_config" },
    update: {},
    create: { key: "site_config", value: defaultSettings },
  });

  console.log("Seed completed cleanly! Admin email:", adminEmail);
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
