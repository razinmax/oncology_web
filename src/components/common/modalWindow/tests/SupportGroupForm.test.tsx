
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import store, {
    changeName,
    changeAge,
    changeIsAgeWrong,
    changePhone,
    changeEmail,
    changeIsPhoneWrong,
    changeIsEmailWrong,
    changeStatus,
    changeReviewText,
    changeAllowPhone,
    changeAllowWhatsApp,
    changeAllowTelegram,
    changeAllowEmail,
} from '../../../../services/store.ts';
import { SupportGroupForm } from '../SupportGroupForm.tsx';

vi.mock('../../../../services/api.ts', () => ({
    SignUpForSupportGroup: vi.fn(),
}));

import { SignUpForSupportGroup } from '../../../../services/api.ts';

function renderComponent() {
    return render(
        <Provider store={store}>
            <SupportGroupForm />
        </Provider>
    );
}

function fillValidForm() {
    store.dispatch(changeName('Иван Иванов'));
    store.dispatch(changeAge('25'));
    store.dispatch(changeIsAgeWrong(false));
    store.dispatch(changePhone('+7 (999) 123-45-67'));
    store.dispatch(changeIsPhoneWrong(false));
    store.dispatch(changeEmail(''));
    store.dispatch(changeIsEmailWrong(false));
}

describe('SupportGroupForm', () => {
    beforeEach(() => {
        vi.resetAllMocks();

        store.dispatch(changeName(''));
        store.dispatch(changeAge(''));
        store.dispatch(changeIsAgeWrong(false));

        store.dispatch(changePhone(''));
        store.dispatch(changeEmail(''));
        store.dispatch(changeIsPhoneWrong(false));
        store.dispatch(changeIsEmailWrong(false));

        store.dispatch(changeStatus(''));
        store.dispatch(changeReviewText(''));

        store.dispatch(changeAllowPhone(true));
        store.dispatch(changeAllowWhatsApp(false));
        store.dispatch(changeAllowTelegram(false));
        store.dispatch(changeAllowEmail(false));
    });

    it('отображает все основные поля формы', () => {
        renderComponent();

        expect(screen.getByLabelText('Имя:')).toBeInTheDocument();
        expect(screen.getByLabelText('Возраст:')).toBeInTheDocument();
        expect(screen.getByLabelText('Номер телефона:')).toBeInTheDocument();
        expect(screen.getByLabelText('Email:')).toBeInTheDocument();

        expect(screen.getByText('Как с Вами связаться?')).toBeInTheDocument();
        expect(screen.getByText('Позвонить по телефону')).toBeInTheDocument();
        expect(screen.getByText('Написать в WhatsApp')).toBeInTheDocument();
        expect(screen.getByText('Написать в Telegram')).toBeInTheDocument();
        expect(screen.getByText('Написать на почту')).toBeInTheDocument();

        expect(screen.getByRole('button', { name: 'Отправить' })).toBeInTheDocument();
    });

    it('показывает ошибку, если имя не заполнено', async () => {
        renderComponent();

        fireEvent.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(await screen.findByText('Ошибка в поле Имя!')).toBeInTheDocument();
        expect(SignUpForSupportGroup).not.toHaveBeenCalled();
    });

    it('показывает ошибку при некорректном возрасте', async () => {
        fillValidForm();
        store.dispatch(changeAge('17'));
        store.dispatch(changeIsAgeWrong(true));

        renderComponent();

        fireEvent.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(await screen.findByText('Ошибка в поле Возраст!')).toBeInTheDocument();
        expect(SignUpForSupportGroup).not.toHaveBeenCalled();
    });

    it('показывает ошибку, если не выбран способ связи', async () => {
        fillValidForm();

        store.dispatch(changeAllowPhone(false));
        store.dispatch(changeAllowWhatsApp(false));
        store.dispatch(changeAllowTelegram(false));
        store.dispatch(changeAllowEmail(false));

        renderComponent();

        fireEvent.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(
            await screen.findByText('Должен быть указан хотя бы 1 способ связи!')
        ).toBeInTheDocument();

        expect(SignUpForSupportGroup).not.toHaveBeenCalled();
    });

    it('показывает ошибку, если обязательный телефон не заполнен', async () => {
        store.dispatch(changeName('Иван Иванов'));

        renderComponent();

        fireEvent.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(
            await screen.findByText('Ошибка в поле Номер телефона!')
        ).toBeInTheDocument();

        expect(SignUpForSupportGroup).not.toHaveBeenCalled();
    });

    it('показывает ошибку, если обязательный email не заполнен', async () => {
        store.dispatch(changeName('Иван Иванов'));
        store.dispatch(changeAllowPhone(false));
        store.dispatch(changeAllowEmail(true));

        renderComponent();

        fireEvent.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(
            await screen.findByText('Ошибка в поле Email!')
        ).toBeInTheDocument();

        expect(SignUpForSupportGroup).not.toHaveBeenCalled();
    });

    it('показывает ошибку при неправильном номере телефона', async () => {
        store.dispatch(changeName('Иван Иванов'));
        store.dispatch(changePhone('123'));
        store.dispatch(changeIsPhoneWrong(true));

        renderComponent();

        fireEvent.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(
            await screen.findByText('Ошибка в поле Номер телефона!')
        ).toBeInTheDocument();

        expect(SignUpForSupportGroup).not.toHaveBeenCalled();
    });

    it('показывает ошибку при неправильном формате email', async () => {
        store.dispatch(changeName('Иван Иванов'));
        store.dispatch(changeAllowPhone(false));
        store.dispatch(changeAllowEmail(true));
        store.dispatch(changeEmail('invalid-email'));
        store.dispatch(changeIsEmailWrong(true));

        renderComponent();

        fireEvent.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(
            await screen.findByText('Ошибка в поле Email!')
        ).toBeInTheDocument();

        expect(SignUpForSupportGroup).not.toHaveBeenCalled();
    });

    it('успешно отправляет заявку', async () => {
        fillValidForm();

        vi.mocked(SignUpForSupportGroup).mockResolvedValue({
            status: 201,
        } as Response);

        renderComponent();

        fireEvent.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(
            await screen.findByText(/Заявка успешно отправлена/)
        ).toBeInTheDocument();

        expect(SignUpForSupportGroup).toHaveBeenCalledWith({
            applicantName: 'Иван Иванов',
            applicantAge: 25,
            applicantPhoneNumber: '+7 (999) 123-45-67',
            applicantEmail: null,
            communicationMethod: 1,
        });
    });

    it('правильно формирует комбинацию способов связи', async () => {
        fillValidForm();

        store.dispatch(changeAllowPhone(false));
        store.dispatch(changeAllowWhatsApp(true));
        store.dispatch(changeAllowTelegram(true));
        store.dispatch(changeAllowEmail(true));
        store.dispatch(changeEmail('ivan@example.com'));

        vi.mocked(SignUpForSupportGroup).mockResolvedValue({
            status: 201,
        } as Response);

        renderComponent();

        fireEvent.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(
            await screen.findByText(/Заявка успешно отправлена/)
        ).toBeInTheDocument();

        expect(SignUpForSupportGroup).toHaveBeenCalledWith({
            applicantName: 'Иван Иванов',
            applicantAge: 25,
            applicantPhoneNumber: '+7 (999) 123-45-67',
            applicantEmail: 'ivan@example.com',
            communicationMethod: 14,
        });
    });

    it('показывает ошибку при ответе сервера 400', async () => {
        fillValidForm();

        vi.mocked(SignUpForSupportGroup).mockResolvedValue({
            status: 400,
            json: async () => ({ message: 'Некорректные данные' }),
        } as Response);

        renderComponent();

        fireEvent.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(
            await screen.findByText('Ошибка: Некорректные данные')
        ).toBeInTheDocument();
    });

    it('показывает общую ошибку при ответе сервера 500', async () => {
        fillValidForm();

        vi.mocked(SignUpForSupportGroup).mockResolvedValue({
            status: 500,
        } as Response);

        renderComponent();

        fireEvent.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(
            await screen.findByText('Что-то пошло не так. Попробуйте позже.')
        ).toBeInTheDocument();
    });

    it('обрабатывает ошибку соединения с сервером', async () => {
        fillValidForm();

        vi.mocked(SignUpForSupportGroup).mockRejectedValue(
            new Error('Network error')
        );

        renderComponent();

        fireEvent.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(
            await screen.findByText('Ошибка соединения с сервером.')
        ).toBeInTheDocument();
    });
});