import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaProjectDiagram, FaLaptopCode, FaBullhorn, FaHeart } from 'react-icons/fa';

const Section = styled.section`
  padding: 60px 20px;
  background: #0a0e17;
  min-height: 100vh;
`;

const SectionTitle = styled.h2`
  text-align: center;
  font-size: 3rem;
  margin-bottom: 60px;
  color: #fff;
  text-shadow: 0 0 10px rgba(0, 240, 255, 0.5);

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
`;

const Card = styled(motion.div)`
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(0, 240, 255, 0.1);
  border-radius: 15px;
  padding: 40px;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-10px);
    border-color: var(--color-primary);
    box-shadow: 0 0 30px rgba(0, 240, 255, 0.2);
    background: rgba(255, 255, 255, 0.05);
  }
`;

const IconWrapper = styled.div`
  font-size: 3rem;
  color: var(--color-primary);
  margin-bottom: 20px;
`;

const CardTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 15px;
  color: #fff;
`;

const CardList = styled.ul`
  list-style: none;
  padding: 0;
`;

const CardListItem = styled.li`
  margin-bottom: 10px;
  color: #b0b0b0;
  display: flex;
  align-items: flex-start;

  &:before {
    content: "▹";
    color: var(--color-secondary);
    margin-right: 10px;
  }
`;

const Services = () => {
    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <Section>
            <SectionTitle>What Aveti Can Do</SectionTitle>
            <Grid>
                <Card
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <IconWrapper><FaProjectDiagram /></IconWrapper>
                    <CardTitle>Project Design & Implementation</CardTitle>
                    <CardList>
                        <CardListItem>Expertly tailored project plans aligned with community needs.</CardListItem>
                        <CardListItem>Seamless execution at the ground level, ensuring timely delivery and impact.</CardListItem>
                        <CardListItem>Continuous monitoring to ensure success and sustainability.</CardListItem>
                    </CardList>
                </Card>

                <Card
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <IconWrapper><FaLaptopCode /></IconWrapper>
                    <CardTitle>Website Design & Management</CardTitle>
                    <CardList>
                        <CardListItem>Building user-friendly, informative, and engaging digital spaces.</CardListItem>
                        <CardListItem>Optimizing digital content to reach and engage target audiences.</CardListItem>
                        <CardListItem>Continuous support for smooth functionality and content updates.</CardListItem>
                    </CardList>
                </Card>

                <Card
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <IconWrapper><FaBullhorn /></IconWrapper>
                    <CardTitle>Social Media Management</CardTitle>
                    <CardList>
                        <CardListItem>Curating compelling content that tells the story of your project.</CardListItem>
                        <CardListItem>Amplifying your impact through strategic social media campaigns.</CardListItem>
                        <CardListItem>Engaging storytelling to inspire and bring awareness.</CardListItem>
                    </CardList>
                </Card>

                <Card
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                >
                    <IconWrapper><FaHeart /></IconWrapper>
                    <CardTitle>Impact Stories</CardTitle>
                    <CardList>
                        <CardListItem>Sharing the real stories behind each project.</CardListItem>
                        <CardListItem>Highlighting beneficiaries' journeys and transformations.</CardListItem>
                        <CardListItem>Crafting narratives that capture attention and inspire action.</CardListItem>
                    </CardList>
                </Card>
            </Grid>
        </Section>
    );
};

export default Services;
