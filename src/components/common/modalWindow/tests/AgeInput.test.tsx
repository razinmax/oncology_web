
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import store, {
    changeAge,
    changeIsAgeWrong,
} from '../../../../services/store.ts';
import { AgeInput } from '../AgeInput.tsx';

describe('AgeInput', () => {
    beforeEach(() => {
        store.dispatch(changeAge(''));
        store.dispatch(changeIsAgeWrong(false));
    });

    const renderComponent = () => {
        render(
            <Provider store={store}>
                <AgeInput />
            </Provider>
        );
    };

    it('отображает поле ввода возраста', () => {
        renderComponent();

        expect(screen.getByLabelText('Возраст:')).toBeInTheDocument();
    });

    it('отображает значение из Redux', () => {
        store.dispatch(changeAge('25'));

        renderComponent();

        expect(screen.getByLabelText('Возраст:')).toHaveValue('25');
    });

    it('принимает возраст 18', async () => {
        const user = userEvent.setup();
        renderComponent();

        const input = screen.getByLabelText('Возраст:');
        await user.type(input, '18');

        expect(store.getState().form.age).toBe('18');
        expect(store.getState().form.isAgeWrong).toBe(false);
    });

    it('принимает максимальный возраст 122', async () => {
        const user = userEvent.setup();
        renderComponent();

        const input = screen.getByLabelText('Возраст:');
        await user.type(input, '122');

        expect(store.getState().form.age).toBe('122');
        expect(store.getState().form.isAgeWrong).toBe(false);
    });

    it('помечает возраст меньше 18 как ошибочный', async () => {
        const user = userEvent.setup();
        renderComponent();

        const input = screen.getByLabelText('Возраст:');
        await user.type(input, '17');

        expect(store.getState().form.age).toBe('17');
        expect(store.getState().form.isAgeWrong).toBe(true);
    });

    it('не принимает возраст больше 122', async () => {
        const user = userEvent.setup();
        renderComponent();

        const input = screen.getByLabelText('Возраст:');
        await user.type(input, '123');

        // Последняя цифра не должна попасть в состояние.
        expect(store.getState().form.age).toBe('12');
    });

    it('не принимает нечисловые символы', async () => {
        const user = userEvent.setup();
        renderComponent();

        const input = screen.getByLabelText('Возраст:');
        await user.type(input, 'abc');

        expect(store.getState().form.age).toBe('');
    });

    it('снимает ошибку при потере фокуса, если возраст допустимый', () => {
        store.dispatch(changeAge('18'));
        store.dispatch(changeIsAgeWrong(true));

        renderComponent();

        const input = screen.getByLabelText('Возраст:');
        fireEvent.blur(input);

        expect(store.getState().form.isAgeWrong).toBe(false);
    });
});
