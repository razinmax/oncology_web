import styled from "styled-components";
import { MainSection } from "./mainPage.tsx";
import { UniversalForm } from "../components/common/UniversalForm.tsx";
import groupsPhoto from "../assets/images/groupspage.jpg";
import { font } from "../GlobalStyles.ts";

const PageWrapper = styled.div`
    width: 100%;
    max-width: 1100px;
    margin: 0 auto;
    padding: 20px 0 0;
`;

const Hero = styled.section`
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: 20px;
    align-items: center;
    margin-bottom: 0px;

    @media (max-width: 768px) {
        grid-template-columns: 1fr;
        gap: 25px;
        margin-bottom: 45px;
    }
`;

const HeroContent = styled.div`
    display: flex;
    flex-direction: column;
    gap: 20px;
`;

const PageTitle = styled.h1`
    ${font(48, 58, "Golos")}
    font-weight: 600;
    text-align: left;
    margin: 0;
    color: #252525;

    @media (max-width: 768px) {
        font-size: 34px;
    }
`;

const Subtitle = styled.p`
    ${font(24, 34, "Raleway")}
    font-weight: 600;
    text-align: left;
    color: #47AEBC;
    margin: 0;

    @media (max-width: 768px) {
        font-size: 20px;
    }
`;

const BodyText = styled.p`
    ${font(18, 30, "Raleway")}
    text-align: left;
    margin: 0;
    color: #444;
`;

const HeroImage = styled.img`
    width: 100%;
    height: 80%;
    object-fit: cover;
    border-radius: 24px;

    @media (max-width: 768px) {
        height: 300px;
    }
`;

const QuoteSection = styled.section`
    background: rgba(0, 177, 197, 0.1);
    border-left: 5px solid #47AEBC;
    border-radius: 0 20px 20px 0;
    padding: 35px 45px;
    margin-bottom: 75px;

    @media (max-width: 768px) {
        padding: 25px;
        margin-bottom: 50px;
    }
`;

const QuoteText = styled.p`
    ${font(23, 36, "Raleway")}
    font-weight: 600;
    text-align: left;
    color: #303030;
    margin: 0;

    @media (max-width: 768px) {
        font-size: 19px;
    }
`;

const Section = styled.section`
    margin-bottom: 75px;

    @media (max-width: 768px) {
        margin-bottom: 50px;
    }
`;

const SectionTitle = styled.h2`
    ${font(36, 44, "Golos")}
    font-weight: 600;
    text-align: left;
    color: #252525;
    margin: 0 0 30px;

    @media (max-width: 768px) {
        font-size: 28px;
        margin-bottom: 22px;
    }
`;

const BenefitsGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;

    @media (max-width: 650px) {
        grid-template-columns: 1fr;
    }
`;

const BenefitCard = styled.article`
    background: #f5f9f9;
    border-radius: 20px;
    padding: 28px;
    border: 1px solid rgba(71, 174, 188, 0.15);

    &:nth-child(2) {
        background: #f8f6fb;
        border-color: rgba(111, 91, 166, 0.15);
    }

    &:nth-child(3) {
        background: #f8f6fb;
        border-color: rgba(111, 91, 166, 0.15);
    }

    @media (max-width: 650px) {
        padding: 23px;
    }
`;

const CardNumber = styled.span`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: rgba(71, 174, 188, 0.15);
    color: #318e9b;
    font-family: "Golos", sans-serif;
    font-size: 17px;
    font-weight: 600;
    margin-bottom: 17px;
`;

const CardTitle = styled.h3`
    ${font(22, 29, "Golos")}
    font-weight: 600;
    text-align: left;
    color: #292929;
    margin: 0 0 12px;
`;

const CardText = styled.p`
    ${font(16, 26, "Raleway")}
    text-align: left;
    color: #555;
    margin: 0;
`;

const FormatGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;

    @media (max-width: 768px) {
        grid-template-columns: 1fr;
    }
`;

const FormatCard = styled.article`
    padding: 27px 24px;
    border-radius: 18px;
    background: #fff;
    box-shadow: 0 4px 22px rgba(0, 0, 0, 0.06);
`;

const CTASection = styled.section`
    background: #6F5BA6;
    color: white;
    border-radius: 24px;
    padding: 45px 50px;
    margin-bottom: 75px;

    @media (max-width: 768px) {
        padding: 30px 25px;
        margin-bottom: 50px;
    }
`;

const CTATitle = styled.h2`
    ${font(34, 43, "Golos")}
    font-weight: 600;
    text-align: left;
    margin: 0 0 18px;
    color: white;

    @media (max-width: 768px) {
        font-size: 27px;
    }
`;

const CTAText = styled.p`
    ${font(18, 29, "Raleway")}
    text-align: left;
    margin: 0 0 20px;
    color: white;
`;

const Phone = styled.a`
    display: inline-block;
    color: white;
    font-family: "Golos", sans-serif;
    font-size: 25px;
    font-weight: 600;
    text-decoration: none;
    margin-bottom: 25px;

    &:hover {
        text-decoration: underline;
    }
`;

const CTAButton = styled.a`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 15px 28px;
    border-radius: 30px;
    background: white;
    color: #6F5BA6;
    font-family: "Raleway", sans-serif;
    font-size: 16px;
    font-weight: 700;
    text-decoration: none;
    transition: 0.2s;

    &:hover {
        background: #f0edf7;
        transform: translateY(-2px);
    }
`;

const FormWrapper = styled.div`
    margin-bottom: 60px;
`;

export function SupportGroup() {
    return (
        <MainSection
            style={{
                maxWidth: "1100px",
                margin: "0 auto",
                width: "100%",
                gap: 0
            }}
        >
            <PageWrapper>
                {/* Первый экран */}
                <Hero>
                    <HeroContent>
                        <PageTitle>
                            Группы поддержки
                        </PageTitle>

                        <Subtitle>
                            Место, где не нужно притворяться сильным
                        </Subtitle>

                        <BodyText>
                            Когда слышишь диагноз, мир будто сжимается до одной точки.
                            Внутри — тревога, растерянность, злость, усталость, а снаружи
                            часто звучат дежурные «всё будет хорошо» или «держись».
                            Близкие хотят помочь, но им самим страшно и трудно подобрать
                            слова. И в какой-то момент появляется ощущение: никто
                            по-настоящему не понимает, что сейчас происходит внутри тебя.
                        </BodyText>

                        <BodyText>
                            Группы поддержки АНО «Жить дальше» созданы именно для этого —
                            чтобы вы не оставались с переживаниями один на один. Здесь
                            вас поймут без лишних объяснений. Потому что рядом люди,
                            которые проходят через похожий опыт, и бережный психолог,
                            который помогает не утонуть в эмоциях и найти опору.
                        </BodyText>
                    </HeroContent>

                    <HeroImage src={groupsPhoto} alt="Встреча группы поддержки" />
                </Hero>

                {/* Выделенная цитата */}
                <QuoteSection>
                    <QuoteText>
                        На группу можно прийти в любом состоянии: уставшим, молчаливым,
                        злым, напуганным или полным надежды. Здесь не оценивают,
                        не дают непрошеных советов и не требуют «быть на позитиве»
                        по расписанию.
                    </QuoteText>
                </QuoteSection>

                {/* Преимущества */}
                <Section>
                    <SectionTitle>
                        Почему туда действительно хочется прийти
                    </SectionTitle>

                    <BenefitsGrid>
                        <BenefitCard>
                            <CardNumber>01</CardNumber>
                            <CardTitle>Свои люди</CardTitle>
                            <CardText>
                                Вы встречаетесь с теми, кто знает, каково это — ждать
                                результатов анализов, привыкать к новому телу,
                                справляться с тревогой перед лечением или возвращаться
                                к обычной жизни после него. Иногда одно «я тебя понимаю»
                                снимает огромный груз.
                            </CardText>
                        </BenefitCard>

                        <BenefitCard>
                            <CardNumber>02</CardNumber>
                            <CardTitle>Бережная профессиональная работа</CardTitle>
                            <CardText>
                                Встречи ведут специалисты, которые умеют работать
                                с онкотревогой, страхом рецидива, выгоранием и сложными
                                чувствами. Это не «кухня с жалобами», а безопасное
                                пространство, где боль превращается в понятные шаги
                                и внутреннюю устойчивость.
                            </CardText>
                        </BenefitCard>

                        <BenefitCard>
                            <CardNumber>03</CardNumber>
                            <CardTitle>Живое дыхание вместо изоляции</CardTitle>
                            <CardText>
                                Болезнь часто отрезает от привычного круга общения.
                                На группе снова появляется чувство принадлежности,
                                тепла, юмора — да, в таких группах бывает место
                                и для лёгкости, и для смеха сквозь слёзы.
                            </CardText>
                        </BenefitCard>

                        <BenefitCard>
                            <CardNumber>04</CardNumber>
                            <CardTitle>Свобода темпа</CardTitle>
                            <CardText>
                                Хотите — говорите о наболевшем, хотите — просто
                                послушайте, как справляются другие. Вы сами решаете,
                                чем и насколько делиться сегодня.
                            </CardText>
                        </BenefitCard>
                    </BenefitsGrid>
                </Section>

                {/* Условия участия */}
                <Section>
                    <SectionTitle>Как всё устроено</SectionTitle>

                    <FormatGrid>
                        <FormatCard>
                            <CardTitle>Формат</CardTitle>
                            <CardText>
                                Очные встречи в тёплой, спокойной обстановке,
                                а также удобные онлайн-форматы, если нет сил
                                или возможности приехать.
                            </CardText>
                        </FormatCard>

                        <FormatCard>
                            <CardTitle>Участие</CardTitle>
                            <CardText>
                                Все группы поддержки полностью бесплатные —
                                по предварительной записи, чтобы каждому хватило
                                внимания и бережного участия.
                            </CardText>
                        </FormatCard>

                        <FormatCard>
                            <CardTitle>Конфиденциальность</CardTitle>
                            <CardText>
                                Всё, что сказано на встрече, остаётся внутри круга.
                                Здесь можно быть собой и не бояться осуждения.
                            </CardText>
                        </FormatCard>
                    </FormatGrid>
                </Section>

                {/* Запись */}
                <CTASection>
                    <CTATitle>
                        Сделайте первый шаг — просто посмотрите, как это
                    </CTATitle>

                    <CTAText>
                        Не нужно принимать решение на полгода вперёд. Достаточно
                        прийти один раз, выпить чай, выдохнуть и почувствовать:
                        «Здесь безопасно. Здесь меня слышат».
                    </CTAText>

                    <CTAText>
                        Записаться на бесплатную группу поддержки можно по телефону
                        или оставив заявку на сайте. Мы свяжемся с вами, ответим
                        на вопросы и подскажем ближайшую встречу.
                    </CTAText>

                    <Phone href="tel:+79089397801">
                        +7 908 939-78-01
                    </Phone>

                    <div>
                        <CTAButton href="#support-group-form">
                            Оставить заявку
                        </CTAButton>
                    </div>
                </CTASection>

                {/* Форма */}
                <FormWrapper id="support-group-form">
                    <UniversalForm
                        header="Запись в группы поддержки"
                        formType="supportGroup"
                    />
                </FormWrapper>
            </PageWrapper>
        </MainSection>
    );
}
