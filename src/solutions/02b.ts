import InputParser from '../utils/input-parser';

InputParser.create({
    // test: 'test02',
    day: 2,
}).then((parser) => {
    const idRanges = parser.file
        .split(',')
        .map((el) => el.split('-').map(Number));
    const invalids: string[] = [];

    for (const [start, stop] of idRanges) {
        for (let num = start; num <= stop; num++) {
            const target = num.toString();

            const exists = <T>(value: T | false): value is T => value !== false;

            const scenarios = Array.from({
                length: Math.floor(target.length / 2),
            })
                .fill(0)
                .map((_el, index) => {
                    const size = index + 1;
                    if (target.length % size !== 0) return false;
                    const segments = [];
                    const chars = target;
                    for (let i = 0; i <= chars.length - size; i = i + size) {
                        segments.push(chars.slice(i, i + size));
                    }
                    return segments;
                })
                .filter(exists);

            // actual test
            // if (num === 2121212118) debugger;
            if (
                scenarios.some((scenario) =>
                    scenario.every((segment) => segment === scenario[0])
                )
            ) {
                invalids.push(target);
                continue;
            }
        }
    }

    const total = invalids.reduce((acc, el) => acc + Number(el), 0);

    console.log({ total });

    debugger;
});
