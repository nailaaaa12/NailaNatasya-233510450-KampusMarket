# KampusMarket

Aplikasi marketplace jual-beli barang bekas mahasiswa — UAS Praktikum Pemrograman Mobile (React Native & Expo).

## Cara menjalankan

1. Extract folder ini ke lokasi manapun di komputermu.
2. Buka folder ini di VSCode.
3. Buka terminal di VSCode, lalu install dependency:
   ```bash
   npm install
   ```
4. Jalankan project:
   ```bash
   npx expo start
   ```
5. Scan QR code dengan aplikasi **Expo Go** di HP, atau tekan `a` untuk Android emulator / `i` untuk iOS simulator.

## Login

Gunakan akun uji dari DummyJSON, contoh:
- Username: `emilys`
- Password: `emilyspass`

Daftar akun uji lainnya bisa dilihat di https://dummyjson.com/users

## Struktur folder

```
KampusMarket/
├── App.js
└── src/
    ├── api/productApi.js         # fetch produk, kategori, login
    ├── components/                # AppButton, InputField, ProductCard
    ├── context/AuthContext.js     # state login global
    ├── navigation/                # AuthStack, HomeStack, MainTabs, RootNavigator
    └── screens/                   # Login, Register, Home, ProductDetail, Wishlist, Profile
```

## Fitur sesuai ketentuan UAS

- **Layout (Flexbox):** 3 halaman utama (Login, Katalog, Detail Produk), responsif di berbagai ukuran layar.
- **Komponen reusable:** AppButton, InputField, ProductCard.
- **Lists:** FlatList untuk daftar produk & kategori.
- **State & Hooks:** pencarian dan filter kategori real-time menggunakan useState/useMemo.
- **Form:** validasi nama, format email, panjang password di halaman Daftar Akun.
- **Navigasi:** bottom tab (Home, Wishlist, Profil), wajib login dulu sebelum masuk menu utama.
- **API:** data produk dari DummyJSON dengan status loading/berhasil/gagal.
