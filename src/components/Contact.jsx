
import { useState } from 'react';
import { profile } from '../data/profile';
import SectionHeading from './SectionHeading';
import Icon from './Icon';

export default function Contact() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState('');

    function handleSubmit(e) {
        e.preventDefault();

        if (!name.trim() || !email.trim() || !message.trim()) {
            setStatus('Vui lòng điền đầy đủ thông tin.');
            return;
        }

        if (!profile.email) {
            setStatus(
                'Biểu mẫu hợp lệ nhưng chưa cấu hình email nhận tin nhắn.'
            );
            return;
        }

        const subject = encodeURIComponent(
            `Liên hệ từ ${name}`
        );

        const body = encodeURIComponent(
            `Họ và tên: ${name}\n` +
            `Email: ${email}\n\n` +
            `Nội dung:\n${message}`
        );

        window.location.href =
            `mailto:${profile.email}?subject=${subject}&body=${body}`;

        setStatus(
            'Bạn cần xác nhận gửi trong ứng dụng email.'
        );
    }

    return (
        <section
            id="contact"
            className="section"
            aria-labelledby="contact-heading"
        >
            <SectionHeading
                number="04"
                id="contact-heading"
                label="KẾT NỐI"
                title="Liên hệ"
                description="Bạn có thể gửi thông tin cho mình bằng biểu mẫu bên dưới."
            />

            <form
                className="contact-form"
                onSubmit={handleSubmit}
            >
                <div className="form-group">
                    <label htmlFor="contact-name">
                        Họ và tên <span>*</span>
                    </label>

                    <input
                        id="contact-name"
                        type="text"
                        placeholder="Nhập họ và tên của bạn"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        autoComplete="name"
                        maxLength={100}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="contact-email">
                        Email <span>*</span>
                    </label>

                    <input
                        id="contact-email"
                        type="email"
                        placeholder="example@email.com"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        autoComplete="email"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="contact-message">
                        Nội dung <span>*</span>
                    </label>

                    <textarea
                        id="contact-message"
                        placeholder="Bạn muốn trao đổi với mình về điều gì?"
                        value={message}
                        onChange={e => setMessage(e.target.value)}
                        maxLength={1000}
                        rows={6}
                        required
                    />

                    <span className="character-count">
                        {message.length}/1000
                    </span>
                </div>

                <button
                    className="button primary"
                    type="submit"
                >
                    <Icon name="mail" size={19} />
                    Gửi tin nhắn
                </button>

                <p className="form-status" role="status">
                    {status}
                </p>
            </form>
        </section>
    );
}
