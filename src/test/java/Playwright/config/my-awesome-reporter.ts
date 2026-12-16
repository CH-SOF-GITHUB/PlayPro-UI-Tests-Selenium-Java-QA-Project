import type {
    Reporter, FullConfig, Suite, TestCase, TestResult, FullResult
} from '@playwright/test/reporter';
import ExcelJS from 'exceljs';
import {mkdir} from 'node:fs/promises';
import path from 'node:path';

type ReporterOptions = {
    outputFile?: string;
};

type ResultRow = {
    index: number;
    project: string;
    suite: string;
    test: string;
    tags: string;
    status: string;
    outcome: string;
    durationMs: number;
    retry: number;
    file: string;
    line: number;
    error: string;
};

class MyReporter implements Reporter {
    private readonly outputFile: string;
    private readonly rows: ResultRow[] = [];

    constructor(options: ReporterOptions = {}) {
        this.outputFile = options.outputFile ?? 'test-reports/playwright-awesome-report.xlsx';
        console.log(`my-awesome-reporter outputFile set to ${this.outputFile}`);
    }

    onBegin(config: FullConfig, suite: Suite) {
        console.log(`Starting the run with ${suite.allTests().length} tests`);
    }

    onTestBegin(test: TestCase) {
        console.log(`Starting test ${test.title}`);
    }

    onTestEnd(test: TestCase, result: TestResult) {
        this.rows.push({
            index: this.rows.length + 1,
            project: test.parent?.project()?.name ?? '',
            suite: test.parent?.title ?? '',
            test: test.title,
            tags: test.tags.join(', '),
            status: result.status,
            outcome: test.outcome(),
            durationMs: result.duration,
            retry: result.retry,
            file: test.location?.file ?? '',
            line: test.location?.line ?? 0,
            error: result.error?.message ?? '',
        });
        console.log(`Finished test ${test.title}: ${result.status}`);
    }

    async onEnd(result: FullResult) {
        console.log(`Finished the run: ${result.status}`);
        await this.writeExcel(result);
    }

    private async writeExcel(result: FullResult) {
        const workbook = new ExcelJS.Workbook();
        workbook.creator = 'Playwright Test';
        workbook.created = new Date();

        const sheet = workbook.addWorksheet('Test Results');
        sheet.columns = [
            {header: '#', key: 'index', width: 6},
            {header: 'Project', key: 'project', width: 16},
            {header: 'Suite', key: 'suite', width: 32},
            {header: 'Test', key: 'test', width: 60},
            {header: 'Tags', key: 'tags', width: 36},
            {header: 'Status', key: 'status', width: 12},
            {header: 'Outcome', key: 'outcome', width: 12},
            {header: 'Duration (ms)', key: 'durationMs', width: 16},
            {header: 'Retry', key: 'retry', width: 8},
            {header: 'File', key: 'file', width: 46},
            {header: 'Line', key: 'line', width: 8},
            {header: 'Error', key: 'error', width: 60},
        ];

        for (const row of this.rows) {
            sheet.addRow(row);
        }

        sheet.getRow(1).font = {bold: true};
        sheet.getRow(1).fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: {argb: 'FFDDEBF7'},
        };
        sheet.views = [{state: 'frozen', ySplit: 1}];
        sheet.autoFilter = {
            from: {row: 1, column: 1},
            to: {row: Math.max(1, this.rows.length + 1), column: 12},
        };

        await mkdir(path.dirname(this.outputFile), {recursive: true});
        await workbook.xlsx.writeFile(this.outputFile);
        console.log(`XLSX report generated: ${path.resolve(this.outputFile)} (run status: ${result.status})`);
    }
}

export default MyReporter;
