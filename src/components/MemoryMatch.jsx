import React, { useEffect, useState } from 'react';
import { makeQuestion, shuffle, OPS } from '../questions';
import { sounds } from '../sounds';
import Result from './Result';

// Six pairs: each sum matches one answer. Answers are unique to avoid confusion.
function makeCards(level) {
  const used = new Set();
  const cards = [];
  while (used.size < 6) {
    const op = Math.random() < 0.5 ? 'add' : 'sub';
    const { a, b, answer } = makeQuestion(op, level);
    if (used.has(answer)) continue;
    used.add(answer);
    cards.push({ id: `q${answer}`, pair: answer, label: `${a} ${OPS[op].symbol} ${b}` });
    cards.push({ id: `a${answer}`, pair: answer, label: `${answer}` });
  }
  return shuffle(cards);
}

const MemoryMatch = ({ level }) => {
  const [cards, setCards] = useState(() => makeCards(level));
  const [open, setOpen] = useState([]);
  const [found, setFound] = useState([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (open.length !== 2) return;
    const [x, y] = open;
    const match = x.pair === y.pair;
    if (match) sounds.correct();
    const id = setTimeout(() => {
      if (match) setFound((f) => [...f, x.pair]);
      setOpen([]);
    }, 900);
    return () => clearTimeout(id);
  }, [open]);

  const flip = (card) => {
    if (open.length === 2 || open.includes(card) || found.includes(card.pair)) return;
    sounds.click();
    if (open.length === 1) setMoves((m) => m + 1);
    setOpen([...open, card]);
  };

  const restart = () => {
    setCards(makeCards(level));
    setOpen([]);
    setFound([]);
    setMoves(0);
  };

  if (found.length === 6) {
    return <Result message={`All matched in ${moves} moves!`} onRestart={restart} />;
  }

  return (
    <div className="card">
      <h2>Memory Match</h2>
      <p>Match each sum with its answer. Moves: {moves}</p>
      <div className="memory">
        {cards.map((c) => {
          const done = found.includes(c.pair);
          const up = done || open.includes(c);
          return (
            <button key={c.id} className={`tile ${up ? 'up' : ''} ${done ? 'good' : ''}`}
              onClick={() => flip(c)}>
              {up ? c.label : '❓'}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MemoryMatch;
