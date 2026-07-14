import React from 'react';
import { lightTheme, darkTheme, withTheme } from '../hoc/withTheme';

interface ThemedComponentProps {
  theme: 'light' | 'dark';
  title: string;
  description: string;
}

const ThemedComponent: React.FC<ThemedComponentProps> = ({ theme, title, description }) => {
  const colors = theme === 'light' ? lightTheme : darkTheme;

  const containerStyle: React.CSSProperties = {
    backgroundColor: colors.background,
    color: colors.text,
    border: `1px solid ${colors.border}`,
    padding: '20px',
    borderRadius: '12px',
    transition: 'all 0.3s ease',
    maxWidth: '400px',
    margin: '0 auto',
  };

  const titleStyle: React.CSSProperties = {
    marginBottom: '10px',
    fontSize: '24px',
    fontWeight: 'bold',
    color: theme === 'light' ? '#000000' : '#ffffff',
  };

  const descriptionStyle: React.CSSProperties = {
    fontSize: '16px',
    lineHeight: '1.6',
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>{title}</h2>
      <p style={descriptionStyle}>{description}</p>
    </div>
  );
};

export default withTheme(ThemedComponent);