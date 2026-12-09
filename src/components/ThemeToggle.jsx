
import { useEffect, useState } from 'react';
import Icon from './Icon';

export default function ThemeToggle() {
    const [dark, setDark] = useState(() => {
        try {
            const saved = localStorage.getItem('theme');

            if (saved === 'dark' || saved === 'light') {
                return saved === 'dark';
            }
        } catch {
            // localStorage không khả dụng
        }

        return (
            typeof window !== 'undefined' &&
            window.matchMedia(
                '(prefers-color-scheme: dark)'
            ).matches
        );
    });

    useEffect(() => {
        document.documentElement.classList.toggle(
            'dark',
            dark
        );

        try {
            localStorage.setItem(
                'theme',
                dark ? 'dark' : 'light'
            );
        } catch {
            // localStorage không khả dụng
        }

    }, [dark]);

    return (
        <button
            className="icon-button"
            type="button"
            onClick={() => {
                document.documentElement.classList.add(
                    'theme-transition-enabled'
                );

                setDark(v => !v);
            }}
            aria-label={
                dark
                    ? 'Chuyển sang giao diện sáng'
                    : 'Chuyển sang giao diện tối'
            }
            title={
                dark
                    ? 'Giao diện sáng'
                    : 'Giao diện tối'
            }
        >
            <Icon name={dark ? 'sun' : 'moon'} />
        </button>
    );
}
