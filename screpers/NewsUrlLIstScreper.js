import axios from 'axios';
import * as cheerio from 'cheerio';

export async function scrapeNewsListScreper(urlToScrape) {
    try {
        const { data } = await axios.get(urlToScrape, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        });
        const $ = cheerio.load(data);
        const selector = 'h2.entry-title a';
        const articles = [];


        $(selector).each((index, element) => {
            const title = $(element).text().trim();
            const url = $(element).attr('href');
            if (title && url) {
                articles.push({ title, url });
            }
        });
        if (articles.length > 0) {
            return articles;
        } else {
            return [{}];
        }

    } catch (error) {
        return(`Error fetching or parsing the URL`);
    }
}

