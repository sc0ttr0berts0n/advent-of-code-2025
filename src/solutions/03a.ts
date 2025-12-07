import InputParser from '../utils/input-parser';

InputParser.create({
    // test: 'test03',
    day: 3,
}).then((parser) => {
    const banks = parser.toArray();

    const maxPerBank = banks.map((bank) => {
        let max = 0;

        for (let i = 0; i < bank.length - 1; i++) {
            for (let j = i + 1; j < bank.length; j++) {
                const amount = Number(`${bank[i]}${bank[j]}`);
                max = Math.max(max, amount);
            }
        }
        return max;
    });

    const total = maxPerBank.reduce((acc, el) => acc + el, 0);
    debugger;
});
