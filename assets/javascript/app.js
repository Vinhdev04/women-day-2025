
        // Typing Effect Custom
        const texts = [
            "Để tôn vinh vẻ đẹp và sức mạnh của nữ giới Việt Nam",
            "Chúc các chị em luôn hạnh phúc, thành công và tự tin! 💖",
            "Phụ nữ là sức mạnh của xã hội và nền tảng của gia đình"
        ];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeWriter() {
            const typingElement = document.getElementById('typingText');
            const currentText = texts[textIndex];

            if (!isDeleting) {
                typingElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;

                if (charIndex === currentText.length) {
                    isDeleting = true;
                    setTimeout(typeWriter, 3500);
                    return;
                }
            } else {
                typingElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;

                if (charIndex === 0) {
                    isDeleting = false;
                    textIndex = (textIndex + 1) % texts.length;
                    setTimeout(typeWriter, 500);
                    return;
                }
            }

            setTimeout(typeWriter, isDeleting ? 50 : 80);
        }

        // Khởi tạo Swiper Slider
        var swiper = new Swiper(".mySwiper", {
            loop: true,
            spaceBetween: 30,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
                dynamicBullets: true,
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            speed: 800,
            effect: 'slide',
        });

        // Tạo hiệu ứng hạt bay
        function createParticles() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = 60;

            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 8 + 's';
                particle.style.animationDuration = (Math.random() * 15 + 20) + 's';
                particlesContainer.appendChild(particle);
            }
        }

        // Hàm mở guide
        function openGuide() {
            alert('🌹 Chào mừng bạn! Hãy cuộn xuống để khám phá toàn bộ trang web này.\n\n✨ Trang web chứa:\n- Slider với lời chúc tốt đẹp\n- 6 card chúc mừng đặc biệt\n- Hiệu ứng typing tự động\n- Animation đẹp mắt trên toàn trang\n\n💖 Chúc mừng ngày phụ nữ Việt Nam!');
            document.querySelector('.section').scrollIntoView({ behavior: 'smooth' });
        }

        // Thêm animation khi scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeInUp 0.8s ease';
                }
            });
        }, observerOptions);

        document.querySelectorAll('.section').forEach(section => {
            observer.observe(section);
        });

        createParticles();
        typeWriter();
