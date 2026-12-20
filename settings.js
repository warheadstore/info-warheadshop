/**
 * WARHEAD STORE — Centralized Configuration
 * All dynamic data lives here.
 * Anda bisa ubah / tambah ekosistem langsung di file ini atau di setting.js!
 * Cukup isi 4 data utama:
 * 1. gambar / image       : URL Gambar atau logo
 * 2. judul / title        : Nama website atau bot
 * 3. deskripsi / description : Keterangan singkat layanan
 * 4. link / url           : Link URL tujuan
 */
const YNA_SETTINGS = {

  /* ─── Brand ─── */
  brand: {
    name: "WARHEAD SHOP",
    tagline: "WARHEAD SHOP — Digital Store & Cloud Solutions",
    founder: "Ramadani Muhammad",
    founderAlias: "Ramadani",
    logo: "assets/img/logo-utama.png",
    videoBg: "assets/img/yna.mp4",
    posterBg: "assets/img/banner.png",
    founderPhoto: "assets/img/logo.png",
    description: "WARHEAD SHOP adalah platform ekosistem digital mandiri yang menyediakan berbagai layanan mulai dari akun premium, panel hosting, tools digital, hingga bot Telegram & WhatsApp otomatis 24 jam nonstop.",
    philosophy: "WARHEAD SHOP hadir sebagai solusi digital mandiri terbaik dengan harga terjangkau, teknologi otomatis, dan pelayanan yang cepat serta terpercaya.",
    roles: [
      "Owner", "Admin", "Developer", "Engineer",
      "Designer", "Editor", "Content Creator", "Digital Service"
    ]
  },

  /* ─── Stats ─── */
  stats: {
    members: { value: 3450, label: "Member Aktif", suffix: "+" },
    orders: { value: 7800, label: "Transaksi Sukses", suffix: "+" },
    satisfaction: { value: 99, label: "Kepuasan", suffix: "%" },
    experience: { value: 2, label: "Tahun Pengalaman", suffix: "+" },
    services: { value: 31, label: "Platform Ekosistem", suffix: "+" },
    partners: { value: 15, label: "Partner Resmi", suffix: "+" }
  },

  /* ─── Contacts ─── */
  contacts: {
    whatsappPrimary: "6285156766859",
    whatsappBackup: "821096766221",
    email: "ramadani9b@gmail.com",
    telegram: "https://t.me/muhammad_ramadani86",
    telegramBot: "https://t.me/apkpremwarhead_bot",
    instagram: "https://www.instagram.com/warhead_store1",
    tiktok: "https://tiktok.com/@warhead_store1",
    youtube: "",
    facebook: "https://facebook.com/ramadanimuhammad86",
    waGroup1: "https://whatsapp.com/channel/0029VbBojZB7DAWzCz6RGD1k",
    waGroup2: "https://whatsapp.com/channel/0029Vb7XARSAu3aIuXlI9l2d",
    waGroup3: "https://whatsapp.com/channel/0029VazQx1423n3Z9IMogA1J",
    waGroupMain: "https://whatsapp.com/channel/0029VbBkUkD3gvWZZuG5Ta2A",
    waGroupCommunity: "https://whatsapp.com/channel/0029VbDB4CmATRSulpAIhF2v",
    waGroupCustom: "https://whatsapp.com/channel/0029VbD682B90x335XFBmS1Y",
    waChannel: "https://chat.whatsapp.com/GncNQXFpxJg06ofIL5izLq"
  },

  /* ─── Payment ─── */
  payment: {
    qrisImage: "assets/img/qris-warhead-multipayment-2026.jpg",
    methods: [
      { name: "QRIS", detail: "Support Pembayaran Semua E-Wallet dan Bank", icon: "qris" },
      { name: "DANA", detail: "085156766859", holder: "Ramadani Muhammad", icon: "dana" },
      { name: "BCA", detail: "3540537452", holder: "MUHAMMAD RAMADANI", icon: "bca" },
      { name: "GoPay", detail: "085156766859", holder: "Ramadani Muhammad", icon: "gopay" },
      { name: "OVO", detail: "085156766859", holder: "Ramadani Muhammad", icon: "ovo" },
      { name: "ShopeePay", detail: "085156766859", holder: "Ramadani Muhammad", icon: "shopeepay" }
    ]
  },

  /* ─── Navigation ─── */
  nav: [
    { label: "Beranda", href: "index.html" },
    { label: "Produk", href: "produk.html" },
    {
      label: "Ekosistem",
      href: "index.html#ekosistem",
      isDropdown: true,
      dropdown: [
        { label: "Website Utama", desc: "Website Utama", href: "https://warhead1.shop" },
        { label: "Website Reaction", desc: "Auto Boost & Reaction Channel Whatsapp", href: "https://reaction.warhead1.shop" },
        { label: "CDN Uploader", desc: "Warhead CDN Uploader", href: "https://cdn.warhead1.shop" },
        { label: "Website SWHD", desc: "Status WhatsApp Ultra HD", href: "https://swhd.warhead1.shop" },
        { label: "Website TOURL", desc: "Direct Image Hosting", href: "https://tourl.warhead1.shop" },
        { label: "Website Prem", desc: "Alight Motion 24 Jam", href: "https://prem.warhead1.shop" },
        { label: "Website Panel", desc: "Hosting Panel Pterodactyl", href: "https://panel.warhead1.shop" },
        { label: "Tools Warhead Shop", desc: "Platform berbagai tools digital", href: "https://tools.warhead1.shop" },
        
        { label: "Info Lengkap Lynk ID", desc: "Info Lengkap Lynk WARHEAD SHOP", href: "https://lynk.id/warhead_store1" },
        { label: "Bot Telegram Aplikasi Premium", desc: "Produk Aplikasi Premium", href: "https://t.me/apkpremwarhead_bot" },
        { label: "Bot Telegram SMM", desc: "Top SMM & Nokos Warhead Shop", href: "https://t.me/warheadSMM_bot" },
        { label: "Bot Auto Order", desc: "Order Otomatis 24/7", href: "https://t.me/AutoOrderWarhead_bot" }
      ]
    },
    { label: "Partner", href: "partner.html" },
    { label: "Cara Order", href: "order.html" },
    { label: "Pembayaran", href: "payment.html" },
    { label: "FAQ", href: "faq.html" },
    { label: "Kontak", href: "kontak.html" },
    { label: "Tentang", href: "tentang.html" }
  ],

  /* ══════════════════════════════════════════════════════════════
   * 🌐 EKOSISTEM WARHEAD SHOP (OFFICIAL ECOSYSTEM)
   * 31 Platform: 20 Website Resmi + 11 Bot Telegram
   * Format 4 data utama:
   * 1. gambar / image       : URL Gambar atau icon
   * 2. judul / title        : Nama website atau bot
   * 3. deskripsi / description : Keterangan fungsi layanan
   * 4. link / url           : Link URL tujuan
   * ══════════════════════════════════════════════════════════════ */
  ecosystem: (typeof WARHEAD_ECOSYSTEM !== 'undefined' ? WARHEAD_ECOSYSTEM : [
    /* ─── 🌐 8 WEBSITE WARHEAD SHOP ─── */
    {
      gambar: "assets/img/eco/web-utama.png",
      image: "assets/img/eco/web-utama.png",
      judul: "Website Utama",
      title: "Website Utama",
      deskripsi: "Portal resmi central WARHEAD SHOP — Akses langsung seluruh produk digital, hosting, dan ekosistem WARHEAD SHOP.",
      description: "Portal resmi sentral WARHEAD SHOP — Akses langsung seluruh produk digital, hosting, dan ekosistem.",
      link: "https://warhead1.shop",
      url: "https://warhead1.shop",
      kategori: "website",
      category: "website",
      badge: "WEBSITE UTAMA"
    },
    {
      gambar: "assets/img/eco/web-reaction.png",
      image: "assets/img/eco/web-reaction.png",
      judul: "Website Reaction",
      title: "Website Reaction",
      deskripsi: "Auto reaction WhatsApp channel dengan sistem otomatis untuk membantu meningkatkan interaksi dan engagement pada setiap postingan.",
      description: "Auto reaction WhatsApp channel & bot otomatis — Tingkatkan interaksi dan engagement postingan.",
      link: "https://reaction.warhead1.shop",
      url: "https://reaction.warhead1.shop",
      kategori: "website",
      category: "website",
      badge: "AUTO REACTION"
    },
    {
      gambar: "assets/img/eco/web-cdn.png",
      image: "assets/img/eco/web-cdn.png",
      judul: "Website CDN Uploader",
      title: "Website CDN Uploader",
      deskripsi: "Fast upload & instant direct link 24/7 — Upload video, gambar, dokumen, atau file apa pun jadi URL.",
      description: "Fast upload & instant direct link 24/7 — Upload video, gambar, dokumen, atau file apa pun jadi URL.",
      link: "https://cdn.warhead1.shop",
      url: "https://cdn.warhead1.shop",
      kategori: "website",
      category: "website",
      badge: "WARHEAD CDN UPLOADER"
    },
    {
      gambar: "assets/img/eco/web-swhd.png",
      image: "assets/img/eco/web-swhd.png",
      judul: "Website SWHD",
      title: "Website SWHD",
      deskripsi: "Status WhatsApp HD tanpa buram — Upload dan konversi video status WA jernih kualitas ultra HD, ekosistem yang menghadirkan Media Downloader, HD photo & Remove Background, Warhead Spotify, Warhead Arcade, dan berbagai tools praktis lainnya.",
      description: "Status WhatsApp HD tanpa buram — Upload dan konversi video status WA jernih kualitas ultra HD, ekosistem yang menghadirkan Media Downloader, HD photo & Remove Background, Warhead Spotify, Warhead Arcade, dan berbagai tools praktis lainnya.",
      link: "https://swhd.warhead1.shop",
      url: "https://swhd.warhead1.shop",
      kategori: "website",
      category: "website",
      badge: "WARHEAD SWHD & Media Tools"
    },
    {
      gambar: "assets/img/eco/web-tourl.png",
      image: "assets/img/eco/web-tourl.png",
      judul: "Website TOURL",
      title: "Website TOURL",
      deskripsi: "Direct image & file uploader instan — Upload file dan ubah menjadi link URL permanen tanpa batas.",
      description: "Direct image & file uploader instan — Upload file dan ubah menjadi link URL permanen tanpa batas.",
      link: "https://tourl.warhead1.shop",
      url: "https://tourl.warhead1.shop",
      kategori: "website",
      category: "website",
      badge: "IMAGE HOSTING"
    },
    {
      gambar: "assets/img/eco/web-prem.png",
      image: "assets/img/eco/web-prem.png",
      judul: "Website Prem",
      title: "Website Prem",
      deskripsi: "Layanan akun premium & Alight Motion 24 jam nonstop — Aktivasi instan, aman, dan bergaransi.",
      description: "Layanan akun premium & Alight Motion 24 jam nonstop — Aktivasi instan, aman, dan bergaransi.",
      link: "https://prem.warhead1.shop",
      url: "https://prem.warhead1.shop",
      kategori: "website",
      category: "website",
      badge: "AM AUTO PREMIUM"
    },
    {
      gambar: "assets/img/eco/web-panel.png",
      image: "assets/img/eco/web-panel.png",
      judul: "Website Panel",
      title: "Website Panel",
      deskripsi: "Pterodactyl hosting panel high performance R26 AMD EPYC Milan 7543 • SSD 345GB • Anti DDoS • SSH Root • Ubuntu — Stabil, anti lag, uptime 99,9% dan siap pakai 24/7.",
      description: "Pterodactyl hosting panel high performance R26 AMD EPYC Milan 7543 • SSD 345GB • Anti DDoS • SSH Root • Ubuntu — Stabil, anti lag, uptime 99,9% dan siap pakai 24/7.",
      link: "https://panel.warhead1.shop",
      url: "https://panel.warhead1.shop",
      kategori: "website",
      category: "website",
      badge: "PANEL HOSTING"
    },

    {
      gambar: "assets/img/eco/web-info.png",
      image: "assets/img/eco/web-info.png",
      judul: "Info Lengkap Lynk ID",
      title: "Info Lengkap Lynk ID",
      deskripsi: "Halaman Lynk resmi WARHEAD SHOP untuk mengakses tautan dan informasi layanan dalam satu tempat.",
      description: "Halaman Lynk resmi WARHEAD SHOP untuk mengakses tautan dan informasi layanan dalam satu tempat.",
      link: "https://lynk.id/warhead_store1",
      url: "https://lynk.id/warhead_store1",
      kategori: "website",
      category: "website",
      badge: "LYNK.ID"
    },


    /* ─── 🤖 11 BOT TELEGRAM WARHEAD SHOP ─── */
    {
      gambar: "assets/img/eco/bot-apkprem.png",
      image: "assets/img/eco/bot-apkprem.png",
      judul: "Bot Telegram Aplikasi Premium",
      title: "Bot Telegram Aplikasi Premium",
      deskripsi: "Katalog & order APK premium 24/7 otomatis — Netflix, Spotify, Canva, YouTube, Disney+, dan berbagai aplikasi lainnya.",
      description: "Katalog & order APK premium 24/7 otomatis — Netflix, Spotify, Canva, YouTube, Disney+, dan berbagai aplikasi lainnya.",
      link: "https://t.me/apkpremwarhead_bot",
      url: "https://t.me/apkpremwarhead_bot",
      kategori: "telegram",
      category: "telegram",
      badge: "APK PREM"
    },
{
      gambar: "assets/img/eco/bot-react.png",
      image: "assets/img/eco/bot-react.png",
      judul: "Bot Telegram Reaction Whatsapp",
      title: "Bot Telegram Reaction Whatsapp",
      deskripsi: "Platform layanan WhatsApp Reaction profesional dari WARHEAD SHOP yang dirancang untuk membantu meningkatkan interaksi dan engagement pada channel whatsapp secara praktis, cepat, dan efisien.",
      description: "Platform layanan WhatsApp Reaction profesional dari WARHEAD SHOP yang dirancang untuk membantu meningkatkan interaksi dan engagement pada channel whatsapp secara praktis, cepat, dan efisien.",
      link: "https://t.me/ReactWarhead_Bot",
      url: "https://t.me/ReactWarhead_Bot",
      kategori: "telegram",
      category: "telegram",
      badge: "WHATSAPP REACTION"
    },
{
      gambar: "assets/img/eco/bot-autoorder.png",
      image: "assets/img/eco/bot-autoorder.png",
      judul: "Bot Telegram Notification Web Warhead1.Shop",
      title: "Bot Telegram Notification Web Warhead1.Shop",
      deskripsi: "Bot resmi untuk menerima notifikasi otomatis dari platform Website Utama WARHEAD SHOP. Bot ini berfungsi sebagai media pemberitahuan aktivitas dan informasi penting terkait layanan website WARHEAD SHOP secara real-time.",
      description: "Bot resmi untuk menerima notifikasi otomatis dari platform Website Utama WARHEAD SHOP. Bot ini berfungsi sebagai media pemberitahuan aktivitas dan informasi penting terkait layanan website WARHEAD SHOP secara real-time.",
      link: "https://t.me/warhead1shop_bot",
      url: "https://t.me/warhead1shop_bot",
      kategori: "telegram",
      category: "telegram",
      badge: "WEB NOTIFICATION"
    },
    {
      gambar: "assets/img/eco/bot-smm.png",
      image: "assets/img/eco/bot-smm.png",
      judul: "Bot Telegram Top SMM & Nokos",
      title: "Bot Telegram Top SMM & Nokos",
      deskripsi: "Layanan auto top-up SMM followers, likes, views medsos & penyedia nomor virtual OTP all country.",
      description: "Layanan auto top-up SMM followers, likes, views medsos & penyedia nomor virtual OTP all country.",
      link: "https://t.me/warheadSMM_bot",
      url: "https://t.me/warheadSMM_bot",
      kategori: "telegram",
      category: "telegram",
      badge: "SMM Suntik Sosmed & NOKOS"
    },
    {
      gambar: "assets/img/eco/bot-react.png",
      image: "assets/img/eco/bot-react.png",
      judul: "Bot Telegram Boost & Reaction Channel Telegram",
      title: "Bot Telegram Boost & Reaction Channel Telegram",
      deskripsi: "Boost channel & reaction Telegram otomatis 1, 7, 14, 30 hari — Cepat, aman, dan proses instan.",
      description: "Boost channel & reaction Telegram otomatis 1, 7, 14, 30 hari — Cepat, aman, dan proses instan.",
      link: "https://t.me/WarheadReactTele_bot",
      url: "https://t.me/WarheadReactTele_bot",
      kategori: "telegram",
      category: "telegram",
      badge: "BOOST & REACT TELEGRAM"
    },
    {
      gambar: "assets/img/eco/bot-qris.png",
      image: "assets/img/eco/bot-qris.png",
      judul: "Bot Telegram QRIS Pembayaran Auto",
      title: "Bot Telegram QRIS Pembayaran Auto",
      deskripsi: "Payment gateway QRIS otomatis all bank & e-wallet — Auto check real-time tanpa konfirmasi owner.",
      description: "Payment gateway QRIS otomatis all bank & e-wallet — Auto check real-time tanpa konfirmasi owner.",
      link: "https://t.me/qriswarheadstore_bot",
      url: "https://t.me/qriswarheadstore_bot",
      kategori: "telegram",
      category: "telegram",
      badge: "BOT AUTO QRIS"
    },
    {
      gambar: "assets/img/eco/bot-amfree.png",
      image: "assets/img/eco/bot-amfree.png",
      judul: "Bot Telegram Alight Motion Free",
      title: "Bot Telegram Alight Motion Free",
      deskripsi: "Upgrade Alight Motion Premium 1 tahun gratis — Fitur lengkap tanpa watermark dan tanpa biaya.",
      description: "Upgrade Alight Motion Premium 1 tahun gratis — Fitur lengkap tanpa watermark dan tanpa biaya.",
      link: "https://t.me/Amfreewarhead_bot",
      url: "https://t.me/Amfreewarhead_bot",
      kategori: "telegram",
      category: "telegram",
      badge: "AM FREE 1 TAHUN"
    },
    {
      gambar: "assets/img/eco/bot-amprem.png",
      image: "assets/img/eco/bot-amprem.png",
      judul: "Bot Telegram Alight Motion",
      title: "Bot Telegram Alight Motion",
      deskripsi: "Alight Motion Premium Warhead Store — Unlock all features, performa lebih cepat, ekspor kualitas ultra.",
      description: "Alight Motion Premium Warhead Store — Unlock all features, performa lebih cepat, ekspor kualitas ultra.",
      link: "https://t.me/warheadstoreampremium_bot",
      url: "https://t.me/warheadstoreampremium_bot",
      kategori: "telegram",
      category: "telegram",
      badge: "AM PREMIUM"
    },
    {
      gambar: "assets/img/eco/bot-mdjaga.png",
      image: "assets/img/eco/bot-mdjaga.png",
      judul: "Bot Telegram MD Free Jaga Grub",
      title: "Bot Telegram MD Free Jaga Grub",
      deskripsi: "Bot proteksi 200+ Fitur Jaga Grub Telegram secara gratis & anti-spam — Welcome message, auto mute, filter link & slowmode.",
      description: "Bot proteksi 200+ Fitur Jaga Grub Telegram secara gratis & anti-spam — Welcome message, auto mute, filter link & slowmode.",
      link: "https://t.me/mdfreewarhead_bot",
      url: "https://t.me/mdfreewarhead_bot",
      kategori: "telegram",
      category: "telegram",
      badge: "BOT MD JAGA GRUP"
    },
    {
      gambar: "assets/img/eco/bot-autoorder.png",
      image: "assets/img/eco/bot-autoorder.png",
      judul: "Bot Telegram Auto Order",
      title: "Bot Telegram Auto Order",
      deskripsi: "Sistem pemesanan & checkout otomatis 24 jam — Pilih produk, bayar via QRIS, dan produk langsung terkirim.",
      description: "Sistem pemesanan & checkout otomatis 24 jam — Pilih produk, bayar via QRIS, dan produk langsung terkirim.",
      link: "https://t.me/AutoOrderWarhead_bot",
      url: "https://t.me/AutoOrderWarhead_bot",
      kategori: "telegram",
      category: "telegram",
      badge: "AUTO ORDER"
    },
    {
      gambar: "assets/img/eco/bot-limit1.png",
      image: "assets/img/eco/bot-limit1.png",
      judul: "Bot Telegram Limit",
      title: "Bot Telegram Limit",
      deskripsi: "Bot Limit untuk membantu chat 2 arah saat akun kamu kena limit / kenon — chat langsung dengan owner Warhead Shop 24/7 dan Support berbagai media.",
      description: "Bot Limit untuk membantu chat 2 arah saat akun kamu kena limit / kenon — chat langsung dengan owner Warhead Shop 24/7 dan Support berbagai media.",
      link: "https://t.me/limitwarhead_bot",
      url: "https://t.me/limitwarhead_bot",
      kategori: "telegram",
      category: "telegram",
      badge: "BOT LIMIT V1"
    }]),

  catalogCategories: [
    { id: "akun-premium", name: "Akun Premium", icon: "crown", accent: "#fbbf24" },
    { id: "editing", name: "Editing", icon: "palette", accent: "#e879f9" },
    { id: "bot-wa", name: "Bot WhatsApp", icon: "bot", accent: "#22d3ee" },
    { id: "web-hosting", name: "Web & Hosting", icon: "globe", accent: "#818cf8" },
    { id: "game", name: "Game", icon: "gamepad", accent: "#f87171" },
    { id: "jasa", name: "Jasa", icon: "wrench", accent: "#34d399" },
    { id: "payment-store", name: "Payment & Store", icon: "credit-card", accent: "#f472b6" }
  ],

  catalog: []
};

// Expose secara global ke window
if (typeof window !== "undefined") {
  window.YNA_SETTINGS = YNA_SETTINGS;
  window.setting = YNA_SETTINGS;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = YNA_SETTINGS;
}
