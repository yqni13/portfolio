export interface ContributionResponse {
    total: Record<string, number>,
    contributions: Contribution[]
}

export interface Contribution {
    date: string,
    count: number,
    level: number
}

export interface ContributionByYear {
    year: number,
    data: Contribution[]
    total: number
}

export interface ContributionByLast12Months {
    data: Contribution[],
    total: number
}

export interface ContributionStreakData {
    curr: number,
    max: number
}

export interface ExtendedContributionData extends ContributionStreakData {
    numByYear: Record<string, number>,
    annual: ContributionByYear[],
    last12Months: ContributionByLast12Months,
}

export interface StreakCountParams {
    contribution: Contribution,
    counter: number,
    max: number
}

export interface StreakCountResult {
    counter: number,
    max: number
}