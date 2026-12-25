$(document).ready(function () {

    $('#bar').click(() => {
        $('#drop').show();
    })

    $('#x-mark').click(() => {
        $('#drop').hide();
    })

    $(window).scroll(function () {
        if ($(this).scrollTop() > 50) {
            $('.space1, .space2').addClass('sticky');
        } else {
            $('.space1, .space2').removeClass('sticky');
        }
    });

});