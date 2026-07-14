import React from 'react';
import { lightTheme, darkTheme, withTheme } from '../hoc/withTheme';

// Определяем локальный интерфейс
interface ThemedButtonProps {
  theme: 'light' | 'dark';
  label: string;
  onClick?: () => void;
}

const ThemedButton: React.FC<ThemedButtonProps> = ({ theme, label, onClick }) => {
  const colors = theme === 'light' ? lightTheme : darkTheme;

  const buttonStyle: React.CSSProperties = {
    backgroundColor: colors.buttonBg,
    color: colors.buttonText,
    border: `2px solid ${colors.border}`,
    padding: '12px 24px',
    borderRadius: '8px',
    fontSize: '16px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontWeight: 'bold',
  };

  return (
    <button style={buttonStyle} onClick={onClick}>
      {label}
    </button>
  );
};

export default withTheme(ThemedButton);