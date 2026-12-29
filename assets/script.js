// A small jQuery program for the website.
$(document).ready(function () {
    // Fade in the main content when a page is opened.
    $("main").hide();
    $("main").fadeIn(700);

    // Show or hide the extra paragraph when the button is clicked.
    $("#moreButton").click(function () {
        $("#moreText").slideToggle();
    });
});
