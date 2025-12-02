import InputParser from '../utils/input-parser';

InputParser.create({
    url: 'https://adventofcode.com/2025/day/1/input',
}).then((parser) => {
    const moves = parser.toArray();

    const moveDial = (current: number, offset: number) => {
        if (current > 100 || current < 0) {
            throw new Error(`dial is at ${current} which is out of range`);
        }

        let absolute = current + offset;

        while (absolute < 0) {
            absolute = absolute + 100;
        }

        while (absolute >= 100) {
            absolute = absolute - 100;
        }

        return absolute;
    };

    let dial = 50;
    let zeros = 0;

    for (const move of moves) {
        const dir = move[0] === 'L' ? -1 : 1;
        const num = Number(move.slice(1));

        console.log(`D: ${dial} > ${num * dir} > ${moveDial(dial, num * dir)}`);
        dial = moveDial(dial, num * dir);

        if (dial === 0) {
            zeros++;
        }
    }

    debugger;
});
