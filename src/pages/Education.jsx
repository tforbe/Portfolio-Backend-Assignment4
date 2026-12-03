import React, { useState, useEffect } from 'react';
import API_URL from '../config';

// education function 
function Education({ user }) {
const isAdmin = user && user.role === 'admin';
const token = localStorage.getItem('token');

const [qualifications, setQualifications] = useState([]);
const [editingId, setEditingId] = useState(null);
const [formData, setFormData] = useState({
    title: '', firstname: '', lastname: '', email: '', completion: '', description: ''
});

const fetchQualifications = async () => {
    try {
        const res = await fetch(`${API_URL}/qualifications`);
        const data = await res.json();
        if (res.ok) setQualifications(data);
    } catch (err) {
        console.error(err);
    }
};

useEffect(() => {
    fetchQualifications();
}, []);

const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
};

const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editingId
        ? `${API_URL}/qualifications/${editingId}`
        : `${API_URL}/qualifications`;
    const method = editingId ? 'PUT' : 'POST';

    const res = await fetch(url, {
        method,
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
    });

    if (res.ok) {
        setFormData({ title: '', firstname: '', lastname: '', email: '', completion: '', description: '' });
        setEditingId(null);
        fetchQualifications();
    }
};

const handleEdit = (qual) => {
    setEditingId(qual._id);
    setFormData({
        title: qual.title,
        firstname: qual.firstname,
        lastname: qual.lastname,
        email: qual.email,
        completion: qual.completion ? qual.completion.split('T')[0] : '',
        description: qual.description
    });
};

const handleDelete = async (id) => {
    const res = await fetch(`${API_URL}/qualifications/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
    });
    if (res.ok) fetchQualifications();
};

// the display for the item in qualifications 
return (
    <div style={{ padding: '25px', lineHeight: '1.7', color: '#a8a8a8' }}>
    <h2 style={{ borderBottom: '3px solid #808080', paddingBottom: '10px', color: '#ffffff' }}>
        Education History
    </h2>
    <p style={{ fontSize: '16px', margin: '20px 0 30px 0' }}>
        The following academic list consists of my academic credentials and qualifications.
    </p>

    {isAdmin && (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '30px', padding: '20px', backgroundColor: '#000000', border: '1px solid #6b6b6b', borderRadius: '6px' }}>
            <h3 style={{ color: '#ffffff', margin: 0 }}>{editingId ? 'Edit Qualification' : 'Add Qualification'}</h3>
            
            <input type="text" name="title" placeholder="Credential / Title" 
                value={formData.title} onChange={handleChange} required style={{ padding: '8px', backgroundColor: '#000', color: '#fff', border: '1px solid #6b6b6b' }} />
            
            <input type="text" name="description" placeholder="Institution" 
                value={formData.description} onChange={handleChange} required style={{ padding: '8px', backgroundColor: '#000', color: '#fff', border: '1px solid #6b6b6b' }} />
            
            <input type="date" name="completion" 
                value={formData.completion} onChange={handleChange} required style={{ padding: '8px', backgroundColor: '#000', color: '#fff', border: '1px solid #6b6b6b' }} />
            
            <input type="text" name="firstname" placeholder="First Name" 
                value={formData.firstname} onChange={handleChange} required style={{ padding: '8px', backgroundColor: '#000', color: '#fff', border: '1px solid #6b6b6b' }} />
            
            <input type="text" name="lastname" placeholder="Last Name" 
                value={formData.lastname} onChange={handleChange} required style={{ padding: '8px', backgroundColor: '#000', color: '#fff', border: '1px solid #6b6b6b' }} />
            
            <input type="email" name="email" placeholder="Email" 
                value={formData.email} onChange={handleChange} required style={{ padding: '8px', backgroundColor: '#000', color: '#fff', border: '1px solid #6b6b6b' }} />
            <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" style={{ padding: '8px 16px', backgroundColor: '#ffffff', color: '#000000', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    {editingId ? 'Update' : 'Add'}
                </button>
                {editingId && (
                    <button type="button" onClick={() => { setEditingId(null); setFormData({ title: '', firstname: '', lastname: '', email: '', completion: '', description: '' }); }} style={{ padding: '8px 16px', backgroundColor: '#808080', color: '#ffffff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        Cancel
                    </button>
                )}
            </div>
        </form>
    )}

    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
        {qualifications.map((education) => (
        <div 
            key={education._id} 
            style={{ border: '1px solid #6b6b6b', borderRadius: '6px', padding: '20px', backgroundColor: '#000000', boxShadow: '0 2px 4px #ffffff'}}>
            <span style={{ fontSize: '13px', color: '#808080', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>
                {education.completion ? education.completion.split('T')[0] : ''}
            </span>
            <h3 style={{ margin: '5px 0 2px 0', color: '#ffffff', fontSize: '22px' }}>{education.title}</h3>
            <h4 style={{ margin: '0 0 15px 0', color: '#808080', fontWeight: '500' }}>{education.description}</h4>
            <div style={{ marginTop: '15px' }}>
                {isAdmin && (
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button onClick={() => handleEdit(education)} style={{ padding: '5px 12px', 
                            backgroundColor: '#ffffff', color: '#000000', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Edit</button>
                        <button onClick={() => handleDelete(education._id)} style={{ padding: '5px 12px', 
                            backgroundColor: '#808080', color: '#ffffff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
                    </div>
                )}
            </div>
        </div>
        ))}
    </div>
    </div>
    );
}

export default Education;