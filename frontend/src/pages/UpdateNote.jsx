// frontend/src/pages/UpdateNote.jsx
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DashboardNav from '../components/DashbaordNav';
import '../styles/Addnote.css'; // ✨ REUSING THE EXACT SAME PREMIUM CSS! ✨

function UpdateNote() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState(''); // Keep this as description to match your backend!

    // useParams grabs the ":id" directly out of the URL!
    const { id } = useParams();
    const navigate = useNavigate();

    // 1. PRE-LOAD THE OLD NOTE
    useEffect(() => {
        const fetchSingleNote = async () => {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:8000/api/notes', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const allNotes = await response.json();

            // Find the specific note we clicked on
            const currentNote = allNotes.find(n => n._id === id);
            if (currentNote) {
                setTitle(currentNote.title);
                setDescription(currentNote.description);
            }
        };
        fetchSingleNote();
    }, [id]);

    // 2. SAVE THE CHANGES
    const handleUpdateNote = async () => {
        const token = localStorage.getItem('token');
        const response = await fetch(`http://localhost:8000/api/notes/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ title, description })
        });

        if (response.ok) {
            navigate('/dashboard'); // Kick them back to the notes grid
        }
    }

    return (
        <div className="dashboard-layout">
            <aside className="notes-sidebar">
                <div className="sidebar-brand">NotesApp</div>
                <nav className="sidebar-menu">
                    <button className="menu-item" onClick={() => navigate('/dashboard')}>📝 All Notes</button>
                    {/* <button className="menu-item">⭐ Favorites</button> */}
                    <button className="menu-item active">✏️ Edit Note</button>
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
                            <button className="cancel-btn" onClick={() => navigate('/dashboard')}>Discard Changes</button>
                            {/* Change the save button text so they know it's an update! */}
                            <button className="save-note-btn" onClick={handleUpdateNote}>Update Collection</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UpdateNote;
