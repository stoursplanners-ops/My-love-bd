document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Welcome Gate Logic ---
    const openBtn = document.getElementById('open-btn');
    const gate = document.getElementById('welcome-gate');
    const mainContent = document.getElementById('main-content');
    
    // Initial animations for welcome screen
    setTimeout(() => { document.querySelector('.sparkle-text').classList.add('visible'); }, 500);
    setTimeout(() => { document.querySelectorAll('.fade-in-delayed').forEach(el => el.classList.add('visible')); }, 1500);

    openBtn.addEventListener('click', () => {
        gate.classList.add('hidden-gate');
        mainContent.classList.remove('hidden');
        
        // Trigger initial observer checks since content was hidden
        setTimeout(() => {
            document.querySelectorAll('.reveal, .reveal-delayed, .reveal-delayed-more, .reveal-slide, .reveal-tilt, .blur-in')
                .forEach(el => observer.observe(el));
            
        // Initialize 3D only after revealing to ensure correct dimensions
            if(!threeInitialized) { initThreeJS(); }
        }, 100);
        openBtn.classList.remove('pulse-anim');

        // Play romantic background music
        const bgMusic = document.getElementById('bg-music');
        const musicControl = document.getElementById('music-control');
        const musicIcon = document.getElementById('music-icon');

        if (bgMusic) {
            bgMusic.volume = 0.4;
            bgMusic.play().catch(err => console.log('Music play failed:', err));

            // Show music control button
            musicControl.classList.add('show');

            // Music control functionality
            let isPlaying = true;
            musicControl.addEventListener('click', () => {
                if (isPlaying) {
                    bgMusic.pause();
                    musicIcon.textContent = '🔇';
                    musicControl.title = 'Play Music';
                } else {
                    bgMusic.play().catch(err => console.log('Music resume failed:', err));
                    musicIcon.textContent = '🔊';
                    musicControl.title = 'Pause Music';
                }
                isPlaying = !isPlaying;
            });
        }
    });

    // --- 2. Intersection Observer for Scroll Animations ---
    const observerOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) { entry.target.classList.add('visible'); }
        });
    }, observerOptions);

    // --- 3. Accordion Logic ---
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            const icon = header.querySelector('.icon');
            header.classList.toggle('active');
            if (header.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + "px";
                icon.textContent = "−";
            } else {
                content.style.maxHeight = null;
                icon.textContent = "+";
            }
        });
    });

    // --- 3.5. Theme Tabs Logic ---
    const themeTabs = document.querySelectorAll('.theme-tab');
    const themeSections = document.querySelectorAll('.theme-section');

    themeTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            themeTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');

            // Hide all theme sections
            themeSections.forEach(section => section.classList.remove('active'));

            // Show the corresponding theme section
            const theme = tab.getAttribute('data-theme');
            const targetSection = document.getElementById(`${theme}-theme`);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });

    // --- 4. Final Heart Surprise Logic ---
    const finalHeartBtn = document.getElementById('final-heart-btn');
    const ultimateMessage = document.getElementById('ultimate-message');

    if (finalHeartBtn && ultimateMessage) {
        finalHeartBtn.addEventListener('click', () => {
            // Add click effect
            finalHeartBtn.style.transform = 'scale(0.9)';
            setTimeout(() => {
                finalHeartBtn.style.transform = 'scale(1)';
            }, 150);

            // Show ultimate message
            ultimateMessage.classList.remove('hidden');

            // Add sparkle effects
            setTimeout(() => {
                const sparkles = document.querySelectorAll('.sparkle');
                sparkles.forEach((sparkle, index) => {
                    setTimeout(() => {
                        sparkle.style.animation = 'sparkleFloat 2s infinite ease-in-out';
                    }, index * 200);
                });
            }, 300);
        });
    }

    // Close popup functionality
    const closePopupBtn = document.getElementById('close-popup');
    const messageBackdrop = document.querySelector('.message-backdrop');
    const messageContent = document.querySelector('.message-content');
    
    if (closePopupBtn) {
        closePopupBtn.addEventListener('click', function() {
            ultimateMessage.classList.add('hidden');
        });
    }
    
    // Prevent closing when clicking on content
    if (messageContent) {
        messageContent.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
    
    // Close popup when clicking on backdrop
    if (messageBackdrop) {
        messageBackdrop.addEventListener('click', function() {
            ultimateMessage.classList.add('hidden');
        });
    }

    // --- 5. Countdown Timer (May 31st) ---
    const updateCountdown = () => {
        const now = new Date();
        let currentYear = now.getFullYear();
        let birthdayDate = new Date(`May 31, ${currentYear} 00:00:00`);
        
        // If May 31st of this year has passed, count to next year
        if (now.getTime() > birthdayDate.getTime()) {
            birthdayDate = new Date(`May 31, ${currentYear + 1} 00:00:00`);
        }

        const distance = birthdayDate.getTime() - now.getTime();
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days.toString().padStart(2, '0');
        document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
        document.getElementById("mins").innerText = minutes.toString().padStart(2, '0');
        document.getElementById("secs").innerText = seconds.toString().padStart(2, '0');
    };
    setInterval(updateCountdown, 1000);
    updateCountdown();

    // --- 6. Particle Canvas Background ---
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let width, height, particles = [];

    function initCanvas() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', initCanvas);
    initCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * width; this.y = Math.random() * height;
            this.size = Math.random() * 2 + 0.5;
            this.speedY = Math.random() * 0.5 + 0.1;
            this.speedX = (Math.random() - 0.5) * 0.3;
            const colors = ['rgba(230, 57, 70, 0.4)', 'rgba(246, 180, 190, 0.4)', 'rgba(255, 255, 255, 0.2)'];
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }
        update() {
            this.y -= this.speedY; this.x += this.speedX;
            if (this.y < 0) { this.y = height; this.x = Math.random() * width; }
            if (this.x < 0) this.x = width;
            if (this.x > width) this.x = 0;
        }
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    function createParticles(count) {
        particles = [];
        for (let i = 0; i < count; i++) { particles.push(new Particle()); }
    }
    function animateParticles() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animateParticles);
    }
    const particleCount = Math.floor(width / 15);
    createParticles(particleCount);
    animateParticles();


    // --- 7. Three.js Glowing Heart ---
    let threeInitialized = false;
    function initThreeJS() {
        threeInitialized = true;
        const container = document.getElementById('canvas-container-3d');
        if (!container) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 1000);
        camera.position.z = 250;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        container.appendChild(renderer.domElement);

        // Create heart shape
        const x = 0, y = 0;
        const heartShape = new THREE.Shape();
        heartShape.moveTo( x + 25, y + 25 );
        heartShape.bezierCurveTo( x + 25, y + 25, x + 20, y, x, y );
        heartShape.bezierCurveTo( x - 30, y, x - 30, y + 35,x - 30,y + 35 );
        heartShape.bezierCurveTo( x - 30, y + 55, x - 10, y + 77, x + 25, y + 95 );
        heartShape.bezierCurveTo( x + 60, y + 77, x + 80, y + 55, x + 80, y + 35 );
        heartShape.bezierCurveTo( x + 80, y + 35, x + 80, y, x + 50, y );
        heartShape.bezierCurveTo( x + 35, y, x + 25, y + 25, x + 25, y + 25 );

        const extrudeSettings = {
            depth: 10,
            bevelEnabled: true,
            bevelSegments: 4,
            steps: 2,
            bevelSize: 5,
            bevelThickness: 5
        };

        const geometry = new THREE.ExtrudeGeometry( heartShape, extrudeSettings );
        // Center geometry
        geometry.computeBoundingBox();
        const yOffset = (geometry.boundingBox.min.y - geometry.boundingBox.max.y) / 2;
        const xOffset = -(geometry.boundingBox.max.x + geometry.boundingBox.min.x) / 2;
        geometry.translate(xOffset, yOffset, 0);
        // Correct default shape rendering rotation
        geometry.rotateZ(Math.PI);

        // Material (Glowing Red/Rose Gold)
        const material = new THREE.MeshPhysicalMaterial({ 
            color: 0xff1a3c, 
            emissive: 0x4a0010,
            roughness: 0.1, 
            metalness: 0.8,
            clearcoat: 1.0,
            clearcoatRoughness: 0.1
        });

        const heartMesh = new THREE.Mesh(geometry, material);
        heartMesh.scale.set(1.5, 1.5, 1.5);
        scene.add(heartMesh);

        // Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        scene.add(ambientLight);

        const pointLight = new THREE.PointLight(0xffffff, 1.5);
        pointLight.position.set(0, 50, 100);
        scene.add(pointLight);

        // Animation loop
        let time = 0;
        let mouseX = 0;
        let mouseY = 0;

        // Interaction
        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            mouseX = ((e.clientX - rect.left) / container.clientWidth) * 2 - 1;
            mouseY = -((e.clientY - rect.top) / container.clientHeight) * 2 + 1;
        });

        // Touch Interaction
        container.addEventListener('touchmove', (e) => {
            if(e.touches.length > 0) {
                const rect = container.getBoundingClientRect();
                mouseX = ((e.touches[0].clientX - rect.left) / container.clientWidth) * 2 - 1;
                mouseY = -((e.touches[0].clientY - rect.top) / container.clientHeight) * 2 + 1;
            }
        });

        const animate = function () {
            requestAnimationFrame(animate);
            time += 0.05;

            // Beating effect
            const scale = 1.5 + Math.sin(time) * 0.08 + Math.pow(Math.sin(time), 4) * 0.08;
            heartMesh.scale.set(scale, scale, scale);

            // Rotate heart towards mouse softly
            heartMesh.rotation.y += (mouseX * 0.5 - heartMesh.rotation.y) * 0.1;
            heartMesh.rotation.x += (-mouseY * 0.5 - heartMesh.rotation.x) * 0.1;

            renderer.render(scene, camera);
        };

        animate();

        // Handle resize for 3D canvas
        window.addEventListener('resize', () => {
            if(container.clientWidth > 0) {
                camera.aspect = container.clientWidth / container.clientHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(container.clientWidth, container.clientHeight);
            }
        });
    }

});
