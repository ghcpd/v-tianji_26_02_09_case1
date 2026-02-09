import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '@/hooks/useAuthStore';
import { tasksApi } from '@/api/tasks';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import type { Task, TaskStatus } from '@/types/task';
import styles from './TaskBoardPage.module.css';

const COLUMNS: { status: TaskStatus; title: string }[] = [
  { status: 'todo', title: 'To do' },
  { status: 'in_progress', title: 'In progress' },
  { status: 'done', title: 'Done' },
];

export function TaskBoardPage() {
  const { token } = useAuthStore();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    tasksApi.list(token).then((data) => {
      if (!cancelled) {
        setTasks(data);
        setLoading(false);
      }
    }).catch(() => {
      if (!cancelled) setLoading(false);
    });
    return () => { cancelled = true; };
  }, [token]);

  const byStatus = (status: TaskStatus) =>
    tasks.filter((t) => t.status === status);

  if (loading) {
    return <div className={styles.loading}>Loading…</div>;
  }

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <h1 className={styles.title}>Tasks</h1>
      </div>
      <div className={styles.board}>
        {COLUMNS.map(({ status, title }) => (
          <section key={status} className={styles.column}>
            <h2 className={styles.columnTitle}>{title}</h2>
            <div className={styles.cards}>
              {byStatus(status).map((task) => (
                <Link key={task.id} to={`/tasks/${task.id}`} className={styles.link}>
                  <Card className={styles.taskCard}>
                    <h3 className={styles.taskTitle}>{task.title}</h3>
                    <p className={styles.taskDesc}>{task.description || '—'}</p>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
