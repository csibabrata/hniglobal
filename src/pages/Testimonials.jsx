import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';

const Container = styled.div`
  min-height: 100vh;
  padding: 60px 20px;
  background: #0a0e17;
`;

const Header = styled.h2`
  text-align: center;
  font-size: 3rem;
  color: #fff;
  margin-bottom: 60px;
  text-shadow: 0 0 10px rgba(0, 240, 255, 0.4);
`;

const TestimonialGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
`;

const TestimonialCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  padding: 40px;
  border-radius: 15px;
  position: relative;
  
  &:hover {
    background: rgba(255, 255, 255, 0.08);
  }
`;

const QuoteIcon = styled(FaQuoteLeft)`
  font-size: 2rem;
  color: var(--color-primary);
  margin-bottom: 20px;
  opacity: 0.5;
`;

const QuoteText = styled.p`
  font-style: italic;
  font-size: 1.1rem;
  color: #ddd;
  margin-bottom: 30px;
  line-height: 1.6;
`;

const Author = styled.div`
  display: flex;
  flex-direction: column;

  strong {
    color: var(--color-secondary);
    font-size: 1.2rem;
    font-family: var(--font-heading);
  }

  span {
    color: #888;
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-top: 5px;
  }
`;

const Testimonials = () => {
    const testimonials = [
        {
            name: "Kirtan Behera",
            role: "Founder, Behera Family Charity Foundation",
            text: "Aveti Learning’s initiative has been a game-changer for blind school students in Odisha. The integration of digital learning tools has truly transformed their educational experience."
        },
        {
            name: "Prasant Behera",
            role: "IASF Representative",
            text: "Aveti Learning has helped us create an educational revolution across Odisha. The impact of their programs has been profound and has reached thousands of children in orphanages and communities."
        },
        {
            name: "Purna Mohanty",
            role: "IASF Representative",
            text: "Aveti’s approach to digital learning is not just about technology; it’s about creating opportunities for marginalized communities. They have helped us make a lasting difference in the lives of students."
        },
        {
            name: "Arundhati Dash",
            role: "PAF Representative",
            text: "Working with Aveti Learning has been a pleasure. Their ability to design and execute projects that directly benefit communities is unmatched. We look forward to continuing our collaboration."
        }
    ];

    return (
        <Container>
            <Header>What They Say</Header>
            <TestimonialGrid>
                {testimonials.map((item, index) => (
                    <TestimonialCard
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                    >
                        <QuoteIcon />
                        <QuoteText>"{item.text}"</QuoteText>
                        <Author>
                            <strong>{item.name}</strong>
                            <span>{item.role}</span>
                        </Author>
                    </TestimonialCard>
                ))}
            </TestimonialGrid>
        </Container>
    );
};

export default Testimonials;
