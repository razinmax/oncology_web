
import styled from "styled-components";
import { MainSection } from "./mainPage.tsx";
import { font } from "../GlobalStyles.ts";
import { UniversalForm } from "../components/common/UniversalForm.tsx";

// Основной контейнер страницы
const PageWrapper = styled.div`
    width: 100%;
    max-width: 1100px;
    margin: 0 auto;
    padding: 40px 0 0;
    box-sizing: border-box;

    @media (max-width: 768px) {
        padding: 25px 15px 0;
    }
`;

// Первый экран
const HeroSection = styled.section`
    display: flex;
    flex-direction: column;
    gap: 30px;
    margin-bottom: 75px;
`;

const PageTitle = styled.h1`
    ${font(48, 58, "Golos")};
    text-align: left;
    margin: 0;

    @media (max-width: 768px) {
        ${font(34, 42, "Golos")};
    }
`;

const Subtitle = styled.p`
    ${font(25, 36, "Raleway")};
    color: #47AEBC;
    font-weight: 600;
    text-align: left;
    margin: 0;

    @media (max-width: 768px) {
        ${font(20, 29, "Raleway")};
    }
`;

const IntroLayout = styled.div`
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: 40px;
    align-items: stretch;

    @media (max-width: 768px) {
        grid-template-columns: 1fr;
        gap: 25px;
    }
`;

const IntroText = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 20px;
`;

const BodyText = styled.p`
    ${font(18, 29, "Raleway")};
    text-align: left;
    color: #555;
    margin: 0;
`;

const PhotoPlaceholder = styled.div`
    min-height: 300px;
    background: #e5e5e5;
    border-radius: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #888;
    ${font(22, null, "Raleway")};

    @media (max-width: 768px) {
        min-height: 220px;
    }
`;

// Общие элементы секций
const ContentSection = styled.section`
    margin-bottom: 85px;
`;

const SectionTitle = styled.h2`
    ${font(36, 44, "Golos")};
    text-align: left;
    margin: 0 0 35px;

    @media (max-width: 768px) {
        ${font(29, 36, "Golos")};
        margin-bottom: 25px;
    }
`;

// Карточки направлений волонтерства
const ProjectsGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px;

    @media (max-width: 600px) {
        grid-template-columns: 1fr;
    }
`;

const ProjectCard = styled.article`
    background: rgba(0, 177, 197, 0.1);
    border-radius: 18px;
    padding: 28px;
    display: flex;
    flex-direction: column;
    gap: 15px;
    transition: transform 0.3s ease, box-shadow 0.3s ease;

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.08);
    }

    &:last-child:nth-child(odd) {
        grid-column: 1 / -1;
    }

    @media (max-width: 600px) {
        padding: 23px;
    }
`;

const ProjectNumber = styled.span`
    ${font(16, null, "Golos")};
    color: #47AEBC;
    font-weight: bold;
    letter-spacing: 2px;
`;

const ProjectTitle = styled.h3`
    ${font(23, 30, "Golos")};
    text-align: left;
    margin: 0;
    color: #333;
`;

const ProjectDescription = styled.p`
    ${font(17, 27, "Raleway")};
    text-align: left;
    color: #666;
    margin: 0;
`;

// Кто может стать волонтером
const PeopleGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 25px;

    @media (max-width: 650px) {
        grid-template-columns: 1fr;
    }
`;

const PeopleCard = styled.article<{ $purple?: boolean }>`
    padding: 32px;
    border-radius: 20px;
    background: ${({ $purple }) =>
        $purple ? "rgba(111, 91, 166, 0.1)" : "rgba(0, 177, 197, 0.1)"};
    border-top: 5px solid ${({ $purple }) =>
        $purple ? "#6F5BA6" : "#47AEBC"};

    display: flex;
    flex-direction: column;
    gap: 18px;
`;

const PeopleTitle = styled.h3`
    ${font(24, 32, "Golos")};
    text-align: left;
    margin: 0;
`;

const PeopleDescription = styled.p`
    ${font(17, 28, "Raleway")};
    text-align: left;
    color: #666;
    margin: 0;
`;

// Призыв к действию
const CallToAction = styled.section`
    background: #6F5BA6;
    border-radius: 24px;
    padding: 45px 50px;
    color: white;
    display: flex;
    flex-direction: column;
    gap: 22px;
    margin-bottom: 20px;

    @media (max-width: 768px) {
        padding: 30px 23px;
    }
`;

const CtaTitle = styled.h2`
    ${font(32, 40, "Golos")};
    text-align: left;
    margin: 0;

    @media (max-width: 768px) {
        ${font(27, 34, "Golos")};
    }
`;

const CtaText = styled.p`
    ${font(18, 29, "Raleway")};
    text-align: left;
    margin: 0;
`;

const CtaButton = styled.a`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    align-self: flex-start;
    padding: 15px 30px;
    border-radius: 30px;
    background: white;
    color: #6F5BA6;
    ${font(18, null, "Raleway")};
    font-weight: 600;
    text-align: center;
    text-decoration: none;
    cursor: pointer;
    transition: 0.3s ease;

    &:hover {
        background: #f0edf7;
        transform: translateY(-2px);
    }
`;

export function VolunteerPage() {
    const projects = [
        {
            title: "Школа пациента и просветительские лекции",
            description:
                "Встреча участников, помощь в организации пространства, сопровождение спикеров и создание уютной обстановки для важного диалога с врачами."
        },
        {
            title: "Реабилитационные и творческие программы",
            description:
                "Арт-терапия, мастер-классы, телесные практики и прогулки — здесь важны ваши руки, внимание и готовность поддержать каждого участника."
        },
        {
            title: "Психологическая и равная поддержка",
            description:
                "Помощь в координации групп взаимопомощи и создании бережного пространства, где человека слышат без лишних слов."
        },
        {
            title: "Городские акции, форумы и благотворительные события",
            description:
                "Навигация на площадке, регистрация гостей, фото- и видеосъёмка, информационная поддержка и работа на стендах."
        },
        {
            title: "Интеллектуальное волонтёрство (pro bono)",
            description:
                "Помощь дизайнеров, копирайтеров, фотографов, юристов, IT-специалистов и маркетологов в развитии проектов и социальных сетей."
        }
    ];

    return (
        <MainSection
            style={{
                maxWidth: "1100px",
                margin: "0 auto",
                width: "100%",
                gap: "0"
            }}
        >
            <PageWrapper>

                {/* Первый экран */}
                <HeroSection>
                    <PageTitle>
                        Волонтёрское движение АНО «Жить дальше»
                    </PageTitle>

                    <Subtitle>
                        Место, где опыт становится силой, а участие —
                        настоящей опорой
                    </Subtitle>

                    <IntroLayout>
                        <IntroText>
                            <BodyText>
                                С 2019 года команда АНО «Жить дальше» помогает
                                онкопациентам и их близким возвращаться к
                                активной, наполненной жизни. За это время вокруг
                                организации выросло тёплое, живое сообщество
                                людей, для которых чужой боли не бывает.
                            </BodyText>

                            <BodyText>
                                Каждый проект — от камерной встречи с
                                психологом до масштабного городского форума —
                                живёт и дышит благодаря волонтёрам. Именно вы
                                создаёте ту самую атмосферу безопасности,
                                принятия и искреннего тепла, без которой любая,
                                даже самая продуманная программа остаётся
                                просто расписанием.
                            </BodyText>
                        </IntroText>

                        <PhotoPlaceholder>
                            Фото
                        </PhotoPlaceholder>
                    </IntroLayout>
                </HeroSection>

                {/* Направления волонтерства */}
                <ContentSection>
                    <SectionTitle>
                        В каких проектах нужна ваша помощь
                    </SectionTitle>

                    <ProjectsGrid>
                        {projects.map((project, index) => (
                            <ProjectCard key={project.title}>
                                <ProjectNumber>
                                    0{index + 1}
                                </ProjectNumber>

                                <ProjectTitle>
                                    {project.title}
                                </ProjectTitle>

                                <ProjectDescription>
                                    {project.description}
                                </ProjectDescription>
                            </ProjectCard>
                        ))}
                    </ProjectsGrid>
                </ContentSection>

                {/* Кто может стать волонтером */}
                <ContentSection>
                    <SectionTitle>
                        Кто может стать волонтёром
                    </SectionTitle>

                    <BodyText style={{ marginBottom: "28px" }}>
                        Чтобы помогать, не нужно медицинское образование или
                        особый статус. Нам важны ваше открытое сердце,
                        надёжность и уважение к человеку.
                    </BodyText>

                    <PeopleGrid>
                        <PeopleCard>
                            <PeopleTitle>
                                Неравнодушные жители города
                            </PeopleTitle>

                            <PeopleDescription>
                                Студенты, специалисты, пенсионеры, родители —
                                все, кто хочет делиться своим временем,
                                навыками и душевным теплом.
                            </PeopleDescription>
                        </PeopleCard>

                        <PeopleCard $purple>
                            <PeopleTitle>
                                Сами онкопациенты и их близкие
                            </PeopleTitle>

                            <PeopleDescription>
                                Мы знаем, как сильно меняется взгляд на мир
                                после столкновения с диагнозом и как велика
                                потребность направить этот опыт во благо.
                            </PeopleDescription>
                        </PeopleCard>
                    </PeopleGrid>
                </ContentSection>

                {/* Призыв присоединиться */}
                <CallToAction>
                    <CtaTitle>
                        Станьте частью команды «Жить дальше»
                    </CtaTitle>

                    <CtaText>
                        У каждого из нас есть ресурс, который способен
                        изменить чей-то день к лучшему: пара свободных часов
                        в месяц, умение организовать процесс, красиво
                        сфотографировать встречу или просто вовремя подать
                        чашку чая и улыбнуться.
                    </CtaText>

                    <CtaText>
                        Присоединяйтесь к волонтёрскому движению АНО
                        «Жить дальше». Вместе мы делаем так, чтобы ни один
                        человек не оставался с диагнозом один на один, а
                        качество жизни пациентов становилось выше с каждым
                        днём.
                    </CtaText>

                    <CtaButton href="#volunteer-form">
                        Стать волонтёром
                    </CtaButton>
                </CallToAction>

                {/* Форма записи */}
                <div id="volunteer-form" style={{ scrollMarginTop: "30px" }}>
                    <UniversalForm
                        header="Запись на волонтёрство"
                        formType="volunteer"
                    />
                </div>

            </PageWrapper>
        </MainSection>
    );
}
