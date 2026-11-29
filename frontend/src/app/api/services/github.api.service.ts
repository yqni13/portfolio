import { inject, Injectable } from "@angular/core";
import { environment } from "../../../environments/environment";
import axios from "axios";
import { Contribution, ContributionByLast12Months, ContributionByYear, ContributionResponse, CustomContributionData, ExtendedContributionData } from "../interfaces/github.api.interface";
import { DateTimeService } from "../../services/datetime.service";
import { DateComparedParams } from "../../utils/interfaces/datetime.interface";
import { ComparisonOperator } from "../../utils/enums/comparison-operator.enum";

@Injectable({
    providedIn: 'root'
})
export class GitHubApiService {

    private readonly dtServ = inject(DateTimeService);

    private readonly domain = environment.API_CONTRIBUTION_URL.trim();

    async getContributionData(): Promise<ExtendedContributionData | null> {
        const response = await axios.get<ContributionResponse>(this.domain);
        return response ? this.mapContributionData(response.data) : null;
    }

    mapContributionData(data: ContributionResponse): ExtendedContributionData {
        const editedData: CustomContributionData = this.mapCustomizedContributions(data);
        return {
            numByYear: data.total,
            ...editedData
        };
    }

    mapCustomizedContributions(data: ContributionResponse): CustomContributionData {
        const today = new Date();
        const annualData: ContributionByYear[] = [];
        const source: Contribution[] = structuredClone(data.contributions);

        // Filter raw contributions by year-keys (reverse due to ASC order) in "total" obj.
        Object.keys(data.total).reverse().forEach((year: string) => {
            const annualContributions: Contribution[] = [];
            let annualTotal = 0;

            while(source.length > 0) {
                const currTimestamp = new Date(`${source[0].date}T00:00:00`);
                const currElementYear = currTimestamp.getFullYear();
                const compareYear = Number(year);

                if (currElementYear !== compareYear) {
                    break;
                }

                const paramsCurrIsPastOrFutureOfToday: DateComparedParams = {
                    dateA: currTimestamp.toUTCString(),
                    dateB: today.toUTCString(),
                    operator: ComparisonOperator.LESSOREQUAL
                };
                if (this.dtServ.isDateCompared(paramsCurrIsPastOrFutureOfToday)) {
                    // Collect all contributions of looped year except FUTURE days.
                    annualContributions.push(source[0]);
                    annualTotal += source[0].count;
                }

                // Shorten list of contributions to start loop with new year on respective data.
                source.splice(0, 1);
            }
            annualData.push({ year: Number(year), data: annualContributions, total: annualTotal });
        });

        const last12MonthsData = this.mapLast12MonthsContributions(annualData);
        return {
            annual: annualData,
            last12Months: last12MonthsData
        };
    }

    private mapLast12MonthsContributions(dataByYear: ContributionByYear[]): ContributionByLast12Months {
        if (dataByYear[0].data[dataByYear[0].data.length-1].date === `${new Date().getUTCFullYear()}-12-31`) {
            return { data: dataByYear[0].data, total: dataByYear[0].total };
        }

        const last12MonthsData: Contribution[] = [];
        let last12MonthsTotal = 0;

        // Get all from current year.
        last12MonthsData.push(...dataByYear[0].data);
        last12MonthsTotal += dataByYear[0].total;

        // UTC index 0 === Sunday => change to Monday
        const currDayIndex = (new Date(last12MonthsData.reverse()[0].date).getUTCDay() + 6) % 7;

        // Get rest to fill up for 12 months + current week.
        const numOfMissingDays = ((7 * 52) + (currDayIndex + 1) - dataByYear[0].data.length);
        const missingDays = dataByYear[1].data.reverse().slice(0, numOfMissingDays);
        last12MonthsData.push(...(missingDays));
        last12MonthsTotal += missingDays.reduce((sum, contribution) => sum + contribution.count, 0);

        return { data: last12MonthsData.reverse(), total: last12MonthsTotal };
    }
}