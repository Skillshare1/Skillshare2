// src/pages/Home.jsx
import React, { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import TaskCard from '../components/TaskCard';
import TaskMap from '../components/TaskMap';
import TaskForm from '../components/TaskForm';
import ErrorBoundary from '../components/ErrorBoundary';
import { getTasks } from '../lib/taskService';

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [activeTab, setActiveTab] = useState('browse');
  const [search, setSearch] = useState('');

  const refreshTasks = useCallback(async () => {
    try {
      const data = await getTasks();
      setTasks(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error('refreshTasks failed:', e);
      setTasks([]);
    }
  }, []);

  useEffect(() => { refreshTasks(); }, [refreshTasks]);

  const filtered = tasks.filter(t =>
    (t.title || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4">
      <Navbar onPostClick={() => setActiveTab('post')} />

      <div className="flex justify-center space-x-4 mb-6 mt-4">
        <button onClick={() => setActiveTab('browse')} className="px-4 py-2 bg-white text-black rounded">Browse View</button>
        <button onClick={() => setActiveTab('map')} className="px-4 py-2 bg-white text-black rounded">Map View</button>
        <button onClick={() => setActiveTab('post')} className="px-4 py-2 bg-white text-black rounded">Post Task</button>
      </div>

      {activeTab === 'post' && (
        <ErrorBoundary>
          <TaskForm
            onTaskPosted={() => {
              refreshTasks();
              setActiveTab('browse');
            }}
          />
        </ErrorBoundary>
      )}

      {activeTab === 'browse' && (
        <>
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="p-2 mb-4 w-full text-black rounded"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((task) => (
              <TaskCard key={task.id ?? task.tx_hash ?? task.created_at} task={task} />
            ))}
          </div>
        </>
      )}

      {activeTab === 'map' && <TaskMap tasks={filtered} />}
    </div>
  );
}
