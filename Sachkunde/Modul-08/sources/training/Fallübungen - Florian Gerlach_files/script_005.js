jQuery(document).ready(function($){
        function stickyFooter(){
        var footer = $("footer:first");
        if ( footer.length ) {
        var position = footer.position();
        var height = $(window).height();
        height = height - position.top;
        height = height - footer.outerHeight();
        if (height > 0) {
        footer.css({'margin-top' : height+'px'});
        }
        }
        }
        stickyFooter();
        $(window).resize(function(){
        stickyFooter();
        });

        });