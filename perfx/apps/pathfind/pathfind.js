// pathfind - shortest path across a weighted grid (arrays, a binary heap, integer arithmetic)
//
// Builds an n x n grid of terrain costs with a fifth of the cells blocked, then runs Dijkstra's
// algorithm from the top-left corner to the bottom-right with a hand-written binary heap and
// reports the path cost, the number of settled cells, and the path length.

import process from 'node:process';

const INF = 1e15;

let seed = 42;

function randInt(limit) {
    seed = (seed * 48271) % 2147483647;
    return seed % limit;
}

function generateGrid(width, height) {
    const cells = width * height;
    const grid = new Array(cells);
    for (let ix = 0; ix < cells; ix++) {
        let cost = 1 + randInt(9);
        if (randInt(100) < 20) {
            cost = -1;
        }
        grid[ix] = cost;
    }
    // The corners and their neighbors stay open so the search always leaves the start
    for (const ix of [0, 1, width, cells - 1, cells - 2, cells - 1 - width]) {
        if (grid[ix] < 0) {
            grid[ix] = 1;
        }
    }
    return grid;
}

function heapPush(hd, hn, cost, node) {
    hd.push(cost);
    hn.push(node);
    let ix = hd.length - 1;
    while (ix > 0) {
        const parent = Math.floor((ix - 1) / 2);
        if (hd[parent] <= hd[ix]) {
            break;
        }
        let swap = hd[parent]; hd[parent] = hd[ix]; hd[ix] = swap;
        swap = hn[parent]; hn[parent] = hn[ix]; hn[ix] = swap;
        ix = parent;
    }
}

function heapPop(hd, hn, out) {
    let ix = 0;
    out.cost = hd[ix];
    out.node = hn[ix];
    const lastD = hd.pop();
    const lastN = hn.pop();
    const size = hd.length;
    if (size > 0) {
        hd[ix] = lastD;
        hn[ix] = lastN;
        for (;;) {
            const left = 2 * ix + 1;
            const right = left + 1;
            let least = ix;
            if (left < size && hd[left] < hd[least]) {
                least = left;
            }
            if (right < size && hd[right] < hd[least]) {
                least = right;
            }
            if (least === ix) {
                break;
            }
            let swap = hd[least]; hd[least] = hd[ix]; hd[ix] = swap;
            swap = hn[least]; hn[least] = hn[ix]; hn[ix] = swap;
            ix = least;
        }
    }
}

function relax(grid, dist, prev, hd, hn, cost, from, to) {
    const step = grid[to];
    if (step < 0) {
        return;
    }
    const total = cost + step;
    if (total < dist[to]) {
        dist[to] = total;
        prev[to] = from;
        heapPush(hd, hn, total, to);
    }
}

function shortestPath(grid, width, height) {
    const cells = width * height;
    const goal = cells - 1;
    const dist = new Array(cells).fill(INF);
    const prev = new Array(cells).fill(-1);
    dist[0] = 0;
    const hd = [];
    const hn = [];
    heapPush(hd, hn, 0, 0);
    let settled = 0;
    const top = {cost: 0, node: 0};
    while (hd.length > 0) {
        heapPop(hd, hn, top);
        const {cost, 'node': cell} = top;
        if (cost > dist[cell]) {
            continue;
        }
        settled++;
        if (cell === goal) {
            break;
        }
        const col = cell % width;
        const row = Math.floor(cell / width);
        if (row > 0) {
            relax(grid, dist, prev, hd, hn, cost, cell, cell - width);
        }
        if (row < height - 1) {
            relax(grid, dist, prev, hd, hn, cost, cell, cell + width);
        }
        if (col > 0) {
            relax(grid, dist, prev, hd, hn, cost, cell, cell - 1);
        }
        if (col < width - 1) {
            relax(grid, dist, prev, hd, hn, cost, cell, cell + 1);
        }
    }
    if (dist[goal] === INF) {
        return `unreachable,${settled}`;
    }
    let length = 0;
    let node = goal;
    while (node >= 0) {
        length++;
        node = prev[node];
    }
    return `${dist[goal]},${settled},${length}`;
}

function main() {
    const size = process.argv.length > 2 ? parseInt(process.argv[2], 10) : 800;
    const t0 = performance.now();
    const grid = generateGrid(size, size);
    const result = shortestPath(grid, size, size);
    const t1 = performance.now();
    console.log(`result: ${result}`);
    console.log(`time: ${(t1 - t0).toFixed(3)}`);
}

main();
