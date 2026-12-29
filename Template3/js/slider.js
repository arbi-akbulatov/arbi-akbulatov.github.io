jQuery(function ($) {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const $slider = $('.my-slider').unslider({
        arrows: false,
        keys: false,
        autoplay: false,
        nav: (index) => '<button type="button" aria-label="Show slide ' + (index + 1) + '"></button>'
    });
    const slider = $slider.data('unslider');
    const region = slider.$parent[0];
    const slides = slider.$slides.toArray();
    const buttons = slider.$nav.find('button').toArray();
    const normalSpeed = slider.options.speed;
    slider.$nav.attr('aria-label', 'Choose a slide');

    // Unslider would restart its built-in autoplay on every manual change.
    function updatePlayback() {
        slider.stop();
        if (!motion.matches && !region.contains(document.activeElement)) {
            slider.start();
        }
    }

    function updateMotion() {
        slider.options.speed = motion.matches ? 0 : normalSpeed;
        if (motion.matches) slider.$container.finish();
        updatePlayback();
    }

    function updateSlides() {
        const active = slides[slider.current];
        active.inert = false;
        // Transfer focus before making the previous slide inert.
        if ($slider[0].contains(document.activeElement) && !active.contains(document.activeElement)) {
            active.querySelector('a').focus({ preventScroll: true });
        }
        slides.forEach((slide, index) => {
            slide.inert = slide !== active;
            buttons[index].setAttribute('aria-current', String(slide === active));
        });
        updatePlayback();
    }

    $slider.on('unslider.change', updateSlides);
    region.addEventListener('focusin', (event) => {
        slider.stop();
        if ($slider[0].contains(event.target)) {
            // Tab can arrive during an animated transition.
            slider.$container.finish();
            $slider[0].scrollLeft = 0;
        }
    });
    region.addEventListener('focusout', () => queueMicrotask(updatePlayback));
    region.addEventListener('keydown', (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        if (event.key === 'ArrowLeft') slider.prev();
        else slider.next();
        if (buttons.includes(event.target)) {
            buttons[slider.current].focus({ preventScroll: true });
        } else {
            slider.$container.finish();
        }
    });

    motion.addEventListener('change', updateMotion);
    updateSlides();
    updateMotion();
});
