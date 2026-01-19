$(document).ready(function () {
        AOS.init({
        duration: 700,
        easing: 'ease-out-cubic',
        once: true
    });
    $('#fullpage').fullpage({
        navigation: true,
        slidesNavigation: true,
        navigationPosition: 'right',
        navigationTooltips: ['DAESANG', 'BUSINESS', 'CSR', 'MEDIA', 'last'],
        showActiveTooltip: true,
        autoScrolling: true,
        scrollingSpeed: 800,
        sectionSelector: '.section',
        scrollBar: false,

          afterLoad: function (anchorLink, index) {
            AOS.refreshHard();

            // 현재 섹션 안에 있는 AOS 요소 강제로 animate 붙이기
            $('.section.active [data-aos]').addClass('aos-animate');
        }
    })
})

$(function () {
    $('header').mouseenter(function () {
        $('header').addClass('on')
        $('header').find('.logow').attr('src', 'images/logo_on.png')
    })

    $('header').mouseleave(function () {
        $('header').removeClass('on')
        $('header').find('.logow').attr('src', 'images/headerlogo.png')
    })

    $('header .depth1>li').mouseenter(function () {
        $('header').addClass('active')
    })
    $('header .depth1>li').mouseleave(function () {
        $('header').removeClass('active')
    })

    $(document).on('click', '.btn-down a, .btn1-down a, .btn2-down a, .btn3-down a', function(e){
        e.preventDefault();
        $.fn.fullpage.moveSectionDown();
    })
})