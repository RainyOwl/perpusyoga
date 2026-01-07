// JavaScript untuk validasi form transaksi
document.getElementById('formTransaksi').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Reset pesan error
    document.getElementById('errorNama').textContent = '';
    document.getElementById('errorJudul').textContent = '';
    document.getElementById('errorTanggal').textContent = '';
    document.getElementById('errorJenis').textContent = '';
    document.getElementById('errorKategori').textContent = '';
    document.getElementById('pesanSukses').textContent = '';
    
    // Ambil nilai input
    var namaPeminjam = document.getElementById('namaPeminjam').value;
    var judulBuku = document.getElementById('judulBuku').value;
    var tanggalPinjam = document.getElementById('tanggalPinjam').value;
    var jenisTransaksi = document.getElementById('jenisTransaksi').value;
    var kategoriBuku = document.getElementById('kategoriBuku').value;
    
    var valid = true;
    
    // Validasi nama peminjam
    if (namaPeminjam === '') {
        document.getElementById('errorNama').textContent = 'Nama peminjam harus diisi!';
        valid = false;
    }
    
    // Validasi judul buku
    if (judulBuku === '') {
        document.getElementById('errorJudul').textContent = 'Judul buku harus diisi!';
        valid = false;
    }
    
    // Validasi tanggal
    if (tanggalPinjam === '') {
        document.getElementById('errorTanggal').textContent = 'Tanggal pinjam harus diisi!';
        valid = false;
    }
    
    // Validasi jenis transaksi
    if (jenisTransaksi === '') {
        document.getElementById('errorJenis').textContent = 'Jenis transaksi harus dipilih!';
        valid = false;
    }
    
    // Validasi kategori buku
    if (kategoriBuku === '') {
        document.getElementById('errorKategori').textContent = 'Kategori buku harus dipilih!';
        valid = false;
    }
    
    // Jika semua valid
    if (valid) {
        document.getElementById('pesanSukses').textContent = 'Data transaksi berhasil disimpan!';
        document.getElementById('pesanSukses').style.backgroundColor = '#d4edda';
        document.getElementById('pesanSukses').style.border = '1px solid #c3e6cb';
        
        // Reset form
        document.getElementById('formTransaksi').reset();
        
        // Hilangkan pesan sukses setelah 3 detik
        setTimeout(function() {
            document.getElementById('pesanSukses').textContent = '';
            document.getElementById('pesanSukses').style.backgroundColor = '';
            document.getElementById('pesanSukses').style.border = '';
        }, 3000);
    }
});
