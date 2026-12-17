async function setStatusLaporanValidasi(id, statusTarget) {
    const idx = state.laporanValidasi.findIndex(l => String(l.id) === String(id));
    if (idx === -1) return;

    let alasan = '';
    if (statusTarget === 'Ditolak') {
        const defaultSaran = state.laporanValidasi[idx].detectedMotor
            ? 'Terindikasi naik kendaraan / motor'
            : (state.laporanValidasi[idx].detectedWalk
                ? 'Dominan jalan kaki (pace di bawah zona jogging)'
                : 'Screenshot Strava / foto selfie tidak sesuai');

        const inputAlasan = prompt(
            'Masukkan alasan penolakan agar atlet mengetahui bagian yang harus diperbaiki:\n' +
            'Contoh: Terindikasi naik motor / Dominan jalan kaki / Screenshot Strava tidak sesuai',
            defaultSaran
        );

        if (inputAlasan === null) return; // Pelatih membatalkan aksi Tolak
        alasan = inputAlasan.trim() || defaultSaran;
    }

    state.laporanValidasi[idx].status = statusTarget;
    state.laporanValidasi[idx].alasanPenolakan = statusTarget === 'Ditolak' ? alasan : '';
    saveStorage('laporanValidasi', state.laporanValidasi);

    if (typeof window.pushToFirebaseRT === 'function') {
        window.pushToFirebaseRT('laporanValidasi', state.laporanValidasi);
    }

    renderSidebar();
    renderContent();
    showToast(`Laporan berhasil diubah ke status: ${statusTarget}`, 'success');

    if (typeof syncDataToSpreadsheet === 'function') {
        await syncDataToSpreadsheet();
    }
}

function deleteRiwayatValidasi(id) {
    if (!confirm("Apakah Anda yakin ingin menghapus riwayat validasi ini?")) return;

    // 1. Hapus dari state
    state.laporanValidasi = (state.laporanValidasi || []).filter(item => String(item.id) !== String(id));

    // 2. Simpan ke LocalStorage sesuai key sistem
    saveStorage('laporanValidasi', state.laporanValidasi);

    // 3. Backup otomatis ke Google Spreadsheet
    if (typeof syncDataToSpreadsheet === 'function') {
        syncDataToSpreadsheet();
    }

    // 4. Render ulang UI
    renderSidebar();
    renderContent();
    showToast("Riwayat validasi berhasil dihapus!", "success");
}