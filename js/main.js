// Очікуємо повного завантаження DOM
$(document).ready(function () {
  // Перевіряємо, чи є елемент із класом autoplay
  if ($('.slider').length > 0) {
    $('.slider').slick({
      slidesToShow: 5,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 2000,
      dots: false,
      arrows: true,
      responsive: [
        {
          breakpoint: 1198,
          settings: {
            slidesToShow: 3
          }
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 2
          }
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 1
          }
        }
                ]
    });
  }
});

// Кнопка "наверх"
const scrollToTopButton = document.getElementById("scrollToTop");

if (scrollToTopButton) {
  window.addEventListener("scroll", () => {
    scrollToTopButton.style.display = window.scrollY > 300 ? "block" : "none";
  });

  scrollToTopButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// Анімація resize
window.addEventListener("resize", () => {
  document.body.classList.add("resizing");

  clearTimeout(window.resizingTimer);
  window.resizingTimer = setTimeout(() => {
    document.body.classList.remove("resizing");
  }, 300);
});

 $('.autoplay').slick({
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    dots: false,
    arrows: true,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
        }
      },
      {
        breakpoint: 1000,
        settings: {
          slidesToShow: 2,
        }
      }
    ]
  });


window.addEventListener("scroll", function() {
  const header = document.querySelector(".header");
  
  if (window.scrollY > 100) {
    header.classList.add("fixed");
  } else {
    header.classList.remove("fixed");
  }
});