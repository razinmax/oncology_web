import styled from "styled-components";
import {useDispatch, useSelector} from "react-redux";
import {RootState, changeModalState} from "../../../services/store.ts";
import {centerContent, font} from "../../../GlobalStyles.ts";
import {ReviewForm} from "./ReviewForm.tsx";
import {RecordForm} from "./RecordForm.tsx";
import {VolunteerForm} from "./VolunteerForm.tsx";
import { SupportGroupForm } from "./SupportGroupForm.tsx";

const FormContainer = styled.form`
    ${centerContent};
    flex-direction: column;
    align-items: start;
    gap: 15px;

    width: min(520px, calc(100vw - 32px));
    min-width: 0;
    max-height: calc(100dvh - 32px);

    padding: 40px 45px;
    box-sizing: border-box;
    position: relative;
    overflow-y: auto;
    overflow-x: hidden;

    /* Растягиваем поля на всю доступную ширину */
    > .g-text-input,
    > .g-select,
    > .g-text-area {
        width: 100%;
        min-width: 0;
    }

    @media (max-width: 768px) {
        width: calc(100vw - 32px);
        max-height: calc(100dvh - 24px);
        padding: 48px 20px 24px;
        gap: 12px;
    }

    @media (max-width: 360px) {
        width: calc(100vw - 20px);
        padding: 44px 14px 20px;
    }
`;

const FormHeader = styled.span`
    ${font(26, null, 'Golos')};
    margin-bottom: 10px;
    width: 100%;

    @media (max-width: 768px) {
        ${font(22, null, 'Golos')};
        margin-bottom: 5px;
    }
`;

const CloseButton = styled.button`
    position: absolute;
    top: 12px;
    right: 12px;
    width: 32px;
    height: 32px;
    background: none;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    color: #888;
    font-size: 20px;
    line-height: 1;
    padding: 0;
    transition: background 0.15s, color 0.15s;

    &:hover {
        background: #f0f0f0;
        color: #333;
    }
`;

export function ModalForm() {
    const dispatch = useDispatch();
    const header = useSelector((state: RootState) => state.app.formHeader);
    const formType = useSelector((state: RootState) => state.app.formType);

    return (
        <FormContainer>
            <CloseButton
                type="button"
                aria-label="Закрыть"
                onClick={() => dispatch(changeModalState())}
            >
                ✕
            </CloseButton>
            <FormHeader>{header}</FormHeader>
            {formType === "review"
                ? <ReviewForm />
                : formType === "volunteer"
                    ? <VolunteerForm />
                    : formType === "supportGroup"
                        ? <SupportGroupForm />
                        : <RecordForm />}
        </FormContainer>
    )
}