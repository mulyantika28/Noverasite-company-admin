function bukaMenu(namaMenu) {
  const daftarHalaman = {
    "Data Tim": "halamanTim",
    "Data Klien": "halamanKlien",
    "Proyek": "halamanProyek",
    "Tugas": "halamanTugas",
    "Keuangan": "halamanKeuangan",
    "Laporan": "halamanLaporan",
    "Katalog Produk": "halamanKatalog"
    "Katalog produk": "halamanKatalog" 
  };

  const semuaHalaman = [
    "halamanTim",
    "halamanKlien",
    "halamanProyek",
    "halamanTugas",
    "halamanKeuangan",
    "halamanLaporan",
    "halamanKatalog"
  ];

  semuaHalaman.forEach(function(id) {
    const halaman = document.getElementById(id);
    if (halaman) {
      halaman.style.display = "none";
    }
  });

  const idTujuan = daftarHalaman[namaMenu];
  const halamanTujuan = document.getElementById(idTujuan);

  if (!halamanTujuan) {
    alert("Halaman " + namaMenu + " belum tersedia.");
    return;
  }

  halamanTujuan.style.display = "block";
  halamanTujuan.scrollIntoView({ behavior: "smooth" });
}
function tambahTim() {
  const nama = document.getElementById("namaTim").value.trim();
  const jabatan = document.getElementById("jabatanTim").value.trim();
  const kontak = document.getElementById("kontakTim").value.trim();

  if (!nama || !jabatan || !kontak) {
    alert("Lengkapi semua data anggota!");
    return;
  }

  const daftar = document.getElementById("daftarTim");
  const anggota = document.createElement("div");
  anggota.className = "card";

  const info = document.createElement("p");
  info.textContent = nama + " - " + jabatan + " - " + kontak;

  const hapus = document.createElement("button");
  hapus.textContent = "Hapus";
  hapus.onclick = function() {
    anggota.remove();
  };

  anggota.appendChild(info);
  anggota.appendChild(hapus);
  daftar.appendChild(anggota);

  document.getElementById("namaTim").value = "";
  document.getElementById("jabatanTim").value = "";
  document.getElementById("kontakTim").value = "";
}

function tambahKlien() {
  const nama = document.getElementById("namaKlien").value.trim();
  const usaha = document.getElementById("usahaKlien").value.trim();
  const kontak = document.getElementById("kontakKlien").value.trim();
  const layanan = document.getElementById("layananKlien").value.trim();

  if (!nama || !usaha || !kontak || !layanan) {
    alert("Lengkapi semua data klien!");
    return;
  }

  const daftar = document.getElementById("daftarKlien");
  const klien = document.createElement("div");
  klien.className = "card";

  const info = document.createElement("p");
  info.textContent = nama + " - " + usaha + " - " + kontak + " - " + layanan;

  const hapus = document.createElement("button");
  hapus.textContent = "Hapus";
  hapus.onclick = function() {
    klien.remove();
  };

  klien.appendChild(info);
  klien.appendChild(hapus);
  daftar.appendChild(klien);

  document.getElementById("namaKlien").value = "";
  document.getElementById("usahaKlien").value = "";
  document.getElementById("kontakKlien").value = "";
  document.getElementById("layananKlien").value = "";
}

function tambahProyek() {
  const nama = document.getElementById("namaProyek").value.trim();
  const klien = document.getElementById("klienProyek").value.trim();
  const deskripsi = document.getElementById("deskripsiProyek").value.trim();
  const status = document.getElementById("statusProyek").value;

  if (!nama || !klien || !deskripsi) {
    alert("Lengkapi semua data proyek!");
    return;
  }

  const daftar = document.getElementById("daftarProyek");
  const proyek = document.createElement("div");
  proyek.className = "card";

  const info = document.createElement("p");
  info.textContent =
    "Proyek: " + nama +
    " | Klien: " + klien +
    " | Deskripsi: " + deskripsi +
    " | Status: " + status;

  const hapus = document.createElement("button");
  hapus.textContent = "Hapus";
  hapus.onclick = function() {
    proyek.remove();
  };

  proyek.appendChild(info);
  proyek.appendChild(hapus);
  daftar.appendChild(proyek);

  document.getElementById("namaProyek").value = "";
  document.getElementById("klienProyek").value = "";
  document.getElementById("deskripsiProyek").value = "";
  document.getElementById("statusProyek").value = "Belum Dimulai";
}
  // ===============================
// MANAJEMEN TUGAS
// ===============================
function tambahTugas() {
  const nama = document.getElementById("namaTugas").value.trim();
  const pj = document.getElementById("penanggungJawab").value.trim();
  const tenggat = document.getElementById("tenggatTugas").value;
  const status = document.getElementById("statusTugas").value;

  if (!nama || !pj || !tenggat) {
    alert("Lengkapi semua data tugas!");
    return;
  }

  const daftar = document.getElementById("daftarTugas");
  const kartu = document.createElement("div");
  kartu.className = "card";

  const info = document.createElement("p");
  info.textContent = nama + " | " + pj + " | " + tenggat + " | " + status;

  const hapus = document.createElement("button");
  hapus.textContent = "Hapus";
  hapus.onclick = function() {
    kartu.remove();
  };

  kartu.appendChild(info);
  kartu.appendChild(hapus);
  daftar.appendChild(kartu);

  document.getElementById("namaTugas").value = "";
  document.getElementById("penanggungJawab").value = "";
  document.getElementById("tenggatTugas").value = "";
}

// ===============================
// KEUANGAN
// ===============================
let transaksiNoverasite = [];

function tambahTransaksi() {
  const tanggal = document.getElementById("tanggalTransaksi").value;
  const keterangan = document.getElementById("keteranganTransaksi").value.trim();
  const jumlah = Number(document.getElementById("jumlahTransaksi").value);
  const jenis = document.getElementById("jenisTransaksi").value;

  if (!tanggal || !keterangan || !Number.isFinite(jumlah) || jumlah <= 0) {
    alert("Lengkapi transaksi dengan benar!");
    return;
  }

  transaksiNoverasite.push({
    tanggal: tanggal,
    keterangan: keterangan,
    jumlah: jumlah,
    jenis: jenis
  });

  tampilkanTransaksi();

  document.getElementById("tanggalTransaksi").value = "";
  document.getElementById("keteranganTransaksi").value = "";
  document.getElementById("jumlahTransaksi").value = "";
}

function tampilkanTransaksi() {
  const daftar = document.getElementById("daftarTransaksi");
  daftar.innerHTML = "";

  transaksiNoverasite.forEach(function(item, index) {
    const kartu = document.createElement("div");
    kartu.className = "card";

    const info = document.createElement("p");
    info.textContent = item.tanggal + " | " + item.keterangan +
      " | " + item.jenis + " | Rp" +
      item.jumlah.toLocaleString("id-ID");

    const hapus = document.createElement("button");
    hapus.textContent = "Hapus";
    hapus.onclick = function() {
      transaksiNoverasite.splice(index, 1);
      tampilkanTransaksi();
    };

    kartu.appendChild(info);
    kartu.appendChild(hapus);
    daftar.appendChild(kartu);
  });

  hitungKeuangan();
}

function hitungKeuangan() {
  let pemasukan = 0;
  let pengeluaran = 0;

  transaksiNoverasite.forEach(function(item) {
    if (item.jenis === "Pemasukan") {
      pemasukan += item.jumlah;
    } else {
      pengeluaran += item.jumlah;
    }
  });

  document.getElementById("totalPemasukan").textContent =
    pemasukan.toLocaleString("id-ID");

  document.getElementById("totalPengeluaran").textContent =
    pengeluaran.toLocaleString("id-ID");

  document.getElementById("saldoKeuangan").textContent =
    (pemasukan - pengeluaran).toLocaleString("id-ID");
}

// ===============================
// LAPORAN
// ===============================
function buatLaporan() {
  const jumlahTim = document.getElementById("daftarTim").children.length;
  const jumlahKlien = document.getElementById("daftarKlien").children.length;
  const jumlahProyek = document.getElementById("daftarProyek").children.length;
  const jumlahTugas = document.getElementById("daftarTugas").children.length;
  const tugasSelesai = Array.from(
    document.getElementById("daftarTugas").children
  ).filter(function(kartu) {
    return kartu.textContent.includes("Selesai");
  }).length;

  let pemasukan = 0;
  let pengeluaran = 0;

  transaksiNoverasite.forEach(function(item) {
    if (item.jenis === "Pemasukan") {
      pemasukan += item.jumlah;
    } else {
      pengeluaran += item.jumlah;
    }
  });

  document.getElementById("isiLaporan").innerHTML = `
    <div class="card">
      <p>Jumlah Anggota Tim: ${jumlahTim}</p>
      <p>Jumlah Klien: ${jumlahKlien}</p>
      <p>Jumlah Proyek: ${jumlahProyek}</p>
      <p>Jumlah Tugas: ${jumlahTugas}</p>
      <p>Tugas Selesai: ${tugasSelesai}</p>
      <p>Total Pemasukan: Rp${pemasukan.toLocaleString("id-ID")}</p>
      <p>Total Pengeluaran: Rp${pengeluaran.toLocaleString("id-ID")}</p>
      <p>Saldo: Rp${(pemasukan - pengeluaran).toLocaleString("id-ID")}</p>
    </div>
  `;
}
// ===============================
// KATALOG PRODUK NOVERASITE
// ===============================

let katalogNoverasite = [];

function tambahProduk() {
  const nama = document.getElementById("namaProduk").value.trim();
  const kategori = document.getElementById("kategoriProduk").value;
  const deskripsi = document.getElementById("deskripsiProduk").value.trim();
  const harga = Number(document.getElementById("hargaProduk").value);
  const gambar = document.getElementById("gambarProduk").value.trim();
  const status = document.getElementById("statusProduk").value;

  if (!nama || !kategori || !deskripsi ||
      document.getElementById("hargaProduk").value === "" ||
      !Number.isFinite(harga) || harga < 0) {
    alert("Lengkapi nama, kategori, deskripsi, dan harga produk!");
    return;
  }

  if (gambar && !/^https?:\/\//i.test(gambar)) {
    alert("URL gambar harus diawali http:// atau https://");
    return;
  }

  katalogNoverasite.push({
    nama: nama,
    kategori: kategori,
    deskripsi: deskripsi,
    harga: harga,
    gambar: gambar,
    status: status
  });

  tampilkanKatalog();

  document.getElementById("namaProduk").value = "";
  document.getElementById("kategoriProduk").value = "";
  document.getElementById("deskripsiProduk").value = "";
  document.getElementById("hargaProduk").value = "";
  document.getElementById("gambarProduk").value = "";
  document.getElementById("statusProduk").value = "Aktif";
}

function tampilkanKatalog() {
  const daftar = document.getElementById("daftarProduk");
  daftar.innerHTML = "";

  katalogNoverasite.forEach(function(produk, index) {
    const kartu = document.createElement("div");
    kartu.className = "card";

    if (produk.gambar) {
      const foto = document.createElement("img");
      foto.src = produk.gambar;
      foto.alt = produk.nama;
      foto.style.width = "150px";
      foto.style.maxWidth = "100%";
      foto.style.borderRadius = "8px";
      foto.onerror = function() {
        foto.remove();
      };
      kartu.appendChild(foto);
    }

    const judul = document.createElement("h3");
    judul.textContent = produk.nama;

    const info = document.createElement("p");
    info.textContent =
      "Kategori: " + produk.kategori +
      " | Harga: Rp" + produk.harga.toLocaleString("id-ID") +
      " | Status: " + produk.status;

    const deskripsi = document.createElement("p");
    deskripsi.textContent = produk.deskripsi;

    const edit = document.createElement("button");
    edit.textContent = "Edit";
    edit.onclick = function() {
      editProduk(index);
    };

    const hapus = document.createElement("button");
    hapus.textContent = "Hapus";
    hapus.onclick = function() {
      if (confirm("Yakin ingin menghapus produk ini?")) {
        katalogNoverasite.splice(index, 1);
        tampilkanKatalog();
      }
    };

    kartu.appendChild(judul);
    kartu.appendChild(info);
    kartu.appendChild(deskripsi);
    kartu.appendChild(edit);
    kartu.appendChild(hapus);
    daftar.appendChild(kartu);
  });
}

function editProduk(index) {
  const produk = katalogNoverasite[index];

  const namaBaru = prompt("Nama produk:", produk.nama);
  if (namaBaru === null) return;

  const kategoriBaru = prompt("Kategori:", produk.kategori);
  if (kategoriBaru === null) return;

  const deskripsiBaru = prompt("Deskripsi:", produk.deskripsi);
  if (deskripsiBaru === null) return;

  const hargaBaru = prompt("Harga:", produk.harga);
  if (hargaBaru === null) return;

  const gambarBaru = prompt("URL gambar (kosongkan jika tidak ada):", produk.gambar);
  if (gambarBaru === null) return;

  const statusBaru = prompt("Status (Aktif/Tidak Aktif):", produk.status);
  if (statusBaru === null) return;

  const hargaAngka = Number(hargaBaru);

  if (!namaBaru.trim() || !kategoriBaru.trim() ||
      !deskripsiBaru.trim() || hargaBaru.trim() === "" ||
      !Number.isFinite(hargaAngka) || hargaAngka < 0) {
    alert("Data produk tidak valid!");
    return;
  }

  if (gambarBaru.trim() && !/^https?:\/\//i.test(gambarBaru.trim())) {
    alert("URL gambar harus diawali http:// atau https://");
    return;
  }

  if (!["Aktif", "Tidak Aktif"].includes(statusBaru.trim())) {
    alert("Status harus Aktif atau Tidak Aktif!");
    return;
  }

  katalogNoverasite[index] = {
    nama: namaBaru.trim(),
    kategori: kategoriBaru.trim(),
    deskripsi: deskripsiBaru.trim(),
    harga: hargaAngka,
    gambar: gambarBaru.trim(),
    status: statusBaru.trim()
  };

  tampilkanKatalog();
        }


  

  
