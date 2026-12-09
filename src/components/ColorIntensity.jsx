
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

const STORAGE_KEY = 'portfolio-color-intensity';
const DEFAULT_INTENSITY = 55;

function getInitialIntensity() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved === null) {
            return DEFAULT_INTENSITY;
        }

        const value = Number(saved);

        if (Number.isFinite(value)) {
            return Math.min(100, Math.max(0, value));
        }
    } catch {
        return DEFAULT_INTENSITY;
    }

    return DEFAULT_INTENSITY;
}

export default function ColorIntensity() {
    const [open, setOpen] = useState(false);

    const [intensity, setIntensity] =
        useState(getInitialIntensity);

    const panelRef = useRef(null);
    const buttonRef = useRef(null);

    // ===== UPDATE BACKGROUND =====

    useEffect(() => {
        document.documentElement.style.setProperty(
            '--pastel-user-intensity',
            String(intensity / 100)
        );

        try {
            localStorage.setItem(
                STORAGE_KEY,
                String(intensity)
            );
        } catch {
            // Website vẫn hoạt động nếu không lưu được.
        }

    }, [intensity]);

    // ===== CLOSE PANEL =====

    useEffect(() => {
        if (!open) return;

        function handleOutsideClick(event) {
            if (
                panelRef.current &&
                !panelRef.current.contains(event.target)
            ) {
                setOpen(false);
            }
        }

        function handleKeyDown(event) {
            if (event.key === 'Escape') {
                setOpen(false);
                buttonRef.current?.focus();
            }
        }

        document.addEventListener(
            'pointerdown',
            handleOutsideClick
        );

        document.addEventListener(
            'keydown',
            handleKeyDown
        );

        return () => {
            document.removeEventListener(
                'pointerdown',
                handleOutsideClick
            );

            document.removeEventListener(
                'keydown',
                handleKeyDown
            );
        };

    }, [open]);

    return (
        <div
            className="color-intensity"
            ref={panelRef}
        >

            {/* ===== TOGGLE BUTTON ===== */}

            <button
                ref={buttonRef}
                type="button"
                className={
                    `icon-button intensity-toggle ${open ? 'active' : ''}`
                }
                aria-label="Điều chỉnh màu nền"
                aria-expanded={open}
                aria-controls="intensity-panel"
                title="Điều chỉnh màu nền"
                onClick={() => setOpen(value => !value)}
            >
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    aria-hidden="true"
                >
                    <path d="M3 6h7 M14 6h7" />
                    <circle cx="12" cy="6" r="2" />

                    <path d="M3 12h3 M10 12h11" />
                    <circle cx="8" cy="12" r="2" />

                    <path d="M3 18h11 M18 18h3" />
                    <circle cx="16" cy="18" r="2" />
                </svg>
            </button>

            {/* ===== INTENSITY PANEL ===== */}

            {open && (
                <div
                    id="intensity-panel"
                    className="intensity-panel"
                >

                    <div className="intensity-heading">

                        <label htmlFor="intensity-range">
                            Cường độ màu nền
                        </label>

                        <strong>{intensity}%</strong>

                    </div>

                    <input
                        id="intensity-range"
                        className="intensity-range"
                        type="range"
                        min="0"
                        max="100"
                        step="1"
                        value={intensity}
                        onChange={event =>
                            setIntensity(
                                Number(event.target.value)
                            )
                        }
                    />

                    <div className="intensity-labels">
                        <span>Nhạt</span>
                        <span>Đậm</span>
                    </div>

                    <div className="intensity-preview">
                        <span />
                        <span />
                        <span />
                    </div>

                    <button
                        className="intensity-reset"
                        type="button"
                        onClick={() =>
                            setIntensity(DEFAULT_INTENSITY)
                        }
                    >
                        <Icon
                            name="refresh"
                            size={15}
                        />

                        Khôi phục mặc định

                    </button>

                </div>
            )}

        </div>
    );
}
