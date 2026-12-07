// Daftar destinasi selaras dengan halaman destinasi.html
const daftarDestinasi = [
  { nama: "Pantai Pasir Putih Pesisir", kategori: "Pesisir & Air", tiket: 15000 },
  { nama: "Bukit Panorama Hijau", kategori: "Bukit & Alam", tiket: 20000 },
  { nama: "Air Terjun Lembah Asri", kategori: "Bukit & Alam", tiket: 12000 },
  { nama: "Kampung Budaya Daerah", kategori: "Budaya", tiket: 10000 },
  { nama: "Telaga Senja", kategori: "Pesisir & Air", tiket: 15000 },
  { nama: "Taman Wisata Keluarga", kategori: "Keluarga", tiket: 15000 }
];

document.addEventListener("DOMContentLoaded", function () {
  const selectDestinasi = document.getElementById("pilihanDestinasi");
  const formKunjungan = document.getElementById("formKunjungan");
  const hasilPendaftaran = document.getElementById("hasilPendaftaran");

  if (!selectDestinasi || !formKunjungan || !hasilPendaftaran) {
    return;
  }

  // Isi opsi <select> secara otomatis
  function muatOpsiDestinasi() {
    selectDestinasi.innerHTML = '<option value="">-- Pilih Destinasi Wisata --</option>';

    daftarDestinasi.forEach((item) => {
      const opsi = document.createElement("option");
      opsi.value = item.nama;
      opsi.textContent = `${item.nama} (${item.kategori} — Rp${item.tiket.toLocaleString("id-ID")}/org)`;
      selectDestinasi.appendChild(opsi);
    });
  }

  muatOpsiDestinasi();

  // Tangani klik tombol submit secara interaktif
  formKunjungan.addEventListener("submit", function (event) {
    event.preventDefault();

    const nama = document.getElementById("namaPengunjung").value.trim();
    const email = document.getElementById("emailPengunjung").value.trim();
    const tanggal = document.getElementById("tanggalKunjungan").value;
    const jumlah = parseInt(document.getElementById("jumlahOrang").value, 10) || 1;
    const namaDestinasi = selectDestinasi.value;

    if (!nama || !email || !tanggal || !namaDestinasi) {
      hasilPendaftaran.hidden = false;
      hasilPendaftaran.className = "kotak-hasil error";
      hasilPendaftaran.innerHTML = "<p><strong>Lengkapi semua kolom</strong> sebelum mengirim pendaftaran.</p>";
      return;
    }

    const dataDestinasi = daftarDestinasi.find((d) => d.nama === namaDestinasi);
    const estimasiTiket = dataDestinasi ? dataDestinasi.tiket * jumlah : 0;

    hasilPendaftaran.hidden = false;
    hasilPendaftaran.className = "kotak-hasil sukses";
    hasilPendaftaran.innerHTML = `
      <h3>Pendaftaran Kunjungan Tercatat</h3>
      <p>Terima kasih, <strong>${nama}</strong>. Berikut ringkasan rencana kunjungan Anda:</p>
      <ul>
        <li><strong>Destinasi:</strong> ${namaDestinasi}</li>
        <li><strong>Tanggal Kunjungan:</strong> ${tanggal}</li>
        <li><strong>Jumlah Pengunjung:</strong> ${jumlah} orang</li>
        <li><strong>Perkiraan Total Tiket:</strong> Rp${estimasiTiket.toLocaleString("id-ID")}</li>
        <li><strong>Konfirmasi dikirim ke:</strong> ${email}</li>
      </ul>
    `;
  });

  // Sembunyikan ringkasan saat form di-reset
  formKunjungan.addEventListener("reset", function () {
    hasilPendaftaran.hidden = true;
    hasilPendaftaran.innerHTML = "";
  });
});