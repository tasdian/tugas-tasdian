// Data obat tanpa database
const obat = [
    {
        nama: "Paracetamol Anak",
        harga: 15000,
        stok: 20
    },
    {
        nama: "obat cacing anak",
        harga: 25000,
        stok: 15
    },
    {
        nama: "Obat Batuk Anak",
        harga: 18000,
        stok: 10
    },
    {
        nama: "obat campak Anak",
        harga: 30000,
        stok: 25
    },
    {
        nama: "Minyak Telon",
        harga: 12000,
        stok: 20
    },
    {
        nama: "Salep Kulit Anak",
        harga: 20000,
        stok: 10
    }
];

let keranjang = [];

// Menampilkan daftar obat
function tampilObat(data = obat) {
    const tempat = document.getElementById("daftar-obat");

    tempat.innerHTML = "";

    data.forEach((item) => {
        tempat.innerHTML += `
            <div class="card">
                <h3>${item.nama}</h3>
                <p>Harga: Rp ${item.harga.toLocaleString("id-ID")}</p>
                <p>Stok: ${item.stok}</p>
                <button onclick="tambah('${item.nama}')">
                    Tambah ke Keranjang
                </button>
            </div>
        `;
    });
}

// Pencarian obat
function cariObat() {
    const keyword = document
        .getElementById("cari").value.toLowerCase();

    const hasil = obat.filter(item =>
        item.nama.toLowerCase().includes(keyword)
    );

    tampilObat(hasil);
}

// Tambah obat
function tambah(nama) {
    const item = obat.find(o => o.nama === nama);

    if (item.stok <= 0) {
        alert("Stok obat habis!");
        return;
    }

    const ada = keranjang.find(o => o.nama === nama);

    if (ada) {
        ada.jumlah++;
    } else {
        keranjang.push({
            nama: item.nama,
            harga: item.harga,
            jumlah: 1
        });
    }

    item.stok--;

    tampilObat();
    tampilKeranjang();
}

// Menampilkan keranjang
function tampilKeranjang() {
    const tempat = document.getElementById("keranjang");

    tempat.innerHTML = "";

    let total = 0;

    keranjang.forEach((item, index) => {
        let subtotal = item.harga * item.jumlah;
        total += subtotal;

        tempat.innerHTML += `
            <tr>
                <td>${item.nama}</td>
                <td>Rp ${item.harga.toLocaleString("id-ID")}</td>
                <td>${item.jumlah}</td>
                <td>Rp ${subtotal.toLocaleString("id-ID")}</td>
                <td>
                    <button class="hapus"
                    onclick="hapus(${index})">
                        Hapus
                    </button>
                </td>
            </tr>
        `;
    });

    document.getElementById("total").innerText =
        total.toLocaleString("id-ID");

    document.getElementById("kembalian").innerText = "0";
}

// Menghapus obat
function hapus(index) {
    const item = keranjang[index];

    const dataObat = obat.find(
        o => o.nama === item.nama
    );

    dataObat.stok += item.jumlah;

    keranjang.splice(index, 1);

    tampilObat();
    tampilKeranjang();
}

// Proses pembayaran
function prosesPembayaran() {
    if (keranjang.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    const total = keranjang.reduce(
        (jumlah, item) =>
            jumlah + item.harga * item.jumlah, 0
    );

    const bayar = Number(
        document.getElementById("bayar").value
    );

    if (!Number.isFinite(bayar) || bayar < total) {
        alert("Uang pembayaran tidak mencukupi!");
        return;
    }

    const kembali = bayar - total;

    document.getElementById("kembalian").innerText =
        kembali.toLocaleString("id-ID");

    let isiStruk = `
        <div class="card">
            <h2>STRUK PEMBELIAN</h2>
            <p>Apotek Sehat Anak</p>
            <hr>
    `;

    keranjang.forEach(item => {
        isiStruk += `
            <p>${item.nama} x ${item.jumlah}</p>
            <p>Rp ${(item.harga * item.jumlah)
                .toLocaleString("id-ID")}</p>
        `;
    });

    isiStruk += `
        <hr>
        <p>Total: Rp ${total.toLocaleString("id-ID")}</p>
        <p>Bayar: Rp ${bayar.toLocaleString("id-ID")}</p>
        <p>Kembalian: Rp ${kembali.toLocaleString("id-ID")}</p>
        <h3>Terima Kasih!</h3>
        <button onclick="window.print()">Cetak Struk</button>
        </div>
    `;

    document.getElementById("struk").innerHTML =
        isiStruk;

    // Kosongkan transaksi
    keranjang = [];
    tampilObat();
    tampilKeranjang();

    document.getElementById("bayar").value = "";
}

// Jalankan aplikasi
tampilObat();