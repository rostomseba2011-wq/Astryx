document.addEventListener("DOMContentLoaded", () => {

  const canvas = document.getElementById("space");
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener("resize", resize);

  let stars = [];

  for (let i = 0; i < 250; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      speed: 0.2 + Math.random() * 0.6, 
      size: Math.random() * 1.5
    });
  }

  function animateStars() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let s of stars) {
      s.y += s.speed;
      if (s.y > canvas.height) {
        s.y = 0;
        s.x = Math.random() * canvas.width;
      }

      ctx.fillStyle = "white";
      ctx.fillRect(s.x, s.y, s.size, s.size);
    }

    requestAnimationFrame(animateStars);
  }

  animateStars();

  const cards = document.querySelectorAll(".card");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, {
    threshold: 0.2
  });

  cards.forEach(card => observer.observe(card));

  window.scrollToSection = function(id) {
    document.getElementById(id).scrollIntoView({
      behavior: "smooth"
    });
  };

});