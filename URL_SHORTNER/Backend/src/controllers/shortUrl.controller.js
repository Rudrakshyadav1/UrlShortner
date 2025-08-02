import { 
  shortUrlServiceWithoutUser,
  shortUrlServiceWithUser,
  customUrlServiceWithUser,
} from "../services/shortUrl.service.js";

const baseUrl = `http://localhost:${process.env.PORT || 4000}`;

export const createShortUrl = async (req, res) => {
  const { url, customAlias } = req.body;

  if (customAlias) {
    return createCustomShortUrl(req, res);
  }

  try {
    let shortUrl;

    if (req.user) {
      const result = await shortUrlServiceWithUser(url, req.user.id);
      shortUrl = result.short_url;
    } else {
      const result = await shortUrlServiceWithoutUser(url, null);
      shortUrl = result.short_url;
    }
    
    return res.status(201).json({
      shortUrl: `${baseUrl}/${shortUrl}`,
      originalUrl: url
    });
  } catch (error) {
    console.error('Error creating short URL:', error);
    return res.status(500).json({
      message: 'Error creating short URL',
      error: error.message || 'Unknown error'
    });
  }
};
export const createCustomShortUrl = async (req, res) => {
  const { url, customAlias } = req.body;
  if (!url) {
    return res.status(400).json({ message: 'URL is required' });
  }

  if (!req.user) {
    return res.status(401).json({ message: 'Unauthorized: You must be logged in to create a custom short URL' });
  }

  try {
    const result = await customUrlServiceWithUser(url, customAlias, req.user.userId);
    const shortUrl = result.short_url;
    console.log(`${baseUrl}/${shortUrl}`);
    return res.status(201).json({
      shortUrl: `${baseUrl}/${shortUrl}`,
      originalUrl: url
    });

  } catch (error) {
    console.error('Error creating custom short URL:', error);
    return res.status(500).json({
      message: 'Error creating custom short URL',
      error: error.message || 'Unknown error'
    });
  }
};
