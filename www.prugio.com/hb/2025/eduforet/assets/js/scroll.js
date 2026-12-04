// 스무스 스크롤
const lenis = new Lenis({
	duration: 1.6,
	smooth: true,
	direction: 'vertical',
	gestureDirection: 'vertical',
	smoothTouch: true, // 모바일 부드럽게
	touchMultiplier: 0.9,
	infinite: false
});
function raf(time) {
	lenis.raf(time)
	ScrollTrigger.update()
	requestAnimationFrame(raf)
}
requestAnimationFrame(raf)

gsap.registerPlugin(ScrollTrigger);

window.premiumTl;
window.enviTl;
window.brandTl1;
window.brandTl2;
window.brandTl3;
window.brandTl4;

function mainTl(premiumEnd, enviEnd, enviHeight){
	premiumTl = gsap.timeline({
		scrollTrigger: {
			trigger: '.main-section-premium',
			start: 'top',
			end: premiumEnd,
			scrub: true,
			pin: true,
		}
	});

	premiumTl.to('.premium-bg > img:nth-child(1)',{
		maskImage : 'linear-gradient(to right, black 0%, transparent 0%)',
		duration : 1,
	},.5).to('.premium-box-img > img:nth-child(1)',{
		maskImage : 'linear-gradient(to right, black 0%, transparent 0%)',
		duration : 1,
	},.5).to('.premium-desc-box > div:nth-child(1)',{
		opacity : 0,
	},.5).to('.premium-bg > img:nth-child(2)',{
		maskImage : 'linear-gradient(to right, transparent 0%, black 0%)',
		duration : 1,
	},.5).to('.premium-box-img > img:nth-child(2)',{
		maskImage : 'linear-gradient(to right, transparent 0%, black 0%)',
		duration : 1,
	},.5).to('.premium-desc-box > div:nth-child(2)',{
		opacity : 1,
	},.5).to('.premium-desc-box > div:nth-child(2)',{
		opacity : 0,
	},1.5).to('.premium-bg > img:nth-child(3)',{
		maskImage : 'linear-gradient(to right, transparent 0%, black 0%)',
		duration : 1,
	},1.5).to('.premium-box-img > img:nth-child(3)',{
		maskImage : 'linear-gradient(to right, transparent 0%, black 0%)',
		duration : 1,
	},1.5).to('.premium-desc-box > div:nth-child(3)',{
		opacity : 1,
	},1.5)

	.to('.premium-desc-box > div:nth-child(3)',{
		opacity : 0,
	},2.5).to('.premium-bg > img:nth-child(4)',{
		maskImage : 'linear-gradient(to right, transparent 0%, black 0%)',
		duration : 1,
	},2.5).to('.premium-box-img > img:nth-child(4)',{
		maskImage : 'linear-gradient(to right, transparent 0%, black 0%)',
		duration : 1,
	},2.5).to('.premium-desc-box > div:nth-child(4)',{
		opacity : 1,
	},2.5)

	.to('.premium-desc-box > div:nth-child(4)',{
		opacity : 0,
	},3.5).to('.premium-bg > img:nth-child(5)',{
		maskImage : 'linear-gradient(to right, transparent 0%, black 0%)',
		duration : 1,
	},3.5).to('.premium-box-img > img:nth-child(5)',{
		maskImage : 'linear-gradient(to right, transparent 0%, black 0%)',
		duration : 1,
	},3.5).to('.premium-desc-box > div:nth-child(5)',{
		opacity : 1,
	},3.5)

	//.to('.premium-desc-box > div:nth-child(5)',{
	//	opacity : 0,
	//},4.5).to('.premium-bg > img:nth-child(6)',{
	//	maskImage : 'linear-gradient(to right, transparent 0%, black 0%)',
	//	duration : 1,
	//},4.5).to('.premium-box-img > img:nth-child(6)',{
	//	maskImage : 'linear-gradient(to right, transparent 0%, black 0%)',
	//	duration : 1,
	//},4.5).to('.premium-desc-box > div:nth-child(6)',{
	//	opacity : 1,
	//},4.5)

//	enviTl = gsap.timeline({
//		scrollTrigger : {
//			trigger : '.main-section-envi',
//			start : 'top',
//			end: enviEnd,
//			scrub : true,
//			pin : true,
//		}
//	})
//	enviTl.to('.envi-list > li:nth-child(1)',{
//		height : enviHeight,
//	},0).to('.envi-list > li:nth-child(2)',{
//		height : '100%',
//	},0)
//
//	.to('.envi-list > li:nth-child(2)',{
//		height : enviHeight,
//	},.5).to('.envi-list > li:nth-child(3)',{
//		height : '100%',
//	},.5)
//
//	.to('.envi-list > li:nth-child(3)',{
//		height : enviHeight,
//	},1).to('.envi-list > li:nth-child(4)',{
//		height : '100%',
//	},1)
//
//	.to('.envi-list > li:nth-child(4)',{
//		height : enviHeight,
//	},1.5).to('.envi-list > li:nth-child(5)',{
//		height : '100%',
//	},1.5)
}

function brandTl4Fnc(){
	brandTl4 = gsap.timeline({
		scrollTrigger : {
			trigger : '.card-slide',
			start : 'top',
			end : '+=300%',
			scrub : true,
			pin : true,
		}
	})

	brandTl4.to('.card-desc-01 > div > p',{
		transform : 'translateY(-110%)'
	},0).to('.card-desc-02 > div > p',{
		transform : 'translateY(0)'
	},0).to('.card1',{
		transform : 'translateY(-200%)',
		duration : 1,
	},0).to('.card2',{
		transform : 'translateY(0%)',
		duration : 1,
	},0).to('.card3',{
		transform : 'translateY(10px)',
		duration : 1,
	},0)

	.to('.card-desc-02 > div > p',{
		transform : 'translateY(-110%)'
	},1).to('.card-desc-03 > div > p',{
		transform : 'translateY(0)'
	},1).to('.card2',{
		transform : 'translateY(-200%)',
		duration : 1,
	},1).to('.card3',{
		transform : 'translateY(0%)',
		duration : 1,
	},1)
}

function brandTlMobile(){
	brandTl1 = gsap.timeline({
		scrollTrigger : {
			trigger : '.main-section-premium2',
			start : 'top',
			end : '+=400%',
			scrub : true,
			pin : true,
		}
	})
	brandTl1.to('.premium-title2',{
		backgroundSize : '100% 100%',
		duration : 1,
	},0).to('.premium-sub-title2',{
		backgroundSize : '100% 100%',
		duration : 1,
	},0.5).to('.premium-title-box2',{
		opacity : 0,
	},1.5).to('.premium-card2',{
		transform : 'rotate(0)'
	},2).to('.premium-card3',{
		transform : 'rotate(0)'
	},2).to('.premium-card4',{
		transform : 'rotate(0)'
	},2).to('.premium-card-box',{
		transform : 'translateY(-50px)'
	},2.5).to('.premium-card1',{
		top : 0,
		left : 0,
	},2.5).to('.premium-card2',{
		top : 0,
		right : 0,
	},2.5).to('.premium-card3',{
		left : 0,
		bottom : 0,
	},2.5).to('.premium-card4',{
		right : 0,
		bottom : 0,
	},2.5).to('.premium-card-box',{
		pointerEvents : 'all'
	},3).to('.premium-card-title',{
		opacity : 1,
	},3).to('.premium-card-desc',{
		opacity : 1,
	},3)

	brandTl2 = gsap.timeline({
		scrollTrigger : {
			trigger : '.visual2-box',
			start : 'top',
			end : '+=400%',
			scrub : true,
			pin : true,
		}
	})

	brandTl2.to('.visual2-title',{
		letterSpacing : '0.3em',
	},0).to('.visual2-bg',{
		opacity : 1,
	},1).to('.visual2-bg',{
		opacity : 0,
	},2).to('.visual2-inner',{
		top : '-100px',
		rotateX : '-40deg',
		transform : 'scale(0.8) translateZ(-200px) translateY(0px)',
		opacity : 0,
	},3)

	brandTl3 = gsap.timeline({
		scrollTrigger : {
			trigger : '.slide-section',
			start : 'top',
			end : '+=800%',
			scrub : true,
			pin : true,
		}
	})

	brandTl3.to('.slide1',{
		width : '900px',
		height : '500px',
		borderRadius : '15px',
		transform : 'scale(1) translateZ(100px) translateY(-50%)',
		duration : 1,
	},1).to('.slide1',{
		rotateX : '-40deg',
		transform : 'scale(0.8) translateZ(-300px) translateY(-100px)',
		top : '100px',
	},2).to('.slide2',{
		top : '100px',
		rotateX : '0',
	},2.5).to('.slide2',{
		rotateX : '-40deg',
		transform : 'scale(0.8) translateZ(-250px) translateY(-50px)',
	},3).to('.slide3',{
		top : '100px',
		rotateX : '0',
	},3).to('.slide3',{
		rotateX : '-40deg',
		transform : 'scale(0.8) translateZ(-200px) translateY(0px)',
	},3.5).to('.slide4',{
		top : '100px',
		rotateX : '0',
	},3.5).to('.slide4',{
		rotateX : '-40deg',
		transform : 'scale(0.8) translateZ(-150px) translateY(50px)',
	},4)
}

function brandTlTab(){
	brandTl1 = gsap.timeline({
		scrollTrigger : {
			trigger : '.main-section-premium2',
			start : 'top',
			end : '+=400%',
			scrub : true,
			pin : true,
		}
	})
	brandTl1.to('.premium-title2',{
		backgroundSize : '100% 100%',
		duration : 1,
	},0).to('.premium-sub-title2',{
		backgroundSize : '100% 100%',
		duration : 1,
	},0.5).to('.premium-title-box2',{
		opacity : 0,
	},1.5).to('.premium-card2',{
		transform : 'rotate(0)'
	},2).to('.premium-card3',{
		transform : 'rotate(0)'
	},2).to('.premium-card4',{
		transform : 'rotate(0)'
	},2).to('.premium-card-box',{
		transform : 'translateY(-106px)'
	},2).to('.premium-card1',{
		left : 0,
	},2.5).to('.premium-card2',{
		left : 190,
	},2.5).to('.premium-card3',{
		right : 190,
	},2.5).to('.premium-card4',{
		right : 0,
	},2.5).to('.premium-card-box',{
		pointerEvents : 'all'
	},3).to('.premium-card-title',{
		opacity : 1,
	},3).to('.premium-card-desc',{
		opacity : 1,
	},3).to('.main-section-premium2',{
	},4)

	brandTl2 = gsap.timeline({
		scrollTrigger : {
			trigger : '.visual2-box',
			start : 'top',
			end : '+=400%',
			scrub : true,
			pin : true,
		}
	})

	brandTl2.to('.visual2-title',{
		letterSpacing : '0.5em',
	},0).to('.visual2-bg',{
		opacity : 1,
	},1).to('.visual2-bg',{
		opacity : 0,
	},2).to('.visual2-inner',{
		top : '-100px',
		rotateX : '-40deg',
		transform : 'scale(0.8) translateZ(-200px) translateY(0px)',
		opacity : 0,
	},3)

	brandTl3 = gsap.timeline({
		scrollTrigger : {
			trigger : '.slide-section',
			start : 'top',
			end : '+=800%',
			scrub : true,
			pin : true,
		}
	})

	brandTl3.to('.slide1',{
		width : '900px',
		height : '500px',
		borderRadius : '25px',
		transform : 'scale(1) translateZ(100px) translateY(-50%)',
		duration : 1,
	},1).to('.slide1',{
		rotateX : '-40deg',
		transform : 'scale(0.8) translateZ(-300px) translateY(-100px)',
		top : '100px',
	},2).to('.slide2',{
		top : '100px',
		rotateX : '0',
	},2.5).to('.slide2',{
		rotateX : '-40deg',
		transform : 'scale(0.8) translateZ(-250px) translateY(-50px)',
	},3).to('.slide3',{
		top : '100px',
		rotateX : '0',
	},3).to('.slide3',{
		rotateX : '-40deg',
		transform : 'scale(0.8) translateZ(-200px) translateY(0px)',
	},3.5).to('.slide4',{
		top : '100px',
		rotateX : '0',
	},3.5).to('.slide4',{
		rotateX : '-40deg',
		transform : 'scale(0.8) translateZ(-150px) translateY(50px)',
	},4)
}
	
function brandTlPc(){
	brandTl1 = gsap.timeline({
		scrollTrigger : {
			trigger : '.main-section-premium2',
			start : 'top',
			end : '+=400%',
			scrub : true,
			pin : true,
		}
	})
	brandTl1.to('.premium-title2',{
		backgroundSize : '100% 100%',
		duration : 1,
	},0).to('.premium-sub-title2',{
		backgroundSize : '100% 100%',
		duration : 1,
	},0.5).to('.premium-title-box2',{
		opacity : 0,
	},1.5).to('.premium-card2',{
		transform : 'rotate(0)'
	},2).to('.premium-card3',{
		transform : 'rotate(0)'
	},2).to('.premium-card4',{
		transform : 'rotate(0)'
	},2).to('.premium-card-box',{
		transform : 'translateY(-106px)'
	},2).to('.premium-card1',{
		left : 0,
	},2.5).to('.premium-card2',{
		left : 303,
	},2.5).to('.premium-card3',{
		right : 303,
	},2.5).to('.premium-card4',{
		right : 0,
	},2.5).to('.premium-card-box',{
		pointerEvents : 'all'
	},3).to('.premium-card-title',{
		opacity : 1,
	},3).to('.premium-card-desc',{
		opacity : 1,
	},3).to('.main-section-premium2',{
	},4)

	brandTl2 = gsap.timeline({
		scrollTrigger : {
			trigger : '.visual2-box',
			start : 'top',
			end : '+=400%',
			scrub : true,
			pin : true,
		}
	})

	brandTl2.to('.visual2-title',{
		letterSpacing : '0.5em',
	},0).to('.visual2-bg',{
		opacity : 1,
	},1).to('.visual2-bg',{
		opacity : 0,
	},2).to('.visual2-inner',{
		top : '-100px',
		rotateX : '-40deg',
		transform : 'scale(0.8) translateZ(-200px) translateY(0px)',
		opacity : 0,
	},3)

	brandTl3 = gsap.timeline({
		scrollTrigger : {
			trigger : '.slide-section',
			start : 'top',
			end : '+=800%',
			scrub : true,
			pin : true,
		}
	})

	brandTl3.to('.slide1',{
		width : '1466px',
		height : '742px',
		borderRadius : '33px',
		top : '100px',
		transform : 'scale(1) translateZ(100px) translateY(0)',
		duration : 1.5,
	},0).to('.slide1',{
		rotateX : '-40deg',
		transform : 'scale(0.8) translateZ(-300px) translateY(-100px)',
	},1.5).to('.slide2',{
		top : '100px',
		rotateX : '0',
	},2).to('.slide2',{
		rotateX : '-40deg',
		transform : 'scale(0.8) translateZ(-250px) translateY(-50px)',
	},2.5).to('.slide3',{
		top : '100px',
		rotateX : '0',
	},2.5).to('.slide3',{
		rotateX : '-40deg',
		transform : 'scale(0.8) translateZ(-200px) translateY(0px)',
	},3).to('.slide4',{
		top : '100px',
		rotateX : '0',
	},3).to('.slide4',{
		rotateX : '-40deg',
		transform : 'scale(0.8) translateZ(-150px) translateY(50px)',
	},3.5)
}

	$('.premium-card').on('mouseover',function(){
		let thisIndex = $(this).index() + 1;
		$('.premium-card').removeClass('on')
		$(this).addClass('on')

		$('.premium-card-title > div').removeClass('on')
		$('.premium-card-title > div:nth-child('+ thisIndex +')').addClass('on')

		$('.premium-card-desc > div').removeClass('on')
		$('.premium-card-desc > div:nth-child('+ thisIndex +')').addClass('on')
	})
	/**
	 * 브랜드 3
	 */

	$('.card-box > div').on('mousemove',function(e){
		let x = e.offsetX;
		let y = e.offsetY;
		let rotateY = 0.2 * (x - $(this).width() / 2);  // x의 중심을 기준으로 회전
		let rotateX = 0.2 * (y - $(this).height() / 2);

		gsap.to($(this).find('.card-inner'), {
			scale: 1.4,
			rotateY: rotateY,
			rotateX: rotateX,
			duration: 0.3,  // 전환 시간
			ease: "power2.out" // 부드러운 전환을 위한 ease 옵션
		});

	}).on('mouseleave', function() {
		// GSAP를 이용해 원래 상태로 복구
		gsap.to($(this).find('.card-inner'), {
			scale: 1,
			rotateY: 0,
			rotateX: 0,
			duration: 0.5,  // 복구 시간
			ease: "power2.out"
		});
	});

	if ($(window).width() < 768){
		mainTl('+=1000%', '+=400%','80px')
		brandTlMobile()
		brandTl4Fnc()
		console.log('reset Mobile')
	} else if($(window).width() < 1600){
		mainTl('+=650%', '+=400%','100px')
		brandTlTab()
		brandTl4Fnc()
		console.log('reset Tab')
	} else {
		mainTl('+=650%', '+=550%','120px')
		brandTlPc()
		brandTl4Fnc()
		console.log('reset PC')
	}

	function clearTimelines() {
		if (premiumTl) {premiumTl.kill();}
		if (enviTl) {enviTl.kill();}
		if (brandTl1) {brandTl1.kill();}
		if (brandTl2) {brandTl2.kill();}
		if (brandTl3) {brandTl3.kill();}
		if (brandTl4) {brandTl4.kill();}

		premiumTl = null;
		enviTl = null;
		brandTl1 = null;
		brandTl2 = null;
		brandTl3 = null;
		brandTl4 = null;

		ScrollTrigger.getAll().forEach(t => t.kill());
	}

	ScrollTrigger.config({autoRefreshEvents: "visibilitychange,DOMContentLoaded,load"});