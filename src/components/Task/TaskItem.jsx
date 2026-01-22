import React, { useState } from 'react';
import { FaCheck, FaTrash, FaEdit, FaRegCalendar, FaFolder } from 'react-icons/fa';
import classNames from 'classnames';
import { format, isToday, isTomorrow, parseISO } from 'date-fns';
import TaskForm from './TaskForm';

const TaskItem = ({ task, onToggle, onDelete, onEdit }) => {
    const { id, title, description, completed, dueDate, project } = task;
    const [isEditing, setIsEditing] = useState(false);

    const handleUpdate = (updatedTask) => {
        onEdit(updatedTask);
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <div className="task-item editing">
                <div style={{ width: '100%' }}>
                    <TaskForm
                        initialData={task}
                        onAdd={handleUpdate}
                        onCancel={() => setIsEditing(false)}
                    />
                </div>
            </div>
        );
    }

    const formatDate = (dateStr) => {
        if (!dateStr) return '';
        try {
            const date = parseISO(dateStr);
            if (isToday(date)) return 'Today';
            if (isTomorrow(date)) return 'Tomorrow';
            return format(date, 'd MMM');
        } catch (e) {
            return dateStr;
        }
    };

    return (
        <div className={classNames('task-item', { completed })}>
            <div className="task-checkbox-area">
                <div
                    className={classNames('checkbox-circle', { completed })}
                    onClick={() => onToggle(id)}
                >
                    {completed && <FaCheck size={10} />}
                </div>
            </div>

            <div className="task-content">
                <div className={classNames('task-title', { completed })}>{title}</div>
                {description && <div className="task-description">{description}</div>}

                <div className="task-meta">
                    {dueDate && (
                        <span className="task-date">
                            <FaRegCalendar size={10} />
                            {formatDate(dueDate)}
                        </span>
                    )}

                    {project && (
                        <span className="task-tag">
                            <FaFolder size={10} />
                            {project}
                        </span>
                    )}
                </div>
            </div>

            <div className="task-actions">
                <button className="action-btn" onClick={() => setIsEditing(true)}><FaEdit /></button>
                <button className="action-btn delete" onClick={() => onDelete(id)}><FaTrash /></button>
            </div>
        </div>
    );
};

export default TaskItem;
