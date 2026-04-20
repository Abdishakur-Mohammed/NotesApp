
import { useNavigate } from 'react-router-dom';
import logo from '../assets/M.png'
import '../styles/navbar.css';




function Navbar() {
    const navigate = useNavigate();
    return (

        <div className='navbar'>
            {/* <img src={logo} alt="Mini-Bookmark" height={100} width={100} /> */}
            <h2>NotesApp</h2>
            <nav>
                <ul>
                    <li><a href="#">Features</a></li>
                    <li><a href="#">Pricing</a></li>
                    <li><a href="#">Resources</a></li>
                </ul>
            </nav>
            <div className="nav-actions">
                <button className="btn-login" onClick={() => navigate('/login')}>Sign in</button>
                <button className="btn-primary" onClick={() => navigate('/register')}>Get Started Free</button>
            </div>
        </div>
    )
}

export default Navbar