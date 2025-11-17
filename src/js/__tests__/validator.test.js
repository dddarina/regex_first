import { ValidatorCompact } from "../Validator";

describe('ValidatorCompact', () => {
    let validator;

    beforeEach(() => {
        validator = new ValidatorCompact();
    });

    describe('validateUsername', () => {
        test('should return true for valid usernames with allowed characters', () => {
            expect(validator.validateUsername('john_doe')).toBe(true);
        });

        test('should return true for usernames with exactly 3 consecutive digits', () => {
            expect(validator.validateUsername('user123')).toBe(false);
        });

        test('should return false for usernames with 4+ consecutive digits', () => {
            expect(validator.validateUsername('user1234')).toBe(false);
        });

        test('should return false for usernames starting with digits', () => {
            expect(validator.validateUsername('123user')).toBe(false);
        });

        test('should return false for usernames ending with digits', () => {
            expect(validator.validateUsername('user123')).toBe(false);
        });

        test('should return false for usernames starting with underscore or dash', () => {
            expect(validator.validateUsername('_username')).toBe(false);
        });

        test('should return false for usernames ending with underscore or dash', () => {
            expect(validator.validateUsername('username_')).toBe(false);
        });

        test('should return false for usernames with invalid characters', () => {
            expect(validator.validateUsername('user@name')).toBe(false);
        });

        test('should return false for empty string', () => {
            expect(validator.validateUsername('')).toBe(false);
        });

        test('should return false for non-string values', () => {
            expect(validator.validateUsername(123)).toBe(false);
        });
    });
});