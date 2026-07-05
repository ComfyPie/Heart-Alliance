(function($) {
	"use strict";
	function count($this){
	var current = parseInt($this.html(), 10);
	current = current + 1; 
	$this.html(++current);
		if(current > $this.data('count')){
			$this.html($this.data('count'));
		} else {    
			setTimeout(function(){count($this)}, 50);
		}
	}        	
	$(".stat-count").each(function() {
	  $(this).data('count', parseInt($(this).html(), 10));
	  $(this).html('0');
	  count($(this));
	});
})(jQuery);

$(document).ready(function(){
				
	$(window).scroll(function(){
	    if ($(this).scrollTop() > 100) {
			$('.button-totop').fadeIn();
		} else {
		$('.button-totop').fadeOut();
		}
		});
				
				$('.button-totop').click(function(){
					$('html, body').animate({scrollTop : 0},800);
					return false;
				});
				
			});