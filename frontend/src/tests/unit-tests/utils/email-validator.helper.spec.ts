import * as EmailValidators from "../../../app/utils/helper/email-validators.helper";

describe('Unit-tests (validation), priority: synonym EmailValidators', () => {

    describe('Priority: fn validateEmailSeparator()', () => {

        describe('Testing valid fn calls', () => {

            test('Params: <email> = max.muster@gmail.com', () => {
                const mockParam_email = 'max.muster@gmail.com';

                expect(
                    EmailValidators.validateEmailSeparator(mockParam_email)
                ).toBe(null);
            })
        })

        describe('Testing invalid fn calls', () => {

            test('Validator: email-at-separator, params: <email> = abcgmail.com', () => {
                const mockParam_email = 'abcgmail.com';

                expect(
                    EmailValidators.validateEmailSeparator(mockParam_email)
                ).toStrictEqual({ kind: 'email-at-separator' });
            })

            test('Validator: email-domain-separator, params: <email> = abc@gmail', () => {
                const mockParam_email = 'abc@gmail';

                expect(
                    EmailValidators.validateEmailSeparator(mockParam_email)
                ).toStrictEqual({ kind: 'email-domain-separator' });
            })
        })
    })

    describe('Priority: fn validateEmailLength()', () => {

        describe('Testing valid fn calls', () => {

            test('Params: <email> = user@domain.com', () => {
                const mockParam_email = 'user@domain.com';
                const mockParam_posATsign = 4;
                const testFn = EmailValidators.validateEmailLength(mockParam_email, mockParam_posATsign);

                expect(testFn).toBe(null);
            })
        })

        describe('Testing invalid fn calls', () => {

            test('Validator: minlength, params: <email> = a@b.c', () => {
                const min = 6;
                const mockParam_email = 'a@b.c';
                const mockParam_posATsign = 1;

                expect(
                    EmailValidators.validateEmailLength(mockParam_email, mockParam_posATsign)
                ).toStrictEqual({ kind: 'minlength', message: String(min) });
            })

            test('Validator: maxlength, params: <email> = a@<long>', () => {
                const max = 254;
                const longContext = String('').padStart(max, 'a');
                const mockParam_email = 'a@' + longContext;
                const mockParam_posATsign = 1;

                expect(
                    EmailValidators.validateEmailLength(mockParam_email, mockParam_posATsign)
                ).toStrictEqual({ kind: 'maxlength', message: String(max) });
            })

            test('Validator: email-local-min, params: <email> = @domain.com', () => {
                const mockParam_email = '@domain.com';
                const mockParam_posATsign = 0;

                expect(
                    EmailValidators.validateEmailLength(mockParam_email, mockParam_posATsign)
                ).toStrictEqual({ kind: 'email-local-min' });
            })

            test('Validator: email-local-max, params: <email> = <long>@domain.com', () => {
                const max = 64;
                const longContext = String('').padStart(max, 'a');
                const mockParam_email = longContext + 'a@domain.com';
                const mockParam_posATsign = 65;

                expect(
                    EmailValidators.validateEmailLength(mockParam_email, mockParam_posATsign)
                ).toStrictEqual({ kind: 'email-local-max', message: String(max) });
            })

            test('Validator: email-domain-min, params: <email> = abcd@.de', () => {
                const mockParam_email = 'abcd@.de';
                const mockParam_posATsign = 4;

                expect(
                    EmailValidators.validateEmailLength(mockParam_email, mockParam_posATsign)
                ).toStrictEqual({ kind: 'email-domain-min' });
            })

            test('Validator: email-tld-min, params: <email> = abc@abc.d', () => {
                const min = 2;
                const mockParam_email = 'abc@abc.d';
                const mockParam_posATsign = 3;

                expect(
                    EmailValidators.validateEmailLength(mockParam_email, mockParam_posATsign)
                ).toStrictEqual({ kind: 'email-tld-min', message: String(min) });
            })

            test('Validator: email-tld-max, params: <email> = abc@abc.d<long>', () => {
                const max = 63;
                const longContext = String('').padStart(max, 'a');
                const mockParam_email = 'abc@abc.d' + longContext;
                const mockParam_posATsign = 3;

                expect(
                    EmailValidators.validateEmailLength(mockParam_email, mockParam_posATsign)
                ).toStrictEqual({ kind: 'email-tld-max', message: String(max) });
            })
        })
    })

    describe('Priority: fn validateEmailPolicies()', () => {

        describe('Testing valid fn calls', () => {

            test('Params: <email> = max.muster@gmail.com', () => {
                const mockParam_email = 'max.muster@gmail.com';

                expect(
                    EmailValidators.validateEmailPolicies(mockParam_email)
                ).toBe(null);
            })
        })

        describe('Testing invalid fn calls', () => {

            test('Validator: email-policy, params: <email> = max muster@gmail.com', () => {
                const mockParam_email = 'max muster@gmail.com';

                expect(
                    EmailValidators.validateEmailPolicies(mockParam_email)
                ).toStrictEqual({ kind: 'email-policy', message: ' ' });
            })

            test('Validator: email-policy, params: <email> = noreply@gmail.com', () => {
                const mockParam_email = 'noreply@gmail.com';

                expect(
                    EmailValidators.validateEmailPolicies(mockParam_email)
                ).toStrictEqual({ kind: 'email-policy', message: 'noreply' });
            })

            test('Validator: email-policy, params: <email> = de<mo@gmail.com', () => {
                const mockParam_email = 'de<mo@gmail.com';

                expect(
                    EmailValidators.validateEmailPolicies(mockParam_email)
                ).toStrictEqual({ kind: 'email-policy', message: '<' });
            })
        })
    })
})