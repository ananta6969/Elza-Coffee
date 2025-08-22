// Toggle Menu JS.. //
$(document).ready(function() {
    $(".tiggle-btn").click(function() {
        $(this).toggleClass("active");
        $(".menu-bar").toggleClass("show");
    })
})


// Sticky Header JS... //
window.onscroll = function () {
  var header = document.querySelector(".header");
  if (window.pageYOffset > 0) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
};


// Our Story Slider JS.. //
$('.our-story-slider').slick({
  dots: true,
  infinite: true,
  arrows: false,
  speed: 300,
  fade: true,
  cssEase: 'ease-in-out',
  slidesToShow: 1,
  slidesToScroll: 1,
});


// Read more JS... //
const buttons = document.querySelectorAll('#readMore-btn');
const textElements = document.querySelectorAll('.our-story-text p');

buttons.forEach((button, index) => {
  button.addEventListener('click', () => {
    const textElement = textElements[index];
    textElement.classList.toggle('showText');
  });
});


// Form Select Box JS... //
$('.dropdown').click(function () {
  $(this).attr('tabindex', 1).focus();
  $(this).toggleClass('active');
  $(this).find('.dropdown-menu').slideToggle(200);
});
$('.dropdown').focusout(function () {
  $(this).removeClass('active');
  $(this).find('.dropdown-menu').slideUp(200);
});
$('.dropdown .dropdown-menu li').click(function () {
  $(this).parents('.dropdown').find('span').text($(this).text());
  $(this).parents('.dropdown').find('input').attr('value', $(this).attr('id'));
});


// Product Slider JS... //
$('.product-gallery-slider').slick({
  dots: false,
  infinite: true,
  arrows: true,
  speed: 200,
  slidesToShow: 3,
  slidesToScroll: 1,
  prevArrow: '<button type="button" class="slick-prev"><i class="bx bx-left-arrow-circle"></i></button>',
  nextArrow: '<button type="button" class="slick-next"><i class="bx bx-right-arrow-circle"></i></button>',
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        infinite: true,
        dots: false
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
  ]
});


// Our Blog Slider JS... //
$('.our-blog-slider').slick({
  dots: false,
  infinite: true,
  arrows: true,
  // variableWidth: true,
  centerMode: true,
  speed: 200,
  slidesToShow: 2,
  slidesToScroll: 1,
  cssEase: 'ease-in-out',
  prevArrow: '<button type="button" class="slick-prev"><i class="fa-solid fa-angle-left"></i></button>',
  nextArrow: '<button type="button" class="slick-next"><i class="fa-solid fa-angle-right"></i></button>',
  responsive: [
    {
      breakpoint: 1023,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        infinite: true,
        adaptiveHeight: true,
        dots: false
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
  ]
});


// Testimonials Slider JS... //
$('.testimonials-slider').slick({
  dots: false,
  infinite: true,
  arrows: true,
  speed: 200,
  centerMode: true,
  centerPadding:'45px',
  slidesToShow: 3,
  slidesToScroll: 1,
  prevArrow: '<button type="button" class="slick-prev"><i class="fa-solid fa-angle-left"></i></button>',
  nextArrow: '<button type="button" class="slick-next"><i class="fa-solid fa-angle-right"></i></button>',
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        centerPadding:'150px',
        infinite: true,
        dots: false
      }
    },
    {
      breakpoint: 768,
      settings: {
        centerPadding:'45px',
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
  ]
});