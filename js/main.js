document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  menuToggle?.addEventListener('click', () => {
    mobileMenu?.classList.toggle('hidden');
  });

  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (formStatus) {
      formStatus.textContent = 'Thanks for reaching out — this form is ready to be wired to an API later.';
    }
    form.reset();
  });

  const revealItems = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  revealItems.forEach((item) => revealObserver.observe(item));

  const particleLayer = document.getElementById('particles-js');
  if (particleLayer) {
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    particleLayer.appendChild(canvas);

    const context = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const particles = [];
    const pointer = { x: null, y: null, radius: 140 };

    function resizeCanvas() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = particleLayer.clientWidth;
      height = particleLayer.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles.length = 0;
      const count = Math.min(90, Math.max(45, Math.floor(width / 16)));
      for (let index = 0; index < count; index += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          radius: Math.random() * 1.5 + 0.8,
          alpha: Math.random() * 0.6 + 0.2
        });
      }
    }

    function drawParticles() {
      context.clearRect(0, 0, width, height);
      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > height) particle.vy *= -1;

        if (pointer.x !== null && pointer.y !== null) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < pointer.radius) {
            const force = (pointer.radius - distance) / pointer.radius;
            particle.x += (dx / distance) * force * 2.2;
            particle.y += (dy / distance) * force * 2.2;
          }
        }

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(52, 213, 224, ${particle.alpha})`;
        context.fill();

        for (let nextIndex = index + 1; nextIndex < particles.length; nextIndex += 1) {
          const nextParticle = particles[nextIndex];
          const dx = particle.x - nextParticle.x;
          const dy = particle.y - nextParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 110) {
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(nextParticle.x, nextParticle.y);
            context.strokeStyle = `rgba(52, 213, 224, ${0.08 * (1 - distance / 110)})`;
            context.stroke();
          }
        }
      });

      window.requestAnimationFrame(drawParticles);
    }

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    });
    window.addEventListener('mouseleave', () => {
      pointer.x = null;
      pointer.y = null;
    });

    resizeCanvas();
    drawParticles();
  }
});

window.downloadCV = function downloadCV() {
  const content = `MOATAZ MOSTAFA ALI IBRAHIM
Aswan, Egypt | +20 115 623 7873 | stareno2020@gmail.com

PROFESSIONAL SUMMARY
Cybersecurity analyst and IT support specialist with hands-on experience in Linux, Python automation, incident-style workflows, and practical support operations.

TECHNICAL SKILLS
Python, Bash, PowerShell, Linux, Windows, SIEM concepts, networking fundamentals, incident triage, log analysis.

CERTIFICATIONS
Certified in Cybersecurity (CC) – ISC2
CompTIA Cybersecurity Analyst (CySA+) – In Progress

EXPERIENCE
Cybersecurity Virtual Experience Program – Mastercard via Forage
General IT & Technical Support Specialist – Self-Employed
`;
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Moataz_Ibrahim_CV.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
