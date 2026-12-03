import React, { useState, useEffect } from 'react';
import API_URL from '../config';

//projects function 
function Projects({ user }) {
const isAdmin = user && user.role === 'admin';
const token = localStorage.getItem('token');

const [projects, setProjects] = useState([]);
const [editingId, setEditingId] = useState(null);
const [formData, setFormData] = useState({
    title: '', firstname: '', lastname: '', email: '', completion: '', description: ''
});

const fetchProjects = async () => {
    try {
    const res = await fetch(`${API_URL}/projects`);
    const data = await res.json();
    if (res.ok) setProjects(data);
    } catch (err) {
    console.error(err);
    }
};

useEffect(() => {
    fetchProjects();
}, []);

const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
};

const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editingId
    ? `${API_URL}/projects/${editingId}`
    : `${API_URL}/projects`;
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
    fetchProjects();
    }
};

const handleEdit = (proj) => {
    setEditingId(proj._id);
    setFormData({
    title: proj.title,
    firstname: proj.firstname,
    lastname: proj.lastname,
    email: proj.email,
    completion: proj.completion ? proj.completion.split('T')[0] : '',
    description: proj.description
    });
};

const handleDelete = async (id) => {
    const res = await fetch(`${API_URL}/projects/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
    });
    if (res.ok) fetchProjects();
};

return (
    <div style={{ padding: '25px', lineHeight: '1.6', color: '#a8a8a8' }}>
    <h2 style={{ borderBottom: '3px solid #808080', paddingBottom: '10px', color: '#ffffff' }}>
        Past Projects
    </h2>
    <p style={{ fontSize: '16px', margin: '20px 0 30px 0' }}>
        Past and current projects 
    </p>

    {isAdmin && (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '30px', padding: '20px', backgroundColor: '#000000', border: '1px solid #6b6b6b', borderRadius: '6px' }}>
        <h3 style={{ color: '#ffffff', margin: 0 }}>{editingId ? 'Edit Project' : 'Add Project'}</h3>
        <input type="text" name="title" placeholder="Title" 
            value={formData.title} onChange={handleChange} required style={{ padding: '8px', backgroundColor: '#000', color: '#fff', border: '1px solid #6b6b6b' }} />
        <textarea name="description" placeholder="Description" 
            value={formData.description} onChange={handleChange} required rows="3" style={{ padding: '8px', backgroundColor: '#000', color: '#fff', border: '1px solid #6b6b6b' }} />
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

    <div style={{ color: '#000000' }}> 
        {/* flex/grid container layout */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
        {projects.map((project) => (
            <div 
            key={project._id} 
            style={{ 
                border: '1px solid #6b6b6b', 
                borderRadius: '6px', 
                padding: '20px', 
                backgroundColor: '#a8a8a8',
                boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
            }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#000' }}>{project.title}</h3>
            <p style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#000000' }}>
                <strong>Completed:</strong> {project.completion ? project.completion.split('T')[0] : ''}
            </p>
            <p style={{ margin: '0 0 10px 0' }}>{project.description}</p>
            {isAdmin && (
                <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                    <button onClick={() => handleEdit(project)} style={{ padding: '5px 12px', backgroundColor: '#000000', color: '#ffffff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Edit</button>
                    <button onClick={() => handleDelete(project._id)} style={{ padding: '5px 12px', backgroundColor: '#808080', color: '#ffffff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
                </div>
            )}
            </div>
        ))}
        </div>
    </div>
    </div>
);
}

export default Projects;
