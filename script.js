// 3D Starfield using Three.js
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
camera.position.z = 1;

const renderer = new THREE.WebGLRenderer({
  canvas: document.getElementById('bg'),
  alpha: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// Create star geometry
const starGeometry = new THREE.BufferGeometry();
const starCount = 10000;
const positions = new Float32Array(starCount * 3);
for (let i = 0; i < starCount * 3; i++) {
  positions[i] = (Math.random() - 0.5) * 200;
}
starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

const starMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.05 });
const starPoints = new THREE.Points(starGeometry, starMaterial);
scene.add(starPoints);

// Animate starfield
function animate() {
  requestAnimationFrame(animate);
  starPoints.rotation.y += 0.0005;
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Anime.js Animations
const text = document.querySelector('.animated-text');
const letters = text.textContent.trim().split('');
text.innerHTML = letters.map(letter => `<span>${letter}</span>`).join('');

anime.timeline({ easing: 'easeOutExpo' })
  .add({
    targets: '.animated-text span',
    opacity: [0, 1],
    translateY: ['1em', 0],
    delay: anime.stagger(50)
  })
  .add({
    targets: '.sub-text',
    opacity: [0, 1],
    translateY: [20, 0],
    duration: 600
  }, '-=300')
  .add({
    targets: '.cta-btn',
    opacity: [0, 1],
    scale: [0.8, 1],
    duration: 600
  }, '-=400');

// About Animation
const aboutObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      anime.timeline({ easing: 'easeOutExpo' })
        .add({
          targets: '#about .section-title',
          opacity: [0, 1],
          translateY: [-30, 0],
          duration: 600
        })
        .add({
          targets: '.about-text',
          opacity: [0, 1],
          translateY: [-20, 0],
          duration: 600
        }, '-=400');
      aboutObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

aboutObserver.observe(document.querySelector('#about'));

// Resume Animation
const resumeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      anime({
        targets: '#resume .resume-block',
        opacity: [0, 1],
        translateY: [30, 0],
        delay: anime.stagger(200),
        easing: 'easeOutExpo',
        duration: 800
      });
      anime({
        targets: '#resume .section-title',
        opacity: [0, 1],
        translateY: [-30, 0],
        duration: 800
      });
      resumeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

resumeObserver.observe(document.querySelector('#resume'));
