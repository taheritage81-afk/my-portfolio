// Initialize 3D Background
function init3DBackground() {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  document.getElementById('three-bg').appendChild(renderer.domElement);
  
  camera.position.z = 5;
  
  // Create floating geometry
  const geometries = [
    new THREE.IcosahedronGeometry(0.5, 0),
    new THREE.TorusKnotGeometry(0.3, 0.1, 100, 16),
    new THREE.OctahedronGeometry(0.4, 0),
    new THREE.TetrahedronGeometry(0.6, 0)
  ];
  
  const material = new THREE.MeshStandardMaterial({
    color: 0x6366f1,
    wireframe: true,
    emissive: 0x6366f1,
    emissiveIntensity: 0.2
  });
  
  const meshes = [];
  geometries.forEach(geometry => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 10
    );
    scene.add(mesh);
    meshes.push(mesh);
  });
  
  // Add ambient light
  const ambientLight = new THREE.AmbientLight(0x6366f1, 0.1);
  scene.add(ambientLight);
  
  const pointLight = new THREE.PointLight(0x6366f1, 0.5);
  pointLight.position.set(5, 5, 5);
  scene.add(pointLight);
  
  // Animation loop
  function animate() {
    requestAnimationFrame(animate);
    
    meshes.forEach((mesh, i) => {
      mesh.rotation.x += 0.01 * (i + 1);
      mesh.rotation.y += 0.01 * (i + 1);
      mesh.position.y += Math.sin(Date.now() * 0.001 + i) * 0.005;
    });
    
    renderer.render(scene, camera);
  }
  
  animate();
  
  // Handle resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// Typing Effect
function initTypingEffect() {
  const texts = [
    "Full-Stack Developer",
    "Creative Designer",
    "Future Game Developer",
    "Rockstar Enthusiast"
  ];
  const typingElement = document.querySelector('.typing-text');
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  
  function type() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
      typingElement.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
    }
    
    if (!isDeleting && charIndex === currentText.length) {
      isDeleting = true;
      setTimeout(type, 2000);
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      setTimeout(type, 500);
    } else {
      setTimeout(type, isDeleting ? 50 : 100);
    }
  }
  
  setTimeout(type, 1000);
}

// Smooth Scrolling
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Navbar Scroll Effect
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      navbar.style.background = 'rgba(15, 23, 42, 0.95)';
      navbar.style.backdropFilter = 'blur(20px)';
    } else {
      navbar.style.background = 'var(--glass-bg)';
      navbar.style.backdropFilter = 'blur(10px)';
    }
    
    // Update active nav link
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollY >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// Skill Card Animations
function initSkillAnimations() {
  const skillCards = document.querySelectorAll('.skill-card');
  
  skillCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateX(-50%) scale(1.1) rotate(5deg)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateX(-50%) scale(1) rotate(0deg)';
    });
  });
}

// Project Card Hover Effect
function initProjectAnimations() {
  const projectCards = document.querySelectorAll('.project-card');
  
  projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateY = (x - centerX) / 25;
      const rotateX = (centerY - y) / 25;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });
}

// Form Submission
function initForm() {
  const form = document.getElementById('contactForm');
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = form.querySelector('.btn-submit');
    const originalText = submitBtn.querySelector('span').textContent;
    
    // Show loading state
    submitBtn.querySelector('span').textContent = 'Sending...';
    submitBtn.style.opacity = '0.7';
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Show success state
    submitBtn.querySelector('span').textContent = 'Sent Successfully!';
    submitBtn.style.background = 'var(--success)';
    
    // Reset form
    form.reset();
    
    // Reset button after 3 seconds
    setTimeout(() => {
      submitBtn.querySelector('span').textContent = originalText;
      submitBtn.style.background = '';
      submitBtn.style.opacity = '1';
    }, 3000);
  });
}

// Scroll to Top
function initScrollTop() {
  const scrollTopBtn = document.getElementById('scrollTop');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      scrollTopBtn.style.display = 'grid';
    } else {
      scrollTopBtn.style.display = 'none';
    }
  });
  
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Theme Toggle
function initThemeToggle() {
  const themeToggle = document.querySelector('.theme-toggle');
  const icon = themeToggle.querySelector('i');
  
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    
    if (document.body.classList.contains('light-theme')) {
      icon.className = 'fas fa-sun';
      document.documentElement.style.setProperty('--dark', '#f8fafc');
      document.documentElement.style.setProperty('--darker', '#e2e8f0');
      document.documentElement.style.setProperty('--light', '#0f172a');
      document.documentElement.style.setProperty('--glass-bg', 'rgba(248, 250, 252, 0.7)');
    } else {
      icon.className = 'fas fa-moon';
      document.documentElement.style.setProperty('--dark', '#0f172a');
      document.documentElement.style.setProperty('--darker', '#020617');
      document.documentElement.style.setProperty('--light', '#f8fafc');
      document.documentElement.style.setProperty('--glass-bg', 'rgba(15, 23, 42, 0.7)');
    }
  });
}

// Initialize everything when DOM loads
document.addEventListener('DOMContentLoaded', () => {
  // Initialize 3D background (commented out as it requires additional setup)
  // init3DBackground();
  
  initTypingEffect();
  initSmoothScroll();
  initNavbarScroll();
  initSkillAnimations();
  initProjectAnimations();
  initForm();
  initScrollTop();
  initThemeToggle();
  
  // Get all sections for nav highlighting
  window.sections = document.querySelectorAll('section');
  
  // Add initial animation classes
  const elements = document.querySelectorAll('.hero-content, .about-card, .skill-card, .project-card, .contact-form');
  elements.forEach((el, i) => {
    el.style.animationDelay = `${i * 0.1}s`;
  });
});

// Parallax effect on scroll
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const parallaxElements = document.querySelectorAll('.hero-content, .about-image, .skill-center');
  
  parallaxElements.forEach(el => {
    const speed = el.dataset.speed || 0.5;
    el.style.transform = `translateY(${scrolled * speed * 0.1}px)`;
  });
});

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate__animated', 'animate__fadeInUp');
    }
  });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
  observer.observe(section);
});