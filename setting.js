/**
 * ══════════════════════════════════════════════════════════════════════
 * 🌐 WARHEAD STORE — PENGATURAN EKOSISTEM DIGITAL (setting.js)
 * ══════════════════════════════════════════════════════════════════════
 * Panduan Edit:
 * Anda bisa mengubah atau menambah item ekosistem langsung di file ini.
 * Cukup isi 4 data utama untuk setiap item:
 * 
 *   1. gambar    : URL atau path file logo (contoh: "assets/img/eco/web-utama.png")
 *   2. judul     : Nama Website atau Bot Telegram
 *   3. deskripsi : Keterangan singkat layanan / fitur
 *   4. link      : Link URL tujuan (otomatis terdeteksi Website atau Telegram)
 * 
 * 💡 Kategori ('website' atau 'telegram') terdeteksi otomatis dari link (t.me).
 * Perubahan di file ini otomatis LIVE di website tanpa perlu restart bot!
 * ══════════════════════════════════════════════════════════════════════
 */

const WARHEAD_ECOSYSTEM = [
  /* ══════════════ 🌐 WEBSITE WARHEAD SHOP (20 WEBSITE RESMI) ══════════════ */
  {
    gambar: "assets/img/eco/web-utama.png",
    judul: "Website Utama",
    deskripsi: "Portal resmi central WARHEAD SHOP — Akses langsung seluruh produk digital, hosting, dan ekosistem WARHEAD SHOP.",
    link: "https://warhead1.shop",
    badge: "WEBSITE UTAMA"
  },
  {
    gambar: "assets/img/warhead-pay-logo.png",
    judul: "Payment Gateway Warhead Pay",
    deskripsi: "WARHEAD PAY merupakan platform infrastruktur pembayaran digital yang dirancang untuk memenuhi kebutuhan transaksi bisnis online, merchant, developer, serta pengelola layanan berbasis website. Dilengkapi dengan sistem keamanan berlapis melalui Multi-Factor Authentication (MFA), pengelolaan saldo dengan pencatatan transaksi yang terstruktur, serta fitur notifikasi Telegram yang lengkap untuk memantau aktivitas pembayaran dan penarikan secara real-time. WARHEAD PAY juga menghadirkan fitur Withdraw Instan dan Withdraw Manual dengan sistem pengelolaan transaksi yang terintegrasi. Dengan fokus pada perlindungan saldo, keamanan akun, transparansi transaksi, dan keandalan sistem, WARHEAD PAY menjadi solusi pembayaran digital untuk mendukung operasional bisnis yang lebih aman, praktis, dan efisien.",
    link: "https://pay.warhead1.shop",
    badge: "PAYMENT GATEWAY",
    displayDomain: "pay.warhead1.shop"
  },
  {
    gambar: "assets/img/eco/web-market-warhead.jpg",
    judul: "Market WARHEAD SHOP",
    deskripsi: "Market WARHEAD SHOP adalah platform marketplace digital yang menyediakan berbagai kebutuhan produk digital dalam satu tempat dengan sistem pemesanan dan transaksi otomatis. Nikmati berbagai layanan, mulai dari Top Up All Game, PPOB, layanan sosial media, aplikasi premium, produk digital, dan berbagai layanan digital lainnya.",
    link: "https://market.warhead1.shop",
    badge: "MARKETPLACE DIGITAL",
    displayDomain: "market.warhead1.shop"
  },
  {
        gambar: "assets/img/warhead-wolf-emblem-2026.png",
    judul: "Digital Warhead Shop",
    deskripsi: "Platform digital resmi WARHEAD SHOP yang menyediakan berbagai produk dan layanan digital dalam satu tempat. Nikmati kemudahan mengakses layanan, informasi produk, serta berbagai kebutuhan digital dengan sistem modern, praktis, dan mudah digunakan.",
    link: "https://digital.warhead1.shop",
    badge: "DIGITAL PLATFORM",
    displayDomain: "digital.warhead1.shop"
  },
  {
    gambar: "assets/img/eco/web-market-warhead.jpg",
    judul: "Warhead Shop Nokos",
    deskripsi: "Dapatkan nomor virtual dari berbagai negara dengan 4 pilihan server yang siap memenuhi kebutuhan verifikasi OTP untuk berbagai platform. Nikmati proses pemesanan otomatis, pilihan negara yang beragam, transaksi praktis, serta sistem yang mudah digunakan kapan saja. Semua kebutuhan NOKOS kini lebih mudah, cepat, dan efisien hanya di Warhead Shop!",
    link: "https://nokos.warhead1.shop",
    badge: "NOKOS • 4 SERVER",
    displayDomain: "nokos.warhead1.shop"
  },
  {
    gambar: "assets/img/logo-utama.png",
    judul: "Top Up All Game Manual - Warhead Store",
    deskripsi: "WARHEAD STORE menyediakan layanan top up berbagai game dengan harga terjangkau, proses cepat, dan transaksi aman. Temukan kebutuhan gaming kamu dengan mudah dalam satu tempat!",
    link: "https://docs.google.com/spreadsheets/d/1v1NpGVqgKHF-YGL8qX764kKkwtgK05uJIDJQu0hne8g/edit?usp=drivesdk",
    displayDomain: "Top Up All Game Manual",
    badge: "TOP UP ALL GAME",
    actions: [
      {
        label: "Top Up All Game Manual",
        url: "https://docs.google.com/spreadsheets/d/1v1NpGVqgKHF-YGL8qX764kKkwtgK05uJIDJQu0hne8g/edit?usp=drivesdk",
        style: "background:linear-gradient(135deg,#0891b2,#22d3ee);border-color:#22d3ee;box-shadow:0 4px 14px rgba(34,211,238,0.3);"
      },
      {
        label: "Chat Admin untuk Order — WhatsApp 1",
        url: "https://wa.me/6285156766859?text=Halo%20Admin%20WARHEAD%20STORE%2C%20saya%20ingin%20order%20top%20up%20game.",
        style: "background:linear-gradient(135deg,#16a34a,#22c55e);border-color:#22c55e;box-shadow:0 4px 14px rgba(34,197,94,0.25);"
      },
      {
        label: "Chat Admin untuk Order — WhatsApp 2",
        url: "https://wa.me/821096766221?text=Halo%20Admin%20WARHEAD%20STORE%2C%20saya%20ingin%20order%20top%20up%20game.",
        style: "background:linear-gradient(135deg,#15803d,#16a34a);border-color:#22c55e;box-shadow:0 4px 14px rgba(34,197,94,0.25);"
      }
    ]
  },
  {
    gambar: "assets/img/eco/web-reaction.png",
    judul: "Website Reaction",
    deskripsi: "Auto reaction WhatsApp channel dengan sistem otomatis untuk membantu meningkatkan interaksi dan engagement pada setiap postingan.",
    link: "https://reaction.warhead1.shop",
    badge: "AUTO REACTION"
  },
  {
        gambar: "assets/img/warhead-wolf-emblem-2026.png",
    judul: "Rest Api V1 Warhead Shop",
    deskripsi: "Rest api generasi pertama WARHEAD SHOP yang menyediakan layanan integrasi data dan komunikasi antar sistem. Dirancang untuk mendukung otomatisasi, pemrosesan permintaan, serta konektivitas berbagai aplikasi dan layanan digital.",
    link: "https://api-v1.warhead1.shop",
    badge: "REST API V1",
    displayDomain: "api-v1.warhead1.shop"
  },
  {
        gambar: "assets/img/warhead-wolf-emblem-2026.png",
    judul: "Rest Api V2 Warhead Shop",
    deskripsi: "Rest api generasi kedua WARHEAD SHOP dengan arsitektur sistem yang lebih modern dan terstruktur. Berfungsi sebagai pusat integrasi layanan digital untuk mendukung komunikasi aplikasi, pengelolaan data, dan proses otomatisasi secara efisien dan fleksibel.",
    link: "https://api-v2.warhead1.shop",
    badge: "REST API V2",
    displayDomain: "api-v2.warhead1.shop"
  },
  {
    gambar: "assets/img/eco/web-cdn.png",
    judul: "Website CDN Uploader",
    deskripsi: "Fast upload & instant direct link 24/7 — Upload video, gambar, dokumen, atau file apa pun jadi URL.",
    link: "https://cdn.warhead1.shop",
    badge: "WARHEAD CDN Uploader"
  },
  {
    gambar: "assets/img/eco/web-swhd.png",
    judul: "Website SWHD",
    deskripsi: "Status WhatsApp HD tanpa buram — Upload dan konversi video status WA jernih kualitas ultra HD, ekosistem yang menghadirkan Media Downloader, HD photo & Remove Background, Warhead Spotify, Warhead Arcade, dan berbagai tools praktis lainnya.",
    link: "https://swhd.warhead1.shop",
    badge: "WARHEAD SWHD & Media Tools"
  },
  {
    gambar: "assets/img/eco/web-tourl.png",
    judul: "Website TOURL",
    deskripsi: "Direct image & file uploader instan — Upload file dan ubah menjadi link URL permanen tanpa batas.",
    link: "https://tourl.warhead1.shop",
    badge: "IMAGE HOSTING"
  },
  {
    gambar: "assets/img/eco/web-prem.png",
    judul: "Website Prem",
    deskripsi: "Layanan akun premium & Alight Motion 24 jam nonstop — Aktivasi instan, aman, dan bergaransi.",
    link: "https://prem.warhead1.shop",
    badge: "AM AUTO PREMIUM"
  },
  {
    gambar: "assets/img/eco/web-panel.png",
    judul: "Website Panel",
    deskripsi: "Pterodactyl hosting panel high performance R26 AMD EPYC Milan 7543 • SSD 345GB • Anti DDoS • SSH Root • Ubuntu — Stabil, anti lag, uptime 99,9% dan siap pakai 24/7.",
    link: "https://panel.warhead1.shop",
    badge: "PANEL HOSTING"
  },
  {
        gambar: "assets/img/warhead-wolf-emblem-2026.png",
    judul: "Database Bot WhatsApp V1",
    deskripsi: "Database utama WARHEAD SHOP yang berfungsi sebagai pusat penyimpanan dan pengelolaan data operasional bot WhatsApp 1.",
    link: "https://database-v1.warhead1.shop",
    badge: "DATABASE BOT V1",
    displayDomain: "database-v1.warhead1.shop"
  },
  {
        gambar: "assets/img/warhead-wolf-emblem-2026.png",
    judul: "Database Bot WhatsApp V2",
    deskripsi: "Database kedua WARHEAD SHOP yang dirancang untuk membantu menjaga ketersediaan dan kontinuitas data operasional bot WhatsApp 2.",
    link: "https://database-v2.warhead1.shop",
    badge: "DATABASE BOT V2",
    displayDomain: "database-v2.warhead1.shop"
  },
  {
    gambar: "assets/img/eco/web-info.png",
    judul: "Tools Warhead Shop",
    deskripsi: "WARHEAD SHOP Tools merupakan platform penyedia berbagai tools digital dalam satu website yang dirancang untuk mempermudah aktivitas online Anda.",
    link: "https://tools.warhead1.shop",
    badge: "DIGITAL TOOLS",
    displayDomain: "tools.warhead1.shop"
  },
  {
    gambar: "assets/img/eco/web-panel.png",
    judul: "Website Music Warhead",
    deskripsi: "Warhead Music hadir sebagai platform musik gratis untuk menemani setiap momen Anda, nikmati lagu favorit kapan saja dengan mudah, praktis, dan tanpa biaya langganan!",
    link: "https://music.warhead1.shop",
    badge: "MUSIC GRATIS",
    displayDomain: "music.warhead1.shop"
  },
  {
    gambar: "assets/img/eco/web-panel.png",
    judul: "Website Movies Warhead",
    deskripsi: "Warhead Movie hadir sebagai platform hiburan untuk menemani waktu luang Anda dengan berbagai pilihan film menarik yang dapat dinikmati secara praktis, mudah, dan gratis!",
    link: "https://movie.warhead1.shop",
    badge: "MOVIES GRATIS",
    displayDomain: "movie.warhead1.shop"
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


  /* ══════════════ 🤖 BOT TELEGRAM WARHEAD SHOP (14 PLATFORM) ══════════════ */
  {
    gambar: "assets/img/eco/bot-apkprem.png",
    judul: "Bot Telegram Aplikasi Premium",
    deskripsi: "Katalog & order APK premium 24/7 otomatis — Netflix, Spotify, Canva, YouTube, Disney+, dan berbagai aplikasi lainnya.",
    link: "https://t.me/apkpremwarhead_bot",
    badge: "APK PREM"
  },
{
    gambar: "assets/img/eco/bot-react.png",
    judul: "Bot Telegram Reaction Whatsapp",
    deskripsi: "Platform layanan WhatsApp Reaction profesional dari WARHEAD SHOP yang dirancang untuk membantu meningkatkan interaksi dan engagement pada channel whatsapp secara praktis, cepat, dan efisien.",
    link: "https://t.me/ReactWarhead_Bot",
    badge: "WHATSAPP REACTION"
  },
{
    gambar: "assets/img/eco/bot-autoorder.png",
    judul: "Bot Telegram Notification Web Warhead1.Shop",
    deskripsi: "Bot resmi untuk menerima notifikasi otomatis dari platform Website Utama WARHEAD SHOP. Bot ini berfungsi sebagai media pemberitahuan aktivitas dan informasi penting terkait layanan website WARHEAD SHOP secara real-time.",
    link: "https://t.me/warhead1shop_bot",
    badge: "WEB NOTIFICATION"
  },
  {
    gambar: "assets/img/eco/bot-smm.png",
    judul: "Bot Telegram Top SMM & Nokos",
    deskripsi: "Layanan auto top-up SMM followers, likes, views medsos & penyedia nomor virtual OTP all country.",
    link: "https://t.me/warheadSMM_bot",
    badge: "SMM Suntik Sosmed & NOKOS"
  },
  {
    gambar: "assets/img/eco/bot-react.png",
    judul: "Bot Telegram Boost & Reaction Channel Telegram",
    deskripsi: "Boost channel & reaction channel telegram secara otomatis 1, 7, 14, 30 hari — Cepat, aman, dan proses instan.",
    link: "https://t.me/WarheadReactTele_bot",
    badge: "BOOST & REACT TELEGRAM"
  },
  {
    gambar: "assets/img/eco/bot-qris.png",
    judul: "Bot Telegram QRIS Pembayaran Auto",
    deskripsi: "Payment gateway QRIS otomatis all bank & e-wallet — Auto check real-time tanpa konfirmasi manual.",
    link: "https://t.me/qriswarheadstore_bot",
    badge: "BOT AUTO QRIS"
  },
  {
    gambar: "assets/img/eco/bot-amfree.png",
    judul: "Bot Telegram Alight Motion Free",
    deskripsi: "Upgrade Alight Motion Premium 1 tahun gratis — Fitur lengkap tanpa watermark dan tanpa biaya.",
    link: "https://t.me/Amfreewarhead_bot",
    badge: "AM FREE 1 TAHUN"
  },
  {
    gambar: "assets/img/eco/bot-amprem.png",
    judul: "Bot Telegram Alight Motion",
    deskripsi: "Alight Motion Premium Warhead Store — Unlock all features, performa lebih cepat, ekspor kualitas ultra.",
    link: "https://t.me/warheadstoreampremium_bot",
    badge: "AM PREMIUM"
  },
  {
    gambar: "assets/img/eco/bot-mdjaga.png",
    judul: "Bot Telegram MD Free Jaga Grub",
    deskripsi: "Bot proteksi 200+ Fitur Jaga Grub Telegram secara gratis & anti-spam — Welcome message, auto mute, filter link & slowmode.",
    link: "https://t.me/mdfreewarhead_bot",
    badge: "BOT MD JAGA GRUP"
  },
  {
    gambar: "assets/img/eco/bot-autoorder.png",
    judul: "Bot Telegram Auto Order",
    deskripsi: "Sistem pemesanan & checkout otomatis 24 jam — Pilih produk, bayar via QRIS, dan produk langsung terkirim.",
    link: "https://t.me/AutoOrderWarhead_bot",
    badge: "AUTO ORDER"
  },
  {
    gambar: "assets/img/eco/bot-limit1.png",
    judul: "Bot Telegram Limit",
    deskripsi: "Bot Limit untuk membantu chat 2 arah saat akun kamu kena limit / kenon — chat langsung dengan owner Warhead Shop 24/7 dan Support berbagai media.",
    link: "https://t.me/limitwarhead_bot",
    badge: "BOT LIMIT V1"
  }];

// Sinkronisasi otomatis ke Global Window & Module
if (typeof window !== 'undefined') {
  window.WARHEAD_ECOSYSTEM = WARHEAD_ECOSYSTEM;
  window.setting = window.setting || {};
  window.setting.ecosystem = WARHEAD_ECOSYSTEM;
  if (window.YNA_SETTINGS) {
    window.YNA_SETTINGS.ecosystem = WARHEAD_ECOSYSTEM;
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = WARHEAD_ECOSYSTEM;
}
