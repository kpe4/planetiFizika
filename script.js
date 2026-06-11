const canvas = document.getElementById('solarSystem');
const ctx = canvas.getContext('2d');
const speedSlider = document.getElementById('speed');
const pauseBtn = document.getElementById('pause');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const centerX = canvas.width / 2;
const centerY = canvas.height / 2;

let speed = 0.1;
let isPaused = false;

let cameraX = 0;
let cameraY = 0;
let zoom = 1;

let isDragging = false;
let lastMouseX = 0;
let lastMouseY = 0;
let dragDistance = 0;

const stars = [];
for (let i = 0; i < 300; i++) {
    stars.push({
        x: Math.random() * 4000 - 2000,
        y: Math.random() * 4000 - 2000,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.8 + 0.2
    });
}

function drawStars() {
    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(centerX + star.x, centerY + star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.fill();
    });
}

const planets = [
    {
        name: 'Меркурий',
        color: '#8C7853',
        radius: 4,
        distance: 40,
        speed: 4.74,
        angle: 0,
        wiki: 'https://ru.wikipedia.org/wiki/Меркурий'
    },
    {
        name: 'Венера',
        color: '#FFC649',
        radius: 6,
        distance: 60,
        speed: 3.5,
        angle: 0,
        wiki: 'https://ru.wikipedia.org/wiki/Венера'
    },
    {
        name: 'Земля',
        color: '#6B93D6',
        radius: 6.5,
        distance: 85,
        speed: 2.98,
        angle: 0,
        wiki: 'https://ru.wikipedia.org/wiki/Земля'
    },
    {
        name: 'Марс',
        color: '#C1440E',
        radius: 5,
        distance: 110,
        speed: 2.41,
        angle: 0,
        wiki: 'https://ru.wikipedia.org/wiki/Марс'
    },
    {
        name: 'Юпитер',
        color: '#D8CA9D',
        radius: 18,
        distance: 160,
        speed: 1.31,
        angle: 0,
        wiki: 'https://ru.wikipedia.org/wiki/Юпитер'
    },
    {
        name: 'Сатурн',
        color: '#F4D59E',
        radius: 15,
        distance: 210,
        speed: 0.97,
        angle: 0,
        wiki: 'https://ru.wikipedia.org/wiki/Сатурн'
    },
    {
        name: 'Уран',
        color: '#D1E7E7',
        radius: 10,
        distance: 260,
        speed: 0.68,
        angle: 0,
        wiki: 'https://ru.wikipedia.org/wiki/Уран'
    },
    {
        name: 'Нептун',
        color: '#5B5DDF',
        radius: 9.5,
        distance: 310,
        speed: 0.54,
        angle: 0,
        wiki: 'https://ru.wikipedia.org/wiki/Нептун'
    }
];

function drawSun() {
    const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 35);
    gradient.addColorStop(0, '#FDB813');
    gradient.addColorStop(0.5, '#F7931E');
    gradient.addColorStop(1, '#D2691E');
    
    ctx.beginPath();
    ctx.arc(centerX, centerY, 30, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
}

function drawOrbit(distance) {
    ctx.beginPath();
    ctx.arc(centerX, centerY, distance, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.stroke();
}

function drawPlanet(planet) {
    const x = centerX + planet.distance * Math.cos(planet.angle);
    const y = centerY + planet.distance * Math.sin(planet.angle);
    
    if (planet.name === 'Сатурн') {
        ctx.beginPath();
        ctx.ellipse(x, y, planet.radius * 1.8, planet.radius * 0.5, Math.PI / 6, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(210, 180, 140, 0.7)';
        ctx.lineWidth = 3;
        ctx.stroke();
    }
    
    ctx.beginPath();
    ctx.arc(x, y, planet.radius, 0, Math.PI * 2);
    ctx.fillStyle = planet.color;
    ctx.fill();
    
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    
    const screenX = (x - canvas.width / 2) * zoom + canvas.width / 2 + cameraX;
    const screenY = (y - canvas.height / 2) * zoom + canvas.height / 2 + cameraY;
    
    ctx.fillStyle = '#fff';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(planet.name, screenX, screenY + planet.radius * zoom + 15);
    
    ctx.restore();
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    ctx.save();
    ctx.translate(canvas.width / 2 + cameraX, canvas.height / 2 + cameraY);
    ctx.scale(zoom, zoom);
    ctx.translate(-canvas.width / 2, -canvas.height / 2);
    
    drawStars();
    drawSun();
    
    planets.forEach(planet => {
        drawOrbit(planet.distance);
    });
    
    planets.forEach(planet => {
        if (!isPaused) {
            planet.angle += planet.speed * speed * 0.001;
        }
        drawPlanet(planet);
    });
    
    ctx.restore();
    
    requestAnimationFrame(animate);
}

speedSlider.addEventListener('input', (e) => {
    speed = e.target.value / 100;
});

pauseBtn.addEventListener('click', () => {
    isPaused = !isPaused;
    pauseBtn.textContent = isPaused ? 'Продолжить' : 'Пауза';
});

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    dragDistance = 0;
});

canvas.addEventListener('mousemove', (e) => {
    const dx = e.clientX - lastMouseX;
    const dy = e.clientY - lastMouseY;
    
    if (isDragging) {
        cameraX += dx;
        cameraY += dy;
        dragDistance += Math.sqrt(dx * dx + dy * dy);
    }
    
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;

    // Проверка наведения на планету для курсора
    let hovering = false;
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    planets.forEach(planet => {
        const x = centerX + planet.distance * Math.cos(planet.angle);
        const y = centerY + planet.distance * Math.sin(planet.angle);
        const screenX = (x - canvas.width / 2) * zoom + canvas.width / 2 + cameraX;
        const screenY = (y - canvas.height / 2) * zoom + canvas.height / 2 + cameraY;
        
        const dist = Math.sqrt((mouseX - screenX) ** 2 + (mouseY - screenY) ** 2);
        if (dist < planet.radius * zoom + 10) { // +10 для удобства попадания
            hovering = true;
        }
    });

    canvas.style.cursor = hovering ? 'pointer' : 'default';
});

canvas.addEventListener('mouseup', (e) => {
    if (isDragging && dragDistance < 5) {
        // Это был клик, а не перетаскивание
        const mouseX = e.clientX;
        const mouseY = e.clientY;

        planets.forEach(planet => {
            const x = centerX + planet.distance * Math.cos(planet.angle);
            const y = centerY + planet.distance * Math.sin(planet.angle);
            const screenX = (x - canvas.width / 2) * zoom + canvas.width / 2 + cameraX;
            const screenY = (y - canvas.height / 2) * zoom + canvas.height / 2 + cameraY;
            
            const dist = Math.sqrt((mouseX - screenX) ** 2 + (mouseY - screenY) ** 2);
            if (dist < planet.radius * zoom + 10) {
                window.open(planet.wiki, '_blank');
            }
        });
    }
    isDragging = false;
});

canvas.addEventListener('mouseleave', () => {
    isDragging = false;
});

canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const zoomFactor = e.deltaY > 0 ? 0.95 : 1.05;
    zoom *= zoomFactor;
    zoom = Math.max(0.1, Math.min(5, zoom));
});

animate();