$(function() {
    
	$body = (window.opera) ? (document.compatMode == "CSS1Compat" ? $('html') : $('body')) : $('html,body');
	
	if($(document.body).width() < 992) {
		$(".mo-header-menu").click(function(){
			$(".mo-leftmenu").toggleClass("menu-transitioning");
		});
		$(".mo-leftmenu .tit span").click(function(){
			$(".mo-leftmenu").removeClass("menu-transitioning");
		});
		$(".mo-header-search").click(function(){
			$(".mo-search").toggle();
		});
		$(".down-btn").on('click',function(){
			$(this).parent('li').toggleClass("active");
			$(this).siblings('ul').slideToggle();
			return false;
		});				
		$('.sidemenu h3,.menu-tabs h3').click(function(){
			if( $(this).siblings('ul').is(':hidden') ) {
				$(this).addClass('active').siblings('ul').slideDown(); 
			} else{
				$(this).removeClass('active').siblings('ul').slideUp();
			}
		});
		$('.left_nav h3').click(function(){
			if( $(this).siblings('ul').is(':hidden') ) {
				$(this).addClass('active').siblings('ul').slideDown(); 
			} else{
				$(this).removeClass('active').siblings('ul').slideUp();
			}
		});
	};
 
    $(window).scroll(function() {
		if( $(window).width() > 768 ) {
			if($(this).scrollTop() >=200) {
				$('#gotop').fadeIn();	
			} else {
				$('#gotop').fadeOut();
			}
		}
	});
	$('#gotop').click(function(){
	   $('html, body').animate({scrollTop:0}, 'slow');
	});
	
	 $('.hr-list .list .t').click(function(){
		if( $(this).siblings('.con').is(':hidden') ) {
			$('.hr-list .list .t').removeClass('active').siblings('.con').slideUp();
			$(this).addClass('active').siblings('.con').slideDown(); 
		} else{
			$(this).removeClass('active').siblings('.con').slideUp();
		}
	});
	
    $('.sidemenu > ul > li > h5 > span').click(function(){
		var $li=$(this).parents('li');
	    if( $("> ul",$li).is(':hidden') ) {
			$li.addClass('active').find("> ul").slideDown(); 
	    } else{
			$li.removeClass('active').find("> ul").slideUp();
		}
    });
	
	$('.base-tab ul li').click(function(){
		$body.animate({scrollTop: $('.bases-box .bases:eq(' + $('.base-tab ul li').index(this) + ')').offset().top-20},'slow')
	});
	
	if($(document.body).width() < 768) {
        $('.app-list2 table').wrap("<div class='table-response'></div>");
		$('.app-list2 table,.app-list2 table tr,.app-list2 table td').attr({ style:"", width:"" });
    };
	
	$('.faq-list ul li .tit').click(function(){
		$(this).parent("li").toggleClass("active");
        $(this).siblings(".con").slideToggle();
    });
	
	$(".down-list ul li .tit").click(function(){
		$(this).toggleClass('active');
        $(this).siblings(".con").slideToggle();
    });
	
	$('.sidemenu ul ul > li > span').click(function(){
		var $li=$(this).parent('li');
	    if( $("ul",$li).is(':hidden') ) {
		    $li.addClass('active').find("ul").slideDown(); 
	    } else{
			$li.removeClass('active').find("ul").slideUp();
		}
    });
    
    

});
