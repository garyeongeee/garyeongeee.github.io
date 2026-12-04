$(function(){
	AOS.init();

	const isMobile = $(window).width() < 1200;

	const visualTit = new SplitType('.visual-title > p',{type : 'chars'})

	const visualTl = gsap.timeline()
	visualTl.to(visualTit.chars,{
		opacity : 1,
		transform : 'translateY(0)',
		stagger : 0.05,
		duration : 2,
	},0).to('.visual-line',{
		clipPath : 'inset(0 0 0%)',
		duration : 1,
	},1.5).to('.visual-logo',{
		opacity : 1,
		transform : 'translateY(0)',
		duration : 1.5,
	},2)
	let unitSlide = new Swiper('.unit-slide',{
		slidesPerView : 1,
		speed : 700,
		loop : true,
		loopedSlides : 5,
		autoplay : {
			delay : 3000,
		},
		spaceBetween : 500,
		navigation : {
			prevEl : '.unit-prev',
			nextEl : '.unit-next'
		},
		on : {
			slideChange : function(){
				let realIndex = this.realIndex + 1;
				$('.unit-btn-box .swiper-slide').removeClass('swiper-slide-active')
				$('.unit-btn-box .swiper-slide:nth-child(' + realIndex + ")").addClass('swiper-slide-active')

				$('.unit-btn-box > li').removeClass('on')
				$('.unit-btn-box > li:nth-child(' + realIndex + ")").addClass('on')
			}
		}
	})
	$('.unit-btn-box > li').on('click', function() {
		var slideIndex = $(this).data('slide')-1;
		unitSlide.slideToLoop(slideIndex);
		$('.unit-btn-box > li').removeClass('on')
		$('.unit-btn-box > li:nth-child(' + (slideIndex + 1) + ')').addClass('on')
	});

	landSlide = new Swiper('.land-slide',{
		speed : 1000,
	})

	greenSlide = new Swiper('.green-slide',{
		speed : 1000,
		navigation : {
			prevEl : '.green-prev',
			nextEl : '.green-next'
		},
	})
	
	/**
	 * 스크롤 모션
	 */

	 scheduleTit = new SplitType('.schedule-title',{type : 'chars'})

	function scrollMotion() {
		const currentScroll = $(document).scrollTop();
		const unitHeight = $('.main-section-unit').offset().top - 600;
		const landHeight = $('.main-section-land').offset().top - 600;
		const greenHeight = $('.main-section-green').offset().top - 600;

		const visualHeight = $('.main-section-visual').offset().top - 600;
		const visual2Height = $('.visual2-box').offset().top - 600;
		const premiumHeight = $('.main-section-premium').offset().top - 600;
		const slide2Height = $('.slide2').offset().top - 900;
		//const enviHeight = $('.main-section-envi').offset().top - 600;
		const overviewHeight = $('.main-section-overview').offset().top - 600;
		const windowHeight = $(window).height();  
		const documentHeight = $(document).height();
		
		if($('.main-section-schedule').length){
			const scheduleHeight = $('.main-section-schedule').offset().top - 600;
			
			if(scheduleHeight < currentScroll){
				$('.main-section-schedule').addClass('active');
				$('.header').removeClass('dark')

				 gsap.to(scheduleTit.chars,{
					opacity : 1,
					stagger : {
						each: 0.1,
						from: "random"
					},
					duration : 1,
				})
				gsap.to('.schedule-table > li',{
					opacity : 1,
					transform : 'scale(1)',
					stagger : {
						each: 0.1,
						from: "random"
					},
					duration : 1,
				})
			} 
		}

		if(visualHeight < currentScroll){
			$('.header').removeClass('dark')
		} 
		if(unitHeight < currentScroll){
			$('.main-section-unit').addClass('active');
			$('.header').addClass('dark')
		} else{
			$('.main-section-unit').removeClass('active');
		}
		
		if(landHeight < currentScroll){
			$('.main-section-land').addClass('active');
			$('.header').addClass('dark')
		} else{
			$('.main-section-land').removeClass('active');
		}
		if(greenHeight < currentScroll){
			$('.main-section-green').addClass('active');
			$('.header').addClass('dark')
		} else{
			$('.main-section-green').removeClass('active');
		}
		//if(scheduleHeight < currentScroll){
		//	$('.main-section-schedule').addClass('active');
		//	$('.header').addClass('dark')
		//} else{
		//	$('.main-section-schedule').removeClass('active');
		//}
		if(premiumHeight < currentScroll){
			$('.main-section-premium').addClass('active');
			$('.header').addClass('dark')
		} else{
			$('.main-section-premium').removeClass('active');
		}
		//if(enviHeight < currentScroll){
		//	$('.header').addClass('dark')
		//}
		if(visual2Height < currentScroll){
			$('.header').removeClass('dark')
		} 
		if(slide2Height < currentScroll){
			$('.header').addClass('dark')
		} 
		if(overviewHeight < currentScroll){
			$('.main-section-overview').addClass('active');
			//$('.header').addClass('hide')
		} else{
			$('.main-section-overview').removeClass('active');
			//$('.header').removeClass('hide')
		}
		if (currentScroll + windowHeight >= documentHeight - 100) {
			$('.scroll').addClass('hide')
		} else{
			$('.scroll').removeClass('hide')
		}
	}
	$(window).on('scroll', function() {
		scrollMotion();
	});
})
