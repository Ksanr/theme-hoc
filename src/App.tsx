import React, { useState } from 'react';
import ThemedButton from './components/ThemedButton';
import ThemedComponent from './components/ThemedComponent';
import './App.css';

// Определяем тип прямо здесь
type ThemeType = 'light' | 'dark';

const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeType>('light');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="app">
      <h1>Theme HOC Demo</h1>

      <div className="controls">
        <ThemedButton
          label={theme === 'light' ? '🌙 Переключить на тёмную' : '☀️ Переключить на светлую'}
          onClick={toggleTheme}
          theme={theme}
        />
        <span className="theme-indicator">Текущая тема: <strong>{theme}</strong></span>
      </div>

      <div className="demo-section">
        <ThemedComponent
          title="Компонент с темой"
          description="Этот компонент обёрнут в HOC withTheme и получает текущую тему через пропсы. Все стили меняются в зависимости от темы."
          theme={theme}
        />
      </div>
    </div>
  );
};

export default App;