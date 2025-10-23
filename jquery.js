/////Toggle////////

console.log("JavaScript is amazing!");

$(document).ready(function () {
    $('.clsToggle').click(function () {
        $('nav ul').toggleClass('active');
    })
})
