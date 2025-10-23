import { scrapeNewsListScreper } from '../screpers/NewsUrlLIstScreper.js';

const urls = [
    "https://irinewslk.com/category/breaking-news/",
    "https://irinewslk.com/category/business/",
    "https://irinewslk.com/category/foreign-news/",
    "https://irinewslk.com/category/gossip/",
    "https://irinewslk.com/category/local-news/",
    "https://irinewslk.com/category/politics/",
    "https://irinewslk.com/category/sports/",
    "https://irinewslk.com/category/tech/"
];

export async function NewsUrlList() {
    let articleUrls = [];
    for (let i = 0; i < urls.length; i++) {
        const articles = await scrapeNewsListScreper(urls[i]);
        for (let j = 0; j < articles.length; j++) {
            articleUrls.push(articles[j].url);
        }
    }
    return articleUrls;
}