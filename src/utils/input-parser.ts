import path from 'path';
import fs from 'fs';
import { FlatCache } from 'flat-cache';

interface InputParserOptions {
    filename: string;
    url: string;
    day: number;
    separator: string;
    path: string;
    test: string;
    example: string;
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
    private _cache: FlatCache;

    constructor(opts?: Partial<InputParserOptions>) {
        this._cache = new FlatCache({ cacheId: 'cache.json' });
        this._cache.load();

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
            return new InputParser({ filename: `${opts.test}` });
        }

        if (opts?.example) {
            ip.file = opts?.example;
        }

        if (opts?.url) {
            const file = await ip._fetch(opts.url);
            ip.file = file;
        }

        if (opts?.day) {
            const url = `https://adventofcode.com/2025/day/${opts.day}/input`;
            const file = await ip._fetch(url);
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

    private async _fetch(url: string): Promise<string> {
        const cached = this._cache.get<string | undefined>(url);
        if (cached) return cached;

        const res = await fetch(url, {
            method: 'GET',
            headers: {
                Cookie: DEFAULTS.SESSION_COOKIE,
            },
        });
        if (res.status !== 200) throw Error(`Bad status: ${res.status}`);

        const text = await res.text();

        this._cache.set(url, text);
        this._cache.save();

        return text;
    }
}
