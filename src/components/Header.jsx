
import { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle';
import Icon from './Icon';
import ColorIntensity from './ColorIntensity';
const links = [
    ['about', 'Giới thiệu'],
    ['projects', 'Dự án'],
    ['skills', 'Kỹ năng'],
    ['github', 'GitHub'],
    ['contact', 'Liên hệ']
];

export default function Header() {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState('about');
    const [progress, setProgress] = useState(0);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        function handleScroll() {
            const scrollTop = window.scrollY;

            const docHeight =
                document.documentElement.scrollHeight -
                window.innerHeight;

            const percent = docHeight > 0
                ? scrollTop / docHeight * 100
                : 0;

            setProgress(
                Math.min(100, Math.max(0, percent))
            );

            setScrolled(scrollTop > 20);

            let current = 'about';

            for (const [id] of links) {
                const section = document.getElementById(id);

                if (
                    section &&
                    section.getBoundingClientRect().top <= 150
                ) {
                    current = id;
                }
            }

            if (
                docHeight > 0 &&
                scrollTop >= docHeight - 5
            ) {
                current = 'contact';
            }

            setActive(current);
        }

        window.addEventListener(
            'scroll',
            handleScroll,
            { passive: true }
        );

        window.addEventListener(
            'resize',
            handleScroll
        );

        handleScroll();

        return () => {
            window.removeEventListener(
                'scroll',
                handleScroll
            );

            window.removeEventListener(
                'resize',
                handleScroll
            );
        };
    }, []);

    return (
        <header
            className={`site-header ${scrolled ? 'scrolled' : ''
                }`}
        >
            <div className="container header-inner">

                <a
                    className="brand"
                    href="#about"
                    onClick={() => {
                        setActive('about');
                        setOpen(false);
                    }}
                >
                    Hoàng Châu
                </a>

                <nav
                    id="main-nav"
                    aria-label="Điều hướng chính"
                    className={`nav ${open ? 'is-open' : ''
                        }`}
                    onKeyDown={e => {
                        if (e.key === 'Escape') {
                            setOpen(false);
                        }
                    }}
                >
                    {links.map(([id, label]) => (
                        <a
                            key={id}
                            href={`#${id}`}
                            className={
                                active === id ? 'active' : ''
                            }
                            aria-current={
                                active === id
                                    ? 'location'
                                    : undefined
                            }
                            onClick={() => {
                                setActive(id);
                                setOpen(false);
                            }}
                        >
                            {label}
                        </a>
                    ))}
                </nav>

                <div className="header-actions">
                    <ColorIntensity />
                    <ThemeToggle />

                    <button
                        className="icon-button mobile-toggle"
                        type="button"
                        aria-expanded={open}
                        aria-controls="main-nav"
                        aria-label={
                            open ? 'Đóng menu' : 'Mở menu'
                        }
                        onClick={() => setOpen(v => !v)}
                    >
                        <Icon
                            name={open ? 'close' : 'menu'}
                        />
                    </button>

                </div>
            </div>

            <div
                className="scroll-progress"
                aria-hidden="true"
                style={{ width: `${progress}%` }}
            />

        </header>
    );
}
