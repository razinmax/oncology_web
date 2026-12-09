import styled from 'styled-components';
import {centerContent, font} from "../../GlobalStyles.ts";

const MemberArticle = styled.article<{
    $bgColor?: string;
}>`
    width: 100%;
    max-width: 1100px;
    margin: 0 auto;
    box-sizing: border-box;

    ${centerContent()};

    justify-content: space-between;
    align-items: stretch;

    gap: 5%;
    padding: ${({$bgColor}) => ($bgColor ? '25px 30px' : '0 30px')};
    border-radius: 60px;
    background-color: ${({$bgColor}) => $bgColor || 'transparent'};

    @media (max-width: 768px) {
        padding: ${({$bgColor}) => ($bgColor ? '30px 20px' : '0 20px')};
        border-radius: 40px;
    }
`;

const ContentContainer = styled.div`
    flex: 1;

    display: flex;
    align-items: center;

    transform: translateY(-4px);
`;

const Name = styled.h2`
    ${font(40, 48, 'Golos')};

    text-align: center;
`;

const Description = styled.p`
    ${font(20, 30, 'Raleway')};
    flex: 1;

  white-space: pre-line;
`;

const LeftSide = styled.div`
    width: 280px;

    display: flex;
    flex-direction: column;
    align-items: center;

    gap: 25px;

    flex-shrink: 0;
`;

const ImageContainer = styled.div`
    width: 260px;
    height: 260px;

    border-radius: 50%;

    overflow: hidden;

    display: flex;
    justify-content: center;
    align-items: center;

    flex-shrink: 0;
`;

const Image = styled.img<{
    $position?: string;
}>`
    width: 100%;
    height: 100%;

    object-fit: cover;
    object-position: ${({ $position }) => $position || 'center'};
`;

const Role = styled.strong`
    display: block;
    margin-bottom: 12px;
    ${font(20, 30, 'Golos')};   /* Golos у вас жирный */
`;

interface TeamMemberBlockProps {
    name: string;
    role?: string; 
    description: string;
    photo: string;

    isReversed?: boolean;
    bgColor?: string;
    imgWidth?: number;

    imagePosition?: string;
}

export function TeamMemberBlock({
    name,
    role,
    description,
    photo,
    isReversed = false,
    bgColor,
    imgWidth,
    imagePosition
}: TeamMemberBlockProps) {

return (
    <MemberArticle $bgColor={bgColor}>
        {isReversed ? (
            <>
                <ContentContainer>
                    <Description>
                        {role && <Role>{role}</Role>}
                        {description}
                    </Description>
                </ContentContainer>

                <LeftSide>
                    <ImageContainer>
                        <Image
                            src={photo}
                            alt={name}
                            $position={imagePosition}
                            style={imgWidth ? { width: `${imgWidth}%` } : {}}
                        />
                    </ImageContainer>

                    <Name>{name}</Name>
                </LeftSide>
            </>
        ) : (
            <>
                <LeftSide>
                    <ImageContainer>
                        <Image
                            src={photo}
                            alt={name}
                            $position={imagePosition}
                            style={imgWidth ? { width: `${imgWidth}%` } : {}}
                        />
                    </ImageContainer>

                    <Name>{name}</Name>
                </LeftSide>

                <ContentContainer>
                    <Description>
                        {role && <Role>{role}</Role>}
                        {description}
                    </Description>
                </ContentContainer>
            </>
        )}
    </MemberArticle>
);
}