<script>
document.addEventListener("DOMContentLoaded", () => {

  /* =====================
     MOBILE MENU TOGGLE
  ====================== */
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".navigation");

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      navigation.classList.toggle("hidden");
    });
  }

  /* =====================
     SCROLL ANIMATIONS
  ====================== */
  const faders = document.querySelectorAll(".fade-in");

  if (faders.length > 0) {
    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target); // stop watching once shown
          }
        });
      },
      { threshold: 0.2 }
    );

    faders.forEach(fader => observer.observe(fader));
  }

});
</script>
const heroImage = document.querySelector('.hero-image img');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  heroImage.style.transform = `translateY(${scrollY * 0.15}px)`;
});
