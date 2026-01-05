const cursor = document.getElementById('cursor');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

const ctaButton = document.getElementById('ctaButton');
const alertMessage = document.getElementById('alertMessage');

ctaButton.addEventListener('click', () => {
    alertMessage.classList.add('show');
    
    setTimeout(() => {
        alertMessage.classList.remove('show');
    }, 3000);
});

const navButtons = document.querySelectorAll('.nav-btn');

navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        navButtons.forEach(b => b.classList.remove('active'));

        btn.classList.add('active');

        const targetSection = btn.getAttribute('data-section');
        const section = document.getElementById(targetSection);
        
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

const floatingBlocksContainer = document.getElementById('floatingBlocks');
const blockColors = [
    '#7a7a7a', // stone
    '#8b6f47', // dirt
    '#5c8a3f', // grass
    '#3a3a3a', // coal
    '#b8b8b8', // iron
    '#7cfc00', // emerald
];

function createFloatingBlocks() {
    for (let i = 0; i < 25; i++) {
        const block = document.createElement('div');
        const size = 30 + Math.random() * 40;
        
        block.style.position = 'absolute';
        block.style.width = size + 'px';
        block.style.height = size + 'px';
        block.style.backgroundColor = blockColors[Math.floor(Math.random() * blockColors.length)];
        block.style.border = '2px solid #000';
        block.style.opacity = '0.15';
        block.style.left = Math.random() * 100 + '%';
        block.style.top = Math.random() * 100 + '%';
        
        const duration = 4 + Math.random() * 6;
        const delay = Math.random() * 3;
        
        block.style.animation = `floatBlock ${duration}s ease-in-out ${delay}s infinite`;
        
        floatingBlocksContainer.appendChild(block);
    }
}

const style = document.createElement('style');
style.textContent = `
    @keyframes floatBlock {
        0%, 100% {
            transform: translateY(0) rotate(0deg);
        }
        50% {
            transform: translateY(-30px) rotate(180deg);
        }
    }
`;
document.head.appendChild(style);

createFloatingBlocks();

const skillBars = document.querySelectorAll('.skill-fill');

const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
};

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillBar = entry.target;
            const width = skillBar.style.width;
            skillBar.style.width = '0%';
            
            setTimeout(() => {
                skillBar.style.width = width;
            }, 100);
            
            skillObserver.unobserve(skillBar);
        }
    });
}, observerOptions);

skillBars.forEach(bar => {
    skillObserver.observe(bar);
});

const expCards = document.querySelectorAll('.exp-card');

const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'all 0.5s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 50);
            }, index * 100);
            
            cardObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

expCards.forEach(card => {
    card.style.opacity = '0';
    cardObserver.observe(card);
});

const sections = document.querySelectorAll('section');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            
            navButtons.forEach(btn => {
                if (btn.getAttribute('data-section') === sectionId) {
                    navButtons.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                }
            });
        }
    });
}, {
    threshold: 0.3
});

sections.forEach(section => {
    sectionObserver.observe(section);
});

let scrollY = 0;

window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
    
    const blocks = floatingBlocksContainer.children;
    Array.from(blocks).forEach((block, index) => {
        const speed = 0.1 + (index % 5) * 0.05;
        const yPos = -(scrollY * speed);
        block.style.transform = `translateY(${yPos}px) rotate(${scrollY * 0.1}deg)`;
    });
});

const infoItems = document.querySelectorAll('.info-item');

infoItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.backgroundColor = '#3a3a3a';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.backgroundColor = '#2a2a2a';
    });
});

const contactBoxes = document.querySelectorAll('.contact-box');

contactBoxes.forEach((box, index) => {
    box.style.opacity = '0';
    box.style.transform = 'scale(0.8)';
    
    setTimeout(() => {
        box.style.transition = 'all 0.5s ease';
        box.style.opacity = '1';
        box.style.transform = 'scale(1)';
    }, 200 + index * 100);
});

const statValues = document.querySelectorAll('.stat-value');

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const text = target.textContent;
            const hasPlus = text.includes('+');
            const number = parseInt(text);
            
            if (!isNaN(number)) {
                let current = 0;
                const increment = number / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= number) {
                        current = number;
                        clearInterval(timer);
                    }
                    target.textContent = Math.floor(current) + (hasPlus ? '+' : '');
                }, 30);
            }
            
            counterObserver.unobserve(target);
        }
    });
}, observerOptions);

statValues.forEach(stat => {
    counterObserver.observe(stat);
});

document.querySelectorAll('button, .nav-btn, .contact-box').forEach(element => {
    element.addEventListener('click', () => {
        console.log('🎮 *Minecraft click sound*');
    });
});

let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiPattern.join(',')) {
        document.body.style.animation = 'rainbow 2s infinite';
        
        const easterEggStyle = document.createElement('style');
        easterEggStyle.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(easterEggStyle);
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 10000);
        
        console.log('🎉 Easter Egg Activated! Rainbow Mode!');
    }
});

console.log('⛏️ Portfolio Loaded Successfully!');
console.log('💎 All systems operational. Ready to mine some code!');