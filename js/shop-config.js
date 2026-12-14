/* ══════════════════════════════════════════════════
   shop-config.js — Laughtale SMP Store
   ✏ Edit file ini untuk mengubah data toko.
   ⚠ Jangan taruh logika di sini. Logika ada di shop.js.
══════════════════════════════════════════════════ */

window.SHOP_CONFIG = {
    title: "Laughtale Store",
    subtitle: "Customize your Minecraft appearance",

    categories: ["All", "Name Style", "Title", "Bundle", "Currency"],

    /* ─────────────────────────────────────────
     STRUKTUR ITEM:
     {
       id            : number   — wajib, harus unik, cocok dengan SVG_MAP di shop.js
       name          : string   — nama produk
       category      : string   — harus ada di daftar categories di atas
       description   : string   — deskripsi singkat (1 baris di card)
       price         : number   — harga dalam rupiah (0 = GRATIS)
       originalPrice : number?  — harga coret jika ada diskon
       stock         : string?  — isi 'Habis' untuk nonaktifkan tombol beli
       badge         : string?  — teks badge kecil di pojok card (contoh: 'NEW', 'SALE')
       badgeColor    : string?  — 'gold' | 'green' | 'diamond' | 'red' | ''
       features      : string[] — list fitur (opsional, muncul di card)
       needsUsername : boolean? — true = form username Minecraft muncul di modal
       canBuyMultiple: boolean? — true = input qty muncul di modal
       maxQuantity   : number?  — batas maksimal qty (default 99)
       requiresDesign: boolean? — true = tampilkan notice "siapkan desain dulu"
     }
  ───────────────────────────────────────── */

    items: [
        {
            id: 1,
            name: "Name Style (Chat)",
            category: "Name Style",
            description: "Colorful animated name in server chat.",
            price: 15000,
            badge: "POPULAR",
            badgeColor: "green",
            features: ["Animated name colors", "Visible in all chat"],
            needsUsername: true,
        },
        {
            id: 2,
            name: "Name Style (Player)",
            category: "Name Style",
            description: "Nametag above your character's head.",
            price: 15000,
            features: ["Animated colored nametag", "Visible to all players"],
            needsUsername: true,
        },
        {
            id: 3,
            name: "Name Style (Custom)",
            category: "Name Style",
            description: "Fully custom nametag design.",
            price: 25000,
            badge: "CUSTOM",
            badgeColor: "diamond",
            features: ["Custom design from scratch", "1:1 file from you"],
            needsUsername: true,
            requiresDesign: true,
        },
        {
            id: 4,
            name: "Title (Chat)",
            category: "Title",
            description: "Title/clan badge in front of your chat name.",
            price: 15000,
            needsUsername: true,
        },
        {
            id: 5,
            name: "Title (Player)",
            category: "Title",
            description: "Floating title badge above your character.",
            price: 15000,
            needsUsername: true,
        },
        {
            id: 6,
            name: "Title (Custom)",
            category: "Title",
            description: "Fully custom title design.",
            price: 25000,
            badge: "CUSTOM",
            badgeColor: "diamond",
            needsUsername: true,
            requiresDesign: true,
        },
        {
            id: 7,
            name: "Complete Bundle",
            category: "Bundle",
            description: "Custom Name Style + Title, save Rp15,000.",
            price: 35000,
            originalPrice: 50000,
            badge: "SAVE",
            badgeColor: "gold",
            features: ["Custom Name Style", "Custom Title", "Save Rp15,000"],
            needsUsername: true,
            requiresDesign: true,
        },
        {
            id: 8,
            name: "Gem Coins",
            category: "Currency",
            description: "Premium currency for in-game Gacha & Cosmetics.",
            price: 600,
            canBuyMultiple: true,
            maxQuantity: 500,
            needsUsername: true,
            badge: "PREMIUM",
            badgeColor: "diamond",
            features: ["Particle & Equipment Gacha", "Buy KillFX & Cosmetics", "Rp600 per Gem"],
        },
    ],
};
