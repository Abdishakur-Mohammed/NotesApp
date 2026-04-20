
import { useNavigate } from 'react-router-dom';
import logo from '../assets/M.png'
import '../styles/navbar.css';




function DashboardNav() {
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem('token');
        window.location.href = '/login';
    }
    return (

        <div className='navbar'>
            {/* <img src={logo} alt="Mini-Bookmark" height={100} width={100} /> */}
            <h2>NotesApp</h2>

            <div className="nav-actions">
                <button className="btn-primary" onClick={handleLogout}>Logout</button>
            </div>
        </div>
    )
}

export default DashboardNav