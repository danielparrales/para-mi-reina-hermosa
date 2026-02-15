// 1. CONFIGURACIÓN: Cambia esta fecha por la tuya (Año, Mes-1, Día, Hora, Minuto)
// Nota: Enero es 0, Febrero es 1, etc.
const startDate = new Date(2022, 11, 27, 0, 0, 0); 

function updateCounter() {
    const now = new Date();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById('days').innerText = days;
    document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
    document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');
}

// 2. Crear los corazones del árbol en forma de copa
function createTreeHearts() {
    const crown = document.getElementById('heart-crown');
    const totalHearts = 100;

    for (let i = 0; i < totalHearts; i++) {
        const heart = document.createElement('div');
        heart.className = 'leaf-heart';
        
        // Posicionamiento aleatorio dentro de un área circular/corazón
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 100;
        const x = Math.cos(angle) * radius + 110;
        const y = Math.sin(angle) * radius + 80;

        heart.style.left = `${x}px`;
        heart.style.top = `${y}px`;
        heart.style.animationDelay = `${Math.random() * 2}s`;
        heart.style.backgroundColor = i % 2 === 0 ? '#ff4d6d' : '#ff8fa3';
        
        crown.appendChild(heart);
    }
}

// 3. Corazones flotantes de fondo
function createBackgroundHearts() {
    const container = document.getElementById('floating-hearts');
    setInterval(() => {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.className = 'bg-heart';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
        heart.style.duration = (Math.random() * 3 + 3) + 's';
        container.appendChild(heart);

        setTimeout(() => heart.remove(), 6000);
    }, 300);
}

// Inicializar todo
setInterval(updateCounter, 1000);
createTreeHearts();
createBackgroundHearts();
updateCounter();