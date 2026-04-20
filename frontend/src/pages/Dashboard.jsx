
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardNav from '../components/DashbaordNav'
import '../styles/Dashboard.css';

function Dashboard() {
    const [notes, setNotes] = useState([]);
    const navigate = useNavigate();

    const fetchNotes = async () => {
        const response = await fetch('http://localhost:8000/api/notes', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        if (!response.ok) {
            throw new Error('Failed to fetch notes');
        }
        const data = await response.json();
        setNotes(data);
    }
    useEffect(() => {
        fetchNotes();
    }, []);

    //handle update
    const handleUpdate = (id) => {
        navigate(`/update-note/${id}`); // Teleport them to the editor!

    }

    // handle delete
    const handleDelete = async (id) => {

        // 1. Ask for confirmation so you don't accidentally delete!
        if (!window.confirm("Are you sure you want to delete this Note?")) return;

        // 2. OPTIMISTIC UPDATE: Instantly remove it from the screen!
        setNotes(notes.filter(note => note._id !== id));

        // 3. Keep the backend in sync
        try {
            const response = await fetch(`http://localhost:8000/api/notes/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });

            if (!response.ok) {
                // If it fails, you could technically add the note back to the screen here, 
                // but for now let's just log the error.
                throw new Error('Failed to delete note from database');
            }
        } catch (error) {
            console.error(error);
            alert("Something went wrong deleting the note!");
        }
    }



    return (
        <div className="dashboard-layout">
            <aside className="notes-sidebar">
                <div className="sidebar-brand">NotesApp</div>
                <nav className="sidebar-menu">
                    <button className="menu-item active">📝 All Notes</button>
                    {/* <button className="menu-item">⭐ Favorites</button> */}
                    {/* <button className="menu-item">📁 Folders</button> */}
                    {/* <button className="menu-item">🗑️ Trash</button> */}
                </nav>
            </aside>

            <div className="dashboard-main-content">
                <DashboardNav />

                <section className="notes-section">
                    <div className="section-header">
                        <h2>Your Collection</h2>
                        <button className="add-note-btn" onClick={() => navigate('/add-note')}>+ Write Note</button>
                    </div>

                    {notes.length === 0 ? (
                        <div className="empty-state">
                            <h2>Your space is quiet...</h2>
                            <p>Click "Write Note" to start your first collection.</p>
                        </div>
                    ) : (
                        <div className="notes-grid">
                            {notes.map(note => (
                                <div className="note-card" key={note._id}>
                                    <div className="note-card-header">
                                        <h3>{note.title}</h3>
                                    </div>
                                    <p className="note-content">{note.description}</p>
                                    <div className="note-footer">
                                        <span className="note-date">{new Date(note.createdAt).toLocaleDateString()}</span>
                                        <span className="note-category">{note.category}</span>
                                        <button className="update-btn" onClick={() => handleUpdate(note._id)}>
                                            ✏️ Update
                                        </button>
                                        <button className="delete-btn" onClick={() => handleDelete(note._id)}>
                                            🗑️ Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </div>
    )

}

export default Dashboard