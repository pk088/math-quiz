import React, { useState } from 'react';
import { makeQuestion, makeChoices, rand, OPS } from '../questions';
import { sounds } from '../sounds';
import Result from './Result';

const GOAL = 10;
const COLORS = ['#ff6b6b', '#4dabf7', '#51cf66', '#cc5de8'];

function newRound(level) {
  const op = ['add', 'sub', 'mul', 'div'][rand(0, 3)];
  const q = makeQuestion(op, level);
  return { ...q, symbol: OPS[op].symbol, choices: makeChoices(q.answer), key: Math.random() };
}

const BalloonPop = ({ level }) => {
  const [round, setRound] = useState(() => newRound(level));
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [wrong, setWrong] = useState([]);

  const pop = (n) => {
    if (n === round.answer) {
      sounds.correct();
      setScore((s) => s + 1);
      setRound(newRound(level));
      setWrong([]);
    } else if (!wrong.includes(n)) {
      sounds.wrong();
      setLives((l) => l - 1);
      setWrong([...wrong, n]);
    }
  };

  const restart = () => {
    setRound(newRound(level));
    setScore(0);
    setLives(3);
    setWrong([]);
  };

  if (score === GOAL || lives === 0) return <Result score={score} onRestart={restart} />;

  return (
    <div className="card">
      <h2>Balloon Pop</h2>
      <div className="stats">
        <span>🎈 {score}/{GOAL}</span>
        <span>{'❤️'.repeat(lives)}</span>
      </div>
      <div className="question">{round.a} {round.symbol} {round.b} = ?</div>
      <div className="sky" key={round.key}>
        {round.choices.map((n, i) => (
          <button key={n} className={`balloon ${wrong.includes(n) ? 'gone' : ''}`}
            style={{ background: COLORS[i], animationDelay: `${i * 0.3}s` }}
            onClick={() => pop(n)}>
            {n}
          </button>
        ))}
      </div>
    </div>
  );
};

export default BalloonPop;
