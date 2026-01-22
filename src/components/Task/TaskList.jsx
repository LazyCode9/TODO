import React, { useState } from 'react';
import { FaPlus, FaSearch, FaSortAmountDown } from 'react-icons/fa';
import TaskItem from './TaskItem';
import TaskForm from './TaskForm';
import '../../styles/tasks.css';

const TaskList = ({ tasks, onToggle, onDelete, onAdd, onEdit, filterTitle }) => {
    const [isAdding, setIsAdding] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all'); // all, active, completed
    const [sortOrder, setSortOrder] = useState('newest'); // newest, oldest

    // Filter tasks locally based on search, status, sort
    // Note: The parent component filters by 'view' (Inbox, Today, etc.)
    // This component handles the list-specific filters (search, completion status)

    const filteredTasks = tasks
        .filter(task => {
            // Status filter
            if (statusFilter === 'active' && task.completed) return false;
            if (statusFilter === 'completed' && !task.completed) return false;

            // Search filter
            if (searchQuery && !task.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;

            return true;
        })
        .sort((a, b) => {
            if (sortOrder === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
            return new Date(a.createdAt) - new Date(b.createdAt);
        });

    const handleAdd = (taskData) => {
        onAdd(taskData);
        setIsAdding(false);
    };

    return (
        <div className="main-content">
            <header className="main-header">
                <div className="header-title-group">
                    <h1 className="view-title">{filterTitle}</h1>
                    <span className="task-count-badge">{tasks.length} tasks</span>
                </div>

                <div className="search-bar">
                    <FaSearch className="search-icon" />
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </header>

            <div className="filter-controls" style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    style={{ padding: '6px', borderRadius: '4px', border: '1px solid #ddd' }}
                >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                </select>

                <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    style={{ padding: '6px', borderRadius: '4px', border: '1px solid #ddd' }}
                >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                </select>
            </div>

            <div className="task-list-container">

                {/* Add Task Button or Form */}
                <div className="add-task-container">
                    {!isAdding ? (
                        <button className="add-task-btn" onClick={() => setIsAdding(true)}>
                            <FaPlus className="add-icon" />
                            Add task
                        </button>
                    ) : (
                        <TaskForm onAdd={handleAdd} onCancel={() => setIsAdding(false)} />
                    )}
                </div>

                {/* Task List */}
                <div className="task-list">
                    {/* Grouping could happen here by date if requested, else flat list */}
                    {filteredTasks.length === 0 ? (
                        <div style={{ color: '#999', textAlign: 'center', marginTop: '40px' }}>
                            No tasks found.
                        </div>
                    ) : (
                        filteredTasks.map(task => (
                            <TaskItem
                                key={task.id}
                                task={task}
                                onToggle={onToggle}
                                onDelete={onDelete}
                                onEdit={onEdit}
                            />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default TaskList;
