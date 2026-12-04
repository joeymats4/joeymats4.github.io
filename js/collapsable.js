jQuery(document).ready(function($) {

	"use strict";

	// swap the button label, and let AOS re-measure now that the page height changed
	$('.project-more').on('show.bs.collapse hide.bs.collapse', function(e) {
		var label = e.type === 'show' ? 'Read less' : 'Read more';
		$('[data-target="#' + this.id + '"]').text(label);
	}).on('shown.bs.collapse hidden.bs.collapse', function() {
		AOS.refresh();
	});

});
