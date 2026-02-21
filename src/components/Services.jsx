// src/components/sections/PricingSection.jsx
import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";

const PricingSection = () => {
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
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut"
      }
    }
  };

  // Упрощенная анимация карточки
  const priceCardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    hover: {
      y: -6, // Меньше подъема
      boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
      borderColor: "rgba(29, 139, 66, 0.4)",
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const numberVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const featureItemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4
      }
    }
  };

  const badgeVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  // Функция для скролла к контактам
  const scrollToContacts = () => {
    const element = document.getElementById('contact-section');
    if (element) {
      window.scrollTo({
        top: element.offsetTop,
        behavior: 'smooth'
      });
    }
  };

  const tarifs = [
    {
      size: "До 1 ТБ",
      price: ">16 000 ₽",
      description: "Идеально для личных архивов, фотографий, документов",
      features: [
        "Срок: 1-14 дней",
        "Гарантия результата",
        "Конфиденциальность"
      ],
      popular: false
    },
    {
      size: "До 2 ТБ",
      price: ">18 000 ₽",
      description: "Для рабочих проектов, видеоматериалов, баз данных",
      features: [
        "Срок: 1-14 дней",
        "Приоритет в очереди",
        "Полный отчет"
      ],
      popular: true
    },
    {
      size: "От 2 ТБ",
      price: ">20 000 ₽",
      description: "Серверные диски, RAID массивы, корпоративные данные",
      features: [
        "1-14 дней",
        "Консультация инженера",
        "Подробная аналитика"
      ],
      popular: false
    }
  ];

  return (
    <Section>
      <Container>
        {/* Заголовок секции */}
        <SectionHeader
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionNumber variants={itemVariants}>
            03
          </SectionNumber>
          <SectionTitle variants={itemVariants}>Наши тарифы</SectionTitle>
        </SectionHeader>

        {/* Основной текст */}
        <IntroText
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p>
            <strong>Важно:</strong> цена, как гранит, не меняется в процессе работы. 
            Если чудо не произойдет, и данные не удастся спасти, диск вернется к вам без каких-либо оплат.
          </p>
        </IntroText>

        {/* Карточки тарифов */}
        <TarifsGrid
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {tarifs.map((tarif, index) => (
            <PriceCard
              key={index}
              variants={priceCardVariants}
              whileHover="hover"
              popular={tarif.popular}
            >
              {tarif.popular && (
                <PopularBadge variants={badgeVariants}>
                  ПОПУЛЯРНЫЙ
                </PopularBadge>
              )}
              
              <SizeBadge>
                <motion.span 
                  variants={numberVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {tarif.size}
                </motion.span>
              </SizeBadge>
              
              <PriceWrapper>
                <Price>
                  {tarif.price.split(' ').map((part, i) => (
                    <motion.span 
                      key={i}
                      variants={numberVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                    >
                      {part}
                    </motion.span>
                  ))}
                </Price>
                <Period>за полное восстановление</Period>
              </PriceWrapper>
              
              <Description>{tarif.description}</Description>
              
              <FeaturesList>
                {tarif.features.map((feature, idx) => (
                  <FeatureItem 
                    key={idx}
                    variants={featureItemVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08 }}
                  >
                    <CheckIcon>
                      <motion.svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        initial={{ pathLength: 0 }}
                        whileInView={{ 
                          pathLength: 1
                        }}
                        viewport={{ once: true }}
                        transition={{ 
                          duration: 0.6,
                          delay: idx * 0.1 
                        }}
                      >
                        <path
                          d="M5 10L8 13L15 7"
                          stroke="#1d8b42"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </motion.svg>
                    </CheckIcon>
                    <span>{feature}</span>
                  </FeatureItem>
                ))}
              </FeaturesList>
              
              {/* Кнопка с функцией скролла к контактам */}
              <OrderButton 
                whileHover={{ 
                  backgroundColor: "rgba(29, 139, 66, 0.15)"
                }} 
                whileTap={{ scale: 0.98 }}
                onClick={scrollToContacts} 
              >
                Заказать восстановление
              </OrderButton>
            </PriceCard>
          ))}
        </TarifsGrid>

        {/* Дополнительная информация */}
        <AdditionalInfo
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <InfoCard>
            <InfoIcon></InfoIcon> {/* ← Добавил иконку */}
            <InfoContent>
              <h3>Цена фиксирована</h3>
              <p>
                Никаких дополнительных платежей. То, что видите — то и платите. 
                Даже если работа оказалась сложнее, чем предполагалось.
              </p>
            </InfoContent>
          </InfoCard>
          
          <InfoCard>
            <InfoIcon></InfoIcon> {/* ← Добавил иконку */}
            <InfoContent>
              <h3>Оплата по результату</h3>
              <p>
                Если данные восстановить не удалось — вы ничего не платите. 
                Диск возвращается вам бесплатно с полным отчетом о причинах.
              </p>
            </InfoContent>
          </InfoCard>
        </AdditionalInfo>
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
  position: relative;
  z-index: 1;
`;

const SectionHeader = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 40px;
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

const IntroText = styled(motion.div)`
  max-width: 800px;
  margin-bottom: 80px;
  
  p {
    font-size: 1.2rem;
    line-height: 1.7;
    color: #cccccc;
    
    strong {
      color: #1d8b42;
      font-weight: 600;
    }
  }
`;

const TarifsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 30px;
  margin-bottom: 80px;
`;

const PriceCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.03);
  border-radius: 16px;
  padding: 40px 30px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  position: relative;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: all 0.3s ease;
  
  ${props => props.popular && `
    border-color: rgba(29, 139, 66, 0.3);
    background: rgba(29, 139, 66, 0.03);
  `}
`;

const PopularBadge = styled(motion.div)`
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(45deg, #1d8b42, #146b32);
  color: white;
  padding: 6px 20px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 1px;
  white-space: nowrap;
`;

const SizeBadge = styled.div`
  background: rgba(29, 139, 66, 0.1);
  border: 1px solid rgba(29, 139, 66, 0.3);
  border-radius: 8px;
  padding: 12px 20px;
  margin-bottom: 25px;
  text-align: center;
  
  span {
    font-size: 1.4rem;
    font-weight: 700;
    color: #1d8b42;
    display: block;
  }
`;

const PriceWrapper = styled.div`
  margin-bottom: 20px;
  text-align: center;
`;

const Price = styled.div`
  font-size: 3.5rem;
  font-weight: 800;
  color: #ffffff;
  line-height: 1;
  margin-bottom: 10px;
  
  span {
    display: inline-block;
  }
  
  @media (max-width: 768px) {
    font-size: 2.8rem;
  }
`;

const Period = styled.div`
  font-size: 14px;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const Description = styled.p`
  color: #aaaaaa;
  font-size: 1rem;
  line-height: 1.6;
  margin-bottom: 30px;
  text-align: center;
  flex-grow: 1;
`;

const FeaturesList = styled.ul`
  list-style: none;
  margin-bottom: 30px;
`;

const FeatureItem = styled(motion.li)`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 15px;
  color: #cccccc;
  font-size: 0.95rem;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const CheckIcon = styled.div`
  flex-shrink: 0;
  width: 20px;
  height: 20px;
`;

const OrderButton = styled(motion.button)`
  width: 100%;
  padding: 16px;
  background: rgba(29, 139, 66, 0.1);
  color: #1d8b42;
  border: 1px solid rgba(29, 139, 66, 0.3);
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: auto;
  
  &:hover {
    background: rgba(29, 139, 66, 0.15);
  }
`;

const AdditionalInfo = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  max-width: 800px;
  margin: 0 auto;
`;

const InfoCard = styled.div`
  display: flex;
  gap: 20px;
  padding: 25px;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.05);
`;

const InfoIcon = styled.div`
  font-size: 2.5rem;
  flex-shrink: 0;
`;

const InfoContent = styled.div`
  h3 {
    font-size: 1.3rem;
    font-weight: 600;
    margin-bottom: 10px;
    color: white;
  }
  
  p {
    font-size: 1rem;
    color: #aaaaaa;
    line-height: 1.6;
  }
`;

export default PricingSection;