import React, { useEffect } from 'react';
import { sounds } from '../sounds';

const Result = ({ score, message, onRestart }) => {
  useEffect(() => {
    sounds.win();
  }, []);

  const stars = score >= 10 ? 3 : score >= 5 ? 2 : 1;

  return (
    <div className="card">
      <div className="trophy">🏆</div>
      <h2>{message || `You got ${score} right!`}</h2>
      <div className="trophy">{'⭐'.repeat(message ? 3 : stars)}</div>
      <button className="big" onClick={onRestart}>Play again</button>
    </div>
  );
};

export default Result;
