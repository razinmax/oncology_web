import { describe, it, expect } from 'vitest';
import { isValidName, isNumber } from '../commonHandlers';

describe('isValidName', () => {
    it('принимает русское имя', () => {
        expect(isValidName('Иван Иванов')).toBe(true);
    });

    it('принимает английское имя', () => {
        expect(isValidName('John Smith')).toBe(true);
    });

    it('принимает имя с дефисом', () => {
        expect(isValidName('Анна-Мария')).toBe(true);
    });

    it('принимает пустую строку', () => {
        expect(isValidName('')).toBe(true);
    });

    it('отклоняет цифры', () => {
        expect(isValidName('Иван123')).toBe(false);
    });

    it('отклоняет специальные символы', () => {
        expect(isValidName('Иван@')).toBe(false);
    });
});

describe('isNumber', () => {
    it('принимает одну цифру', () => {
        expect(isNumber('5')).toBe(true);
    });

    it('отклоняет несколько цифр', () => {
        expect(isNumber('55')).toBe(false);
    });

    it('отклоняет буквы', () => {
        expect(isNumber('a')).toBe(false);
    });

    it('отклоняет пустую строку', () => {
        expect(isNumber('')).toBe(false);
    });
});