
export const projects = [
    {
        id: 1,
        name: 'React Web Portfolio',
        category: 'Web',
        icon: 'code',
        description: 'Website cá nhân xây dựng bằng React và Vite.',
        detail: 'Website giới thiệu bản thân, kỹ năng và các dự án công nghệ.',
        objective: 'Xây dựng portfolio cá nhân hiện đại, dễ sử dụng và tương thích với nhiều thiết bị.',
        process: [
            'Thiết kế bố cục giao diện',
            'Xây dựng React Components',
            'Tích hợp GitHub API',
            'Kiểm thử và triển khai Vercel'
        ],
        result: 'Hỗ trợ tìm kiếm, lọc dự án, Dark Mode và các hiệu ứng tương tác.',
        tags: ['React', 'JavaScript', 'Vite', 'Tailwind CSS'],
        html_url: 'https://github.com/hoangchau1011/portfolio-react',
    },
    {
        id: 2,
        name: 'Hệ thống ấp trứng rùa IoT (Node 1)',
        category: 'IoT',
        icon: 'chip',
        description: 'Hệ thống ESP32 giám sát và điều chỉnh nhiệt độ.',
        detail: 'Ứng dụng cảm biến DS18B20, relay và sò lạnh Peltier trong hệ thống giám sát.',
        objective: 'Theo dõi nhiệt độ môi trường và hỗ trợ điều khiển nhiệt độ.',
        process: [
            'Xác định yêu cầu hệ thống',
            'Mô phỏng kết nối cảm biến',
            'Lập trình ESP32',
            'Kiểm tra hoạt động hệ thống'
        ],
        tags: ['ESP32', 'IoT', 'Embedded'],
    },
    {
        id: 3,
        name: 'Medical Cell Image Segmentation',
        category: 'AI & xử lý ảnh',
        icon: 'layers',
        description: 'Ứng dụng học sâu để phân vùng hình ảnh tế bào và MRI não.',
        detail: 'Nghiên cứu phương pháp phân vùng ảnh dựa trên kiến trúc U-Net.',
        objective: 'Xác định và phân vùng các khu vực quan tâm trong ảnh y tế.',
        process: [
            'Chuẩn bị dữ liệu hình ảnh',
            'Tiền xử lý dữ liệu',
            'Xây dựng và huấn luyện U-Net',
            'Đánh giá kết quả phân vùng'
        ],
        tags: ['U-Net', 'PyTorch', 'Computer Vision'],
    },
    {
        id: 4,
        name: 'ThingsBoard MQTT Telemetry',
        category: 'IoT',
        icon: 'signal',
        description: 'Truyền nhận dữ liệu từ xa giữa ESP32 và ThingsBoard.',
        detail: 'Ứng dụng giao thức MQTT trong hệ thống giám sát dữ liệu.',
        objective: 'Xây dựng hệ thống truyền nhận và trực quan hóa dữ liệu từ xa.',
        process: [
            'Thiết lập thiết bị ESP32',
            'Cấu hình giao thức MQTT',
            'Kết nối ThingsBoard',
            'Xây dựng dashboard giám sát'
        ],
        tags: ['ThingsBoard', 'MQTT', 'ESP32'],
    },
    {
        id: 5,
        name: 'Pacman AI Search Algorithms',
        category: 'AI & xử lý ảnh',
        icon: 'route',
        description: 'So sánh các thuật toán tìm kiếm trong bài toán Pacman.',
        detail: 'Khảo sát các chiến lược tìm kiếm DFS, BFS, UCS và A*.',
        objective: 'Tìm hiểu nguyên lý tìm kiếm đường đi và sự khác biệt giữa các thuật toán.',
        process: [
            'Phân tích không gian trạng thái',
            'Triển khai DFS và BFS',
            'Triển khai UCS và A*',
            'So sánh kết quả tìm kiếm'
        ],
        tags: ['DFS', 'BFS', 'UCS', 'A*'],
    },
    {
        id: 6,
        name: 'Image Noise Filtering Performance',
        category: 'AI & xử lý ảnh',
        icon: 'image',
        description: 'Thực nghiệm các bộ lọc khử nhiễu và đánh giá chất lượng ảnh.',
        detail: 'Khảo sát nhiễu Gaussian, Poisson và Salt & Pepper.',
        objective: 'Đánh giá khả năng khử nhiễu của các bộ lọc ảnh.',
        process: [
            'Chuẩn bị ảnh đầu vào',
            'Khảo sát các loại nhiễu',
            'Áp dụng các bộ lọc',
            'Đánh giá bằng PSNR và SSIM'
        ],
        tags: ['Image Processing', 'PSNR', 'SSIM'],
    },
];
