import * as fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROCESSED_FILE_PATH = path.join(__dirname, '../db/processed_ids.json');

export async function getProcessedIds() {
    try {
        const data = await fs.readFile(PROCESSED_FILE_PATH, 'utf8');
        if (!data.trim()) {
            return {};
        }
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            await fs.writeFile(PROCESSED_FILE_PATH, '{}', 'utf8');
            return {};
        }
        console.error("Error reading or parsing processed IDs file:", error.message);
        return {};
    }
}
export async function saveProcessedIds(ids) {
    try {
        const data = JSON.stringify(ids, null, 2);
        await fs.writeFile(PROCESSED_FILE_PATH, data, 'utf8');
    } catch (error) {
        console.error("Error writing IDs to JSON file:", error.message);
    }
}

export async function processId(id) {
    const idString = String(id);
    const ids = await getProcessedIds();

    if (ids.hasOwnProperty(idString)) {
        return;
    } else {
        ids[idString] = true;
        await saveProcessedIds(ids);
        return idString;
    }
}

export async function NewsPostList(idsToProcess) {
    let ids = [];
    for (const [index, id] of idsToProcess.entries()) {
        const processedId = await processId(id);
        ids.push(processedId);

    }
    return (ids.filter(id => id !== undefined));
}