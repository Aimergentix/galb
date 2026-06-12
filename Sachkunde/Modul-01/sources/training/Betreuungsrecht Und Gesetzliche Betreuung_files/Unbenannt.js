
(function glWidget() {
	"use strict";

	(function() {

// Localize jQuery variable
var jQuery;

/******** Load jQuery if not present *********/
if (window.jQuery === undefined || window.jQuery.fn.jquery !== '1.11.0') {
	var script_tag = document.createElement('script');
	script_tag.setAttribute("type","text/javascript");
	script_tag.setAttribute("src",
		"https://ajax.googleapis.com/ajax/libs/jquery/1.11.0/jquery.min.js");
	if (script_tag.readyState) {
		script_tag.onreadystatechange = function () { // For old versions of IE
			if (this.readyState == 'complete' || this.readyState == 'loaded') {
				scriptLoadHandler();
			}
		};
	} else { // Other browsers
		script_tag.onload = scriptLoadHandler;
	}
	// Try to find the head, otherwise default to the documentElement
	(document.getElementsByTagName("head")[0] || document.documentElement).appendChild(script_tag);
} else {
	// The jQuery version on the window is the one we want to use
	jQuery = window.jQuery;
	main();
}

/******** Called once jQuery has loaded ******/
function scriptLoadHandler() {
	// Restore $ and window.jQuery to their previous values and store the
	// new jQuery in our local jQuery variable
	jQuery = window.jQuery.noConflict(true);
	// Call our main function
	main();
}

/******** Our main function ********/
function main() {
	jQuery(document).ready(function($) {
		jQuery.fn.glWidget_loc_11Cf2Jb1ASw = function(options){

			//console.log("1 jquery version is="+$.fn.jquery);

			var locationUrl = "https://www.golocal.de/hattingen/berufliche-weiterbildung/weiterbildungen-reinhold-11Cf2J/";
			
				var locationName = "Weiterbildungen-Reinhold";
				var reviewCountLabel = "3 Kundenbewertungen";
				var lastActivity = 1673443902628;
				var ratingSense = "Bin begeistert!";
				var ratingInfo = "5 Sterne";
				var starCssClass = "glWgt_rating_star_5";
				var averageStars = "5";
			
			var widgetHeader = "";
			widgetHeader += "<!--HEADER-->";
			widgetHeader += "<div class=\"glWgt_rating glWgt_clearfix\">\n"+generateLocationStars();
			widgetHeader += "</div>\n";
			//widgetHeader += "<div class=\"glWgt_rating_sense\">&bdquo;"+ratingSense+"&rdquo;</div>\n";
			widgetHeader += "<!--END HEADER-->\n\n";
			var widgetFooter = "";
			widgetFooter += "<!--FOOTER-->\n";

			
				widgetFooter += "<div class=\"glWgt_rating_amount\" style=\"border-top-color: #000000\">"+generateReviewCountLink()+"</div>\n";
			
				widgetFooter += "<a title=\"Neue Bewertung f&uuml;r "+locationName+" schreiben\" class=\"glWgt_btn ";
				widgetFooter += "glWgt_btn_reviewUs\" target=\"_blank\" href=\""+locationUrl+"\?utm_source=extern&amp;utm_medium=www&amp;utm_campaign=widget\">";
			
			widgetFooter += "<span class=\"glWgt_btn_txt\">Bewerten Sie uns!</span></a>\n";
			widgetFooter += "<!--END FOOTER-->\n\n";
			var anchorDef = "";
			
				anchorDef += "<style>\n";
				anchorDef += "#loc_11Cf2Jb1ASw a:link,\n";
				anchorDef += "#loc_11Cf2Jb1ASw a:visited,\n";
				anchorDef += "#loc_11Cf2Jb1ASw a:hover,\n";
				anchorDef += "#loc_11Cf2Jb1ASw a:active {color:#c63326;}\n";
				anchorDef += "</style>\n";
			

			var reviews = new Array();
			
			var numberOfMmReviews = 0;
			var numberOfMmReviewsWlan = 0;
			var numberOfMmReviewsReward = 0;

		
			var showingReviews = false;
		

			return this.each (function() {
				var $this = $(this);
				var self = this;

				var updateNumber = 0;

				this.updater = {
						updateIntervalId: null,

						startUpdates: function(callback){
							this.updateIntervalId = setInterval(callback, 7*1000);
							//console.log("updates started");
						},

						stopUpdates: function(){
							clearInterval(this.updateIntervalId);
							//console.log("updates stopped");
						}
				};

				/* Widget HTML generation */

				// TODO: out-factor this to function

				var content = "";

				//content += cssFileLink;

				content += anchorDef + widgetHeader;

				if(showingReviews){
					var reviewItems = "";
					$.each(reviews, function(idx, aReview){
						reviewItems += generateReviewItem(aReview);
					});
					
						content += "<div class=\"glWgt_reviews\" style=\"height:60px; border-top-color: #000000\">"+reviewItems+"</div>\n";
					
				}
				
				content += widgetFooter;
				
				if (numberOfMmReviews) {
					if (numberOfMmReviewsWlan && numberOfMmReviewsReward) {
						content += "<div class=\"glWgt_review_mm_hinweis glWgt_review_mm_legal \"><a onclick=\"$('.glWgt_review_mm_legal_body').toggle();\">Rechtlicher Hinweis *, **:</a><br />"+
						"<p class=\"glWgt_review_mm_legal_body\">Die Bewertung erfolgte &uuml;ber eine der folgenden Bewertungsm&ouml;glichkeiten:<br />"+
						"<span class=\"glWgt_review_mm_star\">*</span> Der Kunde bewertete die Location &uuml;ber einen Tischaufsteller mit QR-Code. Als Dankesch&ouml;n f&uuml;r die Bewertung erhielt er vom Inhaber eine kleine &Uuml;berraschung (z.B. einen Espresso).<br />"+
						"<span class=\"glWgt_review_mm_star\">**</span> Der Kunde erhielt vom Inhaber kostenlosen WLAN-Zugang. Als Dankesch&ouml;n gab er eine Bewertung ab.<br />"+ 
						 "Vorgaben f&uuml;r die Bewertung wurden selbstverst&auml;ndlich nicht gemacht.</p></div>";
					}

					if(numberOfMmReviewsWlan && !numberOfMmReviewsReward) {
						 content += "<div class=\"glWgt_review_mm_hinweis glWgt_review_mm_legal \"><a onclick=\"$('.glWgt_review_mm_legal_body').toggle();\">Rechtlicher Hinweis **:</a><br />"+
						 "<p class=\"glWgt_review_mm_legal_body\">Der Kunde erhielt vom Inhaber kostenlosen WLAN-Zugang. Als Dankesch&ouml;n gab er eine Bewertung ab. Vorgaben f&uuml;r die Bewertung wurden selbstverst&auml;ndlich nicht gemacht.</p></div>";
					}

					if(!numberOfMmReviewsWlan && numberOfMmReviewsReward) {
						content += "<div class=\"glWgt_review_mm_hinweis glWgt_review_mm_legal \"><a onclick=\"$('.glWgt_review_mm_legal_body').toggle();\">Rechtlicher Hinweis *:</a><br />"+
						"<p class=\"glWgt_review_mm_legal_body\">Der Kunde bewertete die Location &uuml;ber einen Tischaufsteller mit QR-Code. Als Dankesch&ouml;n f&uuml;r die Bewertung erhielt er vom Inhaber eine kleine &Uuml;berraschung (z.B. einen Espresso). Vorgaben f&uuml;r die Bewertung wurden selbstverst&auml;ndlich nicht gemacht.</p></div>";
					}
				}
				
				
					$this.find(".glWgt_loc").after(content);
				
				if(showingReviews)
					setTimeout(adjustHeight, 500);

				this.updater.startUpdates(updateReviews);

				function adjustHeight(){
					// adjust height of the UL to the height of the amount of reviews given

					var reviewItems = $this.find(".glWgt_reviews").children();
					var itemsHeight = 0;
					$.each(reviewItems, function(idx, item){
						if(idx < 3){
							itemsHeight += $(item).outerHeight();
						}
					});

					$this.find(".glWgt_reviews").height(itemsHeight);
				}

				function animateReviews(){

					//console.log("animateReviews()");

					var reviewList = $this.find(".glWgt_reviews");
					var reviewItems = reviewList.children();

					var firstReview = reviewItems.filter(":first");
					var lastReview = reviewItems.filter(":last");

					var lastReviewHeight = lastReview.height();

					var itemsHeight = 0;
					$.each(reviewItems, function(idx, item){
						itemsHeight += $(item).outerHeight();
					});

					if(itemsHeight <= reviewList.height()){
						//console.log("bypassing, as the items fit in the list-area");
						self.updater.stopUpdates();
						return;
					}

					firstReview.animate({
						"marginTop": lastReview.outerHeight()
					}, 500, "swing", function(){
						lastReview
							.css("opacity", 0)
							.prependTo(reviewList);

						$(this).css("marginTop", 0);

						lastReview.animate({"opacity": 1}, 500, "linear");
					});

				}

				function updateReviews(){
					updateNumber++;

					/*
					if(updateNumber % 10 == 0)
						performAjaxUpdate();
					*/

					if(true)
						animateReviews();
				}

				function performAjaxUpdate(){
					//console.log("performAjaxUpdate()");

					var ajaxOptions = {
							url: 'https://www.golocal.de/widget-update/location/072b9598df9db8490bda8c062448010d/',
							dataType: 'jsonp',
							success: reviewUpdateCallback,
							data: {lastActivity: lastActivity}
					};

					$.ajax(ajaxOptions);
				}

				function reviewUpdateCallback(params){
					//console.log("callback", params);
					if(params.reviews.length > 0){
						//console.log("Got reviews",params.reviews);

						$.each(params.reviews, function(idx, rev){

							handleReview(rev);
							refreshReviewCountLink();
							refreshLocationStars(params);

							lastActivity = params.lastActivity;
						});

					}
				}

				function handleReview(aReview){

					var reviewListInUI = $this.find(".glWgt_reviews");
					var isNew = true;

					$.each(reviews, function(idx, rev){
						if(rev.id==aReview.id){
							reviews[idx] = aReview; // update/replace
							isNew = false;
						}
					});

					if(isNew){
						var newReviewUI = generateReviewItem(aReview);
						reviewListInUI.append(newReviewUI);

						reviews.unshift(aReview); // add
					}
				}

				function refreshLocationStars(params){

					averageStars = params.averageStars;
					starCssClass = params.starCssClass;
					ratingInfo = params.ratingInfo;
					ratingSense = params.ratingSense;

					var starsContainer = $this.find(".glWgt_rating");
					starsContainer.empty();
					starsContainer.append(generateLocationStars());

					/*var senseContainer = $this.find(".glWgt_rating_sense");
					senseContainer.empty();
					senseContainer.append("&bdquo;"+ratingSense+"&rdquo;");
					*/
				}

				function refreshReviewCountLink(){
					var revCount = reviews.length;
					if(revCount==1)
						reviewCountLabel = "1 Kundenbewertung";
					else
						reviewCountLabel = revCount+" Kundenbewertungen";

					var link = generateReviewCountLink();
					var linkContainer = $this.find(".glWgt_rating_amount");

					linkContainer.empty();
					linkContainer.append(link);
				}

			});

			function generateLocationStars(){
				var result = "";
				result += "<div class=\"glWgt_rating_star "+starCssClass+"\">";
				result += "<span class=\"glWgt_rating_star_txt\">";
				result += "Durchschnittsbewertung: "+averageStars+" von 5 Sternen";
				result += "</span></div>\n";
				result += "<div class=\"glWgt_rating_info\">"+ratingInfo+"</div>\n";

				return result;
			}

			function generateReviewCountLink(){
				var result = "";
				
					result += "<a href=\""+locationUrl+"?utm_source=extern&amp;utm_medium=www&amp;utm_campaign=widget\" title=\"Alle "+reviewCountLabel+" auf golocal ansehen\" target=\"_blank\">";
					result += reviewCountLabel+"</a>";
				
				return result;
			}

			function generateReviewItem(rev){
				var result = "\n<!--REVIEW-->\n";
				result += "<div class=\"glWgt_reviews_entry\">\n";

				result += generateUserImage(rev);

				result += "<div class=\"glWgt_entry_review\">\n";
					result += generateStars(rev);
					result += generateUserName(rev);
					result += generateMMCriteria(rev);
					result += generateClickForMore(rev);
					result += generateFriendlyDate(rev);
					 

				result += "</div>\n";

				// removed because of large v-space in chrome
				//result += "<br class=\"glWgt_clear\"/>\n";
				result += "</div>\n";
				result += "<!--END REVIEW-->\n";

				return result;
			}

			function generateUserImage(rev){
				console.log("generateUserImage: rev.userImageUrl =", rev.userImageUrl);
				if (rev.metaReviewType==="mm") {
					return "<div class=\"glWgt_entry_imgUser_mm\"></div>";
				} else {
					var result = "<div class=\""+rev.userCssClass+"\">\n";

					if(rev.userHasImage) {
						result += "<img alt=\"golocal-Benutzerfoto von "+rev.userName+"\" class=\"glWgt_entry_imgUser_img\" src=\""+rev.userImageUrl+"\"/>\n";
					} else {
						result +=	"&nbsp;\n";
					}
					return result + "</div>\n";
				}
			}

			function generateStars(rev) {
				if (rev.metaReviewType==="mm") {
					return "<div class=\"smlRtg meinungsmeister star"+rev.mm_stars+"\"><span class=\"span-in-star\">Bewertung von "+rev.userName+": "+rev.mm_stars+" von 5 Sternen</span></div>&nbsp;";
				}
				return "<div class=\"glWgt_review_star glWgt_review_star_"+rev.stars+"\"><span class=\"glWgt_review_star_txt\">Bewertung von "+rev.userName+": "+rev.stars+" von 5 Sternen</span></div>&nbsp;von&nbsp;";
			}

			function generateUserName(rev) {
					if (rev.metaReviewType==="mm") {
						return "eines Kunden </br>";
					}
					return "<a title=\"Zur pers&ouml;nlichen Seite von "+rev.userName+" wechseln\" class=\"glWgt_review_username\" target=\"_blank\" href=\"https://www.golocal.de/user/"+rev.encUserId+"/?utm_source=extern&amp;utm_medium=www&amp;utm_campaign=widget\">"+rev.userName+"</a>\n";
			}

			function generateMMCriteria(rev) {
					var mmCriteria = "";

					if (rev.metaReviewType==="mm") {
						if (starsValid(rev.mm_stars1)) {
							//mmCriteria = mmCriteria + "<div class=\"smlRtg meinungsmeister star"+rev.mm_stars1+"\">"+rev.mm_stars1+"</div>&nbsp;"+rev.mm_crit1+"</br>";
							mmCriteria = mmCriteria + "&#9733; "+ rev.mm_stars1+" von 5 in "+rev.mm_crit1+"</br>";
						}
						if (starsValid(rev.mm_stars2)) {
							//mmCriteria = mmCriteria + "<div class=\"smlRtg meinungsmeister star"+rev.mm_stars2+"\">"+rev.mm_stars2+"</div>&nbsp;"+rev.mm_crit2+"</br>";
							mmCriteria = mmCriteria + "&#9733; "+ rev.mm_stars2+" von 5 in "+rev.mm_crit2+"</br>";
						}
						if (starsValid(rev.mm_stars3)) {
							//mmCriteria = mmCriteria + "<div class=\"smlRtg meinungsmeister star"+rev.mm_stars3+"\">"+rev.mm_stars3+"</div>&nbsp;"+rev.mm_crit3+"</br>";
							mmCriteria = mmCriteria + "&#9733; "+ rev.mm_stars3+" von 5 in "+rev.mm_crit3+"</br>";
						}
					}

					return mmCriteria;
			}

			function starsValid(stars) {
				if (stars!==null && stars!=="" && stars>=1 && stars<=5) {
					return true;
				}
				return false;
			}

			function generateClickForMore(rev) {
				
					// TODO, add class for link
					return "<div class=\"glWgt_review_txt\">"+rev.text+" <a title=\"Klicken, um gesamte Bewertung auf golocal anzusehen\" class=\"glWgt_review_more\" target=\"_blank\" href=\""+locationUrl+"?utm_source=extern&amp;utm_medium=www&amp;utm_campaign=widget#reviewList\">mehr</a></div>\n";
				
			}

			function generateFriendlyDate(rev){
				
					return "<div class=\"glWgt_review_time\" style=\"color: #8b8787\">"+rev.friendlyDate+"</div>\n";
				
			}


		};

		//console.log("2 jquery version is="+$.fn.jquery);

		$("#loc_11Cf2Jb1ASw").glWidget_loc_11Cf2Jb1ASw();
	});
}

})(); // We call our anonymous function immediately

	/*****************************************************/



})();



