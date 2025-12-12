// Three.js background animation
let scene, camera, renderer;
let particles, particleGeometry, particleMaterial;
let raycaster, mouse;
let windowHalfX = window.innerWidth / 2;
let windowHalfY = window.innerHeight / 2;

// Initialize Three.js scene
function init() {
  // Scene setup
  scene = new THREE.Scene();
  
  // Camera setup
  const fov = 75;
  const aspect = window.innerWidth / window.innerHeight;
  const near = 0.1;
  const far = 2000;
  camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
  camera.position.z = 1000;
  
  // Create particles
  createParticles();
  
  // Renderer setup
  renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#bg'),
    antialias: true,
    alpha: true
  });
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(window.innerWidth, window.innerHeight);
  
  // Mouse interaction setup
  raycaster = new THREE.Raycaster();
  mouse = new THREE.Vector2();
  
  // Event listeners
  document.addEventListener('mousemove', onMouseMove);
  window.addEventListener('resize', onWindowResize);
  
  // Start animation loop
  animate();
}

// Create particle system
function createParticles() {
  const particleCount = 1500;
  particleGeometry = new THREE.BufferGeometry();
  
  // Positions array to hold x, y, z coordinates for each particle
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  
  // Create random positions for particles
  for (let i = 0; i < particleCount * 3; i += 3) {
    // Random positions in 3D space
    positions[i] = (Math.random() - 0.5) * 2000;     // x
    positions[i + 1] = (Math.random() - 0.5) * 2000; // y
    positions[i + 2] = (Math.random() - 0.5) * 2000; // z
    
    // Color gradient from cyan to purple
    const ratio = Math.random();
    colors[i] = 0.0;                      // R: 0 for cyan
    colors[i + 1] = ratio * 0.5 + 0.5;    // G: between 0.5 and 1.0
    colors[i + 2] = ratio;                // B: between 0 and 1.0
  }
  
  // Add positions and colors to the geometry
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  
  // Particle material
  particleMaterial = new THREE.PointsMaterial({
    size: 4,
    vertexColors: true,
    transparent: true,
    opacity: 0.7,
    sizeAttenuation: true
  });
  
  // Create the particle system
  particles = new THREE.Points(particleGeometry, particleMaterial);
  scene.add(particles);
}

// Handle mouse movement
function onMouseMove(event) {
  // Calculate mouse position in normalized device coordinates
  // (-1 to +1) for both components
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
}

// Handle window resize
function onWindowResize() {
  windowHalfX = window.innerWidth / 2;
  windowHalfY = window.innerHeight / 2;
  
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  
  renderer.setSize(window.innerWidth, window.innerHeight);
}

// Animation loop
function animate() {
  requestAnimationFrame(animate);
  
  // Rotate the particle system slightly
  particles.rotation.x += 0.0003;
  particles.rotation.y += 0.0005;
  
  // Move particles based on mouse position
  particles.rotation.x += mouse.y * 0.0005;
  particles.rotation.y += mouse.x * 0.0005;
  
  // Render the scene
  renderer.render(scene, camera);
}

// Start the Three.js scene
init();
