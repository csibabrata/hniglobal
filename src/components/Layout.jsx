import React from 'react';
import styled from 'styled-components';
import Navbar from './Navbar';
import Footer from './Footer';

const MainContent = styled.main`
  min-height: calc(100vh - 80px - 200px); /* Adjust based on Nav/Footer height */
  padding-top: 80px; /* Space for fixed navbar */
`;

const Layout = ({ children }) => {
    return (
        <>
            <Navbar />
            <MainContent>
                {children}
            </MainContent>
            <Footer />
        </>
    );
};

export default Layout;
