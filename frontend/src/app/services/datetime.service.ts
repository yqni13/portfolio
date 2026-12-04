import { Injectable } from "@angular/core";
import { ComparisonOperator } from "../utils/enums/comparison-operator.enum";
import { DateComparedParams } from "../utils/interfaces/datetime.interface";

@Injectable({
    providedIn: 'root'
})
export class DateTimeService {

    readonly monthNameLong: string[] = [
        "January", "February", "March", "April", "May", "June", "July",
        "August", "September", "October", "November", "December"
    ];
    readonly monthNameShort: string[] = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];
    readonly weekDayShort: string[] = [
        '', 'Mon', '', 'Wed', '', 'Fri', ''
    ];

    /**
     * @description Testable function for current Date object.
     */
    now = (): Date => new Date();

    getMonthName(index: number, isShortName?: boolean): string {
        return isShortName ? this.monthNameShort[index] : this.monthNameLong[index];
    }

    /**
     * @param DateComparedParams.dateA string to convert into Date obj
     * @param DateComparedParams.dateB string to convert into Date obj
     * @param DateComparedParams.operator ComparisonOperator ('<', '<=', '>', '>=', '===', '!==')
     * @description Compare 2 dates by using number of milliseconds since epoch (1970-01-01).
     */
    isDateCompared(param: DateComparedParams): boolean {
        const compareRules = [
            { operation: ComparisonOperator.GREATER, apply: (a: number, b: number) => a > b },
            { operation: ComparisonOperator.LESS, apply: (a: number, b: number) => a < b },
            { operation: ComparisonOperator.GREATEROREQUAL, apply: (a: number, b: number) => a >= b },
            { operation: ComparisonOperator.LESSOREQUAL, apply: (a: number, b: number) => a <= b },
            { operation: ComparisonOperator.EQUAL, apply: (a: number, b: number) => a === b },
            { operation: ComparisonOperator.NOTEQUAL, apply: (a: number, b: number) => a !== b },
        ];

        const rule = compareRules.find(rule => rule.operation === param.operator);
        return rule?.apply(new Date(param.dateA).getTime(), new Date(param.dateB).getTime()) ?? false;
    }

    mapLeadingDateZeros(timestamp?: Date): Record<string, string> {
        const ts: Date = timestamp ? timestamp : this.now();
        const day = ts.getUTCDate() < 10 ? `0${ts.getUTCDate()}` : ts.getUTCDate().toString();
        const month = ts.getUTCMonth()+1 < 10 ? `0${ts.getUTCMonth()+1}` : (ts.getUTCMonth()+1).toString();
        return { day: day, month: month };
    }

    getToday12AM(returnString?: boolean): string | Date {
        const ts: Date = this.now();
        const date: Record<string, string> = this.mapLeadingDateZeros(ts);
        const today = `${ts.getUTCFullYear()}-${date['month']}-${date['day']}T00:00:00`;
        return returnString ? today : new Date(today);
    }

    calcDiffInDays(start: Date, end: Date): number {
        const diff = end.getTime() - start.getTime();
        return diff / (1000 * 3600 * 24);
    }
}