import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

function Dashboard({ token }) {
    const [books, setBooks] = useState([]);
    const [form, setForm] = useState({ name: '', number: '', description: '' });
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({ name: '', number: '', description: '' });
/*useCallback ensures the function isn’t recreated unnecessarily when token changes.*/
    const fetchBooks = useCallback(async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/books', {
                headers: { Authorization: token }
            });
            setBooks(res.data);
        } catch (err) {
            console.error(err);
            alert('Failed to fetch books');
        }
    }, [token]);

    useEffect(() => {
        fetchBooks();
    }, [fetchBooks]);

    const addBook = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/books', form, {
                headers: { Authorization: token }
            });
            setForm({ name: '', number: '', description: '' });
            fetchBooks();
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.error || 'Failed to add book');
        }
    };

    const deleteBook = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/books/${id}`, {
                headers: { Authorization: token }
            });
            fetchBooks();
        } catch (err) {
            console.error(err);
            alert('Failed to delete book');
        }
    };

    const startEdit = (book) => {
        setEditingId(book._id);
        setEditForm({ name: book.name, number: book.number, description: book.description });
    };

    const saveEdit = async (id) => {
        try {
            await axios.put(`http://localhost:5000/api/books/${id}`, editForm, {
                headers: { Authorization: token }
            });
            setEditingId(null);
            fetchBooks();
        } catch (err) {
            console.error(err);
            alert('Failed to update book');
        }
    };

    return (
        <div className="dashboard-container">
            <h2>Book Manager</h2>
            
            <form className="book-form" onSubmit={addBook}>
                <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Book Name" required />
                <input value={form.number} onChange={e => setForm({...form, number: e.target.value})} placeholder="Book Number" required />
                <input value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Description" />
                <button type="submit">
                    Add Book
                </button>
            </form>

            <div className="book-list">
                <h3>My Collection</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Number</th>
                            <th>Description</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {books.length === 0 ? (
                            <tr>
                                 <td colSpan="4" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '4rem 1rem' }}>
                                    <div style={{ fontSize: '2rem', marginBottom: '1rem' }}></div>
                                    <p style={{ margin: 10 }}>No books found</p>
                                    <p style={{ margin: 0, fontSize: '0.8rem' }}>Start by adding a new book.</p>
                                 </td>
                            </tr>
                        ) : (
                            books.map(b => (
                                <tr key={b._id}>
                                    {editingId === b._id ? (
                                        <>
                                            <td><input value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} /></td>
                                            <td><input value={editForm.number} onChange={e => setEditForm({...editForm, number: e.target.value})} /></td>
                                            <td><input value={editForm.description} onChange={e => setEditForm({...editForm, description: e.target.value})} /></td>
                                             <td>
                                                 <button className="save-btn" onClick={() => saveEdit(b._id)}>
                                                      Save
                                                 </button>
                                                 <button className="cancel-btn" onClick={() => setEditingId(null)}>
                                                      Cancel
                                                 </button>
                                             </td>
                                        </>
                                    ) : (
                                        <>
                                            <td>{b.name}</td>
                                            <td>{b.number}</td>
                                            <td>{b.description}</td>
                                             <td>
                                                 <button className="edit-btn" onClick={() => startEdit(b)}>
                                                     <span></span> Edit
                                                 </button><br></br>
                                                 <button className="delete-btn" onClick={() => deleteBook(b._id)}>
                                                     <span></span> Delete
                                                 </button>
                                             </td>
                                        </>
                                    )}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Dashboard;
