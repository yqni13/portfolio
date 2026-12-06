import { Component, computed, inject, input, signal } from "@angular/core";
import { Contribution, ExtendedContributionData } from "../../../api/interfaces/github.api.interface";
import { CommonModule } from "@angular/common";
import { DateTimeService } from "../../../services/datetime.service";
import { HeaderData } from "../../../utils/interfaces/contribution.interface";

@Component({
    selector: 'app-contribution',
    imports: [
        CommonModule
    ],
    templateUrl: './contribution.component.html',
    styleUrl: './contribution.component.scss'
})
export class ContributionComponent {

    readonly dt = inject(DateTimeService);

    readonly data = input.required<ExtendedContributionData | null>();
    readonly isLoading = input(true);

    private readonly currOpt = 'current';
    protected readonly skeletonData = Array.from({length:7}, () => Array.from({length:52}));

    readonly selectedYear = signal(this.currOpt);

    readonly years = computed<string[]>(() => this.computeYears());
    readonly weeks = computed<(Contribution | null)[][]>(() => this.computeWeeks());
    readonly rows = computed<(Contribution | null)[][]>(() => this.computeRows());
    readonly monthHeaders = computed<HeaderData[]>(() => this.computeMonthHeader());
    readonly numOfContributions = computed(() => this.computeNumOfContributions(this.selectedYear()));
    readonly contributionText = computed(() => this.computeContributionText());
    readonly isFirstMonthSingleCol = computed(() => this.monthHeaders()[0]?.colspan === 1);
    readonly isLastMonthSingleCol = computed(() => this.monthHeaders()[this.monthHeaders().length-1]?.colspan === 1);
    readonly streakCurr = computed(() => this.data()?.curr);
    readonly streakMax = computed(() => this.data()?.max);

    mapTooltipInfo(count: number, date: string): string {
        const ts = new Date(date);
        const day = ts.getDate();
        const month = this.dt.getMonthName(ts.getMonth());

        const suffixRules = [
            { day: 4, apply: () => 'th' },
            { day: 3, apply: () => 'rd' },
            { day: 2, apply: () => 'nd' },
            { day: 1, apply: () => 'st' }
        ];
        const textRules = [
            { count: 2, apply: () => `${count} contributions on ${month} ${day}${suffix}.` },
            { count: 1, apply: () => `${count} contribution on ${month} ${day}${suffix}.` },
            { count: 0, apply: () => `No contributions on ${month} ${day}${suffix}.` }
        ];

        const suffix = suffixRules.find(rule => day >= rule.day)?.apply();
        const text = textRules.find(rule => count >= rule.count)?.apply() ?? 'No contributions.';

        return text;
    }

    private computeYears(): string[] {
        if (!this.data()) {
            return [];
        }
        const arr = Array.from(this.data()!.annual, contribution => String(contribution.year));
        const result = [this.currOpt, ...arr];
        return result;
    }

    private computeWeeks(): (Contribution | null)[][] {
        if (!this.data()) {
            return [];
        }
        const days = this.selectedYear() === this.currOpt
            ? this.data()!.last12Months.data
            : this.data()!.annual.find(x => String(x.year) === this.selectedYear())!.data;

        if (!days.length) {
            return [];
        }

        // UTC returns Sunday == index 0 => change to Monday == index 0.
        const offset = new Date(days[0].date).getUTCDay();
        const padded: (Contribution | null)[] = [...Array(offset).fill(null), ...days];

        const weeks: (Contribution | null)[][] = [];
        for (let i = 0; i < padded.length; i+= 7) {
            weeks.push(padded.slice(i, i + 7));
        }
        return weeks;
    }

    private computeRows(): (Contribution | null)[][] {
        if (!this.data()) {
            return [];
        }

        return Array.from({ length: 7 }, (_, weekday) =>
            // Use null to fill last week (column).
            this.weeks().map(week => week[weekday] ?? null)
        );
    }

    private computeMonthHeader(): HeaderData[] {
        if (!this.data()) {
            return [];
        }

        const result: HeaderData[] = [];
        for (const week of this.weeks()) {
            const firstDay = week.find(day => day !== null)!;
            const month = new Date(firstDay.date).getUTCMonth();
            const last = result.at(-1);
            if (last?.month === month) {
                last.colspan++;
            } else {
                result.push({ month, colspan: 1 });
            }
        }
        return result;
    }

    private computeNumOfContributions(selectedYear: string): number {
        if (!this.data()) {
            return 0;
        }

        let count: number;
        if (selectedYear === this.currOpt) {
            count = this.data()!.last12Months.total;
        } else {
            count = this.data()!.annual.find(val => String(val.year) === selectedYear)?.total ?? 0;
        }
        return count;
    }

    private computeContributionText(): string {
        if (!this.data()) {
            return '';
        }
        const base = this.numOfContributions() !== 1 ? ' contributions in ' : ' contribution in ';
        return this.selectedYear() === this.currOpt ? base + 'the ' : base;
    }

    changeYearByInput(event: Event) {
        const year = (event.target as HTMLSelectElement).value;
        this.selectedYear.set(year);
    }
}