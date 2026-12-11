import styled from "styled-components";
import {font} from "../../GlobalStyles.ts";
import {ReviewForm} from "./modalWindow/ReviewForm.tsx";
import {RecordForm} from "./modalWindow/RecordForm.tsx";
import {VolunteerForm} from "./modalWindow/VolunteerForm.tsx";
import {SupportGroupForm} from "./modalWindow/SupportGroupForm.tsx";

const FormWrapper = styled.div`
    width: 100%;
    display: flex;
    justify-content: center;
    box-sizing: border-box;

    margin-top: 60px;
    margin-bottom: 120px;

    @media (max-width: 768px) {
        padding: 0 16px;
        margin-top: 35px;
        margin-bottom: 60px;
    }

    @media (max-width: 360px) {
        padding: 0 10px;
    }
`;

const FormContainer = styled.div`
    width: 100%;
    max-width: 600px;
    min-width: 0;

    background: rgba(0, 177, 197, 0.1);
    border-radius: 24px;

    padding: 40px 45px;
    box-sizing: border-box;

    display: flex;
    flex-direction: column;
    gap: 20px;

    > .g-text-input,
    > .g-select,
    > .g-text-area {
        width: 100%;
        min-width: 0;
    }

    @media (max-width: 768px) {
        padding: 28px 20px;
        border-radius: 20px;
        gap: 16px;
    }

    @media (max-width: 360px) {
        padding: 24px 14px;
        border-radius: 16px;
        gap: 14px;
    }
`;

const FormHeader = styled.h2`
    ${font(28, null, 'Golos')};
    margin: 0 0 10px 0;

    @media (max-width: 768px) {
        ${font(23, null, 'Golos')};
        margin-bottom: 5px;
    }
`;


interface UniversalFormProps {
    header: string;
    formType: "review" | "volunteer" | "supportGroup" | "record";
}

export function UniversalForm({header, formType}: UniversalFormProps) {
    return (
        <FormWrapper>
            <FormContainer>
                <FormHeader>{header}</FormHeader>

                {formType === "review" && <ReviewForm />}
                {formType === "volunteer" && <VolunteerForm />}
                {formType === "supportGroup" && <SupportGroupForm />}
                {formType === "record" && <RecordForm />}
            </FormContainer>
        </FormWrapper>
    );
}