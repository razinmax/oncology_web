import {MainArticle, MainSection} from "../../pages/mainPage.tsx";
import {Swiper} from "../common/Swiper.tsx";
import {ReactNode, useEffect, useState} from "react";
import {Banner} from "../../services/types.ts";
import {GetBanners} from "../../services/api.ts";
import banner1 from "../../assets/images/banner1.jpeg";
import banner2 from "../../assets/images/banner2.jpeg";

const DEFAULT_BANNERS: Banner[] = [
    {
        title: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.',
        imageUrl: banner1,
        mobileImageUrl: banner1,
        displayOrder: 1,
        redirectOnClickUrl: 'https://vk.com/zhitdalshe74'
    },
    {
        title: 'Сегодня, 12 мая, Международный день медицинской сестры.\n' +
            '\n' +
            'Терпеливые, заботливые, способные выполнять множество медицинских процедур, приноровиться к разным характерам и состояниям людей, работать в трудных условиях, быть точными и внимательными, медицинские сестры и братья — первые и незаменимые помощники врачей и пациентов.',
        imageUrl: 'https://sun9-72.userapi.com/impg/w1kvfu6UXNZ48ssqHdznFQ_w3JWWW8XU9hTg_w/oZJWJsLzQ8Y.jpg?size=1280x1280&quality=95&sign=256ce04db2e42faedd14ea4e882c1732&type=album',
        mobileImageUrl: 'https://sun9-72.userapi.com/impg/w1kvfu6UXNZ48ssqHdznFQ_w3JWWW8XU9hTg_w/oZJWJsLzQ8Y.jpg?size=1280x1280&quality=95&sign=256ce04db2e42faedd14ea4e882c1732&type=album',
        displayOrder: 2,
        redirectOnClickUrl: 'https://vk.com/zhitdalshe74'
    },
    {
        title: '80-летие Победы — хороший повод вспомнить историю семьи и страны. Показать фотографии своих фронтовиков детям и внукам. Рассказать о них и о том, какой ценой оплачен был мир, в котором мы родились.\n' +
            '\n' +
            'Дорогие друзья, желаем вам и вашим близким мира и здоровья!\n' +
            'С праздником!',
        imageUrl: banner2,
        mobileImageUrl: banner2,
        displayOrder: 0,
        redirectOnClickUrl: 'https://vk.com/zhitdalshe74'
    }
];

export const BannersBlock = (): ReactNode => {
    const [banners, setBanners] = useState<Banner[]>(DEFAULT_BANNERS);

    useEffect(() => {
        (async () => {
            try {
                const response: Banner[] = await GetBanners();
                if (Array.isArray(response) && response.length >= 3) {  // минимум для loop
                    setBanners(response);
                }
            } catch (error) {
                console.error("Ошибка загрузки баннеров:", error);
            }
        })();
    }, []);

    if(banners.length > 0){
        banners.sort((a, b) => a.displayOrder - b.displayOrder);
    }

    return (
        <MainSection>
            <MainArticle>
                <Swiper slides={banners} isEvents={false} />
            </MainArticle>
        </MainSection>
    );
};
