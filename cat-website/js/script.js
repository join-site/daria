// Плавная прокрутка к секциям
document.addEventListener('DOMContentLoaded', function() {
    console.log('Script loaded successfully'); // Отладка
    
    // Обработка кликов по навигационным ссылкам
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Для контактов скроллим к футеру
                if (targetId === '#contacts') {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                } else {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Обработка клика по кнопке "УСЛУГИ" в hero секции
    const servicesBtn = document.querySelector('.services-btn');
    console.log('Services button found:', servicesBtn); // Отладка
    
    if (servicesBtn) {
        servicesBtn.addEventListener('click', function(e) {
            console.log('Services button clicked'); // Отладка
            e.preventDefault(); // Предотвращаем стандартное поведение
            
            const servicesSection = document.querySelector('#services');
            console.log('Services section found:', servicesSection); // Отладка
            
            if (servicesSection) {
                servicesSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // Обработка кликов по кнопкам "ЗАКАЗАТЬ"
    const orderBtns = document.querySelectorAll('.order-btn');
    orderBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Здесь можно добавить логику для обработки заказа
            alert('Спасибо за интерес! Свяжитесь с нами по телефону +7 (981) 841-50-71');
        });
    });

    // Анимация появления элементов при скролле
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Наблюдаем за карточками услуг
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});