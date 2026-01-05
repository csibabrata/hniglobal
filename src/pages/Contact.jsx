import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Button } from '../components/Button';

const ContactContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 90vh;
  background: radial-gradient(circle at top, #1b2735 0%, #090a0f 100%);
  padding: 40px;
  text-align: center;
`;

const Title = styled(motion.h1)`
  font-size: 3.5rem;
  background: linear-gradient(to right, #fff, var(--color-primary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 30px;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled(motion.p)`
  font-size: 1.3rem;
  color: #ccc;
  max-width: 700px;
  margin-bottom: 50px;
  line-height: 1.8;
`;

const Form = styled(motion.form)`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-width: 500px;
`;

const Input = styled.input`
  padding: 15px;
  border-radius: 5px;
  border: 1px solid #333;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  font-size: 1rem;
  outline: none;

  &:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 10px rgba(0, 240, 255, 0.2);
  }
`;

const TextArea = styled.textarea`
  padding: 15px;
  border-radius: 5px;
  border: 1px solid #333;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  font-size: 1rem;
  outline: none;
  resize: vertical;
  min-height: 150px;

  &:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 10px rgba(0, 240, 255, 0.2);
  }
`;

const Contact = () => {
    return (
        <ContactContainer>
            <Title
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                Join Us in Making a Difference
            </Title>
            <Subtitle
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                Together, we can continue to build transformative educational programs that change lives. Let’s collaborate on projects that will leave a lasting impact on communities in need.
            </Subtitle>

            <Form
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
            >
                <Input type="text" placeholder="Your Name" required />
                <Input type="email" placeholder="Your Email" required />
                <TextArea placeholder="How would you like to partner with us?" required />
                <Button primary big style={{ width: '100%' }}>Send Message</Button>
            </Form>
        </ContactContainer>
    );
};

export default Contact;
