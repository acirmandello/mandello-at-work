// JavaScript baseado no Frappe UI
document.addEventListener('DOMContentLoaded', function() {
    
    // Botão de menu da navbar em dispositivos móveis
    const navbarToggle = document.getElementById('navbar-toggle');
    const navbarMenu = document.querySelector('.navbar-menu');
    
    if (navbarToggle && navbarMenu) {
        navbarToggle.addEventListener('click', function() {
            navbarMenu.classList.toggle('active');
        });
    }
    
    // Scroll suave para os links de navegação
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Contabilizar a navbar fixa
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Fechar o menu móvel se estiver aberto
                if (navbarMenu) {
                    navbarMenu.classList.remove('active');
                }
            }
        });
    });
    
    // Destacar o link de navegação ativo
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    // Listener do scroll
    window.addEventListener('scroll', updateActiveNavLink);
    
    // Contact Form Handling
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            // Desabilitar o botão e mostrar o carregamento
            submitBtn.disabled = true;
            submitBtn.textContent = 'Enviando...';
            
            // Coletar os dados do formulário
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Enviar via fetch
            fetch(this.action, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            })
            .then(response => response.json())
            .then(result => {
                showMessage('Mensagem enviada com sucesso! Entrarei em contato em breve.', 'success');
                this.reset();
            })
            .catch(error => {
                showMessage('Erro ao enviar mensagem. Tente novamente ou use o email direto.', 'error');
            })
            .finally(() => {
                // Reabilitar o botão
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            });
        });
    }
    
    // Validação de email em tempo real
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            const email = this.value;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (email && !emailRegex.test(email)) {
                this.classList.add('error');
                showFieldMessage(this, 'Email inválido');
            } else {
                this.classList.remove('error');
                hideFieldMessage(this);
            }
        });
    }
    
    // Função de exibição de mensagem
    function showMessage(message, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = message;
        
        document.body.appendChild(messageDiv);
        
        // Remover a mensagem após 5 segundos
        setTimeout(() => {
            messageDiv.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.parentNode.removeChild(messageDiv);
                }
            }, 300);
        }, 5000);
    }
    
    // Função de exibição de mensagem de erro no campo
    function showFieldMessage(field, message) {
        hideFieldMessage(field);
        const messageEl = document.createElement('div');
        messageEl.className = 'field-error';
        messageEl.textContent = message;
        field.parentNode.appendChild(messageEl);
    }
    
    // Função de esconder a mensagem de erro no campo
    function hideFieldMessage(field) {
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
    }
    
    // Observer do Intersection para as animações
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elementos para a animação
    const animateElements = document.querySelectorAll('.card, .tool-card, .content-item');
    animateElements.forEach(el => {
        observer.observe(el);
    });
    
    // Adicionar CSS para as animações
    const style = document.createElement('style');
    style.textContent = `
        .card, .tool-card, .content-item {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .card.animate-in, .tool-card.animate-in, .content-item.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .nav-link.active {
            color: var(--primary-600) !important;
            background: var(--primary-50) !important;
        }
        
        @media (max-width: 768px) {
            .navbar-menu.active {
                display: flex;
                flex-direction: column;
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: white;
                box-shadow: var(--shadow-lg);
                padding: var(--spacing-lg);
                gap: var(--spacing-md);
            }
        }
        
        @keyframes slideOut {
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        .field-error {
            color: var(--error-500);
            font-size: 0.875rem;
            margin-top: 0.25rem;
        }
    `;
    document.head.appendChild(style);
    
    // Inicializar o link de navegação ativo
    updateActiveNavLink();
    
    // Adicionar animação de carregamento
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });
    
    // Adicionar CSS para o estado de carregamento
    const loadingStyle = document.createElement('style');
    loadingStyle.textContent = `
        body:not(.loaded) {
            overflow: hidden;
        }
        
        body:not(.loaded)::before {
            content: '';
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: white;
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        body:not(.loaded)::after {
            content: '';
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 40px;
            height: 40px;
            border: 3px solid var(--gray-200);
            border-top: 3px solid var(--primary-600);
            border-radius: 50%;
            animation: spin 1s linear infinite;
            z-index: 10000;
        }
        
        @keyframes spin {
            0% { transform: translate(-50%, -50%) rotate(0deg); }
            100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
    `;
    document.head.appendChild(loadingStyle);
});
