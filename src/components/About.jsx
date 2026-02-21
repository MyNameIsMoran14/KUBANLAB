import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
// Импортируем картинку диска
import diskImage from "../assets/disk.png";

const AboutSection = () => {
  // Анимации
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  // АНИМАЦИЯ КАЧАНИЯ ДИСКА
  const diskFloatAnimation = {
    float: {
      y: [0, -15, 0, -10, 0],
      rotate: [0, 0.5, 0, -0.5, 0],
      transition: {
        duration: 7,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut"
      }
    },
    
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    },
    hover: {
      y: -5,
      borderColor: "rgba(29, 139, 66, 0.5)",
      backgroundColor: "rgba(29, 139, 66, 0.05)",
      transition: {
        duration: 0.2
      }
    }
  };

  return (
    // ДОБАВИЛ id="about-section" ДЛЯ СКРОЛЛА
    <Section id="about-section">
      <Container>
        {/* Заголовок секции */}
        <SectionHeader
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <SectionNumber variants={itemVariants}>02</SectionNumber>
          <SectionTitle variants={itemVariants}>О нас</SectionTitle>
        </SectionHeader>

        <ContentWrapper>
          {/* Левая колонка - текст */}
          <TextColumn>
            <MainTitle
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              Ваш жесткий диск замолчал?
            </MainTitle>
            
            <Description
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <p>
                Ценные воспоминания, важные документы, плоды многолетней работы оказались под угрозой? 
                Не отчаивайтесь! Мы предлагаем услуги по воскрешению данных с HDD любых типов (IDE, SATA, USB) 
                и объемов, даже если их постигли аппаратные недуги. Наша ценовая политика кристально чиста: 
                стоимость зависит только от объема диска и срочности, никаких скрытых платежей и неприятных сюрпризов.
              </p>
            </Description>

            {/* Карточки преимуществ */}
            <BenefitsGrid
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <BenefitCard 
                variants={cardVariants}
                whileHover="hover"
              >
                <BenefitIcon></BenefitIcon>
                <BenefitContent>
                  <h3>Оплата по факту</h3>
                  <p>Вы платите только за результат, когда ваши данные снова у вас в руках.</p>
                </BenefitContent>
              </BenefitCard>

              <BenefitCard 
                variants={cardVariants}
                whileHover="hover"
              >
                <BenefitIcon></BenefitIcon>
                <BenefitContent>
                  <h3>Всё включено</h3>
                  <p>В стоимость входят все необходимые комплектующие и материалы.</p>
                </BenefitContent>
              </BenefitCard>

              <BenefitCard 
                variants={cardVariants}
                whileHover="hover"
              >
                <BenefitIcon></BenefitIcon>
                <BenefitContent>
                  <h3>География не помеха</h3>
                  <p>Мы работаем с клиентами по всей стране.</p>
                </BenefitContent>
              </BenefitCard>

              <BenefitCard 
                variants={cardVariants}
                whileHover="hover"
              >
                <BenefitIcon></BenefitIcon>
                <BenefitContent>
                  <h3>Любые повреждения</h3>
                  <p>Стук, шум, механические повреждения? Нам не важны симптомы, важен результат.</p>
                </BenefitContent>
              </BenefitCard>
            </BenefitsGrid>
          </TextColumn>

          {/* Правая колонка - картинка */}
          <ImageColumn>
            {/* Диск с анимацией качания */}
            <DiskWrapper
              variants={diskFloatAnimation}
              animate="float"
              whileHover="hover"
            >
              <DiskImage 
                src={diskImage} 
                alt="Жесткий диск для восстановления данных" 
              />
              
              {/* Небольшое свечение для объема */}
              <DiskGlow />
            </DiskWrapper>

            {/* Особый случай - теперь без движения при наведении */}
            <SpecialCase
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <SpecialIcon></SpecialIcon>
              <SpecialContent>
                <h3>Особые случаи</h3>
                <p>
                  Для старых дисков или подвергшихся самостоятельному "ВСКРЫТИЮ", 
                  стоимость оговаривается отдельно.
                </p>
              </SpecialContent>
            </SpecialCase>
          </ImageColumn>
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
  color: #1d8b42;
  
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
  gap: 80px;
  align-items: start;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
    gap: 50px;
  }
`;

const TextColumn = styled.div``;

const MainTitle = styled(motion.h1)`
  font-size: 2.8rem;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 30px;
  color: white;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Description = styled(motion.div)`
  margin-bottom: 40px;

  p {
    font-size: 1.1rem;
    line-height: 1.7;
    color: #cccccc;
    margin-bottom: 20px;

    &:last-child {
      margin-bottom: 0;
    }
  }
`;

const BenefitsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 25px;
  margin-top: 40px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const BenefitCard = styled(motion.div)`
  display: flex;
  gap: 15px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  cursor: pointer;
`;

const BenefitIcon = styled.span`
  font-size: 1.8rem;
  flex-shrink: 0;
`;

const BenefitContent = styled.div`
  h3 {
    font-size: 1.2rem;
    font-weight: 600;
    margin-bottom: 8px;
    color: white;
  }

  p {
    font-size: 0.95rem;
    color: #aaaaaa;
    line-height: 1.5;
  }
`;

const ImageColumn = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 40px;
`;

// Контейнер для диска с анимацией
const DiskWrapper = styled(motion.div)`
  position: relative;
  width: 100%;
  max-width: 500px;
  margin: 0 auto;
  transform-origin: top center;
  cursor: pointer;
`;

const DiskImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
  filter: drop-shadow(0 10px 25px rgba(0, 0, 0, 0.7));
  
  @media (max-width: 768px) {
    max-width: 300px;
  }
`;

const DiskGlow = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(
    circle at center,
    rgba(29, 139, 66, 0.15) 0%,
    transparent 70%
  );
  pointer-events: none;
  z-index: -1;
`;

const SpecialCase = styled(motion.div)`
  display: flex;
  gap: 15px;
  padding: 25px;
  background: rgba(29, 139, 66, 0.1);
  border-radius: 8px;
  border: 1px solid rgba(29, 139, 66, 0.3);
  margin-top: 60px;
  width: 100%;
  max-width: 500px;
  
  @media (max-width: 768px) {
    max-width: 300px;
    margin-top: 40px;
  }
`;

const SpecialIcon = styled.span`
  font-size: 1.8rem;
  flex-shrink: 0;
`;

const SpecialContent = styled.div`
  h3 {
    font-size: 1.2rem;
    font-weight: 600;
    margin-bottom: 8px;
    color: #1d8b42;
  }

  p {
    font-size: 1rem;
    color: rgba(29, 139, 66, 0.9);
    line-height: 1.5;
  }
`;



export default AboutSection;