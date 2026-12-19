import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    font-size: 16px;
    scroll-behavior: smooth;
  }

  body {
    background-color: ${({ theme }) => theme.colors.bgPrimary};
    background-image: radial-gradient(
      ellipse 80% 45% at 50% 0%,
      rgba(212, 175, 55, 0.09) 0%,
      rgba(8, 8, 10, 0) 70%
    );
    color: ${({ theme }) => theme.colors.silver};
    font-family: ${({ theme }) => theme.colors.bgPrimary ? theme.fonts.body : 'sans-serif'};
    -webkit-font-smoothing: antialiased;
    min-height: 100vh;
    line-height: 1.5;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: ${({ theme }) => theme.fonts.heading};
    color: ${({ theme }) => theme.colors.gold};
    letter-spacing: 0.04em;
    font-weight: 600;
  }

  button, input, textarea, select {
    font-family: ${({ theme }) => theme.fonts.body};
  }

  button {
    cursor: pointer;
    border: none;
    background: none;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  img {
    display: block;
    max-width: 100%;
  }

  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.colors.bgPrimary};
  }

  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.goldDark};
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${({ theme }) => theme.colors.gold};
  }
`;
