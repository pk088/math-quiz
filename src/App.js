import { useState } from 'react';
import './App.css';
import Addition from './components/Addition';
import Subtraction from './components/Subtraction';
import Multiplication from './components/Multiplication';
import Division from './components/Division';
import MemoryMatch from './components/MemoryMatch';
import BalloonPop from './components/BalloonPop';
import { LEVELS } from './questions';
import { sounds, setMuted } from './sounds';

const GAMES = [
  { id: 'add', title: 'Addition', icon: '➕', Game: Addition },
  { id: 'sub', title: 'Subtraction', icon: '➖', Game: Subtraction },
  { id: 'mul', title: 'Multiplication', icon: '✖️', Game: Multiplication },
  { id: 'div', title: 'Division', icon: '➗', Game: Division },
  { id: 'memory', title: 'Memory Match', icon: '🧠', Game: MemoryMatch },
  { id: 'balloon', title: 'Balloon Pop', icon: '🎈', Game: BalloonPop },
];

function App() {
  const [current, setCurrent] = useState(null);
  const [level, setLevel] = useState('easy');
  const [soundOn, setSoundOn] = useState(true);
  const game = GAMES.find((g) => g.id === current);

  const toggleSound = () => {
    setMuted(soundOn);
    setSoundOn(!soundOn);
  };

  const open = (id) => {
    sounds.click();
    setCurrent(id);
  };

  return (
    <div className="App">
      <header>
        {game && <button className="small" onClick={() => open(null)}>🏠 Home</button>}
        <h1>🦉 Math Fun Land</h1>
        <button className="small" onClick={toggleSound}>
          {soundOn ? '🔊 Sound on' : '🔇 Sound off'}
        </button>
      </header>

      {game ? (
        <game.Game level={level} />
      ) : (
        <main className="card">
          <h2>Pick a level</h2>
          <div className="row">
            {Object.keys(LEVELS).map((l) => (
              <button key={l} className={`small ${l === level ? 'selected' : ''}`}
                onClick={() => { sounds.click(); setLevel(l); }}>
                {l}
              </button>
            ))}
          </div>
          <h2>Pick a game</h2>
          <div className="menu">
            {GAMES.map((g) => (
              <button key={g.id} className="game" onClick={() => open(g.id)}>
                <span>{g.icon}</span>{g.title}
              </button>
            ))}
          </div>
        </main>
      )}
    </div>
  );
}

export default App;
