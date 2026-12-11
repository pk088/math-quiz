import React, { useEffect, useState } from 'react';
import { OPS, makeQuestion, makeChoices } from '../questions';
import { sounds, speak } from '../sounds';
import Result from './Result';

const SECONDS = 60;

const newRound = (op, level) => {
  const q = makeQuestion(op, level);
  return { ...q, choices: makeChoices(q.answer) };
};

const Quiz = ({ op, level }) => {
  const { symbol, word, emoji, name } = OPS[op];
  const [q, setQ] = useState(() => newRound(op, level));
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [time, setTime] = useState(SECONDS);
  const [picked, setPicked] = useState(null);
  const [run, setRun] = useState(0);
  const over = time === 0;

  // One timeout per second, cleaned up properly (no stacked intervals).
  useEffect(() => {
    if (over) return;
    const id = setTimeout(() => setTime((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [time, over, run]);

  useEffect(() => {
    if (picked === null) return;
    const id = setTimeout(() => {
      setQ(newRound(op, level));
      setPicked(null);
    }, 1200);
    return () => clearTimeout(id);
  }, [picked, op, level]);

  const choose = (n) => {
    if (picked !== null) return;
    setPicked(n);
    if (n === q.answer) {
      sounds.correct();
      setScore((s) => s + 1);
      setStreak((s) => s + 1);
    } else {
      sounds.wrong();
      setStreak(0);
    }
  };

  const restart = () => {
    setScore(0);
    setStreak(0);
    setPicked(null);
    setQ(newRound(op, level));
    setTime(SECONDS);
    setRun((r) => r + 1);
  };

  if (over) return <Result score={score} onRestart={restart} />;

  // Picture hints only when the numbers are small enough to count.
  const showPictures = (op === 'add' || op === 'sub') && q.a <= 10 && q.b <= 10;
  const right = picked === q.answer;

  return (
    <div className="card">
      <h2>{name}</h2>
      <div className="stats">
        <span>⭐ {score}</span>
        <span>🔥 {streak}</span>
        <span>⏰ {time}</span>
      </div>
      <div className="timebar"><div style={{ width: `${(time / SECONDS) * 100}%` }} /></div>

      <div className="question" key={`${q.a}-${q.b}`}>{q.a} {symbol} {q.b} = ?</div>
      <button className="small" onClick={() => speak(`What is ${q.a} ${word} ${q.b}?`)}>
        🔊 Read it to me
      </button>

      {showPictures && (
        <div className="pictures">
          <span>{emoji.repeat(q.a)}</span>
          <b>{symbol}</b>
          <span>{emoji.repeat(q.b)}</span>
        </div>
      )}

      <div className="choices">
        {q.choices.map((n) => {
          let state = '';
          if (picked !== null && n === q.answer) state = 'good';
          else if (n === picked) state = 'bad';
          return (
            <button key={n} className={`choice ${state}`} onClick={() => choose(n)}>{n}</button>
          );
        })}
      </div>

      <p className="feedback" role="status">
        {picked !== null && (right ? '🎉 Great job!' : `🙂 Nice try! It was ${q.answer}`)}
      </p>
      {right && <div className="burst" aria-hidden="true">🎊 ✨ 🌟 ✨ 🎊</div>}
    </div>
  );
};

export default Quiz;
