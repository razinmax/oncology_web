
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import store, { setFormHeader, setFormType } from '../../../../services/store.ts';
import { ModalForm } from '../ModalForm.tsx';

vi.mock('../ReviewForm.tsx', () => ({
    ReviewForm: () => <div data-testid="review-form">ReviewForm</div>,
}));

vi.mock('../RecordForm.tsx', () => ({
    RecordForm: () => <div data-testid="record-form">RecordForm</div>,
}));

vi.mock('../VolunteerForm.tsx', () => ({
    VolunteerForm: () => <div data-testid="volunteer-form">VolunteerForm</div>,
}));

vi.mock('../SupportGroupForm.tsx', () => ({
    SupportGroupForm: () => <div data-testid="support-group-form">SupportGroupForm</div>,
}));

describe('ModalForm', () => {
    beforeEach(() => {
        store.dispatch(setFormHeader('Тестовый заголовок'));
        store.dispatch(setFormType('record'));
    });

    const renderModalForm = () =>
        render(
            <Provider store={store}>
                <ModalForm />
            </Provider>
        );

    it('отображает заголовок из Redux', () => {
        renderModalForm();

        expect(screen.getByText('Тестовый заголовок')).toBeInTheDocument();
    });

    it('отображает RecordForm при formType = record', () => {
        renderModalForm();

        expect(screen.getByTestId('record-form')).toBeInTheDocument();
        expect(screen.queryByTestId('review-form')).not.toBeInTheDocument();
    });

    it('отображает ReviewForm при formType = review', () => {
        store.dispatch(setFormType('review'));

        renderModalForm();

        expect(screen.getByTestId('review-form')).toBeInTheDocument();
        expect(screen.queryByTestId('record-form')).not.toBeInTheDocument();
    });

    it('отображает VolunteerForm при formType = volunteer', () => {
        store.dispatch(setFormType('volunteer'));

        renderModalForm();

        expect(screen.getByTestId('volunteer-form')).toBeInTheDocument();
        expect(screen.queryByTestId('record-form')).not.toBeInTheDocument();
    });

    it('отображает SupportGroupForm при formType = supportGroup', () => {
        store.dispatch(setFormType('supportGroup'));

        renderModalForm();

        expect(screen.getByTestId('support-group-form')).toBeInTheDocument();
        expect(screen.queryByTestId('record-form')).not.toBeInTheDocument();
    });

    it('отображает RecordForm для неизвестного типа формы', () => {
        store.dispatch(setFormType('unknown'));

        renderModalForm();

        expect(screen.getByTestId('record-form')).toBeInTheDocument();
    });

    it('отображает кнопку закрытия', () => {
        renderModalForm();

        expect(screen.getByRole('button', { name: 'Закрыть' })).toBeInTheDocument();
    });

    it('закрывает модальное окно при нажатии на крестик', () => {
        store.dispatch({ type: 'app/changeModalState' });

        renderModalForm();

        expect(store.getState().app.isOpenModal).toBe(true);

        fireEvent.click(screen.getByRole('button', { name: 'Закрыть' }));

        expect(store.getState().app.isOpenModal).toBe(false);
    });
});