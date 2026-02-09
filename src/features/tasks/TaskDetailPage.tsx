import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/hooks/useAuthStore';
import { tasksApi } from '@/api/tasks';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import type { Task, TaskStatus } from '@/types/task';
import styles from './TaskDetailPage.module.css';

const STATUS_OPTIONS: TaskStatus[] = ['todo', 'in_progress', 'done'];

export function TaskDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { token } = useAuthStore();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    tasksApi.get(id, token).then((data) => {
      if (!cancelled) {
        setTask(data);
        setLoading(false);
      }
    }).catch(() => {
      if (!cancelled) setLoading(false);
    });
    return () => { cancelled = true; };
  }, [id, token]);

  const handleStatusChange = (status: TaskStatus) => {
    if (!task || !id) return;
    tasksApi.update(id, { status }, token).then(setTask);
  };

  if (loading || !task) {
    return <div className={styles.loading}>{loading ? 'Loading…' : 'Task not found.'}</div>;
  }

  return (
    <div className={styles.page}>
      <Button variant="ghost" onClick={() => navigate('/')} className={styles.back}>
        ← Back to board
      </Button>
      <Card className={styles.card}>
        <h1 className={styles.title}>{task.title}</h1>
        <p className={styles.description}>{task.description || 'No description.'}</p>
        <div className={styles.meta}>
          <span className={styles.label}>Status</span>
          <select
            value={task.status}
            onChange={(e) => handleStatusChange(e.target.value as TaskStatus)}
            className={styles.select}
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s.replace('_', ' ')}
              </option>
            ))}
          </select>
        </div>
        <p className={styles.updated}>
          Updated {new Date(task.updatedAt).toLocaleString()}
        </p>
      </Card>
    </div>
  );
}
