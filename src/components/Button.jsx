import styled from 'styled-components';

export const Button = styled.button`
  border-radius: 50px;
  background: ${({ primary }) => (primary ? 'var(--color-primary)' : 'transparent')};
  white-space: nowrap;
  padding: ${({ big }) => (big ? '14px 48px' : '12px 30px')};
  color: ${({ primary }) => (primary ? '#000' : '#fff')};
  font-size: ${({ fontBig }) => (fontBig ? '20px' : '16px')};
  outline: none;
  border: 2px solid var(--color-primary);
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: all 0.3s ease-in-out;
  font-family: var(--font-heading);
  text-transform: uppercase;
  font-weight: bold;
  box-shadow: 0 0 10px rgba(0, 240, 255, 0.4);

  &:hover {
    transition: all 0.3s ease-in-out;
    background: ${({ primary }) => (primary ? 'transparent' : 'var(--color-primary)')};
    color: ${({ primary }) => (primary ? '#fff' : '#000')};
    box-shadow: 0 0 20px rgba(0, 240, 255, 0.8);
    transform: scale(1.05);
  }
`;
