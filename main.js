import { NewsPageScrape } from './screpers/NewsPageScrape.js';
import { NewsUrlList } from './managers/NewsUrlList.js';
import { NewsPostList } from './managers/IdManage.js';

export async function GetNewNews() {
    const articleUrls = await NewsUrlList();
    const ids = await NewsPostList(articleUrls);
    let articles = [];
    for (const id of ids) {
        const articleData = await NewsPageScrape(id);
        articles.push(articleData);
    }
    return articles;
}

export async function GetNewNewsIDs() {
    const articleUrls = await NewsUrlList();
    const ids = await NewsPostList(articleUrls);
    return ids;
}
