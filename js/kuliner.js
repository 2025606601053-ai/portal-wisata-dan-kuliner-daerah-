const daftarKuliner = [
  {
    id: "gudeg-jogja",
    nama: "Gudeg & Bacem Tradisional",
    kategori: "Makanan Berat",
    daerah: "Yogyakarta & Sekitarnya",
    hargaKisaran: "Rp18.000 - Rp35.000",
    tarifTour: 75000,
    gambar: "images/gudeg-jogja.jpg",
    ringkasan: "Hidangan gudeg lezat dengan bacem-bacemannya, sambal goreng krecek, dan kuah areh gurih.",
    cerita:
      "Nangka muda dimasak perlahan bersama santan dan rempah pilihan hingga empuk dan meresap, lalu dipadukan dengan aneka bacem manis-gurih seperti tahu, tempe, dan telur serta krecek pedas ringan.",
    komposisi: ["Nangka muda", "Tahu & tempe bacem", "Sambal goreng krecek", "Telur pindang", "Areh santan"],
    lokasi: "Kawasan Kuliner Wijilan & Pasar Sentra",
    jamFavorit: "07.00 - 21.00 WIB"
  },
  {
    id: "sate-maranggi",
    nama: "Sate Maranggi Bumbu Rempah",
    kategori: "Makanan Berat",
    daerah: "Purwakarta & Jawa Barat",
    hargaKisaran: "Rp25.000 - Rp45.000",
    tarifTour: 80000,
    gambar: "images/sate-maranggi.jpg",
    ringkasan: "Potongan daging pilihan yang dimarinasi rempah dan kecap sebelum dibakar di atas arang.",
    cerita:
      "Keunikan sate maranggi terletak pada perpaduan bumbu marinasi ketumbar, jahe, lengkuas, dan kecap manis yang membuat daging tetap gurih meski disantap tanpa bumbu kacang, paling nikmat ditemani sambal tomat segar.",
    komposisi: ["Daging sapi/kambing", "Kecap manis & rempah", "Sambal tomat cabai rawit", "Lontong atau nasi hangat"],
    lokasi: "Sentra Kuliner Jalan Veteran & Jalur Utama",
    jamFavorit: "11.00 - 22.00 WIB"
  },
  {
    id: "pempek-palembang",
    nama: "Pempek & Cuko Khas Palembang",
    kategori: "Makanan Berat",
    daerah: "Palembang & Sumatera Selatan",
    hargaKisaran: "Rp15.000 - Rp38.000",
    tarifTour: 70000,
    gambar: "images/pempek-palembang.jpg",
    ringkasan: "Olahan ikan giling kenyal gurih dengan kuah cuko gula batok yang asam, manis, dan pedas.",
    cerita:
      "Dibuat dari adonan ikan dan tepung sagu berkualitas, disajikan dalam berbagai bentuk seperti kapal selam dan lenjer, lalu disiram cuko hitam pekat beraroma bawang putih dan ebi.",
    komposisi: ["Ikan tenggiri/gabus", "Tepung sagu", "Kuah cuko gula aren", "Mentimun segar & ebi"],
    lokasi: "Kampung Pempek & Pusat Jajanan Sore",
    jamFavorit: "10.00 - 21.30 WIB"
  },
  {
    id: "rendang-padang",
    nama: "Rendang Daging Rempah",
    kategori: "Makanan Berat",
    daerah: "Minangkabau & Sumatera Barat",
    hargaKisaran: "Rp28.000 - Rp50.000",
    tarifTour: 85000,
    gambar: "images/rendang-padang.jpg",
    ringkasan: "Daging sapi empuk yang dimasak lama dengan santan kental dan racikan rempah aromatik.",
    cerita:
      "Proses memasak perlahan mengubah santan dan rempah seperti serai, daun kunyit, jahe, dan cabai menjadi bumbu cokelat kehitaman yang kaya rasa serta tahan lama.",
    komposisi: ["Daging sapi has/paha", "Santan kelapa tua", "Daun kunyit & serai", "Lengkuas, jahe & cabai"],
    lokasi: "Rumah Makan & Sentra Kuliner Tradisional",
    jamFavorit: "09.00 - 21.00 WIB"
  },
  {
    id: "serabi-solo",
    nama: "Serabi Kuah Santan Hangat",
    kategori: "Camilan & Jajanan",
    daerah: "Solo & Jawa Tengah",
    hargaKisaran: "Rp8.000 - Rp20.000",
    tarifTour: 60000,
    gambar: "images/serabi-solo.jpg",
    ringkasan: "Panekuk tradisional bersarang lembut di tengah dengan pinggiran renyah dipanggang tanah liat.",
    cerita:
      "Dipanggang di atas wajan tanah liat menggunakan bara api agar aroma bakarnya keluar alami, cocok dinikmati hangat-hangat sebagai teman minum teh atau kopi.",
    komposisi: ["Tepung beras & santan", "Gula pasir/gula merah", "Nangka, pisang, atau cokelat"],
    lokasi: "Sudut Kuliner Paguyuban & Pasar Pagi",
    jamFavorit: "06.30 - 11.00 & 16.00 - 22.00 WIB"
  },
  {
    id: "klepon-ketan",
    nama: "Klepon Gula Merah Kelapa",
    kategori: "Camilan & Jajanan",
    daerah: "Jawa & Nusantara",
    hargaKisaran: "Rp7.000 - Rp15.000",
    tarifTour: 55000,
    gambar: "images/klepon-ketan.jpg",
    ringkasan: "Bola ketan lembut beraroma pandan/suji berisi lelehan gula merah dengan balutan kelapa parut.",
    cerita:
      "Sensasi kejutan manis gula merah cair saat digigit berpadu dengan gurihnya kelapa parut kukus yang diberi sedikit garam, paling pas disantap bersama teh tawar hangat.",
    komposisi: ["Tepung ketan", "Ekstrak daun pandan/suji", "Gula merah sisir", "Kelapa parut kukus"],
    lokasi: "Pasar Tradisional & Lapak Jajanan Sore",
    jamFavorit: "07.00 - 17.00 WIB"
  },
  {
    id: "es-cendol-dawet",
    nama: "Es Cendol Dawet Gula Aren",
    kategori: "Minuman & Penutup",
    daerah: "Jawa & Sunda",
    hargaKisaran: "Rp10.000 - Rp20.000",
    tarifTour: 60000,
    gambar: "images/es-cendol-dawet.jpg",
    ringkasan: "Minuman dingin menyegarkan dengan isian cendol kenyal, santan gurih, dan sirup gula aren asli.",
    cerita:
      "Perpaduan manis legit gula aren cair, gurihnya santan, dan segarnya es serut menjadikannya pelepas dahaga favorit setelah menyusuri wisata siang hari.",
    komposisi: ["Butiran cendol/dawet", "Gula aren cair", "Santan matang", "Es serut & nangka/tape"],
    lokasi: "Pusat Kuliner Siang & Kawasan Wisata",
    jamFavorit: "10.00 - 18.00 WIB"
  },
  {
    id: "rawon-surabaya",
    nama: "Rawon Daging Kluwek Pekat",
    kategori: "Makanan Berat",
    daerah: "Surabaya & Jawa Timur",
    hargaKisaran: "Rp22.000 - Rp40.000",
    tarifTour: 78000,
    gambar: "images/rawon-surabaya.jpg",
    ringkasan: "Sup daging berkuah hitam pekat dari kluwek pilihan dengan tauge pendek, sambal, dan telur asin.",
    cerita:
      "Warna gelap dan cita rasa gurih khas rawon berasal dari kluwek yang diolah matang bersama bumbu halus, disajikan dengan nasi putih hangat dan pelengkap yang menggugah selera.",
    komposisi: ["Daging sapi potong dadu", "Kluwek & bumbu rempah", "Tauge kecil & daun bawang", "Telur asin & kerupuk udang"],
    lokasi: "Sentra Kuliner Kota & Warung Legendaris",
    jamFavorit: "08.00 - 21.00 WIB"
<<<<<<< HEAD
  },
  {
    id: "es-pisang-ijo-sulsel",
    nama: "Es Pisang Ijo",
    kategori: "Minuman & Penutup",
    daerah: "Sulawesi Selatan",
    hargaKisaran: "Rp18.000 - Rp25.000",
    tarifTour: 58000,
    gambar: "images/es-pisang-ijo-sulsel.jpg",
    ringkasan: "Pisang raja berbalut adonan tepung hijau pandan dengan bubur sumsum, sirup merah, dan es serut.",
    cerita:
      "Hidangan penutup khas Makassar dan Sulawesi Selatan ini memadukan gurih lembut bubur sumsum dan santan dengan manis segar sirup merah serta tekstur kenyal kulit pisang pandan.",
    komposisi: [
      "Pisang raja matang",
      "Kulit tepung & santan hijau pandan",
      "Bubur sumsum gurih",
      "Sirup merah & susu kental manis",
      "Es serut"
    ],
    lokasi: "Kawasan Pantai Losari & Sentra Kuliner Makassar",
    jamFavorit: "11.00 - 18.00 WIB"
  },
  {
    id: "kopi-joss-jogja",
    nama: "Kopi Joss",
    kategori: "Minuman & Penutup",
    daerah: "DI Yogyakarta",
    hargaKisaran: "Rp10.000 - Rp15.000",
    tarifTour: 45000,
    gambar: "images/kopi-joss-jogja.jpg",
    ringkasan: "Kopi hitam manis khas angkringan Yogyakarta yang dicelupkan bara arang membara sebelum disajikan.",
    cerita:
      "Ikon angkringan Jogja ini menghadirkan sensasi mendesis saat arang panas dicelupkan ke dalam gelas kopi, memberikan aroma panggangan khas dan rasa yang terasa lebih ringan.",
    komposisi: ["Bubuk kopi hitam pilihan", "Gula pasir", "Air panas", "Bara arang kayu membara"],
    lokasi: "Kawasan Tugu & Stasiun Tugu, Yogyakarta",
    jamFavorit: "17.00 - 23.30 WIB"
  },
  {
    id: "es-sekemu-banten",
    nama: "Es Sekemu",
    kategori: "Minuman & Penutup",
    daerah: "Banten",
    hargaKisaran: "Rp12.000 - Rp18.000",
    tarifTour: 50000,
    gambar: "images/es-sekemu-banten.jpg",
    ringkasan: "Minuman dingin menyegarkan khas Banten dengan isian kenyal manis dan kuah es pelepas dahaga.",
    cerita:
      "Menjadi pilihan penyegar favorit di Banten saat cuaca terik, memadukan isian bertekstur kenyal manis dengan kuah dingin yang menyegarkan.",
    komposisi: ["Isian kenyal khas (cincau / kolang-kaling)", "Gula cair / sirup manis", "Es batu"],
    lokasi: "Sentra Jajanan & Pasar Kuliner Banten",
    jamFavorit: "10.30 - 17.30 WIB"
=======
>>>>>>> 66cca28b6ecf0480a517db800de0128d764b2c23
  }
];

document.addEventListener("DOMContentLoaded", () => {
  let kategoriAktif = "Semua";
  let kataKunci = "";
  let kulinerSedangDibuka = null;

  const gridKuliner = document.getElementById("gridKuliner");
  const infoJumlahKuliner = document.getElementById("infoJumlahKuliner");
  const pesanKosongKuliner = document.getElementById("pesanKosongKuliner");
  const inputCariKuliner = document.getElementById("inputCariKuliner");
  const tombolFilter = document.querySelectorAll(".btn-filter");
  const btnResetFilter = document.getElementById("btnResetFilter");

  // Elemen Modal
  const modalKuliner = document.getElementById("modalKuliner");
  const tutupModalKuliner = document.getElementById("tutupModalKuliner");
  const btnTutupBawah = document.getElementById("btnTutupBawah");
  const btnPilihUntukTour = document.getElementById("btnPilihUntukTour");

  // Elemen Form Tour
  const selectKulinerTour = document.getElementById("pilihanKulinerTour");
  const inputJumlahPeserta = document.getElementById("jumlahPesertaTour");
  const formTourKuliner = document.getElementById("formTourKuliner");
  const btnResetTour = document.getElementById("btnResetTour");
  const hasilTourKuliner = document.getElementById("hasilTourKuliner");

  const estimasiNamaKuliner = document.getElementById("estimasiNamaKuliner");
  const estimasiTarifSatuan = document.getElementById("estimasiTarifSatuan");
  const estimasiJumlahOrang = document.getElementById("estimasiJumlahOrang");
  const estimasiTotalBiaya = document.getElementById("estimasiTotalBiaya");

  function formatRupiah(angka) {
    return "Rp" + Number(angka || 0).toLocaleString("id-ID");
  }

  function muatOpsiTour() {
    selectKulinerTour.innerHTML = '<option value="">-- Pilih Paket / Kuliner Tour --</option>';

    const opsiPaketLengkap = document.createElement("option");
    opsiPaketLengkap.value = "paket-jelajah-lengkap";
    opsiPaketLengkap.textContent = `Paket Jelajah Semua Kuliner (${formatRupiah(145000)}/orang)`;
    selectKulinerTour.appendChild(opsiPaketLengkap);

    daftarKuliner.forEach((item) => {
      const opt = document.createElement("option");
      opt.value = item.id;
      opt.textContent = `${item.nama} — ${item.daerah} (${formatRupiah(item.tarifTour)}/orang)`;
      selectKulinerTour.appendChild(opt);
    });

    if (daftarKuliner.length > 0) {
      selectKulinerTour.value = daftarKuliner[0].id;
    }
    perbaruiEstimasiTour();
  }

  function getTarifPaket(idPaket) {
    if (!idPaket) return 0;
    if (idPaket === "paket-jelajah-lengkap") return 145000;
    const ditemukan = daftarKuliner.find((k) => k.id === idPaket);
    return ditemukan ? ditemukan.tarifTour : 0;
  }

  function getLabelPaket(idPaket) {
    if (!idPaket) return "-";
    if (idPaket === "paket-jelajah-lengkap") return "Paket Jelajah Semua Kuliner";
    const ditemukan = daftarKuliner.find((k) => k.id === idPaket);
    return ditemukan ? ditemukan.nama : "-";
  }

  function perbaruiEstimasiTour() {
    const idPaket = selectKulinerTour.value;
    const jumlah = Math.max(1, parseInt(inputJumlahPeserta.value, 10) || 1);
    const tarifSatuan = getTarifPaket(idPaket);
    const total = tarifSatuan * jumlah;

    estimasiNamaKuliner.textContent = getLabelPaket(idPaket);
    estimasiTarifSatuan.textContent = formatRupiah(tarifSatuan);
    estimasiJumlahOrang.textContent = `${jumlah} orang`;
    estimasiTotalBiaya.textContent = formatRupiah(total);
  }

  function bukaModalKuliner(item) {
    kulinerSedangDibuka = item;

    const imgEl = document.getElementById("modalGambarKuliner");
    imgEl.src = item.gambar;
    imgEl.alt = `${item.nama} — ${item.ringkasan}`;

    document.getElementById("modalKategoriKuliner").textContent = item.kategori;
    document.getElementById("modalDaerahKuliner").textContent = item.daerah;
    document.getElementById("modalHargaKuliner").textContent = `Kisaran ${item.hargaKisaran}`;
    document.getElementById("modalJudulKuliner").textContent = item.nama;
    document.getElementById("modalDeskripsiSingkat").textContent = item.ringkasan;
    document.getElementById("modalCeritaKuliner").textContent = item.cerita;
    document.getElementById("modalLokasiKuliner").textContent = item.lokasi;
    document.getElementById("modalJamKuliner").textContent = item.jamFavorit;

    const listKomposisi = document.getElementById("modalKomposisiKuliner");
    listKomposisi.innerHTML = "";
    item.komposisi.forEach((bahan) => {
      const li = document.createElement("li");
      li.textContent = bahan;
      listKomposisi.appendChild(li);
    });

    modalKuliner.hidden = false;
    document.body.style.overflow = "hidden";
    tutupModalKuliner.focus();
  }

  function tutupModal() {
    modalKuliner.hidden = true;
    document.body.style.overflow = "";
    kulinerSedangDibuka = null;
  }

  function saringKuliner() {
    const q = kataKunci.trim().toLowerCase();
    return daftarKuliner.filter((item) => {
      const cocokKategori = kategoriAktif === "Semua" || item.kategori === kategoriAktif;
      const teksGabungan = [
        item.nama,
        item.daerah,
        item.kategori,
        item.ringkasan,
        item.komposisi.join(" ")
      ]
        .join(" ")
        .toLowerCase();
      const cocokCari = !q || teksGabungan.includes(q);
      return cocokKategori && cocokCari;
    });
  }

  function renderKartuKuliner() {
    const hasil = saringKuliner();
    gridKuliner.innerHTML = "";

    infoJumlahKuliner.textContent =
      hasil.length > 0
        ? `Menampilkan ${hasil.length} kuliner${kategoriAktif !== "Semua" ? ` pada kategori "${kategoriAktif}"` : ""}`
        : "Menampilkan 0 kuliner";

    if (hasil.length === 0) {
      pesanKosongKuliner.hidden = false;
      return;
    }

    pesanKosongKuliner.hidden = true;

    hasil.forEach((item) => {
      const kartu = document.createElement("article");
      kartu.className = "kartu-kuliner";
      kartu.tabIndex = 0;
      kartu.setAttribute("role", "button");
      kartu.setAttribute("aria-label", `Lihat deskripsi ${item.nama}`);

      kartu.innerHTML = `
        <div class="kartu-kuliner-media">
          <img src="${item.gambar}" alt="${item.nama} — ${item.ringkasan}" loading="lazy">
          <span class="tag-kategori">${item.kategori}</span>
        </div>
        <div class="kartu-kuliner-isi">
          <span class="kartu-daerah">${item.daerah}</span>
          <h2>${item.nama}</h2>
          <p class="kartu-ringkasan">${item.ringkasan}</p>
          <div class="kartu-footer">
            <span class="kartu-harga">${item.hargaKisaran}</span>
            <span class="link-detail-hint">Klik deskripsi &rarr;</span>
          </div>
        </div>
      `;

      kartu.addEventListener("click", () => bukaModalKuliner(item));
      kartu.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          bukaModalKuliner(item);
        }
      });

      gridKuliner.appendChild(kartu);
    });
  }

  // Event Filter Kategori
  tombolFilter.forEach((btn) => {
    btn.addEventListener("click", () => {
      tombolFilter.forEach((b) => b.classList.remove("aktif"));
      btn.classList.add("aktif");
      kategoriAktif = btn.dataset.kategori;
      renderKartuKuliner();
    });
  });

  // Event Pencarian
  inputCariKuliner.addEventListener("input", (e) => {
    kataKunci = e.target.value;
    renderKartuKuliner();
  });

  btnResetFilter.addEventListener("click", () => {
    kategoriAktif = "Semua";
    kataKunci = "";
    inputCariKuliner.value = "";
    tombolFilter.forEach((b) => {
      b.classList.toggle("aktif", b.dataset.kategori === "Semua");
    });
    renderKartuKuliner();
  });

  // Event Modal
  tutupModalKuliner.addEventListener("click", tutupModal);
  btnTutupBawah.addEventListener("click", tutupModal);

  modalKuliner.addEventListener("click", (e) => {
    if (e.target === modalKuliner) {
      tutupModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalKuliner.hidden) {
      tutupModal();
    }
  });

  btnPilihUntukTour.addEventListener("click", () => {
    if (!kulinerSedangDibuka) return;
    selectKulinerTour.value = kulinerSedangDibuka.id;
    perbaruiEstimasiTour();
    tutupModal();

    const seksiTour = document.getElementById("form-tour-kuliner");
    seksiTour.scrollIntoView({ behavior: "smooth" });
    document.getElementById("namaPesertaTour").focus();
  });

  // Event Perubahan Estimasi Tour
  selectKulinerTour.addEventListener("change", perbaruiEstimasiTour);
  inputJumlahPeserta.addEventListener("input", perbaruiEstimasiTour);

  // Submit Form Tour Kuliner
  formTourKuliner.addEventListener("submit", (e) => {
    e.preventDefault();

    const nama = document.getElementById("namaPesertaTour").value.trim();
    const kontak = document.getElementById("kontakPesertaTour").value.trim();
    const tanggal = document.getElementById("tanggalTourKuliner").value;
    const sesi = document.getElementById("sesiTourKuliner").value;
    const idPaket = selectKulinerTour.value;
    const jumlah = Math.max(1, parseInt(inputJumlahPeserta.value, 10) || 1);
    const catatan = document.getElementById("catatanAlergiTour").value.trim();

    if (!nama || !kontak || !tanggal || !idPaket) {
      hasilTourKuliner.hidden = false;
      hasilTourKuliner.className = "hasil-tour error";
      hasilTourKuliner.innerHTML =
        "<strong>Data belum lengkap:</strong> Mohon isi nama, kontak, tanggal tour, dan pilihan kuliner.";
      return;
    }

    const totalBiaya = getTarifPaket(idPaket) * jumlah;
    const namaPaket = getLabelPaket(idPaket);

    hasilTourKuliner.hidden = false;
    hasilTourKuliner.className = "hasil-tour sukses";
    hasilTourKuliner.innerHTML = `
      <strong>Pendaftaran Tour Kuliner Tercatat!</strong>
      <p>Terima kasih, <strong>${nama}</strong>. Detail rencana tour Anda:</p>
      <ul>
        <li><strong>Paket / Kuliner:</strong> ${namaPaket}</li>
        <li><strong>Jadwal:</strong> ${tanggal} (${sesi})</li>
        <li><strong>Jumlah Peserta:</strong> ${jumlah} orang</li>
        <li><strong>Estimasi Biaya:</strong> ${formatRupiah(totalBiaya)}</li>
        <li><strong>Kontak:</strong> ${kontak}</li>
        ${catatan ? `<li><strong>Catatan:</strong> ${catatan}</li>` : ""}
      </ul>
    `;
  });

  btnResetTour.addEventListener("click", () => {
    hasilTourKuliner.hidden = true;
    hasilTourKuliner.innerHTML = "";
    setTimeout(perbaruiEstimasiTour, 0);
  });

  // Inisialisasi awal
  muatOpsiTour();
  renderKartuKuliner();
});