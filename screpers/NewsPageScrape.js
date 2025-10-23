import * as cheerio from 'cheerio';

export async function NewsPageScrape(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      console.error(`Error: Failed to fetch URL. Status: ${response.status}`);
      return;
    }
    const htmlContent = await response.text();
    const $ = cheerio.load(htmlContent);
    const title = $('h1.entry-title').text().trim();
    const date = $('div.entry-meta div.date a').text().trim();
    const author = $('div.entry-meta div.by-author a').text().trim();
    const imageStyle = $('figure.post-featured-image div.post-img').attr('style');
    let imageUrl = '';
    
    if (imageStyle) {
      const urlMatch = imageStyle.match(/url\(['"]?(.*?)['"]?\)/);
      if (urlMatch && urlMatch[1]) {
        imageUrl = urlMatch[1];
      }
    }
    const paragraphs = [];
    $('div.entry-content > p').each((index, element) => {
      const paragraphText = $(element).text().trim();
      if (paragraphText) {
        paragraphs.push(paragraphText);
      }
    });
    const content = paragraphs.join('\n\n');
    const articleData = {
      title: title,
      date: date,
      author: author,
      featuredImageUrl: imageUrl,
      content: content,
    };
    return articleData;

  } catch (error) {
    return('An error occurred during scraping:');
  }
};

