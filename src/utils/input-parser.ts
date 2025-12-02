import path from 'path';
import fs from 'fs';

interface InputParserOptions {
    filename: string;
    url: string;
    day: number;
    separator: string;
    path: string;
    test: string;
}

const DEFAULTS = {
    path: 'src/inputs',
    fileExtension: 'txt',
    SESSION_COOKIE:
        'session=53616c7465645f5fc49c76f4fb922890b344d200dfc836208b840de41d1063364f1960af3b254279f0fb023d3b058611c9ee58b71bfe1a2c0b574991298d1cad;',
};

export default class InputParser {
    private _options: Partial<InputParserOptions>;
    private _separator: string[];
    private _filename: string | null = null;
    private path: string;
    public file: string | null;

    constructor(opts?: Partial<InputParserOptions>) {
        this._options = opts ?? {};
        this._filename = opts?.filename
            ? path.basename(opts.filename)
            : this._filename;
        this.path = opts?.path ?? path.resolve(DEFAULTS.path);
        if (opts?.filename) {
            this.file = fs
                .readFileSync(
                    path.join(
                        this.path,
                        `${this._filename}.${DEFAULTS.fileExtension}`
                    )
                )
                ?.toString();
        }
    }

    static async create(
        opts?: Partial<InputParserOptions>
    ): Promise<InputParser> {
        const ip = new InputParser(opts);

        // early out for test opt
        if (opts?.test) {
            ip.file = opts.test;
            return new InputParser({ filename: `${opts.test}` });
        }

        if (opts?.url) {
            const file = await InputParser._fetch(opts.url);
            ip.file = file;
        }

        if (opts?.day) {
            const url = `https://adventofcode.com/2025/day/${opts.day}/input`;
            const file = await InputParser._fetch(url);
            ip.file = file;
        }

        return ip;
    }

    toArray(): string[] {
        if (!this.file) throw Error('No File.');

        // convert to \n if \r\n
        const file = this.file.replace(/\r\n/g, '\n');

        const lines = file.split('\n');

        // pop of an empty element at the end.
        if (lines.at(-1) === '') {
            lines.pop();
        }

        return lines;
    }

    toRaw(): string {
        if (!this.file) throw Error('No File.');

        return this.file;
    }

    private static async _fetch(url: string) {
        const res = await fetch(url, {
            method: 'GET',
            headers: {
                Cookie: DEFAULTS.SESSION_COOKIE,
            },
        });
        if (res.status !== 200) throw Error(`Bad status: ${res.status}`);

        return await res.text();
    }
}
