// Smooth Scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });

            // Fechar menu mobile ao clicar em um link
            const navWrapper = document.querySelector('.nav-wrapper');
            if (navWrapper && navWrapper.classList.contains('active')) {
                navWrapper.classList.remove('active');
            }
        }
    });
});

// Menu Mobile Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navWrapper = document.querySelector('.nav-wrapper');
    
    if (mobileMenuToggle && navWrapper) {
        mobileMenuToggle.addEventListener('click', function() {
            navWrapper.classList.toggle('active');
            
            // Alterar ícone
            const icon = this.querySelector('i');
            if (navWrapper.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Fechar menu ao clicar fora
        document.addEventListener('click', function(event) {
            if (!navWrapper.contains(event.target) && !mobileMenuToggle.contains(event.target)) {
                navWrapper.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Animação de entrada dos elementos ao scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Animar cards
    const cards = document.querySelectorAll('.card-diferencial, .servico-card, .diferencial-item');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Formulário de contato com WhatsApp
    const form = document.getElementById('contato-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Pegar valores do formulário
            const nome = document.getElementById('nome').value;
            const email = document.getElementById('email').value;
            const telefone = document.getElementById('telefone').value;
            const mensagem = document.getElementById('mensagem').value;
            
            // Formatar mensagem para WhatsApp
            const mensagemWhatsApp = `*Nova mensagem do site!*%0A%0A` +
                                    `*Nome:* ${encodeURIComponent(nome)}%0A` +
                                    `*E-mail:* ${encodeURIComponent(email)}%0A` +
                                    `*Telefone:* ${encodeURIComponent(telefone)}%0A%0A` +
                                    `*Mensagem:*%0A${encodeURIComponent(mensagem)}`;
            
            // Número do WhatsApp da clínica (substitua pelo número real)
            // Formato: código do país + DDD + número (sem espaços, traços ou parênteses)
            const numeroWhatsApp = '5555999995678'; // Exemplo: 55 (Brasil) + 55 (DDD Santa Maria) + número
            
            // Abrir WhatsApp
            const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensagemWhatsApp}`;
            window.open(urlWhatsApp, '_blank');
            
            // Limpar formulário
            form.reset();
        });
    }

    // Adicionar efeito ao header no scroll
    let lastScroll = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });

    // Contador animado para estatísticas
    const animateCounter = (element, target) => {
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + (element.textContent.includes('%') ? '%' : '+');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + (element.textContent.includes('%') ? '%' : '+');
            }
        }, 20);
    };

    // Observar estatísticas
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const number = entry.target.querySelector('.stat-number');
                const text = number.textContent;
                const value = parseInt(text.replace(/\D/g, ''));
                animateCounter(number, value);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat').forEach(stat => {
        statsObserver.observe(stat);
    });
});
