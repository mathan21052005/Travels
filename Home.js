// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if(target){
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});


// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if(pageYOffset >= sectionTop){
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(a => {
    a.classList.remove("active");
    if(a.getAttribute("href") === "#" + current){
      a.classList.add("active");
    }
  });
});


// ===== NAVBAR SCROLL EFFECT =====
const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
  if(window.scrollY > 50){
    nav.style.background = "rgba(10,5,0,0.98)";
    nav.style.boxShadow = "0 5px 20px rgba(0,0,0,0.5)";
  } else {
    nav.style.background = "rgba(26,10,0,0.95)";
    nav.style.boxShadow = "none";
  }
});


// ===== GALLERY FILTER =====
const filterBtns = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterBtns.forEach((btn, index) => {
  btn.addEventListener("click", () => {

    // active button style
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    // simple demo filtering
    galleryItems.forEach((item, i) => {
      if(index === 0){
        item.style.display = "block"; // All
      } else if(index === 1){
        item.style.display = i % 2 === 0 ? "block" : "none";
      } else if(index === 2){
        item.style.display = i % 2 !== 0 ? "block" : "none";
      } else {
        // videos (last item)
        item.style.display = (item.innerHTML.includes("video-card")) ? "block" : "none";
      }
    });

  });
});


// ===== VIDEO CLICK (PLACEHOLDER) =====
const videoCard = document.querySelector(".video-card");

if(videoCard){
  videoCard.addEventListener("click", () => {
    alert("🎬 Video feature coming soon!");
  });
}


// ===== SCROLL ANIMATION =====
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".service-card, .gallery-item, .contact-card").forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(40px)";
  el.style.transition = "0.6s";
  observer.observe(el);
});