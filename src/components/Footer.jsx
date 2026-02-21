import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import useScrollFade from "../hooks/useScrollFade";

function Footer() {
  const [ref, isVisible] = useScrollFade();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <FooterContainer 
      className={`footer ${isVisible ? "fade-in" : ""}`} 
      ref={ref}
    >
      <FooterContent>
        
        {/* Разделительная линия */}
        <Divider />

        {/* Нижняя часть */}
        <BottomRow>
          <Copyright>
            © {new Date().getFullYear()} KUBANLAB. Все права защищены.
          </Copyright>

          <ScrollToTop onClick={scrollToTop}>
            Наверх
          </ScrollToTop>
        </BottomRow>
      </FooterContent>
    </FooterContainer>
  );
}

// ===== СТИЛИ =====
const FooterContainer = styled.footer`
  background: #000000;
  padding: 60px 20px 40px;
  position: relative;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const FooterGrid = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 40px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 30px;
  }
`;

const LeftSection = styled.div``;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1d8b42;
  letter-spacing: 1px;
  margin-bottom: 10px;
`;

const Description = styled.p`
  font-size: 0.95rem;
  color: #94a3b8;
  line-height: 1.5;
`;

const RightSection = styled.div``;

const NavLinks = styled.div`
  display: flex;
  gap: 30px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 15px;
  }
`;

const NavLink = styled.button`
  background: none;
  border: none;
  color: #cccccc;
  font-size: 1rem;
  padding: 0;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: #1d8b42;
  }
`;

const Divider = styled.div`
  height: 1px;
  background: #1d8b42;
  margin-bottom: 30px;
`;

const BottomRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 20px;
    text-align: center;
  }
`;

const Copyright = styled.div`
  font-size: 0.9rem;
  color: #94a3b8;
`;

const ScrollToTop = styled.button`
  background: none;
  border: none;
  color: #1d8b42;
  font-size: 0.9rem;
  padding: 8px 16px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: #ffffff;
  }
`;

export default Footer;