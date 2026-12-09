import {useEffect, useState} from 'react';
import {Link, useParams} from 'react-router-dom';
import styled from 'styled-components';
import {centerContent, font} from '../GlobalStyles.ts';
import {Article, fetchArticle} from '../services/articlesApi.ts';

const ArticleContainer = styled.article`
    background-color: rgba(0, 177, 197, 0.2);
    border-radius: 70px;

    ${centerContent()};
    flex-direction: column;
    justify-content: center;

    padding: 60px 0;
    gap: 35px;

    max-width: 1100px;
    width: 100%;
    margin: 0 auto 60px;
    box-sizing: border-box;

    @media (max-width: 768px) {
        border-radius: 40px;
        padding: 30px 0;
        gap: 24px;
        margin-bottom: 40px;
    }
`;

const BackLink = styled(Link)`
    ${font(18, 24, 'Raleway')};
    align-self: flex-start;
    margin-left: 11%;
    color: inherit;
    text-decoration: none;

    &:hover {
        text-decoration: underline;
    }

    @media (max-width: 768px) {
        margin-left: 20px;
    }
`;

const ArticleIntro = styled.div`
    width: 78%;
    display: grid;
    grid-template-columns: 1fr 300px;
    align-items: center;
    gap: 35px;

    @media (max-width: 768px) {
        grid-template-columns: 1fr;
        gap: 20px;
    }
`;

const IntroText = styled.div`
    display: flex;
    flex-direction: column;
    gap: 18px;
    min-width: 0;
`;

const Header = styled.h1`
    ${font(42, 52, 'Golos')};
    text-align: left;
    margin: 0;

    @media (max-width: 768px) {
        ${font(32, 40, 'Golos')};
    }
`;

const Author = styled.p`
    ${font(17, 25, 'Raleway')};
    text-align: left;
    color: #555;
    margin: 0;
`;

const ImageContainer = styled.div`
    width: 100%;
    max-width: 300px;
    aspect-ratio: 4 / 3;
    border-radius: 28px;
    overflow: hidden;
    position: relative;
    flex-shrink: 0;

    @media (max-width: 768px) {
        max-width: 100%;
        aspect-ratio: 16 / 9;
    }
`;

const Image = styled.img`
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    display: block;
`;

const Text = styled.p`
    ${font(20, 30, 'Raleway')};
    width: 78%;
    text-align: left;
    white-space: pre-line;
    margin: 0;

    @media (max-width: 768px) {
        ${font(16, 24, 'Raleway')};
    }
`;

const Message = styled.p`
    ${font(20, 30, 'Raleway')};
`;

export function ArticlePage() {
    const {id} = useParams<{ id: string }>();
    const [article, setArticle] = useState<Article | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) return;
        setLoading(true);
        fetchArticle(id)
            .then(setArticle)
            .catch((e: Error) => setError(e.message))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <Message>Загрузка...</Message>;
    if (error || !article) return <Message>{error ?? 'Статья не найдена'}</Message>;

    return (
        <ArticleContainer>
            <BackLink to="/articles">← Все статьи</BackLink>

            <ArticleIntro>
                <IntroText>
                    <Header>{article.title}</Header>
                    <Author>
                        Автор: {article.author ?? 'Команда АНО «Жить дальше»'}
                    </Author>
                </IntroText>

                {article.imageUrl && (
                    <ImageContainer>
                        <Image src={article.imageUrl} alt={article.title} />
                    </ImageContainer>
                )}
            </ArticleIntro>

            <Text>{article.text}</Text>
        </ArticleContainer>
    );
}
