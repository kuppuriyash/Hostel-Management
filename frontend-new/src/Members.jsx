import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Members.css';

const Members = () => {
    const [members, setMembers] = useState([]);
    const [formData, setFormData] = useState({ name: '', email: '', phoneNumber: '', password: '', role: 'USER' });
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchMembers();
    }, []);

    const fetchMembers = async () => {
        try {
            const res = await axios.get('/api/members');
            setMembers(res.data);
        } catch (err) {
            setError('Failed to fetch members');
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        try {
            if (editingId) {
                await axios.put(`/api/members/${editingId}`, formData);
            } else {
                await axios.post('/api/members', formData);
            }
            setFormData({ name: '', email: '', phoneNumber: '', password: '', role: 'USER' });
            setEditingId(null);
            fetchMembers();
        } catch (err) {
            setError(err.response?.data?.error || 'Operation failed');
        }
    };

    const handleEdit = (member) => {
        setFormData({ name: member.name, email: member.email, phoneNumber: member.phoneNumber, password: '', role: member.role });
        setEditingId(member.id);
    };

    const handleDelete = async (id) => {
        if(window.confirm('Delete this member?')) {
            try {
                await axios.delete(`/api/members/${id}`);
                fetchMembers();
            } catch (err) {
                setError('Failed to delete member');
            }
        }
    };

    const cancelEdit = () => {
        setFormData({ name: '', email: '', phoneNumber: '', password: '', role: 'USER' });
        setEditingId(null);
    };

    return (
        <div className="members-container">
            <h2>Hostel Members Management</h2>
            {error && <div className="error-message">{error}</div>}
            
            <form onSubmit={handleSubmit} className="member-form">
                <h3>{editingId ? 'Edit Member' : 'Add New Member'}</h3>
                <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
                <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                <input type="text" name="phoneNumber" placeholder="Phone" value={formData.phoneNumber} onChange={handleChange} required />
                <input type="password" name="password" placeholder={editingId ? "Leave blank to keep current" : "Password"} value={formData.password} onChange={handleChange} required={!editingId} />
                <select name="role" value={formData.role} onChange={handleChange}>
                    <option value="USER">USER</option>
                    <option value="ADMIN">ADMIN</option>
                </select>
                <div className="form-actions">
                    <button type="submit">{editingId ? 'Update' : 'Add'}</button>
                    {editingId && <button type="button" onClick={cancelEdit} className="cancel-btn">Cancel</button>}
                </div>
            </form>

            <div className="members-list">
                <h3>Current Members</h3>
                <table>
                    <thead>
                        <tr>
                            <th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {members.map(member => (
                            <tr key={member.id}>
                                <td>{member.id}</td>
                                <td>{member.name}</td>
                                <td>{member.email}</td>
                                <td>{member.phoneNumber}</td>
                                <td>{member.role}</td>
                                <td>
                                    <button onClick={() => handleEdit(member)} className="edit-btn">Edit</button>
                                    <button onClick={() => handleDelete(member.id)} className="delete-btn">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Members;
