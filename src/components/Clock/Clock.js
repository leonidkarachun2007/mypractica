import { useEffect, useState } from 'react';
import './Clock.css';

  const Clock = (props) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

  return (
    <div className="clock-card">
      <h2>{props.title}</h2>
      <p>{time.toLocaleTimeString()}</p>
    </div>
  );
};

export function Groupclock() {
  return (
    <div className="task-block">
      <Clock title="Сейчас на часах" />
    </div>
  );
}

export default Clock;

