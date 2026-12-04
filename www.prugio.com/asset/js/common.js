var prugio = prugio || {};

prugio = {
	common : function(){
		//var trident = !!navigator.userAgent.match(/Trident\/7.0/);
		//var net = !!navigator.userAgent.match(/.NET4.0E/);
		//var IE11 = trident && net
		//var IEold = ( navigator.userAgent.match(/MSIE/i) ? true : false );
		
		var $window = $(window);
		var pageTitle = $("title").text();

		//title 
		$window.focus(function(){
			document.title = pageTitle;
		});
		$window.blur(function(){
			document.title = 'Live your life, PRUGIO';
		});

		var $body = $("body"), $header = $("#header"); //var $visualArea = $(".visual_area");
		var menuToggle = true;
		var currentScrollTop = 0;

		if($(".snb_area").length > 0){
			$(document).ready(function(){
				var stickyOffsetTop = $(".snb_area").offset().top;
				$window.scroll(function(){
					var scrollTop = $(this).scrollTop();
					if(scrollTop > currentScrollTop){
						// downscroll code
						$body.removeClass("scrollup");
						$body.addClass("scrolldown");
					}

					if(scrollTop < currentScrollTop){
						// upscroll code
						$body.addClass("scrollup");
						$body.removeClass("scrolldown");
					}
					currentScrollTop = scrollTop;

					if(stickyOffsetTop - 60 > scrollTop){
						$body.removeClass("scrollup");
						$body.removeClass("fixed");
						$body.removeClass("scrolldown");
						if(!$header.is(".on")){
							$header.removeClass("on");
						}
					}else{
						$body.addClass("fixed");
					};
				});
			});
		}else{
			$header.addClass("sticky_none");
		};

		function menuOn(){
			$(".gnb_bg").stop().animate({"height": 383});
			$(".gnb_cont").stop().animate({"height": 383});
			menuToggle = false;
		}
		function menuOff(){
			$(".gnb_bg").stop().animate({"height": 0});
			$(".gnb_cont").stop().animate({"height": 0});
			menuToggle = true;
		}
		$("#gnbMenuBtn").on("click", function(){
			$header.toggleClass("on");
			$(this).toggleClass("close");
			if(menuToggle == true){
				menuOn();
			}else{
				menuOff();
			};
		});
		
		//ajax focus animation
		$(".btn_more a").on("click", function(){
			$("html, body").stop().animate({scrollTop : $(this).offset().top}, 700);
		});

		$(".snb_area a").on("click", function(){
			$(this).parent("li").addClass("on").siblings().removeClass("on");
		});

		//footer
		/* 히든
		var $siteBox = $(".site_box");

		$siteBox.find(".site_btn").on("click", function(e){
			e.preventDefault();
			$(".inner_pop").addClass("on");
		});
		$siteBox.find(".last").on("click", function(e){
			e.preventDefault();
			$(".inner_pop").removeClass("on");
		});
		*/

		//pnote
		var $noteView = $(".pnote_view");
		var listLength = $noteView.find("li").length;

		if($("body").is(".index_w")){
			$noteView.delay(2000).animate({"opacity":1}, 500, "easeInOutCubic");
			setTimeout(function(){$noteView.css({visibility:"visible"})}, 1500);
			setTimeout(function(){$noteView.addClass("on")}, 2500);
		};
		$(".close").on("click", function(){
			setTimeout(function(){$noteView.removeClass("on")}, 300);
			setTimeout(function(){$noteView.removeClass("active")});
			//$(".btn_list").removeClass("on");
			$noteView.css({visibility:"visible", opacity: 1}).delay(600).animate({"opacity":0,visibility:"hidden"}, 300);
		});

		$(".btn_list").on("click", function(){
			$(this).hide();
			$noteView.toggleClass("active");
		});

		//3개까지 노출, 3개이상인 경우는 more버튼 노출
		if(listLength <= 4){
			$(".more").parent("li").remove();
		} else if(listLength > 4){
			$noteView.find(".hidden").hide();
		};

		$(".more").on("click", function(){
			$noteView.find(".hidden").show();
			$(".more").parent("li").remove();
		});

		$(".notification").each(function(index, item){
			$(item).on("click", function(e){
				e.preventDefault();
				if(listLength > 1){
					$(".btn_list").show();
				};
				$noteView.css({visibility:"visible", opacity: 0}).delay(100).animate({"opacity":1}, 300);
				setTimeout(function(){$noteView.addClass("on")}, 200);
			});
		});

		/* 시간 계산한 pnote 쇼 히든 영역
		var yearMD = new Date();
		var year = yearMD.getFullYear().toString();
		var month = (yearMD.getMonth()+1).toString();
		var day = yearMD.getDate().toString();
		var time = yearMD.getHours().toString();

		if(("" + month).length == 1) {month = "0" + month;}
		if(("" + day).length == 1) {day = "0" + day;}
		if(("" + time).length == 1) {time = "0" + time;}

		var todayD = year + month + day +time;
		pnoteView();
		pNoteactive();
		pNote();
		if(todayD >= 2019050924){
			$("#ico_new").hide();
		} else{
			pNote()
		}
		*/
		/* 팝업창 소스 */
			var $pNote = $(".pnote"), 
			$pNoteView = $pNote.find(".pnote_view");
			
			$pNoteView.find('.btn_pop').on("click", function(e){
				e.preventDefault();
				$('.popup').show();
				$('body').append("<div class='dim'></div>");
				$('body').addClass('on');

				$('.dim').on("click", function(){
					$('.popup').hide();
					$('.dim').remove();
					$('body').removeClass('on');
				});
			});

			$pNoteView.find('.btn_pop2').on("click", function(e){
				e.preventDefault();
				$('.popup2').show();
				$('body').append("<div class='dim'></div>");
				$('body').addClass('on');

				$('.dim').on("click", function(){
					$('.popup2').hide();
					$('.dim').remove();
					$('body').removeClass('on');
				});
			});

			$pNoteView.find('.btn_pop3').on("click", function(e){
				e.preventDefault();
				$('.popup3').show();
				$('body').append("<div class='dim'></div>");
				$('body').addClass('on');

				$('.dim').on("click", function(){
					$('.popup3').hide();
					$('.dim').remove();
					$('body').removeClass('on');
				});
			});

		$('.popup .btn_close').on("click", function(){
			$('.popup').hide();
			$('.dim').remove();
			$('body').removeClass('on');
		});
		$('.popup2 .btn_close').on("click", function(){
			$('.popup2').hide();
			$('.dim').remove();
			$('body').removeClass('on');
		});
		$('.popup3 .btn_close').on("click", function(){
			$('.popup3').hide();
			$('.dim').remove();
			$('body').removeClass('on');
		});
	},
	
	/* 서브페이지 모션
	* @function prugio.해당변수명
	*
	*/
	storyFade : function(){
		var offset = $(".sec1").offset().top;
		$(window).scroll(function(){
			if($(this).scrollTop() > offset-200){
				var delay = 800;
				$(".motion_box").each(function(index,item){
					setTimeout(function(){
						$(item).addClass("on");
					},delay*index , "easeInOutQuart" );
				});
			}
		}).trigger("scroll");
	},
	storyOpa : function(){
		var offset = $(".sec2").offset().top;
		var $motionOpa = $(".motion_opacity");
		var opaTime1 = 300;
		var opaTime2 = 1000;
		$(window).scroll(function(){
			if($(this).scrollTop() > offset-600){
				$motionOpa.each(function(index,item){
					$(item).find(".opa").each(function(num){
						$(this).delay(num * opaTime1).animate({"opacity":1},opaTime2);
					});
				});
				$(".logo_txt").delay(opaTime1*3).animate({"opacity":1,"top":0},opaTime2);
			}
		}).trigger("scroll");
	},
	pointOpa : function(){
		var offset = $(".sec4").offset().top;
		var $motionOpa2 = $(".motion_opacity2");
		var opaTime1 = 300;
		var opaTime2 = 1000;
		$(window).scroll(function(){
			if($(this).scrollTop() > offset-600){
				$motionOpa2.each(function(index,item){
					$(item).find(".opa").each(function(num){
						$(this).delay(num * opaTime1).animate({"opacity":1},opaTime2);
					});
				});
			}
		}).trigger("scroll");
	},
	lifeMotion : function(){
		$(window).scroll(function(){
			var $videoArea0 = $(".sec2").find(".video_wrap").eq(0);
			var $videoArea1 = $(".sec2").find(".video_wrap").eq(1);
			var $videoArea2 = $(".sec2").find(".video_wrap").eq(2);
			var $videoArea3 = $(".sec2").find(".video_wrap").eq(3);

			var delayTxt = 500;
			var delayVideo = 800;

			var eventHandlerTxt = function(ele){
				ele.find(".bg_text").each(function (index,item) {
					setTimeout(function(){
						$(item).addClass("on");
					}, delayTxt*index, "easeOutExpo");
				});
			};
			var eventHandlerVideo = function(ele){
				ele.find(".list").each(function (index,item) {
					setTimeout(function(){
						$(item).addClass("on");
					}, delayVideo*index, "easeInCubic");
				});
			};

			if($(this).scrollTop() > $videoArea3.offset().top-800){
				eventHandlerTxt($videoArea3);
				eventHandlerVideo($videoArea3);
			} else if($(this).scrollTop() > $videoArea2.offset().top-800){
				eventHandlerTxt($videoArea2);
				eventHandlerVideo($videoArea2);
			} else if($(this).scrollTop() > $videoArea1.offset().top-600){
				eventHandlerTxt($videoArea1);
				eventHandlerVideo($videoArea1);
			} else if($(this).scrollTop() > $videoArea0.offset().top-800){
				eventHandlerTxt($videoArea0);
				eventHandlerVideo($videoArea0);
			}
		}).trigger("scroll");
	},
	preMotion : function(){
		$(window).load(function(){
			var windowHeight;
			var $sec = $(".section");
			var offset = $(".section").offset().top;
			var sectionOffset =[];
			var $wheelTarget = $("#wrap"),pageCnt = 0, pageLength = $sec.length, st;
			var $motionOpa = $(".sec1").find(".premium_list");
			var opaTime1 = 300;
			var opaTime2 = 1000;
			
			if(navigator.userAgent.match(/Mobile|Android|iPhone|BlackBerry|Windows CE|SAMSUNG|LG|MOT|SonyEricsson/)){
				$(".section").height(800);
				$(".sec1").height(500);
				$motionOpa.find("li").css({"opacity":1});
				$(window).off(scroll);
				$wheelTarget.unbind(mousewheelevt);
			} else{

				//sec1 motion
				$motionOpa.each(function(index,item){
					$(item).find("li").each(function(num){
						$(this).delay(num * opaTime1).animate({"opacity":1},opaTime2);
					});
				});
				function init(){
					$sec.each(function(index,item){
						sectionOffset[index] = $(item).offset().top ;
					});
					windowHeight = $(window).height();
					//$sec.height(windowHeight);
					$sec.not(".sec1").height(windowHeight);
					$(".sec1").height(windowHeight - $(".visual_area").height() - $(".snb_area").height() -90);
					
		
					var WindownScrollTop =$(window).scrollTop();
					if(WindownScrollTop>=sectionOffset[0]){
						pageCnt= 0;
					}
					if(WindownScrollTop>=sectionOffset[1]){
						pageCnt= 1;
					};
					if(WindownScrollTop>=sectionOffset[2]){
						pageCnt= 2;
					};
					if(WindownScrollTop>=sectionOffset[3]){
						pageCnt= 3;
					};
					if(WindownScrollTop>=sectionOffset[4]){
						pageCnt= 4;
					};
					if(WindownScrollTop>=sectionOffset[5]){
						pageCnt= 5;
					};
				}
				//wheel방향
				function animateFx(pageCnt){
					$("html,body").stop().animate({"scrollTop" : $(window).height()*pageCnt},500,"easeOutCirc",function(){
						setTimeout(function(){
							st = false;
						}, 350);
					});
				}
		
				var wheelScrollFx = function(e){
					var delta = e.detail ? e.detail*(-40) : e.wheelDelta;
					e.preventDefault ? e.preventDefault() : (e.returnValue = false);
					if(!st){
						st = true;
						if(delta < 0){
							(pageCnt < pageLength) && pageCnt++;
						}else{
							if(pageCnt > 0 && $(window).scrollTop() <= $(window).height()*pageCnt){
								pageCnt--;
							};
						};
						animateFx(pageCnt);			
					};
				};
				/* wheelEvent */
				var mousewheelevt=(/Firefox/i.test(navigator.userAgent))? "DOMMouseScroll" : "mousewheel";
		
				$(window).resize(function(){
					if($(window).height()< 700){
						$wheelTarget.unbind(mousewheelevt);
					}else{
						init();
						$wheelTarget.bind(mousewheelevt , function(e){
							wheelScrollFx(e.originalEvent);
						});
					}
				}).trigger("resize")
			};
		});
	}
}
prugio.common();