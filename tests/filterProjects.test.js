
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
