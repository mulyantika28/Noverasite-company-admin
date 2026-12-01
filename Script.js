function bukaMenu(namaMenu) {
  document.getElementById("halamanTim").style.display = "none";
  document.getElementById("halamanKlien").style.display = "none";
  Const halamannProyek = document.getElementById("halamanProyek");
If (halamanProyek) {
  halamanProyek.style.display = "none";

  if (namaMenu === "Data Tim") {
    document.getElementById("halamanTim").style.display = "block";
    document.getElementById("halamanTim").scrollIntoView({
      behavior: "smooth"
    });

  } else if (namaMenu === "Data Klien") {
    document.getElementById("halamanKlien").style.display = "block";
    document.getElementById("halamanKlien").scrollIntoView({
      behavior: "smooth"
    });

  } else if (namaMenu === "Proyek") {
    document.getElementById("halamanProyek").style.display = "block";
    document.getElementById("halamanProyek").scrollIntoView({
      behavior: "smooth"
    });

  } else {
    alert("Menu " + namaMenu + " sedang dikembangkan.");
  }
} 
  document.getElementById("halamanTim").style.display = "none";
  document.getElementById("halamanKlien").style.display = "none";

  if (namaMenu === "Data Tim") {
    document.getElementById("halamanTim").style.display = "block";
    document.getElementById("halamanTim").scrollIntoView({
      behavior: "smooth"
    });

  } else if (namaMenu === "Data Klien") {
    alert("Tombol Data Klien berhasil terbaca");

  
    document.getElementById("halamanKlien").style.display = "block";
    document.getElementById("halamanKlien").scrollIntoView({
      behavior: "smooth"
    });

  } else {
    alert("Menu " + namaMenu + " sedang dikembangkan.");
  }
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
  



  

  
