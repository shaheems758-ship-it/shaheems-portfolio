
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuBtn.innerHTML = navLinks.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-level');
    
    skillBars.forEach(bar => {
        const barPosition = bar.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (barPosition < screenPosition && !bar.style.width) {
            let width = 0;
            if (bar.classList.contains('html')) width = '95%';
            else if (bar.classList.contains('css')) width = '90%';
            else if (bar.classList.contains('js')) width = '85%';
            else if (bar.classList.contains('python')) width = '88%';
            else if (bar.classList.contains('ml')) width = '50%';
            else if (bar.classList.contains('db')) width = '80%';
            else if (bar.classList.contains('vscode')) width = '95%';
            else if (bar.classList.contains('responsive')) width = '92%';
            
            bar.style.width = width;
        }
    });
}

window.addEventListener('load', animateSkillBars);
window.addEventListener('scroll', animateSkillBars);

const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const successMsg = document.getElementById('successMsg');

function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    let isValid = true;
    
    nameError.style.display = 'none';
    emailError.style.display = 'none';
    messageError.style.display = 'none';
    successMsg.style.display = 'none';
    
    if (nameInput.value.trim() === '') {
        nameError.textContent = 'Please enter your name';
        nameError.style.display = 'block';
        isValid = false;
    }
    
    if (emailInput.value.trim() === '') {
        emailError.textContent = 'Please enter your email';
        emailError.style.display = 'block';
        isValid = false;
    } else if (!validateEmail(emailInput.value.trim())) {
        emailError.textContent = 'Please enter a valid email';
        emailError.style.display = 'block';
        isValid = false;
    }
    
    if (messageInput.value.trim() === '') {
        messageError.textContent = 'Please enter your message';
        messageError.style.display = 'block';
        isValid = false;
    }
    

    if (isValid) {
        successMsg.style.display = 'flex';
        
        contactForm.reset();
        
        setTimeout(() => {
            successMsg.style.display = 'none';
        }, 5000);
    }
});

function animateStats() {
    const stats = document.querySelectorAll('.stat h3');
    
    stats.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target + '+';
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current) + '+';
            }
        }, 30);
    });
}

function checkStatsAnimation() {
    const statsSection = document.querySelector('.about-stats');
    if (statsSection) {
        const sectionPosition = statsSection.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;
        
        if (sectionPosition < screenPosition) {
            animateStats();
            window.removeEventListener('scroll', checkStatsAnimation);
        }
    }
}

window.addEventListener('scroll', checkStatsAnimation);

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 0';
        navbar.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
    } else {
        navbar.style.padding = '20px 0';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});