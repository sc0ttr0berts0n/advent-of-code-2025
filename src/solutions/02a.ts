import InputParser from '../utils/input-parser';

InputParser.create({
    test: 'test02',
    // day: 2,
}).then((parser) => {
    const idRanges = parser.file
        .split(',')
        .map((el) => el.split('-').map(Number));

    const invalids: string[] = [];

    for (const [start, stop] of idRanges) {
        for (let num = start; num <= stop; num++) {
            const target = num.toString();

            // odd test
            if (target.length % 2 === 1) {
                continue;
            }

            // even test staging
            const [firstHalf, lastHalf] = [
                target.slice(0, target.length / 2),
                target.slice(target.length / 2),
            ];

            if (firstHalf === lastHalf) {
                invalids.push(target);
                continue;
            }
        }
    }

    const total = invalids.reduce((acc, el) => acc + Number(el), 0);

    console.log({ total });

    debugger;
});
