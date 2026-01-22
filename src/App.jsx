import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { isToday, isFuture, parseISO } from 'date-fns';
import Sidebar from './components/Layout/Sidebar';
import TaskList from './components/Task/TaskList';
import useLocalStorage from './hooks/useLocalStorage';
import './styles/layout.css';

const App = () => {
  // State
  const [tasks, setTasks] = useLocalStorage('todo-tasks', [
    {
      id: '1',
      title: 'Welcome to your Todo List!',
      description: 'Click the checkmark to complete me.',
      completed: false,
      createdAt: new Date().toISOString(),
      dueDate: new Date().toISOString(),
      project: 'Inbox'
    }
  ]);

  const [activeFilter, setActiveFilter] = useState('all'); // all (Inbox), today, upcoming, projects

  // Actions
  const addTask = (taskData) => {
    const newTask = {
      id: uuidv4(),
      completed: false,
      createdAt: new Date().toISOString(),
      ...taskData
    };
    setTasks([newTask, ...tasks]);
  };

  const updateTask = (updatedTask) => {
    setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Filter Logic for Views
  const getFilteredTasks = () => {
    switch (activeFilter) {
      case 'today':
        return tasks.filter(t => t.dueDate && isToday(parseISO(t.dueDate)));
      case 'upcoming':
        return tasks.filter(t => t.dueDate && isFuture(parseISO(t.dueDate)));
      case 'projects':
        // Show tasks that have a specific project (not Inbox)? 
        // Or just all for now as we don't have project selection nav
        return tasks.filter(t => t.project && t.project !== 'Inbox');
      case 'all':
      default:
        return tasks;
    }
  };

  const getTitle = () => {
    switch (activeFilter) {
      case 'all': return 'Inbox';
      case 'today': return 'Today';
      case 'upcoming': return 'Upcoming';
      case 'projects': return 'Projects';
      default: return 'Inbox';
    }
  };

  return (
    <div className="app-container">
      <Sidebar
        currentFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />

      <TaskList
        tasks={getFilteredTasks()}
        filterTitle={getTitle()}
        onAdd={addTask}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={updateTask} /* We need to modify TaskList to pass this down */
      />
    </div>
  );
};

export default App;
