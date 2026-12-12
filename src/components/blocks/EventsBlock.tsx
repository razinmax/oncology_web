import styled from 'styled-components'
import {font} from "../../GlobalStyles.ts";
import {useEffect, useState} from "react";
import {GetEvents} from "../../services/api.ts";
import {Event} from "../../services/types.ts";
import {ArticleHeader, MainSection} from "../../pages/mainPage.tsx";
import {useNavigate} from "react-router-dom";


const EventsContainer = styled.div`
    width: 100%;
    max-width: 1100px;
    margin: 0 auto;
    height: 640px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 30px;
    padding: 10px;
    box-sizing: border-box;

    @media (max-width: 768px) {
        height: auto;
        overflow-y: visible;
        gap: 18px;
        padding: 0 4px;
    }
`;


const EventItem = styled.article`
    display: flex;
    gap: 20px;
    padding: 15px;
    border-radius: 15px;
    background-color: rgba(0, 177, 197, 0.1);
    height: 260px;
    box-sizing: border-box;

    &:hover img {
        scale: 1.035;
        box-shadow: 0 0 22px rgba(0, 0, 0, 0.3);
    }

    &:hover {
        cursor: pointer;
    }

    @media (max-width: 768px) {
        flex-direction: column;
        height: auto;
        gap: 12px;
        padding: 12px;
    }
`;


const EventImageContainer = styled.div`
    width: 260px;
    height: 260px;
    border-radius: 15px;
    flex-shrink: 0;
    overflow: hidden;

    @media (max-width: 768px) {
        width: 100%;
        height: 190px;
    }
`;

const EventImage = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 15px;
    transition: 0.3s all ease;
`;


const EventContent = styled.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    gap: 20px;

    @media (max-width: 768px) {
        gap: 10px;
    }
`;


const EventDate = styled.span`
    ${font(20, 20, 'Raleway')};
    color: rgba(7, 105, 116, 0.8);

    @media (max-width: 768px) {
        ${font(15, 20, 'Raleway')};
        text-align: left;
    }
`;

const EventText = styled.p`
    ${font(20, 30, 'Raleway')};
    color: #666;
    width: 95%;
    margin: 0;

    display: -webkit-box;
    -webkit-line-clamp: 5;
    -webkit-box-orient: vertical;
    overflow: hidden;

    @media (max-width: 768px) {
        ${font(16, 23, 'Raleway')};
        width: 100%;
        text-align: left;
        -webkit-line-clamp: 4;
    }
`;

const defaultEvents: Event[] = [
    {
            title: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.',
            imageUrl: 'https://sun9-65.userapi.com/impg/S2U-2pn27w1SlRJBN7Bu4wG16YTKGCxu5wOK8Q/CZc-bZU9gOw.jpg?size=1050x1050&quality=95&sign=134911156a241ea0092a5e7caaf48b00&type=album',
            date: '21.01.2025'
        },
        {
            title: 'Сегодня, 12 мая, Международный день медицинской сестры.\n' +
                '\n' +
                'Терпеливые, заботливые, способные выполнять множество медицинских процедур, приноровиться к разным характерам и состояниям людей, работать в трудных условиях, быть точными и внимательными, медицинские сестры и братья — первые и незаменимые помощники врачей и пациентов.',
            imageUrl: 'https://sun9-72.userapi.com/impg/w1kvfu6UXNZ48ssqHdznFQ_w3JWWW8XU9hTg_w/oZJWJsLzQ8Y.jpg?size=1280x1280&quality=95&sign=256ce04db2e42faedd14ea4e882c1732&type=album',
            date: '21.01.2025'
        },
        {
            title: '80-летие Победы — хороший повод вспомнить историю семьи и страны. Показать фотографии своих фронтовиков детям и внукам. Рассказать о них и о том, какой ценой оплачен был мир, в котором мы родились.\n' +
                '\n' +
                'Дорогие друзья, желаем вам и вашим близким мира и здоровья!\n' +
                'С праздником!',
            imageUrl: 'https://sun9-43.userapi.com/impg/S4RbBD9d6LGgnKq0CoN0iebVRyUKfd6WKu1MpA/RBZJDO8bit4.jpg?size=1920x1080&quality=95&sign=16b3dd2117fbde6c2bb05808c705066c&type=album',
            date: '21.01.2025'
        }
];

export const EventsBlock = () => {
    const [events, setEvents] = useState<Event[]>(defaultEvents);

    const navigate = useNavigate();

    useEffect(() => {
    (async () => {
        try {
            const response: Event[] = await GetEvents(5, 0);

            if (response && response.length > 0) {
                setEvents(response);
            } else {
                setEvents(defaultEvents);
            }
        } catch (e) {
            console.error("Ошибка загрузки событий:", e);
            setEvents(defaultEvents);
        }
    })();
}, []);

    useEffect(() => {
        const saved = sessionStorage.getItem("eventsScroll");
        if (saved) {
            window.scrollTo(0, Number(saved));
            sessionStorage.removeItem("eventsScroll");
        }
    }, []);

    return (
        <MainSection id={'events'} style={{gap: '25px', maxWidth: '1100px', margin: '0 auto', width: '100%'}}>
            <ArticleHeader>Ближайшие события</ArticleHeader>
            <EventsContainer>
                {events.map((item, index) => (
                    <EventItem
                            key={index}
                            onClick={() => {
                                sessionStorage.setItem("eventsScroll", String(window.scrollY));
                                navigate(`/event/${index}`, { state: item });
                            }}
                        >
                        <EventImageContainer>
                            <EventImage src={item.imageUrl} alt="Событие"/>
                        </EventImageContainer>
                        <EventContent>
                            <EventDate>{item.date}</EventDate>
                            <EventText>{item.title}</EventText>
                        </EventContent>
                    </EventItem>
                ))}
            </EventsContainer>
        </MainSection>
    );
};