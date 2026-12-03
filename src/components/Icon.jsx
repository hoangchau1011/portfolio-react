
const paths = {
    code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16" />,

    layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,

    chip: <>
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <rect x="9" y="9" width="6" height="6" rx="1" />
        <path d="M9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3" />
    </>,

    signal: <>
        <path d="M3 8a14 14 0 0 1 18 0M6 12a9 9 0 0 1 12 0m-9 4a4.5 4.5 0 0 1 6 0" />
        <circle cx="12" cy="20" r="1" />
    </>,

    route: <>
        <circle cx="6" cy="5" r="2" />
        <circle cx="18" cy="19" r="2" />
        <path d="M8 5h8a4 4 0 0 1 0 8H8a3 3 0 0 0 0 6h8" />
    </>,

    image: <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="8" cy="8" r="2" />
        <path d="m3 17 6-6 4 4 3-3 5 5" />
    </>,

    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,

    external: <path d="M13 5h6v6m0-6-9 9m9 0v5H5V5h5" />,

    moon: <path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z" />,

    sun: <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
    </>,

    menu: <path d="M4 6h16M4 12h16M4 18h16" />,

    close: <path d="m6 6 12 12M18 6 6 18" />,

    search: <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 4 4" />
    </>,

    github: <>
        <path d="M9 19c-4 1-4-2-6-2m12 4v-3.5c0-1 .1-1.5-.5-2 3-.3 6-1.5 6-6A4.5 4.5 0 0 0 19 6c.1-.4.5-1.7-.2-3.5 0 0-1.2-.4-3.8 1.4a13 13 0 0 0-6 0C6.4 2.1 5.2 2.5 5.2 2.5 4.5 4.3 4.9 5.6 5 6a4.5 4.5 0 0 0-1.5 3.5c0 4.5 3 5.7 6 6-.5.5-.5 1-.5 2V21" />
    </>,

    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />,

    mail: <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
    </>,

    up: <path d="M12 19V5m-6 6 6-6 6 6" />,

    refresh: <path d="M20 11a8 8 0 1 0-2 6m2-13v7h-7" />,
};

export default function Icon({
    name,
    size = 20,
    ...props
}) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            {...props}
        >
            {paths[name]}
        </svg>
    );
}
