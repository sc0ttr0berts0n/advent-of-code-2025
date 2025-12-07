import InputParser from '../utils/input-parser';

InputParser.create({
    day: 5,
}).then(async (parser) => {
    const input = parser.toArray();
    const split = input.indexOf('');
    const ranges = input.slice(0, split);
    const ingredients = input.slice(split + 1);

    const fresh = ingredients.map(Number).filter((ingredient) => {
        return ranges.some((range) => {
            const [start, finish] = range.split('-').map(Number);
            return ingredient >= start && ingredient <= finish;
        });
    });

    console.log(fresh.length);

    debugger;
});
