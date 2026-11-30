alert("javaScript Noverasite berhasil dibaca!");
function bukaMenu(namaMenu) {
  document.getElementById("halamanTim").style.display = "none";
  document.getElementById("halamanKlien").style.display = "none";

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

  } else {
    alert("Menu " + namaMenu + " sedang dikembangkan.");
  }
} 
  if (namaMenu === "Data Tim") {
    document.getElementById("halamanTim").style.display = "block";
    document.getElementById("halamanTim").scrollIntoView({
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
