import InputParser from '../utils/input-parser';

InputParser.create({
    day: 4,
}).then(async (parser) => {
    const grid = parser.toArray();

    const findNeighborCount = (grid: string[], x: number, y: number) => {
        const topLeft = grid?.[y - 1]?.[x - 1];
        const topCenter = grid?.[y - 1]?.[x];
        const topRight = grid?.[y - 1]?.[x + 1];
        const middleLeft = grid?.[y]?.[x - 1];
        const middleRight = grid?.[y]?.[x + 1];
        const bottomleft = grid?.[y + 1]?.[x - 1];
        const bottomCenter = grid?.[y + 1]?.[x];
        const bottomRight = grid?.[y + 1]?.[x + 1];

        const count = [
            topLeft,
            topCenter,
            topRight,
            middleLeft,
            middleRight,
            bottomleft,
            bottomCenter,
            bottomRight,
        ].filter((cell) => '@!'.includes(cell)).length;

        return count;
    };

    let count = 0;
    let safety = 100_000;
    let countFromIteration = 0;
    do {
        countFromIteration = 0;
        for (let y = 0; y < grid.length; y++) {
            for (let x = 0; x < grid[y].length; x++) {
                if (grid[y][x] === '@' && findNeighborCount(grid, x, y) < 4) {
                    countFromIteration++;

                    const before = grid[y].substring(0, x);
                    const after = grid[y].substring(x + 1);
                    grid[y] = `${before}!${after}`;
                }
            }
        }

        // change ! to a .
        for (let y = 0; y < grid.length; y++) {
            for (let x = 0; x < grid[y].length; x++) {
                if (grid[y][x] === '!') {
                    const before = grid[y].substring(0, x);
                    const after = grid[y].substring(x + 1);
                    grid[y] = `${before}.${after}`;
                }
            }
        }

        // cleanup, report, and loop
        count = count + countFromIteration;
    } while (countFromIteration > 0 && --safety);
});
