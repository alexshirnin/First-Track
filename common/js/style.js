$(document).ready(function () {
    sliderReviews();
    attachFile();
    scrollTop();
    anchorsClick();
    directionsList();

    $('.menu-button').click(function (){
        $('.menu-top--block').addClass('active');
    });
    $('.close-menu').click(function (){
        $('.menu-top--block').removeClass('active');
    });

    $('.menu-top--link').click(function (){
        $('.menu-top--link').removeClass('active');
        $(this).addClass('active')
    })
});//ready


$(window).scroll(function() {
    if ($(this).scrollTop() > 200) {
        $('.toTop').addClass('active');
    } else {
        $('.toTop').removeClass('active');
    };
})


function sliderReviews() {
    $(".slider-reviews").owlCarousel({
        loop:true,
        margin:0,
        nav:true,
        items:1,
        navText: [
            '<svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
            '<circle cx="36" cy="36" r="36" fill="#575294"/>\n' +
            '<path d="M31.6867 35.8681C33.2537 37.4647 34.7808 39.0219 36.308 40.578C38.2178 42.5259 40.1328 44.4694 42.0373 46.4236C42.6238 47.0256 42.7471 47.7652 42.4607 48.5443C42.1774 49.3128 41.5952 49.7344 40.7934 49.8059C40.1453 49.8635 39.6133 49.6095 39.1534 49.1388C36.8046 46.7331 34.4484 44.3349 32.0944 41.9346C30.6404 40.451 29.1822 38.9728 27.7344 37.4829C26.7017 36.4188 26.6944 35.328 27.7292 34.2692C31.532 30.3789 35.3401 26.495 39.1534 22.6165C39.999 21.7562 41.1248 21.6858 41.9245 22.3998C42.7942 23.1757 42.8475 24.4565 42.0008 25.3338C40.3638 27.0319 38.7007 28.7054 37.0502 30.3896C35.2784 32.1987 33.5066 34.0099 31.6867 35.8681Z" fill="white"/>\n' +
            '</svg>\n',
            '<svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
            '<circle cx="36" cy="36" r="36" fill="#575294"/>\n' +
            '<path d="M41.8784 35.859C40.3115 34.2623 38.7843 32.7051 37.2572 31.149C35.3474 29.2012 33.4324 27.2576 31.5278 25.3034C30.9414 24.7015 30.8181 23.9618 31.1045 23.1827C31.3878 22.4142 31.97 21.9927 32.7718 21.9212C33.4198 21.8635 33.9519 22.1175 34.4118 22.5882C36.7606 24.9939 39.1168 27.3921 41.4708 29.7925C42.9248 31.276 44.383 32.7542 45.8307 34.2442C46.8635 35.3083 46.8708 36.399 45.836 37.4578C42.0331 41.3481 38.2251 45.232 34.4118 49.1106C33.5662 49.9708 32.4404 50.0412 31.6407 49.3272C30.771 48.5513 30.7177 47.2705 31.5644 46.3932C33.2014 44.6952 34.8645 43.0216 36.515 41.3374C38.2868 39.5284 40.0586 37.7172 41.8784 35.859Z" fill="white"/>\n' +
            '</svg>\n'
        ],
    });
    // $('.slider-header .owl-item').each(function (index) {
    //   $(this).find('.slider-top--img img').attr('data-index', index)
    // });
    // $('.slider-header').on('translated.owl.carousel', function(event) {
    //   let dataTitle = $('.slider-top--img img[data-index=' + event.item.index + ']').attr('data-title');
    //   $('.slider-top--title-text').html('').html(dataTitle);
    // });
}

function attachFile() {
    $('input[type=file]').each(function() {
        let $input = $(this);
        let $label = $input.next('.js-labelFile');
        let labelVal = $label.html();

        $input.hide();
        $input.on('change', function(element) {
            let fileName = '';
            if (element.target.value) fileName = element.target.value.split('\\').pop();
            fileName ? $label.addClass('has-file').find('.js-fileName').html(fileName) : $label.removeClass('has-file').html(labelVal);
        });
    });
    $('.js-labelFile').click(function (){
        $('input[type=file]').trigger('click');
    })
}

function scrollTop() {
    $('.toTop').click(function() {
        $("html, body").animate({
            scrollTop:0
        },500);
    })
}


function anchorsClick() {
    $(".menu-top--link, .section-btn, .internship-steps--point a").on("click", function (event) {
        //отменяем стандартную обработку нажатия по ссылке
        event.preventDefault();

        //забираем идентификатор бока с атрибута href
        let id  = $(this).attr('href'),

            //узнаем высоту от начала страницы до блока на который ссылается якорь
            top = $(id).offset().top;

        //анимируем переход на расстояние - top за 1500 мс
        $('body,html').animate({scrollTop: top}, 1000);
    });
}



function directionsList() {
    const directionPoints = $('.directions-list--point');

    directionPoints.on('click', function() {
        const tabId = $(this).attr('aria-controls');
        const formattedBlock = $(`.directions-items #${tabId}.tab-pane .directions-items--list-point`);
        if (!formattedBlock.length) {
            $(`.directions-items #${tabId}.tab-pane .directions-items--list`).empty().append('<div>Не удалось ничего найти</div>');
        }
    });

    directionPoints.each(function() {
        const tabId = $(this).attr('aria-controls');
        const formattedBlock = $(`.directions-items #${tabId}.tab-pane .directions-items--list-point`);
        if (!formattedBlock.length) {
            $(`.directions-items #${tabId}.tab-pane .directions-items--list`).empty().append('<div>Не удалось ничего найти</div>');
        }
    });
}



