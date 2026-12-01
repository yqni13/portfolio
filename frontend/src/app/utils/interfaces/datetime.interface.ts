import { ComparisonOperator } from "../enums/comparison-operator.enum";

export interface DateComparedParams {
    dateA: string,
    dateB: string,
    operator: ComparisonOperator
}