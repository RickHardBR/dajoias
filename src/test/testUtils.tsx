import React from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { CatalogProvider } from '../context/CatalogContext';
import { theme } from '../styles/theme';

export const renderWithProviders = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => {
  return render(
    <ThemeProvider theme={theme}>
      <CatalogProvider>{ui}</CatalogProvider>
    </ThemeProvider>,
    options
  );
};
