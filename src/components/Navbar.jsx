import React, { useState } from 'react';
import styled from 'styled-components';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import logoImg from '../assets/AVETI Logo.png';

const Nav = styled.nav`
  background: rgba(10, 14, 23, 0.85);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  height: 80px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 5%;
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 1000;
  border-bottom: 1px solid var(--color-primary);
  box-shadow: 0 0 20px rgba(0, 240, 255, 0.2);
`;

const LogoLink = styled(Link)`
  display: flex;
  align-items: center;
  height: 100%;
`;

const LogoImage = styled.img`
  height: 60px;
  width: auto;
  filter: drop-shadow(0 0 5px rgba(0, 240, 255, 0.5));
  transition: filter 0.3s ease;

  &:hover {
    filter: drop-shadow(0 0 15px rgba(0, 240, 255, 0.8));
  }
`;

const MenuIcon = styled.div`
  display: none;
  color: #fff;
  font-size: 1.8rem;
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

const NavMenu = styled.ul`
  display: flex;
  align-items: center;
  gap: 30px;

  @media (max-width: 768px) {
    flex-direction: column;
    width: 100%;
    height: 90vh;
    position: absolute;
    top: 80px;
    left: ${({ click }) => (click ? 0 : '-100%')};
    opacity: 1;
    transition: all 0.5s ease;
    background: #0a0e17;
    padding-top: 30px;
  }
`;

const NavItem = styled.li`
  height: 80px;
  border-bottom: 2px solid transparent;

  &:hover {
    border-bottom: 2px solid var(--color-primary);
  }
`;

const NavLink = styled(Link)`
  color: #fff;
  display: flex;
  align-items: center;
  text-decoration: none;
  padding: 0 1rem;
  height: 100%;
  font-family: var(--font-heading);
  font-size: 0.9rem;
  
  &.active {
    color: var(--color-primary);
  }

  &:hover {
    color: var(--color-primary);
    text-shadow: 0 0 10px var(--color-primary);
  }
`;

const Navbar = () => {
  const [click, setClick] = useState(false);
  const location = useLocation();

  const handleClick = () => setClick(!click);
  const closeMobileMenu = () => setClick(false);

  return (

    // ... inside Navbar component
    <Nav>
      <LogoLink to="/" onClick={closeMobileMenu}>
        <LogoImage src={logoImg} alt="Aveti Learning" />
      </LogoLink>
      <MenuIcon onClick={handleClick}>
        {click ? <FaTimes /> : <FaBars />}
      </MenuIcon>
      <NavMenu click={click}>
        <NavItem>
          <NavLink to="/" onClick={closeMobileMenu} className={location.pathname === '/' ? 'active' : ''}>
            Home
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink to="/services" onClick={closeMobileMenu} className={location.pathname === '/services' ? 'active' : ''}>
            Services
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink to="/projects" onClick={closeMobileMenu} className={location.pathname === '/projects' ? 'active' : ''}>
            Stories
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink to="/impact" onClick={closeMobileMenu} className={location.pathname === '/impact' ? 'active' : ''}>
            Impact
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink to="/testimonials" onClick={closeMobileMenu} className={location.pathname === '/testimonials' ? 'active' : ''}>
            Testimonials
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink to="/contact" onClick={closeMobileMenu} className={location.pathname === '/contact' ? 'active' : ''}>
            Contact
          </NavLink>
        </NavItem>
      </NavMenu>
    </Nav>
  );
};

export default Navbar;
