import { generateNanaoId } from "../utils/helper.js";
import { saveShortUrl, getUrl } from "../dao/shortUrl.js";
import shortUrl from "../models/shorturl.model.js";
const baseUrl=`http://localhost:${process.env.PORT || 4000}`
export const shortUrlServiceWithoutUser = async (url) => {
  try {
    const shortUrl = generateNanaoId(7);
    const newUrl = await saveShortUrl(url, shortUrl);
    return { short_url: newUrl.short_url };
  } catch (error) {
    console.error('Error in shortUrlServiceWithoutUser:', error);
    throw new Error(error.message || 'Failed to create short URL');
  }
};

export const shortUrlServiceWithUser = async (url, userId) => {
  try {
    const shortUrl = generateNanaoId(7);
    const newUrl = await saveShortUrl(url, shortUrl, userId);
    return { short_url: newUrl.short_url };
  } catch (error) {
    console.error('Error in shortUrlServiceWithUser:', error);
    throw new Error(error.message || 'Failed to create short URL');
  }
};

export const customUrlServiceWithoutUser = async (url, customUrl) => {
  try {
    if (!customUrl) {
      throw new Error('Please provide a custom URL');
    }

    const existingUrl = await getUrl(customUrl);
    if (existingUrl) {
      throw new Error('Custom URL is already taken');
    }

    const newUrl = await saveShortUrl(url, customUrl, null);
    return { short_url: newUrl.short_url };
  } catch (error) {
    console.error('Error in customUrlServiceWithoutUser:', error);
    throw new Error(error.message || 'Failed to create custom short URL');
  }
};

export const customUrlServiceWithUser = async (url, customUrl, userId) => {
  try {
    if (!customUrl) {
      throw new Error('Please provide a custom URL');
    }

    const existingUrl = await getUrl(customUrl);
    if (existingUrl) {
      throw new Error('Custom URL is already taken');
    }

    const newUrl = await saveShortUrl(url, customUrl, userId);
    return { short_url: newUrl.short_url };
  } catch (error) {
    console.error('Error in customUrlServiceWithUser:', error);
    throw new Error(error.message || 'Failed to create custom short URL');
  }
};
export const getAllUrls = async (req, res) => {
  try {
    const userUrls = await shortUrl.find({ user: req.user.userId }, { original_url: 1, short_url: 1 });
    const userUrlsFull = userUrls.map((url) => {
      return {
        original_url: url.original_url,
        short_url: `${baseUrl}/${url.short_url}`,  
      };
    });

    return res.status(200).json({ urls: userUrlsFull });
  } catch (error) {
    console.error('Error fetching URLs:', error);
    return res.status(500).json({
      message: 'Error fetching URLs',
      error: error.message || 'Unknown error',
    });
  }
};
