
import { useEffect } from 'react';

export default function useScrollReveal() {
    useEffect(() => {
        const elements = document.querySelectorAll(
            '#projects, #skills, #github, #contact'
        );

        if (!('IntersectionObserver' in window)) {
            return;
        }

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        );

        if (reducedMotion.matches) {
            return;
        }

        const observer = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add(
                            'reveal-visible'
                        );

                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0,
                rootMargin: '0px 0px -24px 0px'
            }
        );

        elements.forEach(element => {
            const rect = element.getBoundingClientRect();

            if (rect.top >= window.innerHeight) {
                element.classList.add('scroll-reveal');
                observer.observe(element);
            }
        });

        return () => {
            observer.disconnect();

            elements.forEach(element => {
                element.classList.remove(
                    'scroll-reveal',
                    'reveal-visible'
                );
            });
        };
    }, []);
}
