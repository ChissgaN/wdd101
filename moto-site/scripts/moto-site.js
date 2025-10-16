const trips = [
  {
    image: "images/quetgo.webp",
    location: "Quetzaltenango",
    distance: "13 km",
  },
  {
    image: "images/huehue.webp",
    location: "Huehuetenango",
    distance: "56 km",
  },
  {
    image: "images/toto.webp",
    location: "Totonicapán",
    distance: "25 km",
  },
  {
    image: "images/san-mateo.webp",
    location: "San Mateo",
    distance: "8 km",
  },
];

function initializeCarousel() {
  const track = document.getElementById("carousel-track");
  const prevBtn = document.querySelector(".btn-prev");
  const nextBtn = document.querySelector(".btn-next");

  if (!track || !prevBtn || !nextBtn) {
    return;
  }

  let currentIndex = 0;

  function renderCarousel() {
    track.innerHTML = trips
      .map(
        (trip) => `
        <div class="carousel-item">
          <img src="${trip.image}" alt="${trip.location}">
          <div class="caption">
            <h3>${trip.location}</h3>
            <p>${trip.distance} traveled</p>
          </div>
        </div>
      `
      )
      .join("");
  }

  function moveCarousel() {
    const slideWidth = track.children[0].offsetWidth + 16;
    track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
  }

  nextBtn.addEventListener("click", () => {
    if (currentIndex < trips.length - 1) {
      currentIndex++;
      moveCarousel();
    }
  });

  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      moveCarousel();
    }
  });

  window.addEventListener("resize", moveCarousel);

  renderCarousel();
}

function initializeMenu() {
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }
}

function updateLastModified() {
  const lastModifiedElement = document.getElementById("lastModified");
  if (lastModifiedElement) {
    lastModifiedElement.textContent = document.lastModified;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initializeCarousel();
  initializeMenu();
  updateLastModified();
});