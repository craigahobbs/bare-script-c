// salesreport - CSV parsing, per-group statistics, and a fixed-width text report
//
// Generates n rows of sales records as CSV text (with a quoted field), parses it with a
// character-level CSV reader, computes revenue, mean, standard deviation, and the top product and
// sales rep per region, and renders an aligned text report with formatted money amounts.

import process from 'node:process';

const REGIONS = ['North', 'South', 'East', 'West', 'Central', 'Overseas'];
const PRODUCTS = ['Anvil', 'Bolt Kit', 'Cable Tie', 'Drill', 'Epoxy', 'Fan Belt', 'Gasket', 'Hinge', 'Impeller', 'Jack',
                  'Kettle', 'Lamp', 'Motor', 'Nozzle', 'O-Ring', 'Pump', 'Quill', 'Rivet', 'Spring', 'Valve'];
const FIRSTS = ['Ada', 'Ben', 'Cleo', 'Dev', 'Eve', 'Finn', 'Gus', 'Hana'];
const LASTS = ['Ng', 'Ortiz', 'Patel', 'Quinn', 'Rossi'];
const REPS = [];
for (let ix = 0; ix < 40; ix++) {
    REPS.push(`${LASTS[ix % 5]}, ${FIRSTS[Math.floor(ix / 5)]}`);
}

let seed = 42;

function randInt(limit) {
    seed = (seed * 48271) % 2147483647;
    return seed % limit;
}

function pad2(value) {
    return value < 10 ? `0${value}` : `${value}`;
}

function generateCsv(count) {
    const lines = ['id,date,region,product,units,price_cents,rep'];
    for (let ix = 0; ix < count; ix++) {
        const month = 1 + randInt(12);
        const day = 1 + randInt(28);
        const region = REGIONS[randInt(6)];
        const product = PRODUCTS[randInt(20)];
        const units = 1 + randInt(50);
        const priceCents = 500 + randInt(49500);
        const rep = REPS[randInt(40)];
        lines.push(`${ix + 1},2026-${pad2(month)}-${pad2(day)},${region},${product},${units},${priceCents},"${rep}"`);
    }
    return lines.join('\n');
}

function parseCsv(text) {
    const rows = [];
    let fields = [];
    let field = '';
    let inQuotes = false;
    const size = text.length;
    let ix = 0;
    while (ix < size) {
        const ch = text[ix];
        if (inQuotes) {
            if (ch === '"') {
                if (ix + 1 < size && text[ix + 1] === '"') {
                    field += '"';
                    ix++;
                } else {
                    inQuotes = false;
                }
            } else {
                field += ch;
            }
        } else if (ch === '"') {
            inQuotes = true;
        } else if (ch === ',') {
            fields.push(field);
            field = '';
        } else if (ch === '\n') {
            fields.push(field);
            rows.push(fields);
            fields = [];
            field = '';
        } else {
            field += ch;
        }
        ix++;
    }
    if (field !== '' || fields.length > 0) {
        fields.push(field);
        rows.push(fields);
    }
    return rows;
}

function padLeft(value, width) {
    const text = `${value}`;
    return text.length < width ? ' '.repeat(width - text.length) + text : text;
}

function padRight(value, width) {
    const text = `${value}`;
    return text.length < width ? text + ' '.repeat(width - text.length) : text;
}

function money(cents) {
    const dollars = `${Math.floor(cents / 100)}`;
    let out = '';
    let count = 0;
    for (let ix = dollars.length - 1; ix >= 0; ix--) {
        out = dollars[ix] + out;
        count++;
        if (count % 3 === 0 && ix > 0) {
            out = `,${out}`;
        }
    }
    return `$${out}.${pad2(cents % 100)}`;
}

function topEntry(counts) {
    let best = null;
    let bestValue = -1;
    for (const [key, value] of counts) {
        if (value > bestValue || (value === bestValue && key < best)) {
            best = key;
            bestValue = value;
        }
    }
    return best;
}

function report(rows) {
    const stats = new Map();
    for (const region of REGIONS) {
        stats.set(region, {rows: 0, units: 0, revenue: 0, revenues: [], products: new Map(), reps: new Map()});
    }
    let dataRows = 0;
    for (let ix = 1; ix < rows.length; ix++) {
        const fields = rows[ix];
        const units = parseInt(fields[4], 10);
        const revenue = units * parseInt(fields[5], 10);
        const stat = stats.get(fields[2]);
        stat.rows++;
        stat.units += units;
        stat.revenue += revenue;
        stat.revenues.push(revenue);
        stat.products.set(fields[3], (stat.products.get(fields[3]) || 0) + revenue);
        stat.reps.set(fields[6], (stat.reps.get(fields[6]) || 0) + revenue);
        dataRows++;
    }

    const lines = [`Sales report: ${dataRows} rows`, '',
                   `${padRight('Region', 10)}${padLeft('Rows', 7)}${padLeft('Units', 8)}${padLeft('Revenue', 16)}` +
                   `${padLeft('Mean', 12)}${padLeft('Std dev', 12)}  ${padRight('Top product', 12)}Top rep`];
    let totalRows = 0;
    let totalUnits = 0;
    let totalRevenue = 0;
    for (const region of REGIONS) {
        const stat = stats.get(region);
        if (stat.rows === 0) {
            continue;
        }
        const meanF = stat.revenue / stat.rows;
        let variance = 0.0;
        for (const revenue of stat.revenues) {
            const diff = revenue - meanF;
            variance += diff * diff;
        }
        variance /= stat.rows;
        const std = Math.floor(Math.sqrt(variance));
        const mean = Math.floor(stat.revenue / stat.rows);
        lines.push(`${padRight(region, 10)}${padLeft(stat.rows, 7)}${padLeft(stat.units, 8)}${padLeft(money(stat.revenue), 16)}` +
                   `${padLeft(money(mean), 12)}${padLeft(money(std), 12)}  ${padRight(topEntry(stat.products), 12)}` +
                   `${topEntry(stat.reps)}`);
        totalRows += stat.rows;
        totalUnits += stat.units;
        totalRevenue += stat.revenue;
    }
    lines.push(padRight('Total', 10) + padLeft(totalRows, 7) + padLeft(totalUnits, 8) + padLeft(money(totalRevenue), 16));
    return lines.join('\n');
}

function hashText(text) {
    let hash = 5381;
    for (let ix = 0; ix < text.length; ix++) {
        hash = (hash * 33 + text.charCodeAt(ix)) % 4294967296;
    }
    return hash;
}

function main() {
    const size = process.argv.length > 2 ? parseInt(process.argv[2], 10) : 100000;
    const t0 = performance.now();
    const text = generateCsv(size);
    const rows = parseCsv(text);
    const output = report(rows);
    const t1 = performance.now();
    console.log(`result: ${rows.length - 1},${hashText(output)},${output.length}`);
    console.log(`time: ${(t1 - t0).toFixed(3)}`);
}

main();
