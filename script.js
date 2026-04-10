document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Mencegah halaman reload

    // 1. Reset tampilan error (sembunyikan semua pesan dulu)
    const errorDivs = ['err-nama', 'err-email', 'err-telepon', 'err-produk', 'err-alamat'];
    errorDivs.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
    });

    // 2. Ambil semua value dari field
    let isValid = true;
    const nama = document.getElementById('nama').value;
    const email = document.getElementById('email').value;
    const telepon = document.getElementById('telepon').value;
    const produk = document.getElementById('produk').value;
    const alamat = document.getElementById('alamat').value;
    const setuju = document.getElementById('setuju').checked;

    // 3. Validasi sesuai kriteria CPMK-4
    
    // Nama tidak boleh kosong
    if (!nama.trim()) { 
        document.getElementById('err-nama').classList.remove('hidden'); 
        isValid = false; 
    }
    
    // Format email valid (harus mengandung @)
    if (!email.includes('@')) { 
        document.getElementById('err-email').classList.remove('hidden'); 
        isValid = false; 
    }
    
    // Nomor telepon harus angka positif
    if (telepon === "" || parseFloat(telepon) <= 0) { 
        document.getElementById('err-telepon').classList.remove('hidden'); 
        isValid = false; 
    }
    
    // Produk wajib dipilih
    if (!produk) { 
        document.getElementById('err-produk').classList.remove('hidden'); 
        isValid = false; 
    }
    
    // Alamat tidak boleh kosong
    if (!alamat.trim()) { 
        document.getElementById('err-alamat').classList.remove('hidden'); 
        isValid = false; 
    }

    // Validasi Metode Pembayaran (Wajib Pilih Salah Satu)
    if(!pembayaran) { 
        document.getElementById('err-pembayaran').classList.remove('hidden'); 
        isValid = false; 
    }

    // 4. Jika semua valid, proses datanya
    if (isValid) {
        if (!setuju) {
            alert("Silakan centang persetujuan data terlebih dahulu.");
            return;
        }
        
        if (confirm("Halo " + nama + ", apakah data pesanan sudah benar?")) {
            alert("Pesanan kamu berhasil diproses! Terima kasih.");
            this.reset(); // Mengosongkan form kembali
            if (typeof updateSummary === "function") updateSummary(); // Reset ringkasan
        }
    }
});

// Di dalam event listener submit
const pembayaran = document.querySelector('input[name="pembayaran"]:checked');
const errPembayaran = document.getElementById('err-pembayaran');

// Reset pesan error dulu
errPembayaran.classList.add('hidden');

if (!pembayaran) {
    // Menampilkan tulisan merah jika tidak ada yang dipilih
    errPembayaran.classList.remove('hidden');
    isValid = false;
}



