import styled from "styled-components";
import {Section, SectionTitle} from "./blocks/ContactsBlock.tsx";
import {centerContent, font} from "../GlobalStyles.ts";
import logo from '../assets/images/logo.png';
import max from '../assets/images/max.svg';
import vk from '../assets/images/vk.svg';
import rutube from '../assets/images/rutube_icon.png';
import charter from '../assets/docs/charter.pdf';
import state_reg from '../assets/docs/state_registration.pdf';
import tax_reg from '../assets/docs/tax_registration.pdf';
import offer from '../assets/docs/offer.pdf';
import personal_data from '../assets/docs/personal_data.pdf';
// import donation_individual from '../assets/docs/donation_individual.pdf';
// import donation_legal from '../assets/docs/donation_legal_entity.pdf';
import {rutubeRedirect, maxRedirect, vkRedirect} from "../services/commonHandlers.ts";

const MOBILE = '@media (max-width: 768px)';

const FooterContainer = styled.footer`
    width: 100%;
    background-color: rgba(0, 177, 197, 0.2);
    padding: 40px 0;

    ${MOBILE} {
        padding: 28px 0;
    }
`;

const FooterContent = styled.div`
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    gap: 50px;
    position: relative;
    height: 100%;
    box-sizing: border-box;

    ${MOBILE} {
        flex-direction: column;
        gap: 28px;
    }
`;

// вместо Section с inline-шириной
const Column = styled(Section)<{ $w?: string }>`
    width: ${({$w}) => $w ?? 'auto'};
    min-width: 0;

    ${MOBILE} {
        width: 100%;
    }
`;

const SiteMapLinks = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;

    ${MOBILE} {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px 16px;
    }
`;

const PolicyText = styled.p`
    ${font(14, null, 'Raleway')};
    margin: 8px 0;
    width: 40%;
    position: absolute;
    bottom: 0;

    ${MOBILE} {
        position: static;
        width: 100%;
        margin: 0;
        text-align: left;
    }
`;

const FooterLogo = styled.img`
    position: sticky;
    top: 0;
    left: 0;
    width: 100%;

    ${MOBILE} {
        position: static;
        width: 140px;
    }
`;

const FooterInfo = styled.p`
    ${font(14, null, 'Raleway')};
    cursor: pointer;
    overflow-wrap: break-word;
    text-align: left;

    transition: color 0.3s;
    &:hover {
        color: #0066cc;
    }
`;

const FooterLink = styled.p`
    ${font(14, null, 'Raleway')};
    cursor: pointer;
    overflow-wrap: break-word;
    text-align: left;
    transition: all 0.15s ease;

    &:hover {
        color: cornflowerblue;
    }
`;

const LinksTextContainer = styled.div`
    ${centerContent()};
    align-items: start;
    flex-direction: column;
    gap: 12px;
    width: min-content;
    min-width: 0;

    ${MOBILE} {
        width: auto;
        flex: 1;
    }
`;

const SocialIcon = styled.img`
    width: 15px;
    height: 15px;

    object-fit: contain;

    cursor: pointer;

    transition: transform 0.2s ease;

    &:hover {
        transform: scale(1.1);
    }
`;

const LinksContainer = styled.div`
    display: flex;
    gap: 15px;
    align-items: start;
`;

const LinksLogosContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: min-content;
    align-items: center;
    gap: 15px;
    margin-top: 4px;
`;

const DocLink = styled.a`
    display: block;
    width: auto;        /* перебиваем max-content из index.css */
    max-width: 100%;
    min-width: 0;
`;

export function Footer() {
    return (
        <FooterContainer>
            <FooterContent>
                <Column $w='15%'>
                    <FooterLogo src={logo} alt={'фото'}/>
                    <PolicyText>Политика конфиденциальности. Все права защищены. При использовании материалов ссылка на сайт обязательна.
                        © АНО «Жить дальше» 2025</PolicyText>
                </Column>

                <Column $w='10%'>
                    <SectionTitle>Карта сайта</SectionTitle>
                    <SiteMapLinks>
                        <FooterInfo onClick={() => window.location.href = '/'}>Главная</FooterInfo>
                        <FooterInfo onClick={() => window.location.href = '/team'}>Команда</FooterInfo>
                        <FooterInfo onClick={() => window.location.href = '/contacts'}>Контакты</FooterInfo>
                        <FooterInfo onClick={() => window.location.href = '/events'}>События</FooterInfo>
                        <FooterInfo onClick={() => window.location.href = '/consultation'}>Консультации</FooterInfo>
                        <FooterInfo onClick={() => window.location.href = '/volunteer'}>Волонтёрство</FooterInfo>
                        <FooterInfo onClick={() => window.location.href = '/support-group'}>Группы поддержки</FooterInfo>
                        <FooterInfo onClick={() => window.location.href = '/donation'}>Пожертвование</FooterInfo>
                        <FooterInfo onClick={() => window.location.href = '/articles'}>Статьи</FooterInfo>
                    </SiteMapLinks>
                </Column>

                <Column $w='20%'>
                    <SectionTitle>Связаться с нами</SectionTitle>
                    <FooterInfo>+7-908-939-78-01</FooterInfo>
                    <FooterInfo>jit-dalshe74@yandex.ru</FooterInfo>
                    <FooterInfo style={{width: '100%'}}>Челябинск, ул. Бейвеля, 22, офисный центр «Сорока», оф.1</FooterInfo>

                    <SectionTitle style={{marginTop: '15px'}}>Социальные сети</SectionTitle>
                    <LinksContainer>
                        <LinksLogosContainer>
                            <SocialIcon src={max} alt={'Max'} onClick={maxRedirect}/>
                            <SocialIcon src={vk} alt={'VK'} onClick={vkRedirect}/>
                            <SocialIcon src={rutube} alt={'Rutube'} onClick={rutubeRedirect}/>
                        </LinksLogosContainer>
                        <LinksTextContainer>
                            <FooterLink onClick={maxRedirect}>max.ru/channel_ANO_Jit_dalshe74</FooterLink>
                            <FooterLink onClick={vkRedirect}>vk.com/zhitdalshe74</FooterLink>
                            <FooterLink onClick={rutubeRedirect}>rutube.ru/channel/58973110</FooterLink>
                        </LinksTextContainer>
                    </LinksContainer>
                </Column>

                <Column>
                    <SectionTitle>Документы</SectionTitle>
                    <DocLink href={charter} target="_blank" rel="noopener noreferrer">
                        <FooterInfo>Устав «Жить дальше»</FooterInfo>
                    </DocLink>
                    <DocLink href={state_reg} target="_blank" rel="noopener noreferrer">
                        <FooterInfo>Свидетельство о государственной регистрации</FooterInfo>
                    </DocLink>
                    <DocLink href={tax_reg} target="_blank" rel="noopener noreferrer">
                        <FooterInfo>Свидетельство о постановке на учёт в налоговом органе</FooterInfo>
                    </DocLink>
                    <DocLink href={offer} target="_blank" rel="noopener noreferrer">
                        <FooterInfo>Договор оферты АНО «Жить дальше» 2025</FooterInfo>
                    </DocLink>
                    <DocLink href={personal_data} target="_blank" rel="noopener noreferrer">
                        <FooterInfo>Политика обработки персональных данных АНО «Жить дальше»</FooterInfo>
                    </DocLink>
                    {/* <DocLink href={donation_individual} target="_blank" rel="noopener noreferrer">
                        <FooterInfo>Договор пожертвования для физических лиц</FooterInfo>
                    </DocLink>
                    <DocLink href={donation_legal} target="_blank" rel="noopener noreferrer">
                        <FooterInfo>Договор пожертвования для юридических лиц</FooterInfo>
                    </DocLink> */}
                    <SectionTitle style={{marginTop: '15px'}}>Реквизиты</SectionTitle>
                    <FooterInfo>ИНН: 7448228314</FooterInfo>
                    <FooterInfo>КПП: 744801001</FooterInfo>
                    <FooterInfo>ОГРН: 1207400038053</FooterInfo>
                    <FooterInfo>Номер расчетного счета: 40703810972000000140</FooterInfo>
                    <FooterInfo>Корреспондентский счет банка: 30101810700000000602</FooterInfo>
                    <FooterInfo>БИК: 047501602</FooterInfo>
                    <FooterInfo>Местонахождение учреждения банка: гор. Челябинск</FooterInfo>
                </Column>
            </FooterContent>
        </FooterContainer>
    )
}