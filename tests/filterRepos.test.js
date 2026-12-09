
import test from 'node:test';
import assert from 'node:assert/strict';

import {
    filterRepos,
    getRepoLanguages
} from '../src/data/filterRepos.js';

import {
    getRepoStats
} from '../src/data/repoStats.js';

const repos = [
    {
        id: 1,
        name: 'portfolio-react',
        language: 'JavaScript',
        created_at: '2026-11-29',
        updated_at: '2026-12-01'
    },
    {
        id: 2,
        name: 'finance-planner',
        language: 'TypeScript',
        created_at: '2026-11-20',
        updated_at: '2026-12-05'
    },
    {
        id: 3,
        name: 'image-segmentation',
        language: 'Python',
        created_at: '2026-10-20',
        updated_at: '2026-12-03'
    },
    {
        id: 4,
        name: 'documents',
        language: null,
        created_at: '2026-10-01',
        updated_at: '2026-10-15'
    }
];

test('Lấy danh sách ngôn ngữ', () => {
    assert.deepEqual(
        getRepoLanguages(repos),
        ['JavaScript', 'Python', 'TypeScript']
    );
});

test('Tìm kiếm không phân biệt chữ hoa', () => {
    assert.deepEqual(
        filterRepos(repos, 'REACT').map(r => r.id),
        [1]
    );
});

test('Lọc theo ngôn ngữ Python', () => {
    assert.deepEqual(
        filterRepos(repos, '', 'Python')
            .map(r => r.id),
        [3]
    );
});

test('Lọc repository chưa xác định ngôn ngữ', () => {
    assert.deepEqual(
        filterRepos(repos, '', 'unknown')
            .map(r => r.id),
        [4]
    );
});

test('Sắp xếp repository mới tạo nhất', () => {
    assert.deepEqual(
        filterRepos(repos, '', 'all', 'newest')
            .map(r => r.id),
        [1, 2, 3, 4]
    );
});

test('Sắp xếp repository cũ nhất', () => {
    assert.deepEqual(
        filterRepos(repos, '', 'all', 'oldest')
            .map(r => r.id),
        [4, 3, 2, 1]
    );
});

test('Sắp xếp theo ngày cập nhật', () => {
    assert.deepEqual(
        filterRepos(repos, '', 'all', 'updated')
            .map(r => r.id),
        [2, 3, 1, 4]
    );
});

test('Sắp xếp tên A-Z', () => {
    assert.deepEqual(
        filterRepos(repos, '', 'all', 'az')
            .map(r => r.id),
        [4, 2, 3, 1]
    );
});

test('Sắp xếp tên Z-A', () => {
    assert.deepEqual(
        filterRepos(repos, '', 'all', 'za')
            .map(r => r.id),
        [1, 3, 2, 4]
    );
});

test('Kết hợp tìm kiếm và lọc ngôn ngữ', () => {
    assert.deepEqual(
        filterRepos(repos, 'finance', 'TypeScript')
            .map(r => r.id),
        [2]
    );
});

test('Không làm thay đổi dữ liệu gốc', () => {
    const original = repos.map(r => r.id);

    filterRepos(repos, '', 'all', 'oldest');

    assert.deepEqual(
        repos.map(r => r.id),
        original
    );
});

test('Thống kê repository và hoạt động 30 ngày', () => {
    const stats = getRepoStats(
        repos,
        Date.parse('2026-12-09')
    );

    assert.equal(stats.totalRepos, 4);
    assert.equal(stats.totalLanguages, 3);
    assert.equal(stats.newProjects, 2);
    assert.equal(stats.recentlyUpdated, 3);
});

test('Xử lý danh sách repository rỗng', () => {
    const stats = getRepoStats([]);

    assert.equal(stats.totalRepos, 0);
    assert.equal(stats.totalLanguages, 0);
    assert.equal(stats.newProjects, 0);
    assert.equal(stats.recentlyUpdated, 0);
    assert.deepEqual(stats.languages, []);
});
