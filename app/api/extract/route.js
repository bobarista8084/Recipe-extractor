
import cheerio from 'cheerio';
import fetch from 'node-fetch';

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const url = searchParams.get('url');
  if (!url) return new Response(JSON.stringify({ error: 'No URL' }), { status: 400 });

  try {
    const html = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' }}).then(r=>r.text());
    const $ = cheerio.load(html);

    // Generic text scrape
    const text = $('meta[name="description"]').attr('content') 
              || $('meta[property="og:description"]').attr('content')
              || $('title').text()
              || '';

    // Basic extraction heuristics
    let title = $('meta[property="og:title"]').attr('content') || $('title').text();
    let ingredients = [];
    let fullText = $('body').text();

    const ingredientPattern = /\d+\s?[\/\d]*\s?(cups?|tsp|tbsp|teaspoons?|tablespoons?|grams?|oz|ounces?)\s+[A-Za-z].+/gi;
    ingredients = fullText.match(ingredientPattern) || [];

    return new Response(JSON.stringify({
      title,
      description: text,
      ingredients,
      rawText: fullText.substring(0,5000)
    }), { status: 200 });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.toString() }), { status: 500 });
  }
}
