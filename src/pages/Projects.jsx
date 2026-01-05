import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const PageContainer = styled.div`
  padding: 60px 20px;
  background: #0a0e17;
  min-height: 100vh;
`;

const PageTitle = styled.h2`
  text-align: center;
  font-size: 3rem;
  margin-bottom: 60px;
  color: #fff;
  text-shadow: 0 0 10px rgba(0, 240, 255, 0.5);
`;

const StoryCard = styled(motion.div)`
  background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%);
  border-left: 5px solid var(--color-primary);
  margin: 0 auto 40px auto;
  padding: 40px;
  max-width: 900px;
  border-radius: 0 20px 20px 0;
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
  position: relative;
  overflow: hidden;

  h3 {
    font-size: 1.8rem;
    color: var(--color-primary);
    margin-bottom: 10px;
  }

  h4 {
    font-size: 1.2rem;
    color: #fff;
    margin-bottom: 20px;
    font-family: var(--font-body);
    font-weight: 300;
  }
  
  .year {
    position: absolute;
    top: 20px;
    right: 20px;
    font-size: 3rem;
    font-weight: bold;
    color: rgba(255, 255, 255, 0.05);
    font-family: var(--font-heading);
  }
`;

const StoryDetail = styled.div`
  margin-bottom: 15px;
  
  strong {
    color: var(--color-secondary);
    display: block;
    margin-bottom: 5px;
    font-family: var(--font-heading);
    letter-spacing: 1px;
  }

  p {
    color: #ccc;
    font-size: 1rem;
    line-height: 1.6;
  }
`;

const Projects = () => {
    return (
        <PageContainer>
            <PageTitle>Project Stories</PageTitle>

            <StoryCard
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
            >
                <span className="year">2018-20</span>
                <h3>Indo-American Sevak Federation (IASF)</h3>
                <h4>Digital Learning Centers in Odisha</h4>

                <StoryDetail>
                    <strong>Partnership Goal:</strong>
                    <p>Empowering orphanages and community-led institutions through digital education.</p>
                </StoryDetail>

                <StoryDetail>
                    <strong>What We Did:</strong>
                    <p>Aveti Learning implemented a program with IASF that supported over 10 learning centers across Odisha, equipping them with over 100 tablets for digital learning.</p>
                </StoryDetail>

                <StoryDetail>
                    <strong>Impact:</strong>
                    <p>Over 2,000 students benefited from the program, experiencing a transformative learning experience that bridged the digital divide.</p>
                </StoryDetail>
            </StoryCard>

            <StoryCard
                initial={{ x: 100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                style={{ borderLeft: "5px solid var(--color-secondary)" }}
            >
                <span className="year">2025</span>
                <h3>Behera Family Charity Foundation (BFCF)</h3>
                <h4>Empowering Blind Schools with Digital Learning Tools</h4>

                <StoryDetail>
                    <strong>Partnership Goal:</strong>
                    <p>To enable students in blind schools to benefit from digital learning aids.</p>
                </StoryDetail>

                <StoryDetail>
                    <strong>What We Did:</strong>
                    <p>Inspired and supported by Kirtan Behera, Aveti Learning implemented a project in 12 blind schools in Odisha, providing 250 students with tablets equipped with Aveti’s digital curriculum.</p>
                </StoryDetail>

                <StoryDetail>
                    <strong>Impact:</strong>
                    <p>Enabled these students to access learning materials in a more inclusive, accessible way, advancing their education through technology.</p>
                </StoryDetail>
            </StoryCard>

        </PageContainer>
    );
};

export default Projects;
