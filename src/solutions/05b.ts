import InputParser from '../utils/input-parser';

InputParser.create({
    // example: `3-5
    // 10-14
    // 16-20
    // 12-18

    // 1
    // 5
    // 8
    // 11
    // 17
    // 32`,
    day: 5,
}).then(async (parser) => {
    const timeStarted = Date.now();
    const input = parser.toArray();
    const split = input.indexOf('');
    const ranges: Array<[number, number]> = input
        .slice(0, split)
        .map((range): [number, number] => {
            return range.split('-').map(Number) as [number, number];
        });
    const ingredients = input.slice(split + 1);

    const orderedRanges = ranges.sort(([aStart], [bStart]) => aStart - bStart);

    const mergedRanges: Array<[number, number]> = [];
    for (const [start, end] of orderedRanges) {
        const last = mergedRanges.at(-1);
        const [, lastEnd] = last ?? [];

        if (!last || start > lastEnd) {
            mergedRanges.push([start, end]);
        } else {
            last[1] = Math.max(lastEnd, end);
        }
    }

    const total = mergedRanges.reduce((acc, [start, end]) => {
        return acc + end - start + 1;
    }, 0);

    debugger;
});
