export interface Validation {
    error: string,
    msg: string,
    mapping?: string[]
}

export interface ValidationResult {
    kind: string,
    message?: string
}