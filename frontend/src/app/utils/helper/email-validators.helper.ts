import { SchemaPath, validate, ValidationResult } from "@angular/forms/signals";

/**
 * [v2.7.4] - validate email in separators/length/syntax (basics only)
 * TODO(yqni13): add more detailed validation with all special rules/guidelines
 */

export function validateEmail(path: SchemaPath<string>) {
    validate(path, ({value}) => {
        const firstValidation = validateEmailSeparator(value());
        if (firstValidation !== null) {
            return firstValidation;
        }

        const posATsign: number = value().indexOf('@');
        const validation = {
            length: () => validateEmailLength(value(), posATsign),
            policy: () => validateEmailPolicies(value())
        };

        let result: ValidationResult | null = null;
        for (const fn of Object.values(validation)) {
            const validation: ValidationResult | null = fn();
            if (validation) {
                result = validation;
                break;
            }
        }
        
        return result;
    });
}

export function validateEmailSeparator(email: string): ValidationResult | null {
    if ((email.split('@').length - 1) < 1) {
        return { kind: 'email-at-separator' };
    }

    const posATsign: number = email.indexOf('@');
    const domainPart = email.substring(posATsign + 1);
    if(!domainPart.includes('.')) {
        return { kind: 'email-domain-separator' };
    }

    return null;
}

export function validateEmailLength(email: string, posATsign: number): ValidationResult | null {
    // Min: local (1) + "@" + domain (1) + "." + tld (2) => 6 chars.
    // Max: 256 - "<" - ">" => 254 chars.
    if(email.length < 6) {
        return { kind: 'minlength', message: '6' };
    } else if(email.length > 254) {
        return { kind: 'maxlength', message: '254' };
    }

    const local = email.substring(0, posATsign);
    if(local.length < 1) {
        return { kind: 'email-local-min' };
    } else if (local.length > 64) {
        return { kind: 'email-local-max', message: '64' };
    }

    // Domain max check validated by total maxlength.
    const domainPart = email.substring(posATsign+1);
    const domainSeparator = domainPart.indexOf('.');
    const tld = domainPart.substring(domainSeparator + 1);
    const domain = domainPart.substring(0, domainSeparator);
    if(domain.length < 1) {
        return { kind: 'email-domain-min' };
    }

    // const tld = domain.substring(domain.indexOf('.') + 1);
    if(tld.length < 2) {
        return { kind: 'email-tld-min', message: '2' };
    } else if (tld.length > 63) {
        return { kind: 'email-tld-max', message: '63' };
    }

    return null;
}

export function validateEmailPolicies(email: string): ValidationResult | null {
    const forbiddenKeywords = ['localhost', 'noreply', 'no-reply', ' ', '<', '>'];
    let result: ValidationResult | null = null;
    for (const keyword of forbiddenKeywords) {
        if (email.includes(keyword)) {
            result = { kind: 'email-policy', message: keyword };
            break;
        }
    }

    return result;
}