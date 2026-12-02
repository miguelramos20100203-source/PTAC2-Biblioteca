import { useEffect, useState } from 'react';
import { inscrevaSe } from '../lib/eventBus';

function ActivityPanel() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const unsubscribe = inscrevaSe((event) => {
      setActivities((current) => [
        {
          ...event,
          id: Date.now() + Math.random(),
        },
        ...current,
      ].slice(0, 5));
    });

    return unsubscribe;
  }, []);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
        Histórico de atividades
      </h2>

      {activities.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
          Nenhuma atividade registrada ainda.
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {activities.map((activity) => (
            <li
              key={activity.id}
              className="rounded-lg bg-slate-100 p-3 text-sm text-slate-700 dark:bg-slate-700 dark:text-slate-200"
            >
              <p>{activity.message}</p>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {activity.time}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ActivityPanel;