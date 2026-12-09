
import { useEffect } from 'react';

export default function useSpotlight() {
    useEffect(() => {
        const selector =
            '.project-card, .skill-card, .repo-card:not(.skeleton)';

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        );

        const MAX_TILT = 6;

        let activeCard = null;

        function clearSpotlight() {
            if (!activeCard) return;

            activeCard.classList.remove('spotlight-active');

            activeCard.style.setProperty(
                '--rotate-x', '0deg'
            );

            activeCard.style.setProperty(
                '--rotate-y', '0deg'
            );

            activeCard = null;
        }

        function handlePointerMove(e) {
            if (
                e.pointerType === 'touch' ||
                reducedMotion.matches
            ) {
                clearSpotlight();
                return;
            }

            const card = e.target.closest(selector);

            if (!card) {
                clearSpotlight();
                return;
            }

            if (activeCard !== card) {
                clearSpotlight();

                activeCard = card;

                card.classList.add(
                    'spotlight-active'
                );
            }

            const rect = card.getBoundingClientRect();

            if (!rect.width || !rect.height) return;

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Spotlight

            card.style.setProperty(
                '--spotlight-x',
                `${x}px`
            );

            card.style.setProperty(
                '--spotlight-y',
                `${y}px`
            );

            // 3D Tilt

            const normalizedX = Math.max(
                -1,
                Math.min(1, x / rect.width * 2 - 1)
            );

            const normalizedY = Math.max(
                -1,
                Math.min(1, y / rect.height * 2 - 1)
            );

            const rotateX =
                -normalizedY * MAX_TILT;

            const rotateY =
                normalizedX * MAX_TILT;

            card.style.setProperty(
                '--rotate-x',
                `${rotateX}deg`
            );

            card.style.setProperty(
                '--rotate-y',
                `${rotateY}deg`
            );
        }

        document.addEventListener(
            'pointermove',
            handlePointerMove,
            { passive: true }
        );

        document.documentElement.addEventListener(
            'pointerleave',
            clearSpotlight
        );

        document.addEventListener(
            'pointercancel',
            clearSpotlight
        );

        window.addEventListener(
            'blur',
            clearSpotlight
        );

        return () => {
            document.removeEventListener(
                'pointermove',
                handlePointerMove
            );

            document.documentElement.removeEventListener(
                'pointerleave',
                clearSpotlight
            );

            document.removeEventListener(
                'pointercancel',
                clearSpotlight
            );

            window.removeEventListener(
                'blur',
                clearSpotlight
            );

            clearSpotlight();
        };
    }, []);
}
