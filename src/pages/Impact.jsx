import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const ImpactContainer = styled.div`
  padding: 80px 20px;
  background-color: #0b0c10;
  color: #c5c6c7;
  text-align: center;
`;

const Title = styled.h2`
  font-size: 3rem;
  color: var(--color-primary);
  margin-bottom: 60px;
`;

const StatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto 80px auto;
`;

const StatBox = styled(motion.div)`
  background: rgba(31, 40, 51, 0.5);
  padding: 40px 20px;
  border-radius: 10px;
  border: 1px solid var(--color-primary);
  box-shadow: 0 0 15px rgba(0, 240, 255, 0.1);
  
  h3 {
    font-size: 3.5rem;
    color: #fff;
    margin-bottom: 10px;
  }

  p {
    font-size: 1.1rem;
    color: var(--color-secondary);
  }
`;

const Subsection = styled(motion.div)`
  max-width: 800px;
  margin: 0 auto;
  text-align: left;
  background: rgba(255, 255, 255, 0.05);
  padding: 40px;
  border-radius: 20px;

  h3 {
    color: var(--color-primary);
    margin-bottom: 20px;
    font-size: 2rem;
  }

  ul {
    list-style-type: none;
    padding: 0;
  }

  li {
    margin-bottom: 15px;
    font-size: 1.1rem;
    display: flex;
    align-items: center;

    &:before {
      content: '✓';
      color: var(--color-secondary);
      font-weight: bold;
      margin-right: 15px;
      font-size: 1.2rem;
    }
  }
`;

const Impact = () => {
    return (
        <ImpactContainer>
            <Title>Impact So Far</Title>

            <motion.h3
                style={{ color: '#fff', marginBottom: '40px', fontSize: '1.5rem' }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
            >
                Our Proven Track Record
            </motion.h3>

            <StatGrid>
                <StatBox initial={{ scale: 0.8, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} transition={{ delay: 0.1 }}>
                    <h3>2000+</h3>
                    <p>Students Benefited</p>
                </StatBox>
                <StatBox initial={{ scale: 0.8, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 }}>
                    <h3>250</h3>
                    <p>Blind School Students Empowered</p>
                </StatBox>
                <StatBox initial={{ scale: 0.8, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3 }}>
                    <h3>10+</h3>
                    <p>Learning Centers Established</p>
                </StatBox>
                <StatBox initial={{ scale: 0.8, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} transition={{ delay: 0.4 }}>
                    <h3>12</h3>
                    <p>Blind Schools Transformed</p>
                </StatBox>
            </StatGrid>

            <Subsection initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }}>
                <h3>Sustainability & Future Growth</h3>
                <ul>
                    <li>We focus on creating projects that sustain themselves, ensuring long-term impact.</li>
                    <li>Ongoing collaboration with communities, ensuring their involvement and ownership.</li>
                    <li>Providing continuous support through follow-ups, updates, and expansions.</li>
                </ul>
            </Subsection>
        </ImpactContainer>
    );
};

export default Impact;
