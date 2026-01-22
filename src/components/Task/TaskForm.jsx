import React, { useState } from 'react';
import { FaCalendarAlt, FaPlus } from 'react-icons/fa';

const TaskForm = ({ onAdd, onCancel, initialData }) => {
    const [title, setTitle] = useState(initialData?.title || '');
    const [date, setDate] = useState(initialData?.dueDate || '');
    const [project, setProject] = useState(initialData?.project || '');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        onAdd({
            ...initialData,
            title,
            dueDate: date,
            project: project || 'Inbox'
        });

        setTitle('');
        setDate('');
        setProject('');
        if (onCancel) onCancel();
    };

    return (
        <form className="task-form" onSubmit={handleSubmit} autoFocus>
            <input
                type="text"
                className="form-input"
                placeholder="Task name"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                autoFocus
            />

            <div className="form-options">
                <input
                    type="date"
                    className="option-btn"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    title="Due Date"
                />
                {/* Simple text input for project for now, could be select */}
                <input
                    type="text"
                    className="option-btn"
                    placeholder="Project"
                    value={project}
                    onChange={(e) => setProject(e.target.value)}
                />
            </div>

            <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>
                <button type="submit" className="btn-primary" disabled={!title.trim()}>
                    {initialData ? 'Save Changes' : 'Add Task'}
                </button>
            </div>
        </form>
    );
};

export default TaskForm;
