import Navbar from '../components/Navbar';
import '../styles/Landing.css';
import { useNavigate } from 'react-router-dom';

function Landing() {
    const navigate = useNavigate();
    return (
        <div className="landing-page">
            <Navbar />

            <main className="hero-section">
                <h1 className="hero-title">
                    Don't lose your ideas<br />
                    save and keep them forever
                </h1>

                <p className="hero-subtitle">
                    Organize your notes, ideas, and thoughts in one simple, powerful dashboard
                </p>

                <div className="hero-actions">
                    <button className="btn-primary btn-large" onClick={() => navigate('/register')}>Get Started Free</button>
                    <button className="btn-outline btn-large">Learn More</button>
                </div>
            </main>
        </div>
    );
}

export default Landing;
