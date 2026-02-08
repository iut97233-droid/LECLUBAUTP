(function() {
    'use strict';

    document.addEventListener('DOMContentLoaded', function() {
        initNavigation();
        initMobileMenu();
        initSmoothScroll();
        initBannerSlider();
        initBookingForm();
        initContactForm();
        initScrollAnimations();
        initHeaderScroll();
        initBlogShowMore();
    });

    function initNavigation() {
        var navLinks = document.querySelectorAll('.nav-link');
        var sections = document.querySelectorAll('section[id]');

        function setActiveLink() {
            var scrollY = window.scrollY + 120;
            sections.forEach(function(section) {
                var top = section.offsetTop;
                var height = section.offsetHeight;
                var id = section.getAttribute('id');
                if (scrollY >= top && scrollY < top + height) {
                    navLinks.forEach(function(link) {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === '#' + id) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }

        window.addEventListener('scroll', setActiveLink, { passive: true });
        setActiveLink();
    }

    function initMobileMenu() {
        var toggle = document.querySelector('.nav-toggle');
        var nav = document.querySelector('.main-nav');
        if (!toggle || !nav) return;

        toggle.addEventListener('click', function() {
            var expanded = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', !expanded);
            nav.classList.toggle('is-open');
            document.body.style.overflow = expanded ? '' : 'hidden';
        });

        nav.querySelectorAll('.nav-link').forEach(function(link) {
            link.addEventListener('click', function() {
                toggle.setAttribute('aria-expanded', 'false');
                nav.classList.remove('is-open');
                document.body.style.overflow = '';
            });
        });
    }

    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
            anchor.addEventListener('click', function(e) {
                var href = this.getAttribute('href');
                if (href === '#') return;
                var targetId = href.slice(1);
                var target = document.getElementById(targetId);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }

    function initBannerSlider() {
        var slider = document.querySelector('.banner-slider');
        if (!slider) return;

        var slides = slider.querySelectorAll('.banner-slide');
        var dots = slider.querySelectorAll('.banner-dot');
        var btnPrev = slider.querySelector('.banner-prev');
        var btnNext = slider.querySelector('.banner-next');
        var total = slides.length;
        var current = 0;
        var autoTimer = null;
        var AUTO_DELAY = 5000;

        function goTo(index) {
            current = (index + total) % total;
            slides.forEach(function(slide, i) {
                slide.classList.toggle('active', i === current);
            });
            dots.forEach(function(dot, i) {
                dot.classList.toggle('active', i === current);
                dot.setAttribute('aria-selected', i === current);
            });
        }

        function next() {
            goTo(current + 1);
            resetAuto();
        }

        function prev() {
            goTo(current - 1);
            resetAuto();
        }

        function resetAuto() {
            if (autoTimer) clearInterval(autoTimer);
            autoTimer = setInterval(next, AUTO_DELAY);
        }

        goTo(0);
        autoTimer = setInterval(next, AUTO_DELAY);

        if (btnPrev) btnPrev.addEventListener('click', prev);
        if (btnNext) btnNext.addEventListener('click', next);

        dots.forEach(function(dot, i) {
            dot.addEventListener('click', function() {
                goTo(i);
                resetAuto();
            });
        });

        slider.addEventListener('mouseenter', function() {
            if (autoTimer) clearInterval(autoTimer);
        });
        slider.addEventListener('mouseleave', resetAuto);
    }

    function initBookingForm() {
        var form = document.getElementById('booking-form');
        if (!form) return;

        var dateInput = form.querySelector('#booking-date');
        var slotSelect = form.querySelector('#booking-slot');
        var occupiedDate = '2026-02-09';

        function isDateFullyOccupied() {
            return dateInput && dateInput.value === occupiedDate;
        }

        function updateOccupiedMessage() {
            var msgContainer = form.querySelector('.creneaux-form-msg');
            if (!msgContainer) return;
            if (!isDateFullyOccupied() || !slotSelect || !slotSelect.value) {
                msgContainer.textContent = '';
                msgContainer.className = 'creneaux-form-msg';
                return;
            }
            msgContainer.textContent = 'Le 9 février 2026, tous les créneaux sont occupés. Veuillez choisir une autre date.';
            msgContainer.className = 'creneaux-form-msg creneaux-occupied-msg';
        }

        if (dateInput) dateInput.addEventListener('change', updateOccupiedMessage);
        if (slotSelect) slotSelect.addEventListener('change', updateOccupiedMessage);

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            var btn = form.querySelector('button[type="submit"]');
            var originalText = btn.textContent;
            btn.textContent = 'Recherche en cours...';
            btn.disabled = true;

            if (isDateFullyOccupied()) {
                setTimeout(function() {
                    btn.textContent = 'Créneau occupé';
                    btn.disabled = false;
                    updateOccupiedMessage();
                    setTimeout(function() {
                        btn.textContent = originalText;
                    }, 3000);
                }, 600);
                return;
            }

            setTimeout(function() {
                btn.textContent = 'Créneaux disponibles ! (démo)';
                btn.disabled = false;
                setTimeout(function() {
                    btn.textContent = originalText;
                }, 2500);
            }, 800);
        });
    }

    function initContactForm() {
        var form = document.getElementById('contact-form');
        if (!form) return;

        var msgEl = document.getElementById('contact-form-msg');
        var btn = form.querySelector('button[type="submit"]');

        function setMsg(text, isError) {
            if (!msgEl) return;
            msgEl.textContent = text;
            msgEl.className = 'contact-form-msg' + (isError ? ' contact-form-msg--error' : ' contact-form-msg--success');
        }

        function clearMsg() {
            if (msgEl) {
                msgEl.textContent = '';
                msgEl.className = 'contact-form-msg';
            }
        }

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            clearMsg();
            var originalText = btn.textContent;
            btn.textContent = 'Envoi...';
            btn.disabled = true;

            var payload = {
                access_key: form.querySelector('input[name="access_key"]').value,
                subject: form.querySelector('input[name="subject"]').value,
                from_name: form.querySelector('input[name="from_name"]').value,
                name: form.querySelector('#contact-name').value,
                email: form.querySelector('#contact-email').value,
                message: form.querySelector('#contact-message').value,
                botcheck: form.querySelector('#contact-botcheck').checked ? '1' : ''
            };

            fetch(form.action, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })
                .then(function(r) { return r.json(); })
                .then(function(data) {
                    if (data.success) {
                        setMsg('Message envoyé avec succès.', false);
                        form.reset();
                        btn.textContent = 'Envoyer';
                    } else {
                        setMsg(data.message || 'Une erreur est survenue. Réessayez ou contactez-nous au 06 96 82 93 47.', true);
                        btn.textContent = originalText;
                    }
                })
                .catch(function(err) {
                    setMsg('Erreur de connexion. Réessayez ou contactez-nous au 06 96 82 93 47.', true);
                    btn.textContent = originalText;
                })
                .finally(function() {
                    btn.disabled = false;
                });
        });
    }

    function initBlogShowMore() {
        var section = document.getElementById('blog');
        var btn = document.getElementById('blog-toggle-more');
        if (!section || !btn) return;

        btn.addEventListener('click', function() {
            var expanded = section.classList.toggle('is-expanded');
            btn.setAttribute('aria-expanded', expanded);
            btn.textContent = expanded ? "Voir moins d'articles" : "Voir plus d'articles";
        });
    }

    function initScrollAnimations() {
        var options = { threshold: 0.1, rootMargin: '0px 0px -40px 0px' };
        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, options);

        document.querySelectorAll('.section').forEach(function(section) {
            section.classList.add('fade-in');
            observer.observe(section);
        });

        document.querySelectorAll('.pricing-card, .blog-card').forEach(function(el) {
            el.classList.add('fade-in');
            observer.observe(el);
        });
    }

    function initHeaderScroll() {
        var header = document.querySelector('.main-header');
        if (!header) return;

        function updateHeader() {
            header.classList.toggle('is-scrolled', window.scrollY > 20);
        }

        window.addEventListener('scroll', updateHeader, { passive: true });
        updateHeader();
    }

})();
