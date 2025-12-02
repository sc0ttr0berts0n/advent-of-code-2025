import InputParser from '../utils/input-parser';

InputParser.create({
    day: 1,
    // test: 'test01',
}).then((parser) => {
    const moves = parser.toArray();

    const moveDial = (current: number, offset: number) => {
        if (current > 100 || current < 0) {
            throw new Error(`dial is at ${current} which is out of range`);
        }

        let clicks = 0;
        for (let steps = Math.abs(offset); steps > 0; steps--) {
            current = current + Math.sign(offset);
            if (current === -1) {
                current = 99;
            }
            if (current === 100) {
                current = 0;
            }

            if (current === 0) {
                clicks++;
            }
        }
        return { dial: current, clicks };
    };

    let dial = 50;
    let clicks = 0;

    for (const move of moves) {
        const dir = move[0] === 'L' ? -1 : 1;
        const num = Number(move.slice(1));

        const test = moveDial(dial, num * dir);
        console.log(
            `D: ${dial.toString().padStart(3, '0')} ${
                dir < 0 ? '< -' : '> +'
            }${num.toString().padStart(3, '0')} > ${test.dial
                .toString()
                .padStart(3, '0')} | C: ${test.clicks}`
        );
        const result = moveDial(dial, num * dir);
        dial = result.dial;

        clicks += result.clicks;
    }

    console.log(`\nClicks: ${clicks}`);

    debugger;
});
