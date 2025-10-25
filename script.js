// JavaScript functionality for the e-commerce website

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Login modal functionality
    const loginBtn = document.getElementById('loginBtn');
    const modal = document.getElementById('loginModal');
    const closeBtn = document.querySelector('.close');

    loginBtn.addEventListener('click', function() {
        modal.style.display = 'block';
    });

    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Login form submission
    const loginForm = document.querySelector('.login-form');
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // Simple validation
        if (username && password) {
            alert('เข้าสู่ระบบสำเร็จ!');
            modal.style.display = 'none';
            loginBtn.textContent = 'ออกจากระบบ';
            loginBtn.classList.add('logout');
        } else {
            alert('กรุณากรอกข้อมูลให้ครบถ้วน');
        }
    });

    // Logout functionality
    loginBtn.addEventListener('click', function() {
        if (this.classList.contains('logout')) {
            this.textContent = 'เข้าสู่ระบบ';
            this.classList.remove('logout');
            alert('ออกจากระบบแล้ว');
            return;
        }
    });

    // Add to cart functionality
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.product-price').textContent;
            
            // Create cart item
            const cartItem = {
                name: productName,
                price: productPrice,
                quantity: 1
            };
            
            // Store in localStorage
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            const existingItem = cart.find(item => item.name === productName);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push(cartItem);
            }
            
            localStorage.setItem('cart', JSON.stringify(cart));
            
            // Show confirmation
            this.textContent = 'เพิ่มแล้ว!';
            this.style.backgroundColor = '#4CAF50';
            
            setTimeout(() => {
                this.textContent = 'เพิ่มในตะกร้า';
                this.style.backgroundColor = '#4a4a4a';
            }, 2000);
        });
    });

    // Top-up form submission
    const topupForm = document.querySelector('.topup-form');
    const topupButton = document.querySelector('.topup-button');
    
    topupButton.addEventListener('click', function() {
        const amount = document.getElementById('amount').value;
        const paymentMethod = document.getElementById('payment-method').value;
        
        if (!amount || amount <= 0) {
            alert('กรุณาใส่จำนวนเงินที่ถูกต้อง');
            return;
        }
        
        // Simulate top-up process
        this.textContent = 'กำลังประมวลผล...';
        this.disabled = true;
        
        setTimeout(() => {
            alert(`เติมเงิน ${amount} บาท สำเร็จ!\nวิธีการชำระ: ${getPaymentMethodName(paymentMethod)}`);
            this.textContent = 'เติมเงิน';
            this.disabled = false;
            document.getElementById('amount').value = '';
        }, 2000);
    });

    // Helper function to get payment method name
    function getPaymentMethodName(method) {
        const methods = {
            'credit-card': 'บัตรเครดิต',
            'bank-transfer': 'โอนเงิน',
            'promptpay': 'พร้อมเพย์'
        };
        return methods[method] || method;
    }

    // CTA button functionality
    const ctaButton = document.querySelector('.cta-button');
    ctaButton.addEventListener('click', function() {
        document.querySelector('#products').scrollIntoView({
            behavior: 'smooth'
        });
    });

    // Active navigation link highlighting
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Initialize cart count display
    updateCartCount();
    
    function updateCartCount() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        // You can add a cart icon with count here if needed
        if (totalItems > 0) {
            console.log(`ตะกร้าของคุณมี ${totalItems} รายการ`);
        }
    }

    // Add some interactive animations
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});
