import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import telegramIcon from "../assets/telegram.png";
import maxIcon from "../assets/max.png";

const ContactSection = () => {
  // Анимации без задержек
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0,
        delayChildren: 0
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      y: -5,
      borderColor: "rgba(29, 139, 66, 0.4)",
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    }
  };

  const contacts = [
    {
      type: "phone",
      label: "Телефон",
      value: "+7 (918) 321-51-23",
      link: "tel:+79183215123"
    }
  ];

  const pickupPoints = [
    {
      number: "1",
      phone: "+7 (918) 321-51-23",
      name: "Алексей",
      location: "г. Кропоткин",
      description: ""
    },
    {
      number: "2",
      phone: "+7 (918) 341-48-34",
      name: "Алексей",
      location: "г. Армавир",
      description: ""
    },
    {
      number: "3",
      phone: "+7 (908) 678-18-90",
      name: "Владимир",
      location: "г. Армавир",
      description: ""
    },
    {
      number: "4",
      phone: "+7 (900) 246-03-66",
      name: "Владимир",
      location: "г. Тихорецк",
      description: ""
    }
  ];

  return (
    // ДОБАВИЛ id="contact-section" ДЛЯ СКРОЛЛА
    <Section id="contact-section">
      <Container>
        {/* Заголовок секции */}
        <SectionHeader
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <SectionNumber variants={itemVariants}>04</SectionNumber>
          <SectionTitle variants={itemVariants}>Контакты</SectionTitle>
        </SectionHeader>

        <ContentWrapper>
          {/* Левая колонка - Основные контакты */}
          <LeftColumn>
            <ContactCard
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              whileHover="hover"
            >
              <CardTitle>Свяжитесь с нами</CardTitle>

              <ContactValue>
                <a href="tel:+79183215123">
                  +7 (918) 321-51-23
                </a>
              </ContactValue>

              <MessengerRow>
                <MessengerLink
                  href="https://t.me/+79183215123"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessengerIcon src={telegramIcon} alt="Telegram" />
                </MessengerLink>

                <MessengerLink
                  // href="https://max.ru/+79183215123"
                  // target="_blank"
                  // rel="noopener noreferrer"
                >
                  <MessengerIcon src={maxIcon} alt="Telegram" />
                </MessengerLink>
              </MessengerRow>
              
              
            </ContactCard>
          </LeftColumn>

          {/* Правая колонка - Пункты приёма */}
          <RightColumn>
            <PickupCard
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              whileHover="hover"
            >
              <CardTitle>Пункты приёма заказов</CardTitle>
              
              {pickupPoints.map((point, index) => (
                <PickupItem key={index}>
                  <PointNumber>{point.number}.</PointNumber>
                  <PointContent>
                    <PointHeader>
                      <PointPhone href={`tel:${point.phone.replace(/\D/g, '')}`}>
                        {point.phone}
                      </PointPhone>
                      <PointName>{point.name}</PointName>
                    </PointHeader>
                    <PointLocation>{point.location}</PointLocation>
                    {point.description && (
                      <PointDescription>{point.description}</PointDescription>
                    )}
                  </PointContent>
                </PickupItem>
              ))}
              
              
            </PickupCard>
          </RightColumn>
        </ContentWrapper>
      </Container>
    </Section>
  );
};

// ===== СТИЛИ =====
const Section = styled.section`
  padding: 120px 20px;
  background: #000000;
  position: relative;
  overflow: hidden;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionHeader = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 60px;
`;

const SectionNumber = styled(motion.span)`
  font-size: 4rem;
  font-weight: 800;
  color:#1d8b42;
  
  @media (max-width: 768px) {
    font-size: 3rem;
  }
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  font-weight: 700;
  color: #ffffff;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const ContentWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  
  @media (max-width: 992px) {
    grid-template-columns: 1fr;
    gap: 30px;
  }
`;

const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

const RightColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

const ContactCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.03);
  border-radius: 16px;
  padding: 35px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  cursor: pointer;
  height: fit-content;
`;

const PickupCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.03);
  border-radius: 16px;
  padding: 35px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  cursor: pointer;
  height: fit-content;
`;

const CardTitle = styled.h3`
  font-size: 1.8rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 25px;
  padding-bottom: 15px;
  border-bottom: 2px solid rgba(29, 139, 66, 0.3);
`;

const ContactItem = styled.div`
  margin-bottom: 25px;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const ContactLabel = styled.div`
  font-size: 0.9rem;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 5px;
`;

const ContactValue = styled.div`
  font-size: 1.5rem;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 5px;
  
  a {
    color: #1d8b42;
    text-decoration: none;
    transition: color 0.2s ease;
    
    &:hover {
      color: #ffffff;
      text-decoration: underline;
    }
  }
`;

const ContactPerson = styled.div`
  font-size: 1rem;
  color: #cccccc;
`;

const WorkingHours = styled.div`
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  
  h4 {
    font-size: 1.2rem;
    color: #ffffff;
    margin-bottom: 10px;
  }
  
  p {
    font-size: 1rem;
    color: #cccccc;
    margin-bottom: 5px;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
`;

const PickupItem = styled.div`
  display: flex;
  gap: 15px;
  margin-bottom: 25px;
  padding-bottom: 25px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  
  &:last-child {
    margin-bottom: 0;
    padding-bottom: 0;
    border-bottom: none;
  }
`;

const PointNumber = styled.div`
  font-size: 1.2rem;
  font-weight: 700;
  color: #1d8b42;
  flex-shrink: 0;
`;

const PointContent = styled.div`
  flex: 1;
`;

const PointHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  align-items: center;
  margin-bottom: 5px;
`;

const PointPhone = styled.a`
  font-size: 1.2rem;
  font-weight: 600;
  color: #ffffff;
  text-decoration: none;
  transition: color 0.2s ease;
  
  &:hover {
    color: #1d8b42;
    text-decoration: underline;
  }
`;

const PointName = styled.span`
  font-size: 1rem;
  color: #1d8b42;
  background: rgba(29, 139, 66, 0.1);
  padding: 3px 10px;
  border-radius: 4px;
`;

const PointLocation = styled.div`
  font-size: 1rem;
  color: #94a3b8;
  margin-bottom: 5px;
`;

const PointDescription = styled.div`
  font-size: 0.95rem;
  color: #cccccc;
  font-style: italic;
`;

const AdditionalInfo = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 30px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 8px;
  border-left: 3px solid #1d8b42;
`;

const InfoIcon = styled.div`
  font-size: 1.5rem;
  flex-shrink: 0;
`;

const InfoText = styled.div`
  font-size: 0.95rem;
  color: #cccccc;
  line-height: 1.5;
`;

const MessengerRow = styled.div`
  display: flex;
  gap: 20px;
  margin-top: 25px;
`;

const MessengerLink = styled.a`
  width: 55px;
  height: 55px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.05);
  transition: 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.08);

  &:hover {
    transform: translateY(-5px);
    border-color: rgba(29, 139, 66, 0.4);
  }
`;

const MessengerIcon = styled.img`
  width: 26px;
  height: 26px;
`;

export default ContactSection;