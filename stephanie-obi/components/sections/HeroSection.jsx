import "../../styles/sections/Hero.scss"

export default function HeroSection() {
    return (
        <section className="hero">
            <video
                className="bg-video"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
            >
                <source src="/hero-background.mp4" type="video/mp4" />
            </video>
            <div className="video-overlay" />
            <div className="hero__content">
                <div className="profile">
                    <div className="profile-circle" data-aos="fade-right">
                        <img src="/profile.jpg" alt="profile" />
                    </div>

                    <div className="profile-info" data-aos="fade-left">
                        <h2>Stephanie Obi</h2>
                        <p>Senior UI/UX Designer</p>
                    </div>
                </div>
                <div className="hero__text" data-aos="fade-up" data-aos-delay="200">
                    <p>
                        Hi, I'm Stephanie Obi — a Senior UI/UX Designer focused on building intuitive, high-impact digital products. I design user-centered experiences for SaaS platforms, AI products, fintech, Web3, and scalable web applications.
                    </p>
                    <div>
                        This is not a portfolio. This is a curated collection of live products, shipped designs, and active builds — real apps and dashboards currently in use or development.
                    </div>
                </div>
            </div>
        </section>
    );
}