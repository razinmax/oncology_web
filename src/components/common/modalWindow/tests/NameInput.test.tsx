
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import store, { changeName } from '../../../../services/store.ts';
import { NameInput } from '../NameInput.tsx';

describe('NameInput', () => {
    beforeEach(() => {
        store.dispatch(changeName(''));
    });

    const renderComponent = () => {
        render(
            <Provider store={store}>
                <NameInput />
            </Provider>
        );
    };

    it('отображает поле ввода имени', () => {
        renderComponent();

        expect(screen.getByLabelText('Имя:')).toBeInTheDocument();
    });

    it('отображает значение из Redux', () => {
        store.dispatch(changeName('Иванов Иван'));

        renderComponent();

        expect(screen.getByLabelText('Имя:')).toHaveValue('Иванов Иван');
    });

    it('обновляет имя при вводе корректного значения', async () => {
        const user = userEvent.setup();
        renderComponent();

        const input = screen.getByLabelText('Имя:');
        await user.type(input, 'Иванов Иван');

        expect(input).toHaveValue('Иванов Иван');
        expect(store.getState().form.name).toBe('Иванов Иван');
    });

    it('нормализует несколько пробелов подряд', async () => {
        const user = userEvent.setup();
        renderComponent();

        const input = screen.getByLabelText('Имя:');
        await user.type(input, 'Иванов  Иван');

        expect(store.getState().form.name).toBe('Иванов Иван');
    });

    it('не принимает недопустимые символы', async () => {
        const user = userEvent.setup();
        renderComponent();

        const input = screen.getByLabelText('Имя:');
        await user.type(input, 'Иван123');

        expect(store.getState().form.name).toBe('Иван');
    });
});
