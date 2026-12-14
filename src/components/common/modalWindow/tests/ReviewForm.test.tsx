
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import store, {
    changeName,
    changeAge,
    changeIsAgeWrong,
    changeStatus,
    changeReviewText,
} from '../../../../services/store.ts';
import { ReviewForm } from '../ReviewForm.tsx';

vi.mock('../../../../services/api.ts', () => ({
    LeaveReview: vi.fn(),
}));

import { LeaveReview } from '../../../../services/api.ts';

function renderComponent() {
    return render(
        <Provider store={store}>
            <ReviewForm />
        </Provider>
    );
}

function fillValidForm(status = 'Пациент') {
    store.dispatch(changeName('Иван Иванов'));
    store.dispatch(changeAge(''));
    store.dispatch(changeIsAgeWrong(false));
    store.dispatch(changeStatus(status));
    store.dispatch(changeReviewText('Мой отзыв о работе организации.'));
}

describe('ReviewForm', () => {
    beforeEach(() => {
        vi.resetAllMocks();

        store.dispatch(changeName(''));
        store.dispatch(changeAge(''));
        store.dispatch(changeIsAgeWrong(false));
        store.dispatch(changeStatus(''));
        store.dispatch(changeReviewText(''));
    });

    it('отображает все основные поля формы', () => {
        renderComponent();

        expect(screen.getByLabelText('Имя:')).toBeInTheDocument();
        expect(screen.getByLabelText('Возраст:')).toBeInTheDocument();
        expect(screen.getByText('Статус:')).toBeInTheDocument();
        expect(screen.getByPlaceholderText('Текст отзыва...')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Отправить' })).toBeInTheDocument();
    });

    it('показывает ошибку, если имя не заполнено', async () => {
        renderComponent();

        fireEvent.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(await screen.findByText('Ошибка в поле Имя!')).toBeInTheDocument();
        expect(LeaveReview).not.toHaveBeenCalled();
    });

    it('показывает ошибку при некорректном возрасте', async () => {
        fillValidForm();
        store.dispatch(changeAge('17'));
        store.dispatch(changeIsAgeWrong(true));

        renderComponent();

        fireEvent.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(await screen.findByText('Ошибка в поле Возраст!')).toBeInTheDocument();
        expect(LeaveReview).not.toHaveBeenCalled();
    });

    it('показывает ошибку, если статус не выбран', async () => {
        store.dispatch(changeName('Иван Иванов'));
        store.dispatch(changeReviewText('Мой отзыв.'));

        renderComponent();

        fireEvent.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(await screen.findByText('Не выбран статус!')).toBeInTheDocument();
        expect(LeaveReview).not.toHaveBeenCalled();
    });

    it('показывает ошибку, если текст отзыва пустой', async () => {
        store.dispatch(changeName('Иван Иванов'));
        store.dispatch(changeStatus('Пациент'));

        renderComponent();

        fireEvent.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(
            await screen.findByText('Поле с текстом отзыва не должно быть пустым!')
        ).toBeInTheDocument();

        expect(LeaveReview).not.toHaveBeenCalled();
    });

    it.each([
        ['Пациент', 0],
        ['Родственник пациента', 1],
        ['Другое', 2],
    ])('отправляет отзыв со статусом "%s"', async (status, expectedStatus) => {
        fillValidForm(status);

        vi.mocked(LeaveReview).mockResolvedValue({
            status: 201,
        } as Response);

        renderComponent();

        fireEvent.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(await screen.findByText(/Отзыв успешно отправлен/)).toBeInTheDocument();

        expect(LeaveReview).toHaveBeenCalledWith({
            reviewerName: 'Иван Иванов',
            reviewerAge: 0,
            reviewerStatus: expectedStatus,
            text: 'Мой отзыв о работе организации.',
        });
    });

    it('показывает ошибку при ответе сервера 400', async () => {
        fillValidForm();

        vi.mocked(LeaveReview).mockResolvedValue({
            status: 400,
            json: async () => ({ message: 'Некорректные данные' }),
        } as Response);

        renderComponent();

        fireEvent.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(await screen.findByText('Ошибка: Некорректные данные')).toBeInTheDocument();
    });

    it('показывает общую ошибку при неожиданном статусе сервера', async () => {
        fillValidForm();

        vi.mocked(LeaveReview).mockResolvedValue({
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

        vi.mocked(LeaveReview).mockRejectedValue(new Error('Network error'));

        renderComponent();

        fireEvent.click(screen.getByRole('button', { name: 'Отправить' }));

        expect(
            await screen.findByText('Ошибка соединения с сервером.')
        ).toBeInTheDocument();
    });
});
