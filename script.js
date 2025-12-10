// 1. MOBILE MENU TOGGLE LOGIC
const menuToggle = document.getElementById('mobile-menu');
const navList = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
    navList.classList.toggle('active');
});


// 2. HERO SLIDER LOGIC
const heroSlides = document.querySelectorAll('.hero-slide');
let currentHeroSlide = 0;

function nextHeroSlide() {
    // Remove active class from current slide
    heroSlides[currentHeroSlide].classList.remove('active');
    
    // Calculate next slide index
    currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
    
    // Add active class to next slide
    heroSlides[currentHeroSlide].classList.add('active');
}

// Auto change slide every 5 seconds
setInterval(nextHeroSlide, 5000);


// 3. FACULTY CAROUSEL LOGIC (AUTO SCROLL)
const facultyTrack = document.querySelector('.faculty-track');
const facultyWrapper = document.querySelector('.faculty-wrapper');
let scrollAmount = 0;
const cardWidth = 310; // Card width (280px) + Gap (30px)

function autoScrollFaculty() {
    // Calculate max scrollable width: Track width - Container width
    const maxScroll = facultyTrack.scrollWidth - facultyWrapper.clientWidth;
    
    if (scrollAmount >= maxScroll) {
        scrollAmount = 0; // Reset to start
    } else {
        scrollAmount += cardWidth; // Scroll one card width
    }
    
    facultyTrack.style.transform = `translateX(-${scrollAmount}px)`;
    facultyTrack.style.transition = "transform 0.5s ease-in-out";
}

// Scroll every 3 seconds
setInterval(autoScrollFaculty, 3000);


// 4. LOAD MORE COURSES LOGIC
const loadMoreBtn = document.getElementById('loadMoreBtn');
const extraCourses = document.getElementById('extraCourses');

loadMoreBtn.addEventListener('click', () => {
    if (extraCourses.style.display === "block") {
        extraCourses.style.display = "none";
        loadMoreBtn.innerText = "Load More Courses";
    } else {
        extraCourses.style.display = "block";
        loadMoreBtn.innerText = "Show Less";
    }
});