
import { describe, it, expect, beforeEach , vi} from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';

import store, {
    changeName,
    changeAge,
    changeEmail,
    changePhone,
    changeAllowPhone,
    changeAllowEmail,
    changeAllowWhatsApp,
    changeAllowTelegram,
    changeIsAgeWrong,
    changeIsPhoneWrong,
    changeIsEmailWrong,
} from '../../../../services/store.ts';

vi.mock('../../../../services/api.ts', () => ({
    SignUpForConsultation: vi.fn(),
}));

import { SignUpForConsultation } from '../../../../services/api.ts';
import { RecordForm } from '../RecordForm.tsx';

describe('RecordForm', () => {
    beforeEach(() => {
        store.dispatch(changeName(''));
        store.dispatch(changeAge(''));
        store.dispatch(changeEmail(''));
        store.dispatch(changePhone(''));

        store.dispatch(changeAllowPhone(true));
        store.dispatch(changeAllowEmail(false));
        store.dispatch(changeAllowWhatsApp(false));
        store.dispatch(changeAllowTelegram(false));

        store.dispatch(changeIsAgeWrong(false));
        store.dispatch(changeIsPhoneWrong(false));
        store.dispatch(changeIsEmailWrong(false));
        vi.clearAllMocks();
    });

    const renderComponent = () => {
        render(
            <Provider store={store}>
                <RecordForm />
            </Provider>
        );
    };

    it('отображает все основные поля формы', () => {
        renderComponent();

        expect(screen.getByLabelText('Имя:')).toBeInTheDocument();
        expect(screen.getByLabelText('Возраст:')).toBeInTheDocument();
        expect(screen.getByLabelText('Номер телефона:')).toBeInTheDocument();
        expect(screen.getByLabelText('Email:')).toBeInTheDocument();

        expect(screen.getByRole('button', { name: 'Отправить' }))
            .toBeInTheDocument();
    });

    it('показывает ошибку, если имя не заполнено', async () => {
        const user = userEvent.setup();
        renderComponent();

        await user.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(
            await screen.findByText('Ошибка в поле Имя!')
        ).toBeInTheDocument();
    });

    it('показывает ошибку, если не выбран способ связи', async () => {
        const user = userEvent.setup();

        store.dispatch(changeName('Иван Иванов'));
        store.dispatch(changeAllowPhone(false));
        store.dispatch(changeAllowEmail(false));
        store.dispatch(changeAllowWhatsApp(false));
        store.dispatch(changeAllowTelegram(false));

        renderComponent();

        await user.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(
            await screen.findByText(
                'Должен быть указан хотя бы 1 способ связи!'
            )
        ).toBeInTheDocument();
    });

    it('проверяет обязательность номера телефона', async () => {
        const user = userEvent.setup();

        store.dispatch(changeName('Иван Иванов'));

        renderComponent();

        await user.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(
            await screen.findByText('Ошибка в поле Номер телефона!')
        ).toBeInTheDocument();
    });

    it('проверяет обязательность email', async () => {
        const user = userEvent.setup();

        store.dispatch(changeName('Иван Иванов'));
        store.dispatch(changeAllowPhone(false));
        store.dispatch(changeAllowEmail(true));

        renderComponent();

        await user.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(
            await screen.findByText('Ошибка в поле Email!')
        ).toBeInTheDocument();
    });

    it('проверяет формат введённого email', async () => {
        const user = userEvent.setup();

        store.dispatch(changeName('Иван Иванов'));
        store.dispatch(changeAllowPhone(false));
        store.dispatch(changeAllowEmail(true));

        renderComponent();

        const emailInput = screen.getByLabelText('Email:');

        await user.type(emailInput, 'invalid-email');

        expect(store.getState().form.isEmailWrong).toBe(true);

        await user.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(
            await screen.findByText('Ошибка в поле Email!')
        ).toBeInTheDocument();
    });

    it('делает телефон обязательным при выборе звонка', async () => {
        const user = userEvent.setup();

        store.dispatch(changeName('Иван Иванов'));
        store.dispatch(changeAllowPhone(false));
        store.dispatch(changeAllowWhatsApp(false));
        store.dispatch(changeAllowTelegram(false));
        store.dispatch(changeAllowEmail(false));

        renderComponent();

        await user.click(
            screen.getByRole('checkbox', { name: 'Позвонить по телефону' })
        );

        await waitFor(() => {
            expect(store.getState().form.isPhoneNecessary).toBe(true);
        });
    });

    it('делает email обязательным при выборе связи по почте', async () => {
        const user = userEvent.setup();

        store.dispatch(changeName('Иван Иванов'));

        renderComponent();

        await user.click(
            screen.getByRole('checkbox', { name: 'Написать на почту' })
        );

        await waitFor(() => {
            expect(store.getState().form.allowEmail).toBe(true);
            expect(store.getState().form.isEmailNecessary).toBe(true);
        });
    });

    it('успешно отправляет заявку', async () => {
        const user = userEvent.setup();

        vi.mocked(SignUpForConsultation).mockResolvedValue({
            status: 201,
        } as Response);

        store.dispatch(changeName('Иван Иванов'));
        store.dispatch(changePhone('+7 (999) 123-45-67'));

        renderComponent();

        await user.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(SignUpForConsultation).toHaveBeenCalledWith({
            patientName: 'Иван Иванов',
            patientAge: 0,
            patientPhoneNumber: '+7 (999) 123-45-67',
            patientEmail: null,
            communicationMethod: 1,
        });

        expect(
            await screen.findByText(/Заявка успешно отправлена/)
        ).toBeInTheDocument();
    });

    it('показывает ошибку при ответе сервера 400', async () => {
        const user = userEvent.setup();

        vi.mocked(SignUpForConsultation).mockResolvedValue({
            status: 400,
            json: async () => ({ message: 'Некорректные данные' }),
        } as Response);

        store.dispatch(changeName('Иван Иванов'));
        store.dispatch(changePhone('+7 (999) 123-45-67'));

        renderComponent();

        await user.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(
            await screen.findByText('Ошибка: Некорректные данные')
        ).toBeInTheDocument();
    });

    it('показывает общую ошибку при неожиданном статусе', async () => {
        const user = userEvent.setup();

        vi.mocked(SignUpForConsultation).mockResolvedValue({
            status: 500,
        } as Response);

        store.dispatch(changeName('Иван Иванов'));
        store.dispatch(changePhone('+7 (999) 123-45-67'));

        renderComponent();

        await user.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(
            await screen.findByText('Что-то пошло не так. Попробуйте позже.')
        ).toBeInTheDocument();
    });

    it('обрабатывает ошибку соединения с сервером', async () => {
        const user = userEvent.setup();

        vi.mocked(SignUpForConsultation).mockRejectedValue(
            new Error('Network error')
        );

        store.dispatch(changeName('Иван Иванов'));
        store.dispatch(changePhone('+7 (999) 123-45-67'));

        renderComponent();

        await user.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(
            await screen.findByText('Ошибка соединения с сервером.')
        ).toBeInTheDocument();
    });
});
