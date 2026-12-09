import styled from 'styled-components';
import {centerContent, font} from "../../GlobalStyles.ts";

const TeamInfoArticle = styled.article`
    background-color: rgba(0, 177, 197, 0.2);

    ${centerContent()};
    flex-direction: column;
    justify-content: center;

    border-radius: 60px;       /* было 70px */
    padding: 30px 0;           /* было 80px 0 */
    gap: 25px;                 /* было 35px */

    max-width: 1100px;
    width: 100%;
    margin: 0 auto;
    box-sizing: border-box;

    @media (max-width: 768px) {
        border-radius: 40px;
        padding: 30px 0;
        gap: 20px;
    }
`;

const TeamInfoHeader = styled.h1`
    ${font(52, null, 'Golos')};

    @media (max-width: 768px) {
        ${font(32, null, 'Golos')};
    }
`;

const TeamInfoText = styled.p`
    ${font(20, 24, 'Raleway')};

    width: 85%;
    text-align: left;
    white-space: pre-line; /* \n в тексте превращается в перенос строки */

    @media (max-width: 768px) {
        ${font(16, 22, 'Raleway')};
        width: 86%;
    }
`;

interface TeamInfoBlockProps {
    title?: string;        // заголовок необязательный
    paragraphs: string[];  // каждый элемент массива = отдельный абзац
}

export function TeamInfoBlock({title, paragraphs}: TeamInfoBlockProps) {
    return (
        <TeamInfoArticle>
            {title && <TeamInfoHeader>{title}</TeamInfoHeader>}

            {paragraphs.map((text, i) => (
                <TeamInfoText key={i}>{text}</TeamInfoText>
            ))}
        </TeamInfoArticle>
    );
}