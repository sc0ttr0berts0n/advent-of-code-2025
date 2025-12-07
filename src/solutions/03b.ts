import InputParser from '../utils/input-parser';

InputParser.create({
    // test: 'test03',
    day: 3,
}).then((parser) => {
    const banks = parser.toArray();

    const findFirstGreatest = (digits: string) => {
        const chars = digits.split('').map(Number);
        const greatest = Math.max(...chars);
        const index = chars.indexOf(greatest);
        return { char: greatest, index };
    };

    const maxPerBank = banks.map((bank, lol) => {
        const bankSize = bank.length;
        const powerOnCount = 12;

        let joltage = '';

        let safety = 100000;

        let startIndex = 0;

        while (joltage.length < powerOnCount && --safety) {
            const endIndex = bankSize - powerOnCount + joltage.length;
            const searchables = bank.slice(startIndex, endIndex + 1);
            const { char, index } = findFirstGreatest(searchables);
            joltage = `${joltage}${char}`;
            startIndex = startIndex + index + 1;
        }

        return Number(joltage);
    });

    const total = maxPerBank.reduce((acc, el) => acc + el, 0);
    debugger;
});
