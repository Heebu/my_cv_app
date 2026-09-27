import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiPlay,
  FiRefreshCw,
  FiZap,
  FiAward,
  FiArrowUp,
  FiArrowDown,
  FiArrowLeft,
  FiArrowRight,
  FiCpu,
} from 'react-icons/fi';
import { sound } from '../utils/soundEffects';
import '../App.css';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 },
];
const INITIAL_DIRECTION = { x: 1, y: 0 };
const BASE_SPEED = 130;

const Playground = () => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 15, y: 10 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('cyber_snake_high_score') || '0', 10);
  });
  const [isGameActive, setIsGameActive] = useState(false);
  const directionRef = useRef(direction);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const generateFood = useCallback((currentSnake) => {
    let candidate = null;
    let collision = true;
    while (collision) {
      const candidateX = Math.floor(Math.random() * GRID_SIZE);
      const candidateY = Math.floor(Math.random() * GRID_SIZE);
      collision = currentSnake.some(
        (seg) => seg.x === candidateX && seg.y === candidateY
      );
      if (!collision) {
        candidate = { x: candidateX, y: candidateY };
      }
    }
    if (candidate) {
      setFood(candidate);
    }
  }, []);

  const resetGame = () => {
    sound.click();
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setIsGameOver(false);
    setScore(0);
    setIsGameActive(true);
    generateFood(INITIAL_SNAKE);
  };

  const moveSnake = useCallback(() => {
    if (!isGameActive || isGameOver) return;

    setSnake((prevSnake) => {
      const currentDir = directionRef.current;
      const head = {
        x: prevSnake[0].x + currentDir.x,
        y: prevSnake[0].y + currentDir.y,
      };

      // Wall Collision
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        sound.gameOver();
        setIsGameOver(true);
        setIsGameActive(false);
        return prevSnake;
      }

      // Self Collision
      if (prevSnake.some((segment) => segment.x === head.x && segment.y === head.y)) {
        sound.gameOver();
        setIsGameOver(true);
        setIsGameActive(false);
        return prevSnake;
      }

      const newSnake = [head, ...prevSnake];

      // Food Collision
      if (head.x === food.x && head.y === food.y) {
        sound.eatFood();
        setScore((prev) => {
          const newScore = prev + 10;
          if (newScore > highScore) {
            setHighScore(newScore);
            localStorage.setItem('cyber_snake_high_score', newScore.toString());
          }
          return newScore;
        });
        generateFood(newSnake);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [food, isGameActive, isGameOver, highScore, generateFood]);

  useEffect(() => {
    const interval = setInterval(moveSnake, BASE_SPEED);
    return () => clearInterval(interval);
  }, [moveSnake]);

  const changeDirection = useCallback((dir) => {
    const current = directionRef.current;
    if (dir.x !== 0 && current.x !== 0) return;
    if (dir.y !== 0 && current.y !== 0) return;
    setDirection(dir);
    directionRef.current = dir;
  }, []);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!isGameActive) return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          changeDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          changeDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          changeDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          changeDirection({ x: 1, y: 0 });
          break;
        default:
          break;
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isGameActive, changeDirection]);

  return (
    <section id="playground" className="playground-section">
      <div className="section-header-hud">
        <span className="section-label-code">{"// INTERACTIVE RECREATION PROTOCOL"}</span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Neural Arcade: Cyber Snake
        </motion.h2>
        <p className="section-subtitle">
          Test your neural reflexes. Collect data packets to expand the memory matrix.
        </p>
      </div>

      <div className="arcade-cabinet-frame">
        {/* Cabinet Marquee / Stats Bar */}
        <div className="arcade-hud-header">
          <div className="arcade-stat-badge">
            <FiZap style={{ color: '#00f3ff' }} />
            <span>SCORE:</span>
            <strong className="neon-value">{score}</strong>
          </div>
          <div className="arcade-stat-badge">
            <FiAward style={{ color: '#ff00c8' }} />
            <span>RECORD:</span>
            <strong className="neon-value record">{highScore}</strong>
          </div>
          <div className="arcade-stat-badge hide-mobile">
            <FiCpu style={{ color: '#00ff88' }} />
            <span>GRID: 20x20</span>
          </div>
        </div>

        {/* CRT Screen Display */}
        <div className="arcade-screen-container">
          <div className="crt-scanlines" />

          <div className="cyber-game-board">
            {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
              const x = i % GRID_SIZE;
              const y = Math.floor(i / GRID_SIZE);
              const isSnake = snake.some((s) => s.x === x && s.y === y);
              const isHead = snake[0].x === x && snake[0].y === y;
              const isFood = food.x === x && food.y === y;

              return (
                <div
                  key={i}
                  className={`arcade-cell ${isSnake ? 'snake-cell' : ''} ${
                    isHead ? 'head-cell' : ''
                  } ${isFood ? 'food-cell' : ''}`}
                />
              );
            })}
          </div>

          {/* Screen Overlay (Start / Game Over) */}
          <AnimatePresence>
            {!isGameActive && (
              <motion.div
                className="arcade-screen-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {isGameOver ? (
                  <div className="overlay-box">
                    <span className="error-glitch-badge">SYSTEM INTEGRITY COMPROMISED</span>
                    <h3 className="overlay-title error">COLLISION DETECTED</h3>
                    <p className="overlay-sub">Final Data Payload: {score} KB</p>
                    <button className="cyber-arcade-btn restart" onClick={resetGame}>
                      <FiRefreshCw /> REINITIALIZE MATRIX
                    </button>
                  </div>
                ) : (
                  <div className="overlay-box">
                    <span className="ready-badge">ARCADE ENGINE ONLINE</span>
                    <h3 className="overlay-title">CYBER_SNAKE v2.5</h3>
                    <p className="overlay-sub">Navigate the grid using Arrow Keys, WASD, or On-Screen D-Pad.</p>
                    <button className="cyber-arcade-btn start" onClick={() => setIsGameActive(true)}>
                      <FiPlay /> ENGAGE SIMULATION
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Virtual On-Screen Mobile D-Pad Controls */}
        <div className="arcade-controller-deck">
          <div className="dpad-container">
            <button
              className="dpad-btn up"
              onClick={() => changeDirection({ x: 0, y: -1 })}
              aria-label="Up"
            >
              <FiArrowUp />
            </button>
            <div className="dpad-horizontal-row">
              <button
                className="dpad-btn left"
                onClick={() => changeDirection({ x: -1, y: 0 })}
                aria-label="Left"
              >
                <FiArrowLeft />
              </button>
              <div className="dpad-center-hub" />
              <button
                className="dpad-btn right"
                onClick={() => changeDirection({ x: 1, y: 0 })}
                aria-label="Right"
              >
                <FiArrowRight />
              </button>
            </div>
            <button
              className="dpad-btn down"
              onClick={() => changeDirection({ x: 0, y: 1 })}
              aria-label="Down"
            >
              <FiArrowDown />
            </button>
          </div>
          <div className="arcade-instruction-caption">
            <span>[CONTROLS]: KEYBOARD ARROWS / WASD / TOUCH D-PAD</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Playground;
