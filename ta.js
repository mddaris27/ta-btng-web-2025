document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const nama = document.getElementById('nama').value.trim();
  const email = document.getElementById('email').value.trim();
  const pesan = document.getElementById('pesan').value.trim();
  const messageEl = document.getElementById('message');

  // Reset pesan sebelumnya
  messageEl.style.display = 'none';

  // Validasi
  if (!nama || !email || !pesan) {
    messageEl.textContent = 'Semua kolom wajib diisi!';
    messageEl.className = 'error';
    return;
  }

  // Validasi email sederhana
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    messageEl.textContent = 'Format email tidak valid!';
    messageEl.className = 'error';
    return;
  }

  // Sukses!
  messageEl.textContent = `Terima kasih, ${nama}! Pesan Anda telah diterima.`;
  messageEl.className = 'success';

  // Opsional: reset form
  this.reset();
});