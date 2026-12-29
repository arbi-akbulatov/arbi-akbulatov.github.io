jQuery(function ($) {
    const $slider = $('.my-slider').unslider({
        autoplay: true,
        arrows: false,
        keys: false, // Unslider otherwise listens on the entire document.
        nav: index => '<button type="button" aria-label="Show slide ' + (index + 1) + '"></button>'
    });
    const slider = $slider.data('unslider');
    const buttons = slider.$nav.find('button').toArray();
    slider.$nav.attr('aria-label', 'Choose a slide');

    const region = slider.$parent[0];
    region.addEventListener('focusin', () => {
        // Prevent Unslider from restarting the timer on manual changes.
        slider.options.autoplay = false;
        slider.stop();
    });
    region.addEventListener('focusout', event => {
        if (region.contains(event.relatedTarget)) return;
        slider.options.autoplay = true;
        slider.start();
    });

    function updateSlides() {
        slider.$slides.each(function (index) {
            this.inert = index !== slider.current;
            buttons[index].setAttribute('aria-current', String(index === slider.current));
        });
    }

    $slider.on('unslider.change', updateSlides);
    updateSlides();

    slider.$nav.on('keydown', 'button', function (event) {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        const step = event.key === 'ArrowLeft' ? -1 : 1;
        const next = (buttons.indexOf(this) + step + buttons.length) % buttons.length;
        buttons[next].focus();
        buttons[next].click();
    });
});
