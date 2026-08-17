// =========================================
// 1. SETUP THE SCENE, CAMERA, & RENDERER
// =========================================
const container = document.getElementById('particle-wave-container');

// Create the 3D Scene
const scene = new THREE.Scene();

// Create the Camera (PerspectiveCamera: fieldOfView, aspectRatio, near plane, far plane)
const camera = new THREE.PerspectiveCamera(
    75, 
    window.innerWidth / window.innerHeight, 
    1, 
    10000
);
camera.position.z = 1000; // Pull camera back so we can see the particles

// =========================================
// MOUSE INTERACTIVITY
// =========================================
let mouseX = 0;
let mouseY = 0;

// Target values for smooth movement (easing/lerp)
let targetX = 0;
let targetY = 0;

// Listen for mouse movement across the window
window.addEventListener('mousemove', (event) => {
    // Normalize mouse position from -1 to 1
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
});

// Create WebGL Renderer
const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// Attach the 3D canvas to our div
container.appendChild(renderer.domElement);


// =========================================
// 2. CREATE THE 3D PARTICLE WAVE
// =========================================
const numParticlesX = 50;  // Particles across X axis
const numParticlesY = 50;  // Particles across Y axis
const separation = 100;    // Space between each particle

const particles = numParticlesX * numParticlesY;
const positions = new Float32Array(particles * 3); // 3 values per particle (x, y, z)
const scales = new Float32Array(particles);

let i = 0, j = 0;

for (let ix = 0; ix < numParticlesX; ix++) {
    for (let iy = 0; iy < numParticlesY; iy++) {
        // Spread particles out in a flat grid
        positions[i] = ix * separation - ((numParticlesX * separation) / 2); // X
        positions[i + 1] = 0;                                                 // Y
        positions[i + 2] = iy * separation - ((numParticlesY * separation) / 2); // Z

        scales[j] = 1;

        i += 3;
        j++;
    }
}

// Create BufferGeometry to hold particle data
const geometry = new THREE.BufferGeometry();
geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
geometry.setAttribute('scale', new THREE.BufferAttribute(scales, 1));

// Create Particle Material (Cyan Glowing Points)
const material = new THREE.PointsMaterial({
    color: 0x00ffcc,  // Matches your CSS cyan theme!
    size: 6,
    transparent: true,
    opacity: 0.8
});

// Build the Particle System
const particleSystem = new THREE.Points(geometry, material);
scene.add(particleSystem);


// =========================================
// 3. ANIMATION & WAVE LOGIC
// =========================================
let count = 0;

function animate() {
    requestAnimationFrame(animate);

    // Smooth easing toward target mouse position
    targetX += (mouseX - targetX) * 0.05;
    targetY += (mouseY - targetY) * 0.05;

    // Subtle camera tilt based on mouse position
    camera.position.x = targetX * 100;
    camera.position.y = targetY * 100 + 200; // Keeps height offset
    camera.lookAt(scene.position);

    // Sine wave calculation for particle movement
    const positionAttribute = geometry.attributes.position;
    const posArray = positionAttribute.array;

    let index = 0;
    for (let ix = 0; ix < numParticlesX; ix++) {
        for (let iy = 0; iy < numParticlesY; iy++) {
            // Modify Y position using combined sine waves
            posArray[index + 1] = (Math.sin((ix + count) * 0.3) * 50) + 
                                  (Math.sin((iy + count) * 0.5) * 50);
            index += 3;
        }
    }

    positionAttribute.needsUpdate = true; // Tell Three.js the positions changed
    count += 0.05;                        // Wave animation speed

    renderer.render(scene, camera);
}

// Start the animation loop
animate();


// =========================================
// 4. RESPONSIVE WINDOW RESIZE & GUARDS
// =========================================
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Disable right-click context menu
document.addEventListener('contextmenu', (event) => {
    event.preventDefault();
});
// Mobile Touch Interactivity for 3D Wave
window.addEventListener('touchmove', (event) => {
    if (event.touches.length > 0) {
        mouseX = (event.touches[0].clientX / window.innerWidth) * 2 - 1;
        mouseY = -(event.touches[0].clientY / window.innerHeight) * 2 + 1;
    }
}, { passive: true });
// =========================================
// MULTI-LANGUAGE TRANSLATION (i18n)
// =========================================
const translations = {
    en: {
        heroTitle: "Creative Developer",
        heroSubtitle: "Building modern 3D web experiences and dark glass interfaces.",
        contactBtn: "Get In Touch",
        projectsTitle: "Featured Projects"
    },
    fr: {
        heroTitle: "Développeur Créatif",
        heroSubtitle: "Création d'expériences web 3D modernes et d'interfaces sombres.",
        contactBtn: "Me Contacter",
        projectsTitle: "Projets En Vedette"
    },
    es: {
        heroTitle: "Desarrollador Creativo",
        heroSubtitle: "Creando experiencias web 3D modernas e interfaces de cristal oscuro.",
        contactBtn: "Ponerse en Contacto",
        projectsTitle: "Proyectos Destacados"
    }
};

// Function to update page content dynamically
function setLanguage(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    // Save user preference
    localStorage.setItem('selectedLang', lang);
}

// Event listener for language select dropdown
const langSelect = document.getElementById('langSelect');
if (langSelect) {
    langSelect.addEventListener('change', (e) => {
        setLanguage(e.target.value);
    });

    // Load saved language preference on startup
    const savedLang = localStorage.getItem('selectedLang') || 'en';
    langSelect.value = savedLang;
    setLanguage(savedLang);
}