$(function(){
	AOS.init()
	$('map').imageMapResize();

	$('.header').hover(
	  function() { $(this).addClass('on'); },
	  function() { $(this).removeClass('on'); }
	)
	$('.hamburger').on('click',function(){
	   $('.header').toggleClass('active')
	})
	$('.hamburger-nav > ul > li').on('click',function(event){
		if($(this).find('ul').length > 0){
			event.preventDefault();
			$('.hamburger-nav > ul > li > ul').stop().slideUp(300);
			$(this).find('ul').stop().slideToggle(300);
		} 
	})
	$('.hamburger-nav > ul > li > ul > li > a').on('click', function(event) {
		event.stopPropagation(); // 이벤트 전파 막기
	});
	$('.hamburger-dim').on('click',function(){
		$('.hamburger').removeClass('on')
		$('.header').removeClass('active')
		$('.hamburger-nav').removeClass('on')
	})

	$(window).on('scroll',function(){
		let windowHeight = $(window).scrollTop();
		if($('.header').hasClass('sub') && windowHeight > 100){
			$('.header').addClass('fill')
		} else{
			$('.header').removeClass('fill')
		}
	})
	
	/**
     * 마우스 오버 JS
     */
    let hoverAni = $('.hover_ani')
    hoverAni.prepend('<span class="line"></span><span class="line"></span><span class="line"></span><span class="line"></span>')
    $('.hover_ani').each(function() {
        let color = $(this).attr('data-color');
        let line = $(this).attr('data-line');
        $(this).find('span.line').css('background', color);
        $(this).find('span.line:nth-child(1), span.line:nth-child(3)').css('height', line);
        $(this).find('span.line:nth-child(2), span.line:nth-child(4)').css('width', line);
    });
	
	$('ul.tabs li').click(function () {
		var tab_area_id = $(this).attr('data-tab');
		$('ul.tabs li').removeClass('current');
		$('.tab-area').removeClass('current');
		$(this).addClass('current');
		$("#" + tab_area_id).addClass('current');
	});
	for (let i=2;i <= 10; i++){
		$('ul.tabs' + i + ' li').click(function () {
			var tab_area_id = $(this).attr('data-tab');
			$('ul.tabs' + i + ' li').removeClass('current');
			$('.tab' + i + '-area').removeClass('current');
			$(this).addClass('current');
			$("#" + tab_area_id).addClass('current');
		});
	}
	$('ul.tabs2 li').click(function () {
        var tab_id = $(this).attr('data-tab');
        $('ul.tabs2 li').removeClass('current');
        $('.tab-content').removeClass('current');
        $(this).addClass('current');
        $("#" + tab_id).addClass('current');
    });
	
	function parseTime(str) {
    str = str.toString().padStart(10, '0');
    const year = 2000 + parseInt(str.slice(0, 2));
    const month = parseInt(str.slice(2, 4)) - 1;
    const day = parseInt(str.slice(4, 6));
    const hour = parseInt(str.slice(6, 8));
    const minute = parseInt(str.slice(8, 10));
    return new Date(year, month, day, hour, minute);
  }

  $(document).ready(function () {
    $('[data-open]').each(function () {
      const $el = $(this);
      const openStr = $el.data('open');
      const hideStr = $el.data('hide');

      const openTime = parseTime(openStr);
      const hideTime = hideStr ? parseTime(hideStr) : null;
      const now = new Date();

      $el.hide(); // 기본 상태는 숨김

      // 바로 보여야 하는 경우
      if (now >= openTime && (!hideTime || now < hideTime)) {
        $el.show();
      }

      // 예약된 표시 시간
      const timeUntilOpen = openTime - now;
      if (timeUntilOpen > 0) {
        setTimeout(() => {
          $el.show();
        }, timeUntilOpen);
      }

      // 예약된 숨김 시간
      if (hideTime) {
        const timeUntilHide = hideTime - now;
        if (timeUntilHide > 0) {
          setTimeout(() => {
            $el.hide();
          }, timeUntilHide);
        }
      }
    });
  });
})