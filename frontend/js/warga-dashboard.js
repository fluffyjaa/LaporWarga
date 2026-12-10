
document.addEventListener("DOMContentLoaded", () => {
    // Data contoh sementara sebelum database terhubung
    const laporan = [
        {
            id: 1,
            judul: "Jalan rusak",
            kategori: "Infrastruktur",
            tanggal: "2026-12-01",
            status: "Menunggu"
        },
        {
            id: 2,
            judul: "Lampu jalan mati",
            kategori: "Fasilitas Umum",
            tanggal: "2026-12-03",
            status: "Diproses"
        },
        {
            id: 3,
            judul: "Sampah menumpuk",
            kategori: "Kebersihan",
            tanggal: "2026-12-05",
            status: "Selesai"
        }
    ];

    // Menghitung jumlah laporan berdasarkan status
    const totalLaporan = laporan.length;

    const laporanDiproses = laporan.filter(
        item => item.status === "Diproses"
    ).length;

    const laporanSelesai = laporan.filter(
        item => item.status === "Selesai"
    ).length;

    // Menampilkan statistik ke dashboard
    const totalElement = document.getElementById("total-laporan");
    const prosesElement = document.getElementById("laporan-diproses");
    const selesaiElement = document.getElementById("laporan-selesai");

    if (totalElement) {
        totalElement.textContent = totalLaporan;
    }

    if (prosesElement) {
        prosesElement.textContent = laporanDiproses;
    }

    if (selesaiElement) {
        selesaiElement.textContent = laporanSelesai;
    }

    // Menampilkan data laporan ke tabel
    const tabelBody = document.getElementById("laporan-table-body");

    if (tabelBody) {
        tabelBody.innerHTML = "";

        laporan.forEach(item => {
            const row = document.createElement("tr");

            const statusClass = item.status
                .toLowerCase()
                .replace(/\s+/g, "-");

            row.innerHTML = `
                <td>${item.id}</td>
                <td>${item.judul}</td>
                <td>${item.kategori}</td>
                <td>${item.tanggal}</td>
                <td>
                    <span class="status ${statusClass}">
                        ${item.status}
                    </span>
                </td>
            `;

            tabelBody.appendChild(row);
        });
    }

    console.log("Dashboard warga berhasil dimuat");
});
