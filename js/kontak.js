const daftarPemandu = [
  {
    id: "wayan-arya-wirasana",
    nama: "Wayan Arya Wirasana",
    nomorTampil: "+62 895-0601-4282",
    waNumber: "6289506014282",
    bidang: "Kuliner & Budaya",
    deskripsi: "Pemandu kuliner khas daerah, rekomendasi sentra makanan lokal, dan pendamping wisata rasa."
  },
  {
    id: "reyza-hanafi",
    nama: "Reyza Hanafi",
    nomorTampil: "082374999820",
    waNumber: "6282374999820",
    bidang: "Koordinasi & Rombongan",
    deskripsi: "Pengarah bus & alur rombongan, koordinasi keberangkatan, serta ketepatan waktu perjalanan."
  },
  {
    id: "nabila-anggita-pasha",
    nama: "Nabila Anggita Pasha",
    nomorTampil: "+62 831-6034-4359",
    waNumber: "6283160344359",
    bidang: "Wisata & Rute",
    deskripsi: "Pemandu destinasi wisata unggulan, informasi titik kunjungan, dan rute spot foto."
  },
  {
    id: "nurul-afifah",
    nama: "Nurul Afifah",
    nomorTampil: "+62 877-2034-4059",
    waNumber: "6287720344059",
    bidang: "Kuliner & Budaya",
    deskripsi: "Pendamping jelajah jajanan tradisional, budaya lokal, dan paket tour kuliner."
  },
  {
    id: "mahmoud-saad",
    nama: "Mahmoud Saad",
    nomorTampil: "+62 823-8133-5955",
    waNumber: "6282381335955",
    bidang: "Koordinasi & Rombongan",
    deskripsi: "Konsultan wisata untuk penyusunan rencana perjalanan, estimasi kebutuhan, dan layanan tamu."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  let bidangAktif = "Semua";
  let kataKunci = "";
  let toastTimer = null;

  const gridPemandu = document.getElementById("gridPemandu");
  const pesanKosongPemandu = document.getElementById("pesanKosongPemandu");
  const inputCariPemandu = document.getElementById("inputCariPemandu");
  const tombolFilterPemandu = document.querySelectorAll(".btn-filter-pemandu");
  const btnResetPemandu = document.getElementById("btnResetPemandu");

  const selectPemanduTujuan = document.getElementById("pemanduTujuan");
  const formKontakPemandu = document.getElementById("formKontakPemandu");
  const btnResetKontak = document.getElementById("btnResetKontak");
  const hasilKontakPemandu = document.getElementById("hasilKontakPemandu");
  const toastNotif = document.getElementById("toastNotif");

  function tampilkanToast(pesan) {
    toastNotif.textContent = pesan;
    toastNotif.hidden = false;

    if (toastTimer) {
      clearTimeout(toastTimer);
    }

    toastTimer = setTimeout(() => {
      toastNotif.hidden = true;
    }, 2600);
  }

  function buatInisial(namaLengkap) {
    const bagian = namaLengkap.trim().split(/\s+/);
    if (bagian.length === 1) {
      return bagian[0].slice(0, 2).toUpperCase();
    }
    return (bagian[0][0] + bagian[bagian.length - 1][0]).toUpperCase();
  }

  function buatLinkWhatsApp(pemandu, pesanTambahan = "") {
    const teksDefault =
      pesanTambahan ||
      `Halo ${pemandu.nama}, saya ingin bertanya terkait informasi wisata & kuliner daerah.`;
    return `https://wa.me/${pemandu.waNumber}?text=${encodeURIComponent(teksDefault)}`;
  }

  function salinNomor(nomor, nama) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(nomor)
        .then(() => tampilkanToast(`Nomor ${nama} (${nomor}) berhasil disalin.`))
        .catch(() => tampilkanToast(`Nomor ${nama}: ${nomor}`));
    } else {
      tampilkanToast(`Nomor ${nama}: ${nomor}`);
    }
  }

  function muatOpsiPemandu() {
    selectPemanduTujuan.innerHTML = '<option value="">-- Pilih Pemandu --</option>';

    daftarPemandu.forEach((pemandu) => {
      const opsi = document.createElement("option");
      opsi.value = pemandu.id;
      opsi.textContent = `${pemandu.nama} (${pemandu.nomorTampil})`;
      selectPemanduTujuan.appendChild(opsi);
    });

    if (daftarPemandu.length > 0) {
      selectPemanduTujuan.value = daftarPemandu[0].id;
    }
  }

  function pilihPemanduDiForm(idPemandu) {
    selectPemanduTujuan.value = idPemandu;
    const seksiForm = document.getElementById("form-kontak-pemandu");
    seksiForm.scrollIntoView({ behavior: "smooth" });
    document.getElementById("namaPengirimKontak").focus();

    const pemandu = daftarPemandu.find((p) => p.id === idPemandu);
    if (pemandu) {
      tampilkanToast(`Pemandu tujuan diatur ke ${pemandu.nama}.`);
    }
  }

  function saringPemandu() {
    const q = kataKunci.trim().toLowerCase();
    return daftarPemandu.filter((pemandu) => {
      const cocokBidang = bidangAktif === "Semua" || pemandu.bidang === bidangAktif;
      const angkaSaja = q.replace(/\D/g, "");
      const nomorSaja = pemandu.waNumber;

      const cocokTeks =
        !q ||
        pemandu.nama.toLowerCase().includes(q) ||
        pemandu.nomorTampil.toLowerCase().includes(q) ||
        pemandu.bidang.toLowerCase().includes(q) ||
        pemandu.deskripsi.toLowerCase().includes(q) ||
        (angkaSaja.length >= 3 && nomorSaja.includes(angkaSaja));

      return cocokBidang && cocokTeks;
    });
  }

  function renderKartuPemandu() {
    const hasil = saringPemandu();
    gridPemandu.innerHTML = "";

    if (hasil.length === 0) {
      pesanKosongPemandu.hidden = false;
      return;
    }

    pesanKosongPemandu.hidden = true;

    hasil.forEach((pemandu) => {
      const kartu = document.createElement("article");
      kartu.className = "kartu-pemandu";

      kartu.innerHTML = `
        <div>
          <div class="pemandu-atas">
            <div class="avatar-pemandu" aria-hidden="true">${buatInisial(pemandu.nama)}</div>
            <div class="pemandu-identitas">
              <h3>${pemandu.nama}</h3>
              <span class="badge-bidang">${pemandu.bidang}</span>
            </div>
          </div>
          <p class="pemandu-tugas">${pemandu.deskripsi}</p>
        </div>

        <div>
          <div class="kotak-nomor-pemandu">
            <span>Kontak / WA</span>
            <strong>${pemandu.nomorTampil}</strong>
          </div>

          <div class="aksi-kartu-pemandu" style="margin-top: 10px;">
            <a
              href="${buatLinkWhatsApp(pemandu)}"
              target="_blank"
              rel="noopener noreferrer"
              class="tombol-wa"
            >
              Chat WhatsApp
            </a>
            <button type="button" class="tombol-sekunder btn-salin-nomor">
              Salin Nomor
            </button>
          </div>

          <button type="button" class="btn-pilih-form" style="margin-top: 8px;">
            Hubungi via Form Kontak
          </button>
        </div>
      `;

      kartu.querySelector(".btn-salin-nomor").addEventListener("click", () => {
        salinNomor(pemandu.nomorTampil, pemandu.nama);
      });

      kartu.querySelector(".btn-pilih-form").addEventListener("click", () => {
        pilihPemanduDiForm(pemandu.id);
      });

      gridPemandu.appendChild(kartu);
    });
  }

  tombolFilterPemandu.forEach((btn) => {
    btn.addEventListener("click", () => {
      tombolFilterPemandu.forEach((b) => b.classList.remove("aktif"));
      btn.classList.add("aktif");
      bidangAktif = btn.dataset.bidang;
      renderKartuPemandu();
    });
  });

  inputCariPemandu.addEventListener("input", (e) => {
    kataKunci = e.target.value;
    renderKartuPemandu();
  });

  btnResetPemandu.addEventListener("click", () => {
    bidangAktif = "Semua";
    kataKunci = "";
    inputCariPemandu.value = "";
    tombolFilterPemandu.forEach((b) => {
      b.classList.toggle("aktif", b.dataset.bidang === "Semua");
    });
    renderKartuPemandu();
  });

  formKontakPemandu.addEventListener("submit", (e) => {
    e.preventDefault();

    const namaPengirim = document.getElementById("namaPengirimKontak").value.trim();
    const kontakBalasan = document.getElementById("kontakBalasan").value.trim();
    const idPemandu = selectPemanduTujuan.value;
    const tanggal = document.getElementById("tanggalRencanaKontak").value;
    const topik = document.getElementById("topikLayanan").value;
    const jumlahOrang = Math.max(1, parseInt(document.getElementById("jumlahRombonganKontak").value, 10) || 1);
    const pesan = document.getElementById("pesanKontak").value.trim();

    if (!namaPengirim || !kontakBalasan || !idPemandu || !tanggal || !pesan) {
      hasilKontakPemandu.hidden = false;
      hasilKontakPemandu.className = "hasil-kontak error";
      hasilKontakPemandu.innerHTML =
        "<strong>Lengkapi data wajib:</strong> Mohon isi nama, kontak balasan, pemandu tujuan, tanggal rencana, dan pesan.";
      return;
    }

    const pemandu = daftarPemandu.find((p) => p.id === idPemandu);
    const teksWaTerformat =
      `Halo ${pemandu.nama}, saya ${namaPengirim} (${kontakBalasan}) ingin menghubungi terkait "${topik}" ` +
      `untuk ${jumlahOrang} orang pada tanggal ${tanggal}. Pesan: ${pesan}`;

    hasilKontakPemandu.hidden = false;
    hasilKontakPemandu.className = "hasil-kontak sukses";
    hasilKontakPemandu.innerHTML = `
      <h3>Ringkasan Pesan &amp; Koordinasi Pemandu</h3>
      <p>Pesan Anda telah disusun untuk <strong>${pemandu.nama}</strong> (${pemandu.nomorTampil}):</p>
      <ul>
        <li><strong>Pengirim:</strong> ${namaPengirim} (${kontakBalasan})</li>
        <li><strong>Pemandu Tujuan:</strong> ${pemandu.nama} — ${pemandu.nomorTampil}</li>
        <li><strong>Topik:</strong> ${topik}</li>
        <li><strong>Tanggal &amp; Jumlah:</strong> ${tanggal} (${jumlahOrang} orang)</li>
        <li><strong>Isi Pesan:</strong> ${pesan}</li>
      </ul>
      <a
        href="${buatLinkWhatsApp(pemandu, teksWaTerformat)}"
        target="_blank"
        rel="noopener noreferrer"
        class="tombol-wa"
      >
        Kirim Langsung ke WhatsApp ${pemandu.nama.split(" ")[0]}
      </a>
    `;
  });

  btnResetKontak.addEventListener("click", () => {
    hasilKontakPemandu.hidden = true;
    hasilKontakPemandu.innerHTML = "";
  });

  muatOpsiPemandu();
  renderKartuPemandu();
});