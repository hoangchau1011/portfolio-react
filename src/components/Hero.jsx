
import { profile, skills } from '../data/profile';
import { projects } from '../data/projects';
import Icon from './Icon';
import profileImage from '../assets/profile.webp';

export default function Hero({
    projectCount = projects.length,
    skillCount = skills.length
}) {
    return (
        <section
            id="about"
            className="hero"
            aria-labelledby="hero-heading"
        >
            <div className="hero-copy">

                <div className="eyebrow">
                    <span className="status-dot" />
                    PORTFOLIO CÁ NHÂN
                </div>

                <p className="hero-greeting">
                    Xin chào, mình là
                </p>

                <h1 id="hero-heading">
                    Nguyễn
                    <br />
                    <span>Hoàng Châu.</span>
                </h1>

                <p className="hero-role">
                    Sinh viên {profile.field}
                    <span> · </span>
                    HCMUS
                </p>

                <p className="hero-description">
                    Mình quan tâm đến giao điểm giữa vật lý
                    và công nghệ, từ phát triển web,
                    trí tuệ nhân tạo đến hệ thống IoT.
                    Đây là nơi mình giới thiệu các dự án
                    học tập và thực hành.
                </p>

                <div className="hero-actions">
                    <a
                        className="button primary"
                        href="#projects"
                    >
                        Khám phá dự án
                        <Icon name="arrow" size={18} />
                    </a>

                    <a
                        className="button secondary"
                        href="#contact"
                    >
                        Liên hệ
                        <Icon name="mail" size={18} />
                    </a>
                </div>

                <div className="hero-stats">
                    <div>
                        <strong>
                            {String(projectCount).padStart(2, '0')}
                        </strong>
                        <span>Dự án giới thiệu</span>
                    </div>

                    <div>
                        <strong>
                            {String(skillCount).padStart(2, '0')}
                        </strong>
                        <span>Lĩnh vực quan tâm</span>
                    </div>
                </div>
            </div>

            <div className="hero-visual">
                <div className="profile-panel">

                    <div className="panel-top">
                        <span>HỒ SƠ CÁ NHÂN</span>

                        <span className="panel-dots">
                            <i />
                            <i />
                            <i />
                        </span>
                    </div>

                    <div className="avatar-art">

                        <div className="photo-ring">
                            <img
                                src={profileImage}
                                alt="Ảnh đại diện cá nhân"
                                className="profile-photo"
                            />
                        </div>

                        <div className="floating-icon float-code">
                            <Icon name="code" size={22} />
                        </div>

                        <div className="floating-icon float-chip">
                            <Icon name="chip" size={22} />
                        </div>

                        <div className="floating-icon float-layers">
                            <Icon name="layers" size={22} />
                        </div>

                    </div>

                    <div className="profile-info">
                        <h2>{profile.name}</h2>
                        <p>{profile.education}</p>
                        <p>{profile.university}</p>
                    </div>

                    <div className="profile-bottom">
                        <span>
                            <span className="status-dot" />
                            Vật lý & công nghệ
                        </span>

                        <a
                            href={`https://github.com/${profile.github}`}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Trang GitHub cá nhân"
                        >
                            <Icon name="github" size={19} />
                            <Icon name="external" size={15} />
                        </a>
                    </div>

                </div>
            </div>
        </section>
    );
}
