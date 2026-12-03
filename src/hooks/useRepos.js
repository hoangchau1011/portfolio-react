
import { useEffect, useState } from 'react';

const TTL = 10 * 60 * 1000;

function readCache(key) {
    try {
        const item = JSON.parse(localStorage.getItem(key));
        return Array.isArray(item?.data) ? item : null;
    } catch {
        return null;
    }
}

export function useRepos(username) {
    const [state, setState] = useState({
        repos: [],
        loading: true,
        error: '',
        stale: false
    });

    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        const key = `portfolio-repos:${username}`;
        const cached = readCache(key);

        async function load() {
            if (!username) {
                setState({
                    repos: [],
                    loading: false,
                    error: '',
                    stale: false
                });
                return;
            }

            if (!attempt && cached && Date.now() - cached.time < TTL) {
                setState({
                    repos: cached.data,
                    loading: false,
                    error: '',
                    stale: false
                });
                return;
            }

            setState({
                repos: cached?.data || [],
                loading: true,
                error: '',
                stale: false
            });

            try {
                const response = await fetch(
                    `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=30`,
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error(
                        response.status === 403 || response.status === 429
                            ? 'GitHub đang giới hạn lượt truy cập.'
                            : 'Không thể tải dữ liệu GitHub.'
                    );
                }

                const data = await response.json();

                if (!Array.isArray(data)) {
                    throw new Error('Dữ liệu GitHub không hợp lệ.');
                }

                if (controller.signal.aborted) return;

                const repos = data.filter(
                    repo => !repo.fork && !repo.private
                );

                try {
                    localStorage.setItem(
                        key,
                        JSON.stringify({
                            data: repos,
                            time: Date.now()
                        })
                    );
                } catch {
                    // Tiếp tục nếu localStorage không khả dụng
                }

                setState({
                    repos,
                    loading: false,
                    error: '',
                    stale: false
                });

            } catch (error) {
                if (!controller.signal.aborted) {
                    setState({
                        repos: cached?.data || [],
                        loading: false,
                        error: error.message || 'Không thể kết nối GitHub.',
                        stale: Boolean(cached?.data.length)
                    });
                }
            }
        }

        Promise.resolve().then(() => {
            if (!controller.signal.aborted) {
                load();
            }
        });

        return () => controller.abort();

    }, [username, attempt]);

    return {
        ...state,
        retry: () => {
            setState(s => ({
                ...s,
                loading: true,
                error: ''
            }));

            setAttempt(n => n + 1);
        }
    };
}
