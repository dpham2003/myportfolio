javascriptAOS.init({ duration: 800, once: true });
const topBtn = document.getElementById("backToTop");
const fadeElems = document.querySelectorAll('.fade-in');
const skills = document.getElementById('skills');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
let skillsAnimated = false;

window.addEventListener('scroll', () => {
  if (document.body.scrollTop > 400 || document.documentElement.scrollTop > 400) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }

  fadeElems.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });

  
  if (!skillsAnimated && skills) {
    const rect = skills.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      const bars = document.querySelectorAll('.bar');
      bars[0].style.width = '80%';
      bars[1].style.width = '50%';
      bars[2].style.width = '75%';
      bars[3].style.width = '65%';
      bars[4].style.width = '60%';
      bars[5].style.width = '50%';
      skillsAnimated = true;
    }
  }
});


if (topBtn) {
  topBtn.onclick = function() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
 }



if (lightbox && lightboxImg && lightboxClose) {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
      lightbox.style.display = 'block';
      lightboxImg.src = card.dataset.img;
    });
  });

  lightboxClose.addEventListener('click', () => {
    lightbox.style.display = 'none';
  });

 lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.style.display = 'none';
    }
  });
}
