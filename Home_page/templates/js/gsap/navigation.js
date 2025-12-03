document.addEventListener('DOMContentLoaded', () => {
    let tl = gsap.timeline();
    gsap.set(".navbar", {
        y: -300,
    });
    gsap.set(".navbar-logo", {
        opacity: 0,
        scale: 2,
        rotate: 140,
    });

    gsap.set(".navbar-menu li", {
        opacity: 0,
        scale: 4,
    })

    tl.to(".navbar", {
        y: 0,
        duration: 1,
    }).to(".navbar-logo", {
        opacity: 1,
        duration: 1,
        scale: 1,
        rotate: 0,

    }).to(".navbar-menu li", {
        opacity: 1,
        duration: 1,
        scale: 1,
        stagger: {
            amount: 1.4,
        }
    });
})