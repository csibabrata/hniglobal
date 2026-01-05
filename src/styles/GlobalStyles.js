import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  :root {
    --color-bg: #0a0e17; /* Deep Dark Blue */
    --color-primary: #00f0ff; /* Cyan/Neon Blue */
    --color-secondary: #0eff00; /* Neon Green */
    --color-text: #e0e0e0; /* Silver/Gray */
    --color-accent: #7b2cbf; /* Deep Purple Accent */
    --color-card-bg: rgba(255, 255, 255, 0.05);

    --font-heading: 'Orbitron', sans-serif;
    --font-body: 'Roboto', sans-serif;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    background-color: var(--color-bg);
    color: var(--color-text);
    font-family: var(--font-body);
    line-height: 1.6;
    overflow-x: hidden;
    background-image: 
      radial-gradient(circle at 15% 50%, rgba(0, 240, 255, 0.08) 0%, transparent 25%),
      radial-gradient(circle at 85% 30%, rgba(14, 255, 0, 0.05) 0%, transparent 25%);
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-heading);
    color: #fff;
    text-transform: uppercase;
    letter-spacing: 2px;
  }

  a {
    text-decoration: none;
    color: inherit;
    transition: all 0.3s ease;
  }

  ul {
    list-style: none;
  }

  /* Utility Classes */
  .text-neon {
    text-shadow: 0 0 10px var(--color-primary), 0 0 20px var(--color-primary);
  }

  .box-neon {
    box-shadow: 0 0 15px rgba(0, 240, 255, 0.3);
    border: 1px solid var(--color-primary);
  }

  /* Scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
  }
  ::-webkit-scrollbar-track {
    background: #020205;
  }
  ::-webkit-scrollbar-thumb {
    background: var(--color-primary);
    border-radius: 4px;
    box-shadow: 0 0 10px var(--color-primary);
  }
`;
