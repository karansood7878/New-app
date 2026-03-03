import { useEffect, useMemo, useState, type FormEvent } from 'react';

import { apiClient } from '../api/client';
import { useAuth } from '../context/AuthContext';
import type { Task } from '../types';

interface TaskListResponse {
  items: Task[];
}

export const DashboardPage = (): JSX.Element => {
  const { token, user, logout } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);

  const refresh = async (): Promise<void> => {
    if (!token) {
      return;
    }

    const response = await apiClient<TaskListResponse>('/api/tasks', { token });
    setTasks(response.items);
  };

  useEffect(() => {
    refresh().catch((requestError) => setError((requestError as Error).message));
  }, [token]);

  const pendingCount = useMemo(() => tasks.filter((task) => !task.completed).length, [tasks]);

  const createTask = async (event: FormEvent): Promise<void> => {
    event.preventDefault();
    if (!token) {
      return;
    }

    setError(null);
    try {
      await apiClient<Task>('/api/tasks', {
        method: 'POST',
        token,
        body: JSON.stringify({ title, description })
      });

      setTitle('');
      setDescription('');
      await refresh();
    } catch (requestError) {
      setError((requestError as Error).message);
    }
  };

  const toggleTask = async (task: Task): Promise<void> => {
    if (!token) {
      return;
    }

    await apiClient<Task>(`/api/tasks/${task.id}`, {
      method: 'PATCH',
      token,
      body: JSON.stringify({ completed: !task.completed })
    });

    await refresh();
  };

  const deleteTask = async (taskId: string): Promise<void> => {
    if (!token) {
      return;
    }

    await apiClient<void>(`/api/tasks/${taskId}`, {
      method: 'DELETE',
      token
    });

    await refresh();
  };

  return (
    <main className="container dashboard-layout">
      <header className="card">
        <h1>Hello, {user?.name}</h1>
        <p className="muted">
          {pendingCount} pending task{pendingCount === 1 ? '' : 's'}
        </p>
        <button onClick={logout}>Logout</button>
      </header>

      <section className="card">
        <h2>Create task</h2>
        <form onSubmit={createTask} className="stack">
          <label>
            Title
            <input value={title} onChange={(event) => setTitle(event.target.value)} required minLength={3} />
          </label>
          <label>
            Description
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              minLength={5}
              rows={4}
            />
          </label>
          <button type="submit">Add task</button>
        </form>
      </section>

      <section className="card">
        <h2>Your tasks</h2>
        {error && <p className="error">{error}</p>}
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <div>
                <h3>{task.title}</h3>
                <p>{task.description || 'No description provided.'}</p>
              </div>
              <div className="task-actions">
                <button onClick={() => toggleTask(task)}>{task.completed ? 'Mark pending' : 'Complete'}</button>
                <button className="danger" onClick={() => deleteTask(task.id)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
          {tasks.length === 0 && <li>No tasks yet. Create one above.</li>}
        </ul>
      </section>
    </main>
  );
};
