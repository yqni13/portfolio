import { TestBed } from "@angular/core/testing";
import { DateTimeService } from "../../../app/services/datetime.service";
import { ComparisonOperator } from "../../../app/utils/enums/comparison-operator.enum";
import { DateComparedParams } from "../../../app/utils/interfaces/datetime.interface";

describe('Unit-tests (helper), priority: class DateTimeService', () => {

    let dtServ: DateTimeService;
    beforeEach(() => {
        dtServ = TestBed.inject(DateTimeService);
    });

    describe('Priority: fn getMonthName()', () => {

        describe('Testing valid fn calls', () => {

            test('Params: <index> = 0, <isShortName> = true', () => {
                const mockParam_index = 0;
                const mockParam_isShortName = true;
                const testFn = dtServ.getMonthName(mockParam_index, mockParam_isShortName);

                expect(testFn).toBe("Jan");
            })

            test('Params: <index> = 11, <isShortName> = false', () => {
                const mockParam_index = 9;
                const mockParam_isShortName = false;
                const testFn = dtServ.getMonthName(mockParam_index, mockParam_isShortName);

                expect(testFn).toBe("October");
            })

            test('Params: <index> = 11, <isShortName> = undefined', () => {
                const mockParam_index = 11;
                const testFn = dtServ.getMonthName(mockParam_index);

                expect(testFn).toBe("December");
            })
        })
    })

    describe('Priority: fn isDateCompared()', () => {

        describe('Testing "true" fn calls', () => {

            test('Params: <dateA> = today, <dateB> = yesterday, <operation> = ">"', () => {
                const mockParam_param: DateComparedParams = {
                    dateA: "2026-01-02T00:00:00",
                    dateB: "2026-01-01T00:00:00",
                    operator: ComparisonOperator.GREATER
                };
                const testFn = dtServ.isDateCompared(mockParam_param);
                expect(testFn).toBe(true);
            })

            test('Params: <dateA> = today, <dateB> = tomorrow, <operation> = "<"', () => {
                const mockParam_param: DateComparedParams = {
                    dateA: "2026-01-02T00:00:00",
                    dateB: "2026-01-03T00:00:00",
                    operator: ComparisonOperator.LESS
                };
                const testFn = dtServ.isDateCompared(mockParam_param);
                expect(testFn).toBe(true);
            })

            test('Params: <dateA> = today, <dateB> = yesterday, <operation> = ">="', () => {
                const mockParam_param: DateComparedParams = {
                    dateA: "2026-01-02T22:22:22",
                    dateB: "2026-01-01T11:11:11",
                    operator: ComparisonOperator.GREATEROREQUAL
                };
                const testFn = dtServ.isDateCompared(mockParam_param);
                expect(testFn).toBe(true);
            })

            test('Params: <dateA> = today, <dateB> = today, <operation> = "<="', () => {
                const mockParam_param: DateComparedParams = {
                    dateA: "2026-01-02T07:07:07",
                    dateB: "2026-01-02T11:11:11",
                    operator: ComparisonOperator.LESSOREQUAL
                };
                const testFn = dtServ.isDateCompared(mockParam_param);
                expect(testFn).toBe(true);
            })

            test('Params: <dateA> = today, <dateB> = today, <operation> = "==="', () => {
                const mockParam_param: DateComparedParams = {
                    dateA: "2026-01-02T00:00:00",
                    dateB: "2026-01-02T00:00:00",
                    operator: ComparisonOperator.EQUAL
                };
                const testFn = dtServ.isDateCompared(mockParam_param);
                expect(testFn).toBe(true);
            })

            test('Params: <dateA> = today, <dateB> = yesterday, <operation> = "!=="', () => {
                const mockParam_param: DateComparedParams = {
                    dateA: "2026-01-02T00:00:00",
                    dateB: "2026-01-01T00:00:00",
                    operator: ComparisonOperator.NOTEQUAL
                };
                const testFn = dtServ.isDateCompared(mockParam_param);
                expect(testFn).toBe(true);
            })
        })

        describe('Testing "false" fn calls', () => {

            test('Params: <dateA> = today, <dateB> = yesterday, <operation> = "<"', () => {
                const mockParam_param: DateComparedParams = {
                    dateA: "2026-01-02T00:00:00",
                    dateB: "2026-01-01T00:00:00",
                    operator: ComparisonOperator.LESS
                };
                const testFn = dtServ.isDateCompared(mockParam_param);
                expect(testFn).toBe(false);
            })
        })
    })

    describe('Priority: fn getToday12AM()', () => {

        let mockDate: string;
        beforeEach(() => {
            mockDate = '2026-07-01';
        })

        describe('Testing valid fn calls', () => {

            test('Params: <returnString> = true', () => {
                const mockTimestamp = new Date(mockDate);
                vi.spyOn(dtServ, 'now').mockReturnValue(mockTimestamp);
                const testFn = dtServ.getToday12AM(true);

                expect(testFn).toBe(`${mockDate}T00:00:00`);
            })

            test('Params: <returnString> = false', () => {
                const mockTimestamp = new Date(mockDate);
                vi.spyOn(dtServ, 'now').mockReturnValue(mockTimestamp);
                const testFn = dtServ.getToday12AM();

                // Comparing Date obj needs toStrictEqual().
                expect(testFn).toStrictEqual(new Date(`${mockDate}T00:00:00`));
            })
        })
    })

    describe('Priority: fn calcDiffInDays()', () => {

        let mockEndDate: Date
        beforeEach(() => {
            mockEndDate = new Date('2025-12-31');
        })

        describe('Testing valid fn calls', () => {

            test('Params: <start> = "2025-12-01", <end> = "2025-12-31"', () => {
                const mockStartDate = new Date('2025-12-01');
                const testFn = dtServ.calcDiffInDays(mockStartDate, mockEndDate);

                expect(testFn).toBe(30);
            })

            test('Params: <start> = "2025-11-27", <end> = "2025-12-31"', () => {
                const mockStartDate = new Date('2025-11-27');
                const testFn = dtServ.calcDiffInDays(mockStartDate, mockEndDate);

                expect(testFn).toBe(34);
            })

            test('Params: <start> = "2025-12-31", <end> = "2025-12-31"', () => {
                const mockStartDate = new Date('2025-12-31');
                const testFn = dtServ.calcDiffInDays(mockStartDate, mockEndDate);

                expect(testFn).toBe(0);
            })
        })
    })
})