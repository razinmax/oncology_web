import styled from 'styled-components'
import {A11y, Navigation, Pagination, Scrollbar} from "swiper/modules";
import {Banner, Event, News} from "../../services/types.ts";
import {Swiper as SwiperReact, SwiperSlide} from "swiper/react";
import {font} from "../../GlobalStyles.ts";
import {openInNewTab} from "../../services/commonHandlers.ts";
import { useEffect, useState } from 'react';

const CustomSwiper = styled(SwiperReact)<{
    $height: number;
    $isNews?: boolean;
}>`
    display: block;
    height: auto;

    @media (min-width: 768px) {
        min-height: ${props => props.$height}px;
    }

    @media (max-width: 767px) {
    min-height: unset;

    ${props => props.$isNews && `
        .swiper-button-prev,
        .swiper-button-next {
            top: auto;
            bottom: 0;
            width: 44px;
            height: 44px;
            margin-top: 0;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .swiper-button-prev {
            left: calc(50% - 95px);
        }

        .swiper-button-next {
            right: calc(50% - 95px);
        }

        .swiper-button-prev::after,
        .swiper-button-next::after {
            font-size: 20px;
            font-weight: 600;
        }

        .swiper-pagination {
            bottom: 15px;
        }
    `}
}
`;

const Slide = styled(SwiperSlide)<{ isBanner?: boolean, $height: number, $isNews?: boolean }>`
    display: flex;
    align-items: center;

    box-sizing: border-box;

    ${props => props.isBanner
        ? undefined
        : 'padding: 0 4% 50px'};

    gap: 10%;
    border-radius: 70px;
    background-color: rgba(0, 177, 197, 0.2);
    justify-content: space-between;
    overflow: hidden;

    @media (min-width: 768px) {
        height: ${props => props.$height}px;
    }

    @media (max-width: 767px) {
        height: auto !important;
        border-radius: 24px;
        ${props => props.$isNews && `
            flex-direction: column;
            align-items: stretch;
            justify-content: flex-start;
            gap: 14px;
            padding: 14px 14px 45px;
        `}
    }
`;

const BannerImg = styled.img`
    width: 100%;
    display: block;
    object-fit: cover;

    @media (max-width: 767px) {
        aspect-ratio: 4 / 5;
        height: auto;
        border-radius: 16px;
    }

    @media (min-width: 768px) {
        height: 100%;
    }
`;

const SlideContent = styled.div`
    display: flex;
    flex-direction: column;
    gap: 30%;
`;

const SlideText = styled.h2<{ font: string }>`
    width: 100%;
    ${props => font(20, 24, props.font)};

    white-space: pre-line;
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 11;
`;


const NewsSlideContent = styled(SlideContent)`
    width: 100%;
    min-width: 0;
    gap: 16px;
`;

const NewsSlideText = styled(SlideText)`
    margin: 0;

    @media (max-width: 767px) {
        ${font(16, 23, 'Raleway')};
        -webkit-line-clamp: 8;
    }
`;

const SlideImg = styled.img`
    width: 500px;
    height: 500px;
    margin-top: 4%;
    border-radius: 40px;
`;


const NewsSlideImg = styled(SlideImg)`
    width: 350px;
    height: 350px;
    flex-shrink: 0;
    object-fit: cover;

    @media (max-width: 767px) {
        order: -1;
        width: 100%;
        height: auto;
        aspect-ratio: 16 / 9;
        margin-top: 0;
        border-radius: 16px;
    }
`;

interface SwiperProps {
    slides: Banner[] | Event[] | News[];
    isEvents?: boolean;
    isNews?: boolean;
    height?: number;
}

export function Swiper({slides, isEvents, isNews, height = 640}: SwiperProps) {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handler = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handler);
        return () => window.removeEventListener('resize', handler);
    }, []);

    // Баннеры
    if (!isEvents && !isNews) {
        return (
            <CustomSwiper
                $height={height}
                modules={[Navigation, Pagination, Scrollbar, A11y]}
                spaceBetween={100}
                slidesPerView={1}
                navigation
                pagination={{clickable: true}}
                loop={true}>
                {(slides as Banner[]).map((item: Banner, index: number) => (
                    <Slide key={index}
                           isBanner={true}
                           $height={height}
                           onClick={() => {
                               if (item.redirectOnClickUrl) {
                                   openInNewTab(item.redirectOnClickUrl);
                               }
                           }}
                           style={{cursor: 'pointer'}}
                    >
                        <BannerImg src={isMobile ? item.mobileImageUrl : item.imageUrl} alt={item.title}/>
                    </Slide>
                ))}
            </CustomSwiper>
        )
    }

    // Новости
    if (isNews) {
        return (
            <CustomSwiper
                $height={height}
                $isNews={true}
                modules={[Navigation, Pagination, Scrollbar, A11y]}
                spaceBetween={100}
                slidesPerView={1}
                navigation
                pagination={{clickable: true}}
                loop={true}
            >
                {(slides as News[]).map((item: News, index: number) => (
                    <Slide
                        key={index}
                        $height={height}
                        $isNews={true}
                        onClick={() => openInNewTab(item.postUrl)}
                        style={{cursor: 'pointer'}}
                    >
                        <NewsSlideContent>
                            <NewsSlideText font={'Raleway'}>
                                {item.text}
                            </NewsSlideText>
                        </NewsSlideContent>

                        <NewsSlideImg src={item.imageUrl} alt={'фото'} />
                    </Slide>
                ))}
            </CustomSwiper>
        )
    }

    // События
    return (
        <CustomSwiper
            $height={height}
            modules={[Navigation, Pagination, Scrollbar, A11y]}
            spaceBetween={100}
            slidesPerView={1}
            navigation
            pagination={{clickable: true}}
            loop={true}>
            {(slides as Event[]).map((item: Event, index: number) => (
                <Slide key={index} $height={height}>
                    <SlideContent>
                        <SlideText font={'Raleway'}>
                            {item.title}
                        </SlideText>
                        <SlideText font={'Golos'}>
                            {item.date}
                        </SlideText>
                    </SlideContent>
                    <SlideImg src={item.imageUrl} alt={'фото'}/>
                </Slide>
            ))}
        </CustomSwiper>
    )
}