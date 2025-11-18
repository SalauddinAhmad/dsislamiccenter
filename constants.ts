
import { Facebook, Youtube, Twitter, Smartphone, Phone } from 'lucide-react';

export const BRAND = {
  name: 'DS ISLAMIC CENTER',
  slogan: 'সুন্নাহের সাথে সালাফদের পথে',
  colors: {
    primary: '#D4AF37', // Gold
    secondary: '#0077B6', // Blue
    bg: '#F0F9FF',
  },
  contact: {
    phone: ['01841-842850', '01304-098439'],
    address: 'সেক্টর# ০৩, রোড# ১০, বাড়ি# ১০, উত্তরা, ঢাকা-১২৩০',
    website: 'https://bento.me/dsislamiccenter',
    communityGroup: 'https://www.facebook.com/groups/dsislamiccenter',
    volunteerForm: 'https://docs.google.com/forms/u/0/',
  },
  socials: [
    { name: 'ফেইসবুক', url: 'https://www.facebook.com/dsislamiccenter', icon: Facebook, color: 'bg-[#1877F2]' },
    { name: 'ইউটিউব', url: 'https://www.youtube.com/@dsislamiccenter', icon: Youtube, color: 'bg-[#FF0000]' },
    { name: 'হোয়াটসঅ্যাপ', url: 'https://wa.me/8801841842850', icon: Smartphone, color: 'bg-[#25D366]' },
    { name: 'এক্স (টুইটার)', url: 'https://x.com/dscenter2023', icon: Twitter, color: 'bg-[#000000]' },
    { name: 'কল করুন', url: 'tel:01841842850', icon: Phone, color: 'bg-brand-gold' },
  ],
  donation: {
    bank: {
      name: 'DS Islamic Center',
      acNo: '20507310200227616',
      bankName: 'Islami Bank Bangladesh PLC',
      branch: 'Dhamrai Bazar Sub-Branch, Dhaka',
    },
    mobile: {
      bkash: '01841842850',
      nagad: '01841842850',
      rocket: '01841842850',
    }
  }
};

export const PROGRAMS = [
  {
    id: 6,
    title: "দাওয়াতুস সুন্নাহ কনফারেন্স - ২৬",
    subtitle: "আসন্ন বিশেষ ইভেন্ট",
    schedule: "১৭ জানুয়ারি, ২০২৬",
    image: "https://scontent.fdac207-1.fna.fbcdn.net/v/t39.30808-6/484035560_631265206540360_6378774534497425244_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeE0-AHcDojruQDZx7BXgHakeDLwQMcJfHF4MvBAxwl8cY4zTsvzir1ZaqnR3GZPB4_tq8ZZvdeIotJW2PGhMaj7&_nc_ohc=iF1SaOjAe3oQ7kNvwGHUGkj&_nc_oc=AdkraBxMrdFLYxjzPdsLqZslRyaG2rlL5Ns_PK_L_jfuz_zoPByAH9d1JWw7PtDaV70&_nc_zt=23&_nc_ht=scontent.fdac207-1.fna&_nc_gid=xYWf8pZieJRFOhu10fJImg&oh=00_AfhxZZpieOIKsQ0TOacvEVjl5QypQk7dJE-4w8Fceak72Q&oe=69229379",
    description: `#Dawat #Sunnah
#দাওয়াতুস_সুন্নাহ_কনফারেন্স_২৬`
  },
  {
    id: 5,
    title: "জুমুআবারের হালাকা",
    subtitle: "আলোচক: শাইখ ইয়াকুব মাদানী",
    schedule: "১৪ নভেম্বর, ২০২৫ | ৪:০০ টা",
    image: "https://scontent.fdac207-1.fna.fbcdn.net/v/t39.30808-6/581366556_830617623271783_4183018230091994136_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeH90lmvQgyzyby2hSPQvQLQHsF-Io96WjsewX4ij3paOy5rX_g_DZ11_DFsJnodlA5uGrAqSH5DxICq45zoPktW&_nc_ohc=AOteCf-77moQ7kNvwEmIv6U&_nc_oc=AdmQDag6OC3Qj_RO0zLcqZQUmU_-saSb-jMSO4oT89jysN7IJcb1V2HrLoYGXsSCW7c&_nc_zt=23&_nc_ht=scontent.fdac207-1.fna&_nc_gid=Gf-cZl6v1QF7KJxBIsqE3A&oh=00_Afg7mfVxx0EZvLQlVx5xtRMFi37Ju_txMXniIi4lQOvtww&oe=69226814",
    description: `আগামী ১৪ নভেম্বর, ২০২৫ রোজ জুমুআবার ডি এস ইসলামিক সেন্টার আয়োজিত নিয়মিত হালাকা...

▌জুমুআবারের হালাকা

▌আলোচক: শাইখ ইয়াকুব মাদানী হাফিজাহুল্লাহ

▌সময়: বিকেল ৪:০০ মিনিট (আসরের সালাত সেন্টারেই অনুষ্ঠিত হবে, ইনশাআল্লাহ)`
  },
  {
    id: 4,
    title: "ভর্তি চলছে! - ২০২৬ শিক্ষাবর্ষ",
    subtitle: "নূরানী, নাজেরা ও হিফয বিভাগ",
    schedule: "সীমিত আসন",
    image: "https://scontent.fdac207-1.fna.fbcdn.net/v/t39.30808-6/565895843_807722895561256_2332214395447580884_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEV0Q_AqXQMm9IO8OgCMabqsj6K8IdOSGqyPorwh05Iao8JkRn8Au-o5MNgPidY-BDcMUuovSARyZfJeoa6beXQ&_nc_ohc=gPXf0-eu-uYQ7kNvwEMFWC8&_nc_oc=Adm4_QEEma94R5pg4dbAq5rp3-lR-35nHHAfjMDH0gsdtu7G15kJ4XM9mN-oI_v5zPM&_nc_zt=23&_nc_ht=scontent.fdac207-1.fna&_nc_gid=S4gkfO5KU7qEICPE9v1z-g&oh=00_AfgUW_RWEoXCaDLe06i-WtVGM9_czeamxgVHWpR2gaAYPA&oe=69228B94",
    description: `বিভাগসমূহ:
• কায়েদা নূরানিয়্যাহ
• তা'লীমুল কুরআন
• হিফযুল কুরআন
• মুরাজা’আতুল কুরআন
• সনদ ও ইজাযা

উপদেষ্টা:
শাইখ ড. মুহাম্মাদ সাইফুল্লাহ মাদানী

আমাদের বিশেষত্ব:
• তাজবীদ ভিত্তিক বিশুদ্ধ ও মার্জিত উচ্চারণ।
• CD/VCD এর মাধ্যমে বিশ্ববিখ্যাত ক্বারীগণের তিলাওয়াত মাশক।
• হিফয সমাপন শেষে সার্টিফিকেট প্রদান।
• মনোরম সুসজ্জিত ক্লাসরুম।
• শীতাতপ নিয়ন্ত্রিত ক্লাসরুম। ব্যাকআপ বিদ্যুৎ সরবরাহ।
• প্রতিদিন স্বাস্থ্যকর নাস্তার সুব্যবস্থা।
• মাসিক প্রতিযোগিতা ও পুরষ্কার বিতরণ।
• শিক্ষা সফরের সুব্যবস্থা।
• গ্রুপ ভ্রমণ ও নৈতিক মানোন্নয়নে বিশেষ কার্যক্রম।

আমাদের বৈশিষ্ট্য:
• আল্লাহর কালাম দিয়ে শিশুর শিক্ষা শুরু করা।
• মেধাবী, দক্ষ ও অভিজ্ঞ শিক্ষকমণ্ডলী দ্বারা পাঠদান।
• প্রয়োজনীয় দু'আ ও আদব শিক্ষা দেয়া।
• চার বছরে সম্পূর্ণ কুরআন হিফযের ব্যবস্থা।
• বিশিষ্ট ইসলামীক স্কলার দিয়ে নাসীহাহ প্রোগ্রাম।

যোগাযোগ:
মোবাইল: 01841-842850, 01304-098439`
  }
];
