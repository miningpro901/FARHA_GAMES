const startButton = document.getElementById('start-button');

if (startButton) {
    startButton.addEventListener('click', () => {
        // إضافة تأثير بسيط قبل الانتقال
        document.body.style.opacity = '0';
        document.body.style.transition = '0.5s';
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 500);
    });
}