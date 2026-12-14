import { describe, it, expect } from 'vitest';
import { formatPhone, isPhoneValid } from '../phone';

describe('formatPhone', () => {
    it('форматирует номер из 10 цифр', () => {
        expect(formatPhone('9089397801')).toBe('+7 (908) 939-78-01');
    });

    it('форматирует номер с кодом страны +7', () => {
        expect(formatPhone('+7 908 939-78-01')).toBe('+7 (908) 939-78-01');
    });

    it('заменяет код страны 8 на +7', () => {
        expect(formatPhone('8 908 939-78-01')).toBe('+7 (908) 939-78-01');
    });

    it('не допускает больше 10 цифр после кода страны', () => {
        expect(formatPhone('9089397801999')).toBe('+7 (908) 939-78-01');
    });

    it('возвращает пустую строку для пустого ввода', () => {
        expect(formatPhone('')).toBe('');
    });

    it('обрабатывает ввод только кода страны', () => {
        expect(formatPhone('7')).toBe('+7 (');
    });
});

describe('isPhoneValid', () => {
    it('считает пустое поле допустимым', () => {
        expect(isPhoneValid('')).toBe(true);
    });

    it('принимает полный номер телефона', () => {
        expect(isPhoneValid('+7 (908) 939-78-01')).toBe(true);
    });

    it('отклоняет неполный номер', () => {
        expect(isPhoneValid('+7 (908) 939')).toBe(false);
    });

    it('отклоняет номер с лишними цифрами', () => {
        expect(isPhoneValid('+7 (908) 939-78-012')).toBe(false);
    });
});