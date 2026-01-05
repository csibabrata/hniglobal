import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';
import ThreeSixtyVideo from '../components/ThreeSixtyVideo';

const HomeContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 80px 20px;
  text-align: center;
  position: relative;
  z-index: 1;
`;

const HeroHeading = styled(motion.h1)`
  font-size: 5rem;
  margin-bottom: 24px;
  background: linear-gradient(135deg, var(--color-primary) 0%, #fff 50%, var(--color-secondary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 30px rgba(0, 240, 255, 0.4);
  filter: drop-shadow(0 0 10px rgba(0, 240, 255, 0.2));

  @media (max-width: 768px) {
    font-size: 3rem;
  }
`;

const HeroSubtitle = styled(motion.p)`
  font-size: 1.5rem;
  margin-bottom: 50px;
  max-width: 800px;
  color: #a0a0a0;
  line-height: 1.8;
  
  span {
    color: var(--color-secondary);
    font-weight: bold;
    text-shadow: 0 0 10px rgba(14, 255, 0, 0.3);
  }
`;

const VideoWrapper = styled(motion.div)`
  margin: 60px auto;
  border: 1px solid rgba(0, 240, 255, 0.5);
  box-shadow: 0 0 50px rgba(0, 240, 255, 0.15), inset 0 0 20px rgba(0, 240, 255, 0.1);
  border-radius: 20px;
  padding: 10px;
  background: rgba(0,0,0,0.3);
  backdrop-filter: blur(5px);
  max-width: 900px;
  width: 100%;
`;

const ButtonWrapper = styled.div`
  display: flex;
  gap: 20px;
  margin-top: 30px;
  flex-wrap: wrap;
  justify-content: center;
`;

const Home = () => {
  return (
    <HomeContainer>
      <HeroHeading
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, type: "spring", stiffness: 100 }}
      >
        Aveti Learning
      </HeroHeading>
      <HeroSubtitle
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        Empowering Communities, <span>Changing Lives</span>
      </HeroSubtitle>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        <p style={{ fontSize: '1.2rem', marginBottom: '30px', color: '#ccc', maxWidth: '700px' }}>
          Partner with Us to Create Lasting Social Impact.<br />
          Collaborate with us for impactful projects that transform lives through education, technology, and community engagement.
        </p>
      </motion.div>

      <ButtonWrapper>
        <Link to="/contact">
          <Button primary big>Partner With Us</Button>
        </Link>
        <Link to="/services">
          <Button big>Learn More</Button>
        </Link>
      </ButtonWrapper>

      <VideoWrapper
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <ThreeSixtyVideo />
      </VideoWrapper>

    </HomeContainer>
  );
};

export default Home;
