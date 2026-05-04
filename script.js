let cart = [];
        let total = 0;

        const cartBtn = document.querySelectorAll('.cart-btn');
        const cartCount = document.getElementById('cart-count');
        const cartList = document.getElementById('cart-items-list');
        const totalPriceDisplay = document.getElementById('total-price');
        const cartModal = document.getElementById('cart-modal');
        const cartIcon = document.getElementById('cart-icon');
        
        const paymentModal = document.getElementById('payment-modal');
        const overlay = document.getElementById('overlay');
        const checkoutBtn = document.getElementById('checkout-btn');
        const closePayment = document.getElementById('close-payment');
        const paymentDetails = document.getElementById('payment-details');
        const confirmPaymentBtn = document.getElementById('confirm-payment');

        // 1. TAMBAH BARANG
        cartBtn.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const productBox = btn.parentElement;
                const name = productBox.querySelector('h3').innerText;
                const priceText = productBox.querySelector('.price').innerText;
                const price = parseInt(priceText.replace(/[^0-9]/g, ''));

                cart.push({ name, price });
                total += price;
                updateCartUI();
                
                btn.style.transform = "scale(0.8)";
                setTimeout(() => btn.style.transform = "scale(1)", 100);
            });
        });

        // 2. HAPUS BARANG
        function removeItem(index) {
            total -= cart[index].price;
            cart.splice(index, 1);
            updateCartUI();
        }

        // 3. UPDATE TAMPILAN KERANJANG
        function updateCartUI() {
            cartCount.innerText = cart.length;
            if (cart.length === 0) {
                cartList.innerHTML = '<li id="empty-msg">Keranjang masih kosong</li>';
            } else {
                cartList.innerHTML = "";
                cart.forEach((item, index) => {
                    const li = document.createElement('li');
                    li.style.cssText = "display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; background:#222; padding:8px; border-radius:5px;";
                    li.innerHTML = `
                        <div>
                            <div style="font-weight:bold; font-size:12px;">${item.name}</div>
                            <div style="color:#ff4d05; font-size:12px;">Rp ${item.price.toLocaleString('id-ID')}</div>
                        </div>
                        <i class="fa-solid fa-trash-can" onclick="removeItem(${index})" style="color:#ff4d05; cursor:pointer; font-size:14px;"></i>
                    `;
                    cartList.appendChild(li);
                });
            }
            totalPriceDisplay.innerText = "Rp " + total.toLocaleString('id-ID');
        }

        cartIcon.onclick = () => cartModal.style.display = cartModal.style.display === "none" ? "block" : "none";

        checkoutBtn.onclick = () => {
            if (cart.length === 0) { alert("Keranjang kosong!"); return; }
            cartModal.style.display = "none";
            paymentModal.style.display = "block";
            overlay.style.display = "block";
            document.getElementById('final-total').innerText = "Total Tagihan: Rp " + total.toLocaleString('id-ID');
        };

        // 4. LOGIKA PILIHAN PEMBAYARAN
const options = document.querySelectorAll('.pay-option');
options.forEach(opt => {
    opt.onclick = () => {
        const type = opt.getAttribute('data-type');
        paymentDetails.style.display = "block";
        confirmPaymentBtn.style.display = "block";
        
        // Reset style semua opsi
        options.forEach(o => o.style.borderColor = "#333");
        // Highlight opsi yang dipilih
        opt.style.borderColor = "#ff4d05";

        if(type === "bank") {
            paymentDetails.innerHTML = `
                <div style="text-align: center;">
                    <strong>Transfer Bank:</strong><br>
                    <p>BCA: 123-456-7890</p>
                    <p>Mandiri: 098-765-4321</p>
                    <p>A/N Malis Jaya</p>
                </div>
            `;
        } else if(type === "qris") {
            paymentDetails.innerHTML = `
                <div style="text-align: center;">
                    <strong>QRIS / Dana:</strong><br>
                    <p style="margin-bottom: 10px;">No. HP: 0812-3456-7890</p>
                    <img src="kode qr.jpg" alt="QRIS Malis Jaya" style="width: 150px; height: 150px; border-radius: 10px; border: 5px solid white;">
                    <p style="font-size: 11px; margin-top: 10px; color: #aaa;">Scan QR di atas untuk membayar</p>
                </div>
            `;
        } else {
            paymentDetails.innerHTML = `
                <div style="text-align: center;">
                    <strong>Bayar Tunai:</strong><br>
                    <p>Silahkan lakukan pembayaran langsung di kasir toko Malis Jaya.</p>
                </div>
            `;
        }
    };
});

        // 5. KONFIRMASI AKHIR
        confirmPaymentBtn.onclick = () => {
            alert("Pesanan Diterima!\nSilahkan kirim bukti transfer ke WhatsApp Admin untuk proses pengiriman.");
            cart = []; total = 0; updateCartUI();
            paymentModal.style.display = overlay.style.display = "none";
            paymentDetails.style.display = "none";
            confirmPaymentBtn.style.display = "none";
        };

        closePayment.onclick = () => {
            paymentModal.style.display = overlay.style.display = "none";
            paymentDetails.style.display = "none";
            confirmPaymentBtn.style.display = "none";
        };