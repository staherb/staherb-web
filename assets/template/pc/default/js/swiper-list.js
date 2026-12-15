

$(function(){
	
	var swiper1 = new Swiper('.quality1 .swiper', {
		pagination: {
            el: '.quality1 .swiper-pagination',
			clickable :true
        },
		loop: true,
		autoplay: {
			delay: 3000,
			stopOnLastSlide: false,
			disableOnInteraction: true,
		}
    });
	
	var swiper2 = new Swiper ('.quality2 .swiper', {
		loop: true,
		slidesPerView:2,
		spaceBetween:5,
		navigation: {
            nextEl: '.quality2 .swiper-button-next',
			prevEl: '.quality2 .swiper-button-prev',
        },
		pagination: {
            el: '.quality2 .swiper-pagination',
			clickable :true
        },
		breakpoints: { 
			1280: {
			  slidesPerView:4,
			  spaceBetween:15
			},
			768: {
			  slidesPerView:3,
			  spaceBetween:10
			},
		}
	});
	
	var swiper3 = new Swiper('.quality3 .swiper', {
		watchSlidesProgress:false,
		slidesPerView:1,
		spaceBetween:10,
		centeredSlides:false,
		loop: true,
		loopedSlides: 3,
		autoplay: {
			delay: 5000,
			disableOnInteraction: false,
		},
		pagination: {
			el: '.quality3 .swiper-pagination',
			clickable :true,
		},
		navigation: {
			nextEl: '.quality3 .swiper-button-next',
			prevEl: '.quality3 .swiper-button-prev',
		},
		on: {
			progress: function(progress) {
				for (i = 0; i < this.slides.length; i++) {
					var slide = this.slides.eq(i);
					var slideProgress = this.slides[i].progress;
					modify = 1;
					if (Math.abs(slideProgress) > 1) {
						modify = (Math.abs(slideProgress) - 1) * 0.3 + 1;
					}
					translate = slideProgress * modify * 380 + 'px';
					scale = 1 - Math.abs(slideProgress) / 3;
					zIndex = 999 - Math.abs(Math.round(10 * slideProgress));
					slide.transform('translateX(' + translate + ') scale(' + scale + ')');
					slide.css('zIndex', zIndex);
					slide.css('opacity', 1);
					if (Math.abs(slideProgress) > 3) {
						slide.css('opacity', 0);
					}
				}
			},
			setTransition: function(swiper, transition) {
				for (var i = 0; i < this.slides.length; i++) {
					var slide = this.slides.eq(i)
					slide.transition(transition);
				}

			}
		},
		breakpoints: { 
			992: {
				watchSlidesProgress: true,
				slidesPerView: 'auto',
				centeredSlides: true,
				spaceBetween:0,
			},
			768: {
			  slidesPerView:3,
			  spaceBetween:15
			},
			480: {
			  slidesPerView:2,
			  spaceBetween:15
			}
		}

	});
	
	var mySwiper = new Swiper ('.rel-custom .swiper-container', {
		loop: true,
		slidesPerView:2,
		spaceBetween:5,
		navigation: {
            nextEl: '.rel-custom .swiper-button-next',
			prevEl: '.rel-custom .swiper-button-prev',
        },
		breakpoints: { 
			320: {
			  slidesPerView: 2,
			  spaceBetween:5
			},
			1280: {
			  slidesPerView:4,
			  spaceBetween:10
			}
		}
	});
	
	
});


