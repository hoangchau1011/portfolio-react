
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { projects } from '../src/data/projects.js';
import { filterProjects } from '../src/data/filterProjects.js';

test('Hiển thị đầy đủ 6 dự án', () => {
    assert.equal(
        filterProjects(projects).length,
        6
    );
});

test('Lọc dự án thuộc nhóm IoT', () => {
    assert.deepEqual(
        filterProjects(projects, 'IoT').map(p => p.id),
        [2, 4]
    );
});

test('Tìm kiếm không phân biệt dấu và chữ hoa', () => {
    assert.deepEqual(
        filterProjects(
            projects,
            'all',
            'HE THONG'
        ).map(p => p.id),
        [2]
    );
});

test('Kết hợp tìm kiếm và bộ lọc', () => {
    assert.deepEqual(
        filterProjects(
            projects,
            'IoT',
            'MQTT'
        ).map(p => p.id),
        [4]
    );
});

test('Xử lý khi không tìm thấy dự án', () => {
    assert.deepEqual(
        filterProjects(
            projects,
            'Web',
            'ESP32'
        ),
        []
    );
});

test('Tìm kiếm nhiều từ khóa', () => {
    assert.deepEqual(
        filterProjects(
            projects,
            'all',
            'React Vite'
        ).map(p => p.id),
        [1]
    );
});

test('Sắp xếp tên dự án A-Z', () => {
    const result = filterProjects(
        projects,
        'all',
        '',
        'az'
    );

    const names = result.map(p => p.name);

    assert.deepEqual(
        names,
        [...names].sort((a, b) =>
            a.localeCompare(b, 'vi')
        )
    );
});

test('Sắp xếp tên dự án Z-A', () => {
    const result = filterProjects(
        projects,
        'all',
        '',
        'za'
    );

    const names = result.map(p => p.name);

    assert.deepEqual(
        names,
        [...names].sort((a, b) =>
            b.localeCompare(a, 'vi')
        )
    );
});

test('Kết hợp lọc và sắp xếp dự án', () => {
    const result = filterProjects(
        projects,
        'IoT',
        '',
        'az'
    );

    assert.deepEqual(
        result.map(p => p.id),
        [2, 4]
    );
});

test('Sắp xếp không làm thay đổi dữ liệu gốc', () => {
    const original = projects.map(p => p.id);

    filterProjects(projects, 'all', '', 'za');
    filterProjects(projects, 'all', '', 'category');

    assert.deepEqual(
        projects.map(p => p.id),
        original
    );
});
