<<<<<<< HEAD
const tombolPesan = document.querySelector("#tombol-pesan");
const hasilPesanan = document.getElementById("hasil-pesanan");

const daftarHarga = {
  original: { namaMenu: "Seblak Original", harga: 10000 },
  cabeijo: { namaMenu: "Seblak Cabe Ijo", harga: 12000 },
  bakso: { namaMenu: "Seblak Bakso", harga: 15000 },
  mie: { namaMenu: "Seblak Mie", harga: 13000 },
  ceker: { namaMenu: "Seblak Ceker", harga: 14000 }
};

tombolPesan.addEventListener("click", function () {
  const nama = document.getElementById("nama").value.trim();
  const jumlah = parseInt(document.getElementById("jumlah").value, 10);
  const kodeMenu = document.getElementById("menu").value;
  const alamat = document.getElementById("alamat").value.trim();
  const levelPedas = document.getElementById("level").value;

  if (!nama || !jumlah || jumlah < 1 || !alamat || !levelPedas) {
    hasilPesanan.innerHTML = "<p class='error'>Lengkapi dulu nama, jumlah (minimal 1), alamat, dan level pedas ya, Kakak/Adik.</p>";
    return;
  }

  const item = daftarHarga[kodeMenu];
  let total = item.harga * jumlah;
  let keteranganDiskon = "Tidak ada diskon";

  if (total > 100000) {
    total = total * 0.85; // Diskon 15% untuk pesanan di atas Rp100.000
    keteranganDiskon = "Diskon 15%";
  } else if (total > 50000) {
    total = total * 0.90; // Diskon 10% untuk pesanan di atas Rp50.000
    keteranganDiskon = "Diskon 10%";
  }
  const ongkir = 5000; // Biaya ongkir tetap Rp5.000
  const totalsemua = total + ongkir;

  tombolPesan.disabled = true; // Disable the button after clicking

  hasilPesanan.innerHTML =
    "<h3>Ringkasan Pesanan</h3>" +
    "<p>Nama: " + nama + "</p>" +
    "<p>Menu: " + item.namaMenu + " (Rp" + item.harga.toLocaleString("id-ID") + ")</p>" +
    "<p>Jumlah: " + jumlah + "</p>" +
    "<p>Alamat: " + alamat + "</p>" +
    "<p>Level Pedas: " + levelPedas.charAt(0).toUpperCase() + levelPedas.slice(1) + "</p>" +
    "<p>Subtotal: Rp" + (item.harga * jumlah).toLocaleString("id-ID") + "</p>" +
    "<p>Ongkir: Rp" + ongkir.toLocaleString("id-ID") + "</p>" +
    "<p>" + keteranganDiskon + "</p>" +
    "<p><strong>Total Bayar: Rp" + totalsemua.toLocaleString("id-ID") + "</strong></p>";
});

const tombolReset = document.getElementById("tombol-reset");
tombolReset.addEventListener("click", function () {
  document.getElementById("nama").value = "";
  document.getElementById("jumlah").value = "";
  document.getElementById("menu").value = "original";
  document.getElementById("level").value = "ringan";
  document.getElementById("alamat").value = "";
  hasilPesanan.innerHTML = "";
  tombolPesan.disabled = false; // Enable the button after resetting
});
=======
const tombolPesan = document.querySelector("button");
const hasilPesanan = document.getElementById("hasil-pesanan");

const daftarHarga = {
  original: { namaMenu: "Seblak Original", harga: 10000 },
  cabeijo: { namaMenu: "Seblak Cabe Ijo", harga: 12000 },
  bakso: { namaMenu: "Seblak Bakso", harga: 15000 },
  mie: { namaMenu: "Seblak Mie", harga: 13000 },
  ceker: { namaMenu: "Seblak Ceker", harga: 14000 }
};

tombolPesan.addEventListener("click", function () {
  const nama = document.getElementById("nama").value.trim();
  const jumlah = parseInt(document.getElementById("jumlah").value, 10);
  const kodeMenu = document.getElementById("menu").value;
  const alamat = document.getElementById("alamat").value.trim();
  const levelPedas = document.getElementById("level").value;

  if (!nama || !jumlah || jumlah < 1 || !alamat || !levelPedas) {
    hasilPesanan.innerHTML = "<p>Lengkapi dulu nama, jumlah (minimal 1), alamat, dan level pedas ya, Kakak/Adik.</p>";
    return;
  }

  const item = daftarHarga[kodeMenu];
  let total = item.harga * jumlah;
  let keteranganDiskon = "Tidak ada diskon";

  if (total > 100000) {
    total = total * 0.85; // Diskon 15% untuk pesanan di atas Rp100.000
    keteranganDiskon = "Diskon 15%";
  } else if (total > 50000) {
    total = total * 0.90; // Diskon 10% untuk pesanan di atas Rp50.000
    keteranganDiskon = "Diskon 10%";
  }
  const ongkir = 5000; // Biaya ongkir tetap Rp5.000
  const totalsemua = total + ongkir;

  tombolPesan.disabled = true; // Disable the button after clicking

  hasilPesanan.innerHTML =
    "<h3>Ringkasan Pesanan</h3>" +
    "<p>Nama: " + nama + "</p>" +
    "<p>Menu: " + item.namaMenu + " (Rp" + item.harga.toLocaleString("id-ID") + ")</p>" +
    "<p>Jumlah: " + jumlah + "</p>" +
    "<p>Alamat: " + alamat + "</p>" +
    "<p>Level Pedas: " + levelPedas.charAt(0).toUpperCase() + levelPedas.slice(1) + "</p>" +
    "<p>Subtotal: Rp" + (item.harga * jumlah).toLocaleString("id-ID") + "</p>" +
    "<p>Ongkir: Rp" + ongkir.toLocaleString("id-ID") + "</p>" +
    "<p>" + keteranganDiskon + "</p>" +
    "<p><strong>Total Bayar: Rp" + totalsemua.toLocaleString("id-ID") + "</strong></p>";
});

const tombolReset = document.getElementById("tombol-reset");
tombolReset.addEventListener("click", function () {
  document.getElementById("nama").value = "";
  document.getElementById("jumlah").value = "";
  document.getElementById("menu").value = "original";
  document.getElementById("level").value = "ringan";
  document.getElementById("alamat").value = "";
  hasilPesanan.innerHTML = "";
  tombolPesan.disabled = false; // Enable the button after resetting
});
>>>>>>> 210b244b23b4179e4e4a456d994326b3d2ffbeed
