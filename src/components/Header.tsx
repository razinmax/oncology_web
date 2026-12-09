import styled from 'styled-components';
import logo from '../assets/images/logo.png';
import vkIcon from '../assets/images/vk.svg';
import maxIcon from '../assets/images/max.svg';
import rutubeIcon from '../assets/images/rutube_icon.png';
import {maxRedirect, rutubeRedirect, vkRedirect} from "../services/commonHandlers.ts";

import {Dropdown} from './common/Dropdown';
import { useNavigate } from 'react-router-dom';
import {Fragment, useEffect, useState} from 'react';
import {FiMenu, FiX} from 'react-icons/fi';

const MOBILE = '@media (max-width: 1100px)';

const HeaderWrapper = styled.header`
    position: sticky;
    top: 0;
    z-index: 999;

    background-color: #FEFCF6;

    display: flex;
    justify-content: center;

    padding: 15px 20px;

    ${MOBILE} {
        padding: 10px;
    }
`;

const HeaderContainer = styled.div`
    width: 100%;
    max-width: 1400px;

    display: flex;
    align-items: center;
    justify-content: center;   /* было space-between */

    padding: 0 10px;
    gap: 18px;                 /* было 20px */
    ${MOBILE} {
        display: none;
    }
`;

const Nav = styled.nav`
    display: flex;
    align-items: center;
    gap: 20px;
`;

const NavLink = styled.button`
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;

    text-decoration: none;
    color: #00373E;

    font-size: 18px;
    font-family: 'Open Sans', sans-serif;

    transition: 0.2s;

    &:hover {
        color: #47AEBC;
    }
`;

const NavButton = styled.button`
    text-decoration: none;
    background: none;
    border: none;
    padding: 0;

    color: #00373E;

    font-size: 18px;
    font-family: 'Open Sans', sans-serif;

    cursor: pointer;
    transition: 0.2s;

    &:hover {
        color: #47AEBC;
    }
`;

const Logo = styled.img`
    width: 170px;
    height: auto;

    cursor: pointer;
`;

const RightSection = styled.div`
    display: flex;
    align-items: center;
    gap: 15px;
`;

const Phone = styled.div`
    color: #00373E;

    font-size: 18px;
    font-family: 'Open Sans', sans-serif;

    white-space: nowrap;
`;

const Socials = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
`;

const SocialIcon = styled.img`
    width: 35px;
    height: 35px;

    cursor: pointer;

    transition: 0.2s;

    &:hover {
        transform: scale(1.1);
    }
`;

const ButtonWrapper = styled.div`
    display: flex;
    gap: 10px;
`;

const MobileHeader = styled.div`
    display: none;
    width: 100%;
    flex-direction: column;
    gap: 10px;

    ${MOBILE} {
        display: flex;
    }
`;

const MobileRow = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 9px;
`;

const MenuButton = styled.button`
    display: flex;
    align-items: center;
    gap: 10px;

    background: none;
    border: none;
    padding: 13px 0;
    border-radius: 15px;

    color: #00373E;
    font-size: 18px;
    font-family: 'Open Sans', sans-serif;
    line-height: 25px;
    letter-spacing: 0.5px;
    cursor: pointer;
`;

const MobileLogo = styled.img`
    width: 108px;
    height: auto;
    cursor: pointer;
`;

const MobileCtaRow = styled.div`
    display: flex;
    gap: 10px;
    padding: 0 3px;
`;

const MobileCta = styled.button<{ $bg: string; $grow?: boolean }>`
    flex: ${({$grow}) => ($grow ? '1' : 'none')};
    height: 42px;
    padding: 0 16px;

    background: ${({$bg}) => $bg};
    color: white;
    border: none;
    border-radius: 15px;
    box-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);

    font-size: 18px;
    font-family: 'Open Sans', sans-serif;
    letter-spacing: 0.5px;
    cursor: pointer;
`;

const Overlay = styled.div`
    position: fixed;
    inset: 0;
    z-index: 1000;

    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    box-sizing: border-box;

    background: rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(2px);
`;

const Drawer = styled.nav`
    position: relative;   /* добавить */
    width: 100%;
    max-width: 343px;
    max-height: 100%;
    overflow-y: auto;
    box-sizing: border-box;

    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 9px;
    padding: 30px 24px;

    background: #FEFCF6;
    box-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
    border-radius: 20px;
`;

const DrawerItem = styled.button`
    background: none;
    border: none;
    padding: 0;

    color: #00373E;
    font-size: 18px;
    font-family: 'Open Sans', sans-serif;
    line-height: 25px;
    letter-spacing: 0.5px;
    cursor: pointer;

    &:hover {
        color: #47AEBC;
    }
`;

const DrawerGroupTitle = styled.p`
    margin-top: 9px;

    color: #47AEBC;
    font-size: 14px;
    font-family: 'Open Sans', sans-serif;
    text-transform: uppercase;
    letter-spacing: 0.08em;
`;

const CloseButton = styled.button`
    position: absolute;
    top: 12px;
    right: 12px;

    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    padding: 0;

    background: none;
    border: none;
    border-radius: 50%;

    color: #00373E;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
        background: rgba(0, 55, 62, 0.08);
    }
`;

export const Header = () => {

    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    // блокируем прокрутку страницы, пока меню открыто
    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    const go = (path: string) => {
        setIsOpen(false);
        navigate(path);
    };

    const menu: { title?: string; items: { label: string; path: string }[] }[] = [
        {
            items: [
                {label: 'Главная', path: '/'},
                {label: 'Команда', path: '/team'},
                {label: 'Отчёты', path: '#reports'},
                {label: 'События', path: '/events'},
                {label: 'Контакты', path: '/contacts'},
            ],
        },
        {
            title: 'Нужна помощь',
            items: [
                {label: 'Консультации', path: '/consultation'},
                {label: 'Группы поддержки', path: '/support-group'},
                {label: 'Статьи', path: '/articles'},
            ],
        },
        {
            title: 'Хочу помочь',
            items: [
                {label: 'Пожертвование', path: '/donation'},
                {label: 'Волонтёрство', path: '/volunteer'},
            ],
        },
    ];

    return (
        <HeaderWrapper>

            <HeaderContainer>

                <Nav>
                    <Dropdown
                        title="О нас"
                        menuBg="#FEFCF6"
                        items={[
                            {label: 'Команда', href: '/team'},
                            {label: 'Отчёты', href: '#reports'},
                        ]}
                    />

                    <NavLink onClick={() => navigate('/events')}>
                        События
                    </NavLink>

                    <NavButton onClick={() => navigate('/contacts')}>
                        Контакты
                    </NavButton>
                </Nav>

                <Logo
                    src={logo}
                    alt="Логотип"
                    onClick={() => navigate('/')}
                />

                <RightSection>

                    <ButtonWrapper>

                        <Dropdown
                            title="Нужна помощь"
                            bg="#47AEBC"
                            color="white"
                            menuBg="#47AEBC"
                            menuTextColor="white"
                            items={[
                                {label: 'Консультации', onClick: () => navigate('/consultation')},
                                {label: 'Группы поддержки', onClick: () => navigate('/support-group')},
                                {label: 'Статьи', onClick: () => navigate('/articles')},
                            ]}
                        />

                        <Dropdown
                            title="Хочу помочь"
                            bg="#6F5BA6"
                            color="white"
                            menuBg="#6F5BA6"
                            menuTextColor="white"
                            items={[
                                {label: 'Пожертвование', onClick: () => navigate('/donation')},
                                {label: 'Волонтёрство', onClick: () => navigate('/volunteer')},
                            ]}
                        />

                    </ButtonWrapper>

                    <Phone>
                        +7 (908) 939-78-01
                    </Phone>

                    <Socials>
                            <SocialIcon src={vkIcon} alt="VK" onClick={vkRedirect}/>
                            <SocialIcon src={maxIcon} alt="Max" onClick={maxRedirect}/>
                            <SocialIcon src={rutubeIcon} alt="Rutube" onClick={rutubeRedirect}/>
                    </Socials>

                </RightSection>

            </HeaderContainer>

            <MobileHeader>
                <MobileRow>
                    <MenuButton onClick={() => setIsOpen(true)}>
                        <FiMenu size={22}/> Меню
                    </MenuButton>
                    <MobileLogo src={logo} alt="Логотип" onClick={() => go('/')}/>
                </MobileRow>

                <MobileCtaRow>
                    <MobileCta $bg="#47AEBC" $grow onClick={() => go('/consultation')}>
                        Мне нужна помощь
                    </MobileCta>
                    <MobileCta $bg="#6F5BA6" onClick={() => go('/donation')}>
                        Помочь
                    </MobileCta>
                </MobileCtaRow>
            </MobileHeader>

            {isOpen && (
                <Overlay onClick={() => setIsOpen(false)}>
                    <Drawer onClick={(e) => e.stopPropagation()}>
                        <CloseButton aria-label="Закрыть меню" onClick={() => setIsOpen(false)}>
                            <FiX size={24}/>
                        </CloseButton>

                        {menu.map((group, i) => (
                            <Fragment key={i}>
                                {group.title && <DrawerGroupTitle>{group.title}</DrawerGroupTitle>}
                                {group.items.map((item) => (
                                    <DrawerItem key={item.path} onClick={() => go(item.path)}>
                                        {item.label}
                                    </DrawerItem>
                                ))}
                            </Fragment>
                        ))}
                    </Drawer>
                </Overlay>
            )}
        </HeaderWrapper>
    );
};