import {
    Contribution,
    ContributionByLast12Months,
    ContributionByYear,
    ContributionResponse,
    ContributionStreakData,
    ExtendedContributionData,
    StreakCountParams,
    StreakCountResult
} from "../interfaces/github.api.interface";
import { inject, Injectable } from "@angular/core";
import { environment } from "../../../environments/environment";
import axios from "axios";
import { DateTimeService } from "../../services/datetime.service";
import { DateComparedParams } from "../../utils/interfaces/datetime.interface";
import { ComparisonOperator } from "../../utils/enums/comparison-operator.enum";

@Injectable({
    providedIn: 'root'
})
export class GitHubApiService {

    private readonly dt = inject(DateTimeService);

    private readonly domain = environment.API_CONTRIBUTION_URL.trim();

    async getContributionData(): Promise<ExtendedContributionData | null> {
        const response = await axios.get<ContributionResponse>(this.domain);
        return response ? this.mapContributionData(response.data) : null;
    }

    mapContributionData(data: ContributionResponse): ExtendedContributionData {
        const annualData: ContributionByYear[] = this.mapAnnualContributions(data);
        const streakData: ContributionStreakData = this.mapStreaks(annualData);
        return {
            numByYear: data.total,
            annual: annualData,
            last12Months: this.mapLast12MonthsContributions(annualData),
            max: streakData.max,
            curr: streakData.curr,
        };
    }

    mapAnnualContributions(data: ContributionResponse): ContributionByYear[] {
        const annualData: ContributionByYear[] = [];
        const source: Contribution[] = structuredClone(data.contributions);

        // Filter raw contributions by year-keys (reverse due to ASC order) in "total" obj.
        const yearsInOrder = Object.keys(data.total).reverse();
        yearsInOrder.forEach((year: string) => {
            const annualContributions: Contribution[] = [];
            let annualTotal = 0;
            while(source.length > 0) {
                const currTimestamp = new Date(`${source[0].date}T00:00:00`);
                const currElementYear = currTimestamp.getFullYear();
                const compareYear = Number(year);

                if (currElementYear !== compareYear) {
                    break;
                }

                annualContributions.push(source[0]);
                annualTotal += source[0].count;

                // Shorten list of contributions to start loop with new year on respective data.
                source.splice(0, 1);
            }
            annualData.push({ year: Number(year), data: annualContributions, total: annualTotal });
        });

        return annualData;
    }

    private mapLast12MonthsContributions(source: ContributionByYear[]): ContributionByLast12Months {
        const today = this.dt.getToday12AM() as Date;
        const dataByYear = structuredClone(source);
        const last12MonthsData: Contribution[] = [];
        let numOfContributions = 0;

        dataByYear[0].data.forEach((contribution: Contribution) => {
            const paramsCurrIsPastOrFutureOfToday: DateComparedParams = {
                dateA: new Date(`${contribution.date}T00:00:00`).toUTCString(),
                dateB: today.toUTCString(),
                operator: ComparisonOperator.LESSOREQUAL
            };
            if (this.dt.isDateCompared(paramsCurrIsPastOrFutureOfToday)) {
                // Collect all contributions of looped year except FUTURE days.
                last12MonthsData.unshift(contribution);
                numOfContributions += contribution.count;
            }
        });
        // Get difference of days from last year to fill up for 12 months + current week.
        const lastDayOfCurrYear: Date = new Date(dataByYear[0].data[dataByYear[0].data.length-1].date);
        const numOfMissingDays = Math.floor(this.dt.calcDiffInDays(today, lastDayOfCurrYear));
        const missingDays: Contribution[] = dataByYear[1].data.reverse().slice(0, numOfMissingDays);

        last12MonthsData.push(...(missingDays));
        numOfContributions += missingDays.reduce((sum, contribution) => sum + contribution.count, 0);

        return { data: last12MonthsData.reverse(), total: numOfContributions };
    }

    private mapStreaks(source: ContributionByYear[]): ContributionStreakData {
        const today = this.dt.getToday12AM() as Date;
        const streak = { countMax: 0, countCurr: 0, max: 0, curr: 0 };
        let isProcessingCurr = true;

        source.forEach((annualData: ContributionByYear) => {
            structuredClone(annualData.data).reverse().forEach((contribution: Contribution) => {
                // Map current streak (applies to latest streak until today or yesterday only).
                if (isProcessingCurr) {
                    const paramsIsPastOfCurr: DateComparedParams = {
                        dateA: new Date(`${contribution.date}T00:00:00`).toUTCString(),
                        dateB: today.toUTCString(),
                        operator: ComparisonOperator.LESSOREQUAL
                    };

                    // Accept today with 0, as streak data can be added until midnight.
                    if (`${contribution.date}T00:00:00` === this.dt.getToday12AM(true)) {
                        streak.curr = contribution.count > 0 ? 1 : 0;
                        streak.countCurr = streak.curr;
                    } else if (this.dt.isDateCompared(paramsIsPastOfCurr)) {
                        const params: StreakCountParams = { contribution: contribution, counter: streak.countCurr, max: streak.curr };
                        const resultCurr: StreakCountResult = this.countStreak(params);
                        streak.countCurr = resultCurr.counter;
                        streak.curr = resultCurr.max;

                        // End on first day with 0 that is in the past of today.
                        isProcessingCurr = streak.countCurr === 0 ? false : true;
                    }
                }

                // Map longest streak within all available contributions.
                const params: StreakCountParams = { contribution: contribution, counter: streak.countMax, max: streak.max };
                const resultMax: StreakCountResult = this.countStreak(params);
                streak.countMax = resultMax.counter;
                streak.max = resultMax.max;
            });
        });

        return { max: streak.max, curr: streak.curr };
    }

    private countStreak(param: StreakCountParams): StreakCountResult {
        if (param.contribution.count === 0) {
            param.max = param.counter > 0 && param.counter > param.max ? param.counter : param.max;
        }
        param.counter = param.contribution.count > 0 ? param.counter + 1 : 0;

        return { max: param.max, counter: param.counter };
    }
}