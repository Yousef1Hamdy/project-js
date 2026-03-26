
const btnTOScroll = document.querySelector(".btn--scroll--to");
const section1 = document.querySelector("#section--1");
const navLinkOpen = document.querySelector(".nav__link--btn");
const showModel = document.querySelectorAll(".btn--show-model");
const closeModel = document.querySelector(".btn--close-modal");
const overlay = document.querySelector(".overlay");
const model = document.querySelector(".model");
const tabs = document.querySelectorAll('.operations__tab');
const tabsContainer = document.querySelector('.operations__tab-container');
const tabsContent = document.querySelectorAll('.operations__content');

//////////////////////////////////////////////////

const openMOdel = function (e) {
    e.preventDefault();
    model.classList.remove("hidden");
    overlay.classList.remove("hidden");
}

const hiddenModel = function (e) {
    e.preventDefault();
    model.classList.add("hidden");
    overlay.classList.add("hidden");
}

showModel.forEach(btn => btn.addEventListener('click', openMOdel));
closeModel.addEventListener("click", hiddenModel);
overlay.addEventListener("click", hiddenModel);

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !model.classList.contains("hidden"))
        hiddenModel(e);
})



//////////////////////////////////////////////////

btnTOScroll.addEventListener('click', function (e) {
    e.preventDefault();
    const section = section1.getBoundingClientRect();

    // console.log(section.getBoundingClientRect())
    // console.log(btnTOScroll.getBoundingClientRect())

    console.log(e.target.getBoundingClientRect())

    console.log('curent scroll (x /y) ', window.scrollY, window.screenY);

    console.log('width / hight viewport '
        , document.documentElement.clientWidth
        , document.documentElement.clientHeight
    )

    console.log(section.top, section.left)

    // window.scrollTo({
    //     top: section.top + window.scrollY,
    //     left: section.left + window.scrollX,
    //     behavior: 'smooth'
    // })


    section1.scrollIntoView({ behavior: "smooth" });
});

// scroll navigation 
// document.querySelectorAll(".nav__link").forEach(function (el) {
//     el.addEventListener("click", function (e) {
//         e.preventDefault();
//         const id = this.getAttribute("href");
//         console.log(id)
//         document.querySelector(id).scrollIntoView({ behavior: "smooth" });
//     })
// })


// 1. Add event listener to common parent element
// 2. Determine what element originated the event

document.querySelector(".nav__links").addEventListener('click', function (e) {
    e.preventDefault();
    if (e.target.classList.contains('nav__link') && !e.target.classList.contains('nav__link--btn')) {
        const id = e.target.getAttribute("href");
        document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
    }
});

// Tabbed component
const nav = document.querySelector('.nav');


tabsContainer.addEventListener('click', function (e) {
    const clicked = e.target.closest('.operations__tab');

    // Guard clause  للحمايه 
    if (!clicked) return;

    // Remove active classes
    tabs.forEach(tab => tab.classList.remove('operations__tab--active'));
    tabsContent.forEach(content => content.classList.remove('operations__content--active'));
    // Add active classes tap
    clicked.classList.add('operations__tab--active');
    // attribute data-tab  Dom ده بيخزن البيانات جوي 
    const dataId = clicked.dataset.tab;
    // const dataId = clicked.getAttribute('data-tab');

    // Add active classes content
    document.querySelector(`.operations__content--${dataId}`).classList.add('operations__content--active');
})

// nav

const handleHover = function (e) {
    if (e.target.classList.contains('nav__link')) {
        const link = e.target;
        const siblings = link.closest('.nav').querySelectorAll('.nav__link');
        const logo = link.closest('.nav').querySelector('img');

        siblings.forEach(el => {
            if (el !== link) el.style.opacity = this;
        })
        logo.style.opacity = this;
    }
}
nav.addEventListener('mouseover', handleHover.bind(0.5))
nav.addEventListener('mouseout', handleHover.bind(1))

///////////////////////////////////////
// Sticky navigation: Intersection Observer API

const header = document.querySelector('.header');
const navHeight = nav.getBoundingClientRect().height;

const stickyNav = function (entries) {
    const [entry] = entries;
    console.log(entry);
    if (!entry.isIntersecting) nav.classList.add('sticky');
    else nav.classList.remove('sticky');
}

const headerObserver = new IntersectionObserver(stickyNav, {
    root: null,
    threshold: 0,
    rootMargin: `-${navHeight}px`,
})

headerObserver.observe(header);

///////////////////////////////////////
// Reveal sections
const allSections = document.querySelectorAll('.section');
const revealSection = function (entries, observer) {
    // console.log(entries)
    entries.forEach(entry => {

        if (!entry.isIntersecting) return;
        entry.target.classList.remove('section--hidden');
        observer.unobserve(entry.target);
    })
}
const sectionObserver = new IntersectionObserver(revealSection, {
    root: null,
    threshold: 0.15,
})
allSections.forEach(section => {
    section.classList.add('section--hidden')
    sectionObserver.observe(section)
});

// Lazy loading images
const imgTargets = document.querySelectorAll('img[data-src]');

const loadImg = function (entries, observer) {

    const [entry] = entries;
    if (!entry.isIntersecting) return;
    // Replace src with data-src
    entry.target.src = entry.target.dataset.src;
    entry.target.addEventListener('load', function () {
        entry.target.classList.remove('lazy-img');
    })
    observer.unobserve(entry.target);
}

const imgObserver = new IntersectionObserver(loadImg, {
    root: null,
    threshold: 0,
    rootMargin: '-100px',
})
imgTargets.forEach(img => imgObserver.observe(img));


// slider
const slider = function () {
    const slides = document.querySelectorAll('.slide');
    const btnLeft = document.querySelector('.slider__btn--left');
    const btnRight = document.querySelector('.slider__btn--right');
    const dotContainer = document.querySelector('.dots');

    let currentSlide = 0;
    let slideLen = slides.length;

    const createDot = function () {
        slides.forEach(function (_, i) {
            dotContainer.insertAdjacentHTML(
                'beforeend',
                `<button class="dots__dot" data-slide="${i}"></button>`
            );
        });
    }

    const activeDot = function (slide) {
        document
            .querySelectorAll('.dots__dot')
            .forEach(dot => dot.classList.remove('dots__dot--active'));

        document
            .querySelector(`.dots__dot[data-slide="${slide}"]`)
            .classList.add('dots__dot--active');
    }

    const goToSlide = function (slide) {
        slides.forEach((s, i) => {
            s.style.transform = `translateX(${100 * (i - slide)}%)`
        })
    }


    const nextSlide = function () {
        if (currentSlide === slideLen - 1) {
            currentSlide = 0
        } else {
            currentSlide++
        }
        goToSlide(currentSlide)
        activeDot(currentSlide)
    }

    const praveSlide = function () {
        if (currentSlide === 0) {
            currentSlide = slideLen - 1;
        } else {
            currentSlide--;
        }
        goToSlide(currentSlide)
        activeDot(currentSlide)
    }

    const init = function () {
        goToSlide(0)
        createDot()
        activeDot(0)
    }
    init()


    btnLeft.addEventListener('click', praveSlide)
    btnRight.addEventListener('click', nextSlide)

    document.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') {
            nextSlide()
        }
        if (e.key === 'ArrowLeft') {
            praveSlide()
        }
    })

}
slider();
//////////////////////////////////////////////////////////////////////////////
// travelsing
// const h1 = document.querySelector("h1");

// // Going downwards : child

// console.log(h1.childNodes);
// console.log(h1.children);

// h1.firstElementChild.style.color = "var(--color-secondary)";
// h1.lastElementChild.style.color = "var(--color-secondary)";


// // Going upwards parents
// console.log(h1.parentNode);
// console.log(h1.parentElement.children);

// h1.closest(".header").style.backgroundColor = "var(--color-secondary)";

// // Going sideways: siblings
// console.log(h1.previousElementSibling);
// console.log(h1.nextElementSibling);  // h2

// console.log(h1.previousSibling)
// console.log(h1.nextSibling)  // h2


///////////////////////////////////////
// Event Propagation in Practice
// const randomInt = (min, max) =>
//     Math.floor(Math.random() * (max - min + 1) + min);
// const randomColor = () =>
//     `rgb(${randomInt(0, 255)},${randomInt(0, 255)},${randomInt(0, 255)})`;

// document.querySelector('.nav__link').addEventListener('click', function (e) {
//     this.style.backgroundColor = randomColor();
//     console.log('LINK', e.target, e.currentTarget);
//     console.log(e.currentTarget === this);

//     // Stop propagation
//     // e.stopPropagation();
// });

// document.querySelector('.nav__links').addEventListener('click', function (e) {
//     this.style.backgroundColor = randomColor();
//     console.log('CONTAINER', e.target, e.currentTarget);
// });

// document.querySelector('.nav').addEventListener('click', function (e) {
//     this.style.backgroundColor = randomColor();
//     console.log('NAV', e.target, e.currentTarget);
// });