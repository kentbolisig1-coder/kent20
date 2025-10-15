const track = document.querySelector(".carousel-track");
  const slides = Array.from(track.children);
  const nextButton = document.querySelector(".next");
  const prevButton = document.querySelector(".prev");
  let index = 0;

  function updateCarousel() {
    track.style.transform = `translateX(-${index * 100}%)`;
  }

  nextButton.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    updateCarousel();
  });

  prevButton.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    updateCarousel();
  });


  
document.addEventListener("DOMContentLoaded", () => {
  const skillCircles = document.querySelectorAll(".skill-circle");

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const percent = parseInt(el.style.getPropertyValue("--percent"));
        let current = 0;
        const speed = 15; // smaller = faster

        const animate = () => {
          if (current <= percent) {
            el.style.background = `conic-gradient(#ff0000 ${current}%, rgba(255,255,255,0.1) ${current}%)`;
            el.setAttribute("data-skill", `${current}%`);
            current++;
            requestAnimationFrame(animate);
          }
        };

        animate();
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.4 });

  skillCircles.forEach(circle => observer.observe(circle));
});

