import {MainArticle, MainSection} from "../../pages/mainPage.tsx";
import {Swiper} from "../common/Swiper.tsx";
import {ReactNode, useEffect, useState} from "react";
import {Banner} from "../../services/types.ts";
import {GetBanners} from "../../services/api.ts";

const DEFAULT_BANNERS: Banner[] = [
    {
        title: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.',
        imageUrl: 'https://downloader.disk.yandex.ru/preview/213ce98422d0216870f99f46655a235d429bae0d6d37d3a4d9ac675bbe8585a5/6afc52d4/6zqdcLLtPr3inl0OGgk1UzyPDxPRbYdbT_L1dVGgf2W_wC0knZvl1_tLRkZXxQPScKYl6xd29bp_yMrhRqzL9w%3D%3D?uid=0&filename=Gemini_Generated_Image_59dx2k59dx2k59dx.jpeg&disposition=inline&hash=&limit=0&content_type=image%2Fjpeg&owner_uid=0&tknv=v3&is_direct_zip_experiment=1&size=1680x949',
        mobileImageUrl: 'https://downloader.disk.yandex.ru/preview/7962f5a1cb6a7eec99851ee7b9abce759ec1b3e7437de12649a1b36de3f341d4/6afc52d4/sKWdGgBG31K7dpt5fyHKZxmbqXBoewFIZM5LB9ezfb711Nf-q0NvBsX9H8e8E-36WXfy1gMERtbHyfElcZvZAw%3D%3D?uid=0&filename=Gemini_Generated_Image_7imjgn7imjgn7imj.jpeg&disposition=inline&hash=&limit=0&content_type=image%2Fjpeg&owner_uid=0&tknv=v3&is_direct_zip_experiment=1&size=1680x949',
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
        imageUrl: 'https://downloader.disk.yandex.ru/preview/dfba6946c9ed7d3f9dd341a1c628c5773c898ad79514ef5b17185e18d8f0661b/6afc52d4/0dGS5c3WLAz0pgksjHfkqFQbVvCYQd0oNr2XGUr7m6CK5V7XlAeEi5xwIuwQEOck9kThifDVX4mhtWHz5xAa8Q%3D%3D?uid=0&filename=Gemini_Generated_Image_j1hteaj1hteaj1ht.jpeg&disposition=inline&hash=&limit=0&content_type=image%2Fjpeg&owner_uid=0&tknv=v3&is_direct_zip_experiment=1&size=1680x949',
        mobileImageUrl: 'https://downloader.disk.yandex.ru/preview/4c80c15a17f9c9e234deddecd1a867dd9a8e9e32a44940093d91cb53832ab504/6afc52d4/4tJycDv3CWDaMLt8M2JQI5B1HoPmn-8Ro9owv-a7y1WoG4TA4GqUczgHmFxxoJrWxYOv6G3EKH6IhyCN_zDFdw%3D%3D?uid=0&filename=Gemini_Generated_Image_bfqvlobfqvlobfqv.jpeg&disposition=inline&hash=&limit=0&content_type=image%2Fjpeg&owner_uid=0&tknv=v3&is_direct_zip_experiment=1&size=1680x949',
        displayOrder: 0,
        redirectOnClickUrl: 'https://vk.com/zhitdalshe74'
    }
];

export const BannersBlock = (): ReactNode => {
    const [banners, setBanners] = useState<Banner[]>(DEFAULT_BANNERS);

    useEffect(() => {
        (async () => {
            const response: Banner[] = await GetBanners();
            if (response && response.length >= 3) {  // минимум для loop
                setBanners(response);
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
