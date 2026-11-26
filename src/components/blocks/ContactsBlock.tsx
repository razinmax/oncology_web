import styled from 'styled-components';
import {font} from "../../GlobalStyles.ts";
import {MainSection} from "../../pages/mainPage.tsx";
import YandexMap from "./yMap.tsx";

export const ContactsSection = styled.div`
    display: flex;
    justify-content: left;
    align-items: start;
    gap: 40px;

    @media (max-width: 768px) {
        flex-direction: column;
        gap: 24px;
    }
`;

const Title = styled.h2`
    ${font(52, null, 'Golos')};
`;

export const Section = styled.div`
    margin-bottom: 15px;
    display: flex;
    flex-direction: column;
    gap: 10px;
`;

export const SectionTitle = styled.h3`
    ${font(20, null, 'Golos')};
`;

export const ContactInfo = styled.p`
    ${font(20, null, 'Raleway')};
    margin: 8px 0;
`;

const CityLabel = styled.p`
    ${font(14, null, 'Golos')};
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #9E9E9E;
    margin: 12px 0 0;
`;

export const ContactsBlock = () => {
    return (
        <MainSection id={'contacts'} style={{gap: '25px', maxWidth: '1100px', margin: '0 auto', width: '100%'}}>
            <Title>Контакты</Title>

            <YandexMap
                zoom={9}
                points={[
                    { caption: 'Головной офис', coords: [55.195308, 61.281452] },
                    { caption: 'Кабинет доверия', coords: [55.134795, 61.369819] },
                    { caption: 'Миасс, ул. Ильмен-Тау, 3', coords: [55.150077, 60.160696] },
                ]}
            />

            <ContactsSection>
                <Section style={{width: '45%', minWidth: 0}}>
                    <SectionTitle>Адреса</SectionTitle>

                    <CityLabel>Г. Челябинск</CityLabel>
                    <ContactInfo>
                        454100, Челябинская обл., г. Челябинск, ул. Бейвеля, д. 22, офис 1
                    </ContactInfo>
                    <ContactInfo>
                        г. Челябинск, ул. Блюхера, д. 42Б, кабинет № 1.32/3
                    </ContactInfo>

                    <CityLabel>Г. Миасс, Челябинская область</CityLabel>
                    <ContactInfo>г. Миасс, ул. Ильмен-Тау, д. 3, кабинет 11</ContactInfo>
                </Section>

                <Section>
                    <SectionTitle>Номера телефонов</SectionTitle>
                    <ContactInfo>+7 908 939 78 01</ContactInfo>
                </Section>

                <Section>
                    <SectionTitle>Дополнительные способы связи</SectionTitle>
                    <ContactInfo>jit-dalshe74@yandex.ru</ContactInfo>
                </Section>
            </ContactsSection>
        </MainSection>
    );
};