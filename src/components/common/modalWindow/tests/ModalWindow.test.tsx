
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import store, { changeModalState } from '../../../../services/store.ts';
import { ModalWindow } from '../ModalWindow.tsx';

vi.mock('@gravity-ui/uikit', () => ({
    Modal: ({
        open,
        onOpenChange,
        children,
    }: {
        open: boolean;
        onOpenChange: () => void;
        children: React.ReactNode;
    }) => (
        open ? (
            <div data-testid="mock-modal">
                <button
                    type="button"
                    onClick={onOpenChange}
                    data-testid="close-modal"
                >
                    Закрыть
                </button>
                {children}
            </div>
        ) : null
    ),
}));

vi.mock('../ModalForm.tsx', () => ({
    ModalForm: () => <div data-testid="modal-form">ModalForm</div>,
}));

describe('ModalWindow', () => {
    beforeEach(() => {
        if (store.getState().app.isOpenModal) {
            store.dispatch(changeModalState());
        }
    });

    const renderModal = () =>
        render(
            <Provider store={store}>
                <ModalWindow />
            </Provider>
        );

    it('не отображает содержимое, когда модальное окно закрыто', () => {
        renderModal();

        expect(screen.queryByTestId('mock-modal')).not.toBeInTheDocument();
        expect(screen.queryByTestId('modal-form')).not.toBeInTheDocument();
    });

    it('отображает ModalForm, когда модальное окно открыто', () => {
        store.dispatch(changeModalState());

        renderModal();

        expect(screen.getByTestId('mock-modal')).toBeInTheDocument();
        expect(screen.getByTestId('modal-form')).toBeInTheDocument();
    });

    it('закрывает модальное окно при вызове onOpenChange', () => {
        store.dispatch(changeModalState());

        renderModal();

        expect(store.getState().app.isOpenModal).toBe(true);

        fireEvent.click(screen.getByTestId('close-modal'));

        expect(store.getState().app.isOpenModal).toBe(false);
        expect(screen.queryByTestId('mock-modal')).not.toBeInTheDocument();
    });
});