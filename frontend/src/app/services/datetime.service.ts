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
}