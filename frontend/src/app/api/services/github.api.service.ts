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
        const last12MonthsData: Contribution[] = [];
        let last12MonthsTotal = 0;

        const dataByYear = structuredClone(source);
        const today = this.dt.now();
        dataByYear[0].data.forEach((contribution: Contribution) => {
            const paramsCurrIsPastOrFutureOfToday: DateComparedParams = {
                dateA: new Date(`${contribution.date}T00:00:00`).toUTCString(),
                dateB: today.toUTCString(),
                operator: ComparisonOperator.LESSOREQUAL
            };
            if (this.dt.isDateCompared(paramsCurrIsPastOrFutureOfToday)) {
                // Collect all contributions of looped year except FUTURE days.
                last12MonthsData.push(contribution);
                last12MonthsTotal += contribution.count;
            }
        });

        // Modulu to fill first week of data.
        const currDayIndex = (new Date(last12MonthsData.reverse()[0].date).getUTCDay() + 6) % 7;

        // Get rest to fill up for 12 months + current week.
        const numOfMissingDays = ((7 * 56) + (currDayIndex - 2) - dataByYear[0].data.length);
        const missingDays = dataByYear[1].data.reverse().slice(0, numOfMissingDays);
        last12MonthsData.push(...(missingDays));
        last12MonthsTotal += missingDays.reduce((sum, contribution) => sum + contribution.count, 0);

        return { data: last12MonthsData.reverse(), total: last12MonthsTotal };
    }

    private mapStreaks(source: ContributionByYear[]): ContributionStreakData {
        const today = this.dt.now();
        let isProcessingCurr = true;
        let countMax = 0;
        let countCurr = 0;
        let max = 0;
        let curr = 0;

        source.forEach((annualData: ContributionByYear) => {
            structuredClone(annualData.data).reverse().forEach((contribution: Contribution) => {
                // Map current streak (applies to latest streak until today or yesterday only).
                if (isProcessingCurr) {
                    const paramsIsPastOfCurr: DateComparedParams = {
                        dateA: new Date(`${contribution.date}T00:00:00`).toUTCString(),
                        dateB: today.toUTCString(),
                        operator: ComparisonOperator.LESSOREQUAL
                    };

                    // Accept today with 0 as streak data can be added until midnight.
                    if (`${contribution.date}T00:00:00` === this.dt.getToday12AM(true)) {
                        curr = contribution.count > 0 ? 1 : 0;
                        countCurr = curr;
                    } else if (this.dt.isDateCompared(paramsIsPastOfCurr)) {
                        const params: StreakCountParams = { contribution: contribution, counter: countCurr, max: curr };
                        const resultCurr: StreakCountResult = this.countStreak(params);
                        countCurr = resultCurr.counter;
                        curr = resultCurr.max;

                        // End on first day with 0 in past of today.
                        isProcessingCurr = countCurr === 0 ? false : true;
                    }
                }

                // Map longest streak through all available data.
                const params: StreakCountParams = { contribution: contribution, counter: countMax, max: max };
                const resultMax: StreakCountResult = this.countStreak(params);
                countMax = resultMax.counter;
                max = resultMax.max;
            });
        });

        return { curr: curr, max: max };
    }

    private countStreak(param: StreakCountParams): StreakCountResult {
        if (param.contribution.count > 0) {
            param.counter++;
        } else {
            param.max = param.counter > 0 && param.counter > param.max ? param.counter : param.max;
            param.counter = 0;
        }

        return { counter: param.counter, max: param.max };
    }
}