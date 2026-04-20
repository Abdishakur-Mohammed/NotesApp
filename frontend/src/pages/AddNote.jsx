import { useState } from 'react';
import DashboardNav from '../components/DashbaordNav'
import '../styles/Addnote.css'
import { useNavigate } from 'react-router-dom';


function AddNote() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const navigate = useNavigate();

    const handleAddNote = async () => {
        // Add note logic
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:8000/api/notes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ title, description })
        });
        const data = await response.json();
        if (response.ok) {
            setTitle('');
            setDescription('');
            navigate('/dashboard');
        }
    }

    return (
        <div className="dashboard-layout">
            {/* Sidebar matches your Dashboard exactly */}
            <aside className="notes-sidebar">
                <div className="sidebar-brand">NotesApp</div>
                <nav className="sidebar-menu">
                    <button className="menu-item" onClick={() => navigate('/dashboard')}>📝 All Notes</button>
                    <button className="menu-item">⭐ Favorites</button>
                    <button className="menu-item active">➕ New Note</button>
                </nav>
            </aside>
            <div className="dashboard-main-content">
                <DashboardNav />
                <div className="add-note-container">
                    <div className="writing-area">
                        <input
                            type="text"
                            className="title-input"
                            placeholder="Note Title..."
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />

                        <textarea
                            className="content-input"
                            placeholder="Start writing your thoughts..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        ></textarea>

                        <div className="writing-actions">
                            <button className="cancel-btn" onClick={() => navigate('/dashboard')}>Discard</button>
                            <button className="save-note-btn" onClick={handleAddNote}>Save to Collection</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default AddNote;
