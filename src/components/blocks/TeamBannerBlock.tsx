import styled from 'styled-components';
import {font} from "../../GlobalStyles.ts";

const Banner = styled.div`
    width: 100%;
    max-width: 1100px;
    margin: 0 auto;
    height: 120px;
    border-radius: 60px;
    overflow: hidden;

    @media (max-width: 768px) {
        height: 120px;
        border-radius: 24px;
    }
`;

const BannerImage = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
`;

const Placeholder = styled.div`
    width: 100%;
    height: 100%;

    display: flex;
    align-items: center;
    justify-content: center;

    background: #D9D9D9;
    color: #7A7A7A;
    ${font(24, null, 'Raleway')};
    text-align: center;
`;

interface TeamBannerBlockProps {
    photo?: string;
    alt?: string;
}

export function TeamBannerBlock({photo, alt = ''}: TeamBannerBlockProps) {
    return (
        <Banner>
            {photo
                ? <BannerImage src={photo} alt={alt}/>
                : <Placeholder>Фото</Placeholder>}
        </Banner>
    );
}