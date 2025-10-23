
# IRI Scraper

A modular JavaScript scraper built to fetch news article URLs from a list of category pages, scrape the content of each new article, and manage a list of already processed article IDs to prevent duplicate scraping.

## 🚀 Getting Started

### Prerequisites

  * **Node.js**: The project is written in Node.js.
  * **Dependencies**: The project relies on the following packages:
      * `axios` (for making HTTP requests)
      * `cheerio` (for parsing HTML and scraping)
      * Standard Node.js modules (`fs/promises`, `path`, `url`).

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/ravindudil5han/iri-news.git
    cd iri-news
    ```
2.  Install the required dependencies:
    ```bash
    npm install axios cheerio
    ```
    *(Note: Based on the file contents, these are the external dependencies.)*

### Project Structure

```
.
├── db/
│   └── processed_ids.json  # Stores IDs/URLs of articles already scraped
├── managers/
│   ├── IdManage.js         # Manages the processed_ids.json file
│   └── NewsUrlList.js      # Defines the list of category URLs to scrape
├── screpers/
│   ├── NewsPageScrape.js   # Scrapes content from a single article page
│   └── NewsUrlLIstScreper.js # Scrapes a list of article links from a category page
└── main.js                 # Main entry point and utility functions
```

## 💻 Usage

The primary functions are exported from `main.js`.

### `main.js` Functions

| Function | Description | Returns |
| :--- | :--- | :--- |
| `GetNewNews()` | Fetches all URLs from the category list, filters out already processed URLs, scrapes the full content of the new articles, and updates the processed ID list. | An array of objects containing the full article data. |
| `GetNewNewsIDs()` | Fetches all URLs from the category list and filters out URLs that have already been processed. **Does not** scrape the full article content. | An array of article URLs (strings) that are ready to be scraped. |

### Example

To run the full scraping process and get new articles:

```javascript
// Example of how to use in a separate script (e.g., app.js)
import { GetNewNews } from './main.js';

async function runScraper() {
    console.log("Starting scrape for new articles...");
    const newArticles = await GetNewNews();
    console.log(`Found ${newArticles.length} new articles.`);
    // Process or save the newArticles array
    console.log(newArticles[0]);
}

runScraper();
```

## ⚙️ Core Modules and Logic

### `screpers/`

#### `NewsUrlLIstScreper.js`

  * **Function**: `scrapeNewsListScreper(urlToScrape)`
  * **Purpose**: Fetches a category page URL and uses `cheerio` to extract the titles and URLs of articles.
  * **Selector**: Targets `h2.entry-title a` to find the article links.

#### `NewsPageScrape.js`

  * **Function**: `NewsPageScrape(url)`
  * **Purpose**: Fetches a single article URL and scrapes the detailed content.
  * **Data Extracted**:
      * `title`: from `h1.entry-title`
      * `date`: from `div.entry-meta div.date a`
      * `author`: from `div.entry-meta div.by-author a`
      * `featuredImageUrl`: extracted from the `style` attribute of `figure.post-featured-image div.post-img`.
      * `content`: Concatenates text from all `<p>` tags within `div.entry-content`.

### `managers/`

#### `NewsUrlList.js`

  * **Function**: `NewsUrlList()`
  * **Purpose**: Defines and iterates over a hardcoded list of news category URLs (e.g., `https://irinewslk.com/category/...`).
  * **Process**: Calls `scrapeNewsListScreper` for each URL and aggregates all found article links into a single array.

#### `IdManage.js`

This module is crucial for preventing redundant scraping. It maintains a persistent record of scraped URLs in `db/processed_ids.json`.

  * **`PROCESSED_FILE_PATH`**: Points to `../db/processed_ids.json`.
  * **`getProcessedIds()`**: Reads and parses the JSON file, or creates an empty one if it doesn't exist.
  * **`saveProcessedIds(ids)`**: Writes the current map of processed IDs back to the JSON file.
  * **`processId(id)`**: Checks if the given `id` (article URL) has been processed. If not, it marks it as processed, saves the file, and returns the ID. If it has been processed, it returns `undefined`.
  * **`NewsPostList(idsToProcess)`**: Takes a list of newly scraped URLs, runs them through `processId`, and returns a filtered array containing **only the new, unprocessed URLs**.