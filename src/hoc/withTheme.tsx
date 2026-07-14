import React, { ComponentType, forwardRef, ForwardRefRenderFunction } from 'react';

// Экспортируем только необходимые утилиты
export type ThemeType = 'light' | 'dark';

export interface ThemeColors {
  background: string;
  text: string;
  border: string;
  buttonBg: string;
  buttonText: string;
}

export const lightTheme: ThemeColors = {
  background: '#ffffff',
  text: '#333333',
  border: '#cccccc',
  buttonBg: '#007bff',
  buttonText: '#ffffff',
};

export const darkTheme: ThemeColors = {
  background: '#1a1a2e',
  text: '#eaeaea',
  border: '#444444',
  buttonBg: '#6c63ff',
  buttonText: '#ffffff',
};

// HOC
export type ThemedComponentType<P = Record<string, unknown>> = ComponentType<P & { theme: ThemeType }>;

export function withTheme<P extends Record<string, unknown>>(
  Component: ComponentType<P & { theme: ThemeType }>
) {
  const componentName = Component.displayName || Component.name || 'Component';

  const WrappedComponent = (props: P & { theme: ThemeType }) => {
    return <Component {...props} />;
  };

  WrappedComponent.displayName = `withTheme(${componentName})`;

  return WrappedComponent;
}

export function withThemeForwardRef<P extends Record<string, unknown>, R = unknown>(
  Component: ComponentType<P & { theme: ThemeType }>
) {
  const componentName = Component.displayName || Component.name || 'Component';

  const ForwardedComponent: ForwardRefRenderFunction<R, P & { theme: ThemeType }> = (props, ref) => {
    return <Component {...props} ref={ref} />;
  };

  const result = forwardRef(ForwardedComponent);
  result.displayName = `withThemeForwardRef(${componentName})`;

  return result;
}