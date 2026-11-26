import styled from 'styled-components';
import { font } from '../../GlobalStyles.ts';
import YandexMap from './yMap.tsx';

// ── Layout ───────────────────────────────────────────────────────────────────

const PageStack = styled.div`
    display: flex;
    flex-direction: column;
    gap: 56px;
    width: 100%;
`;

const CitySection = styled.section`
    display: flex;
    flex-direction: column;
    gap: 28px;
`;

const CityTitle = styled.h2`
    ${font(32, 40, 'Golos')};
    margin: 0;
`;

const GeneralContacts = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 32px 64px;
`;

const OfficesGrid = styled.div`
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 32px;
    width: 100%;

    @media (max-width: 768px) {
        grid-template-columns: 1fr;
    }
`;

// ── Office card ───────────────────────────────────────────────────────────────

const OfficeCard = styled.div`
    display: flex;
    flex-direction: column;
    gap: 20px;
`;

const CardTitle = styled.h3`
    ${font(28, 36, 'Golos')};
    margin: 0;
`;

const Section = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`;

const SectionTitle = styled.p`
    ${font(14, null, 'Golos')};
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #9E9E9E;
    margin: 0;
`;

const ContactLink = styled.a`
    ${font(18, 28, 'Raleway')};
    color: inherit;
    text-decoration: none;

    &:hover {
        text-decoration: underline;
    }
`;

const ContactText = styled.p`
    ${font(18, 28, 'Raleway')};
    margin: 0;
`;

// ── Map wrapper ───────────────────────────────────────────────────────────────

const MapWrapper = styled.div`
    border-radius: 16px;
    overflow: hidden;
`;

// ── Component ─────────────────────────────────────────────────────────────────

export const ContactsPageBlock = () => {
    return (
        <PageStack>
            {/* ── Общие контакты ── */}
            <GeneralContacts>
                <Section>
                    <SectionTitle>Телефон</SectionTitle>
                    <ContactLink href="tel:+79089397801">+7 908 939 78 01</ContactLink>
                </Section>

                <Section>
                    <SectionTitle>Электронная почта</SectionTitle>
                    <ContactLink href="mailto:jit-dalshe74@yandex.ru">
                        jit-dalshe74@yandex.ru
                    </ContactLink>
                </Section>
            </GeneralContacts>

            {/* ── Челябинск ── */}
            <CitySection>
                <CityTitle>Г. Челябинск</CityTitle>

                <OfficesGrid>
                    <OfficeCard>
                        <CardTitle>Головной офис</CardTitle>

                        <Section>
                            <SectionTitle>Адрес</SectionTitle>
                            <ContactLink
                                href="https://yandex.com/maps/-/CPHAjQZa"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Челябинск, ул. Бейвеля, 22,
                                <br />
                                офисный центр «Сорока», оф.1
                            </ContactLink>
                        </Section>
                    </OfficeCard>

                    <OfficeCard>
                        <CardTitle>Кабинет доверия</CardTitle>

                        <Section>
                            <SectionTitle>Адрес</SectionTitle>
                            <ContactLink
                                href="https://yandex.ru/maps/-/CPHAjD6h"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Челябинск, ул. Блюхера, 42Б,
                                <br />
                                кабинет № 1.32/3
                                <br />
                                ГАУЗ «Челябинский областной клинический центр
                                <br />
                                онкологии и ядерной медицины»
                            </ContactLink>
                        </Section>
                    </OfficeCard>
                </OfficesGrid>

                <MapWrapper>
                    <YandexMap
                        points={[
                            { caption: 'Головной офис', coords: [55.195308, 61.281452] },
                            { caption: 'Кабинет доверия', coords: [55.134795, 61.369819] },
                        ]}
                    />
                </MapWrapper>
            </CitySection>

            {/* ── Миасс ── */}
            <CitySection>
                <CityTitle>Г. Миасс, Челябинская область</CityTitle>

                <OfficeCard>
                    <Section>
                        <SectionTitle>Адрес</SectionTitle>
                        <ContactText>г. Миасс, ул. Ильмен-Тау, д. 3, кабинет 11</ContactText>
                    </Section>
                </OfficeCard>

                <MapWrapper>
                    <YandexMap
                        points={[
                            { caption: 'ул. Ильмен-Тау, д. 3, каб. 11', coords: [55.150077, 60.160696] },
                        ]}
                    />
                </MapWrapper>
            </CitySection>
        </PageStack>
    );
};
