interface Book {
    id: number;
    judul: string;
    kategori: string;
    harga: number;
    stok: number;
  }
  
  let books: Book[] = [
    { id: 1, judul: "TS Dasar", kategori: "Pemrograman", harga: 150000, stok: 10 },
    { id: 2, judul: "NestJS Lanjutan", kategori: "Web", harga: 200000, stok: 5 },
    { id: 3, judul: "Data Structures", kategori: "Ilmu Komputer", harga: 180000, stok: 8 },
    { id: 4, judul: "React Mastery", kategori: "Web", harga: 220000, stok: 7 },
    { id: 5, judul: "Python untuk Data", kategori: "Data Science", harga: 250000, stok: 6 },
  ];
  
  // 1. Filter berdasarkan kategori
  function byCategory(category: string): Book[] {
    return books.filter((book) => book.kategori === category);
  }
  console.log("\n=== Buku kategori Web ===");
  console.log(byCategory("Web"));// tinggal ganti bagian ini aja mw cari apa
  
  // 2. Total nilai gudang (stok * harga)
  let totalNilaiGudang = books.map((book) => ({
    judul: book.judul,
    total: book.stok * book.harga,
  }));
  console.log("\n=== Total nilai gudang ===");
  console.log(totalNilaiGudang);
  
 
  // 3. Tambahkan stok untuk penjualan terbesar

  // Menggunakan sort() untuk menemukan buku dengan stok terbesar
  const sortedBooks = [...books].sort((a, b) => b.stok - a.stok);
  const bestSeller = sortedBooks[0];
  // Menggunakan find()
  if (bestSeller) {
    bestSeller.stok += 10;
    console.log("\n=== Stok buku dengan penjualan terbesar berhasil ditambahkan ===");
    console.log(bestSeller);
  } else {
    console.log("Tidak ada buku yang ditemukan.")
  }

  // 4. Format ringkas
  let formatRingkas = books.map(
    (book) => `${book.judul} — Rp${book.harga} (Stok: ${book.stok})`
  );
  console.log("\n=== Format ringkas ===");
  console.log(formatRingkas);
  
  // 5. Semua judul buku
  console.log("\n=== Semua Judul Buku ===");
  books.forEach((book) => console.log(book.judul));
  