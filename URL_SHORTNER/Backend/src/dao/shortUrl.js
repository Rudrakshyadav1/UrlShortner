import urlSchema from "../models/shorturl.model.js";

export const saveShortUrl = async (url, shorturl, userId=null) => {
  try {
    const newUrl = new urlSchema({
      original_url: url,
      short_url: shorturl,
      clicks: 0,
      user: userId || undefined, 
    });
    const savedUrl = await newUrl.save();
    return savedUrl;
  } catch (error) {
    console.error('Error saving short URL:', error);
    throw new Error(error.message || 'Failed to save short URL');
  }
};

export const redirectShortUrl = async (req, res) => {
  const { id } = req.params;

  try {
    const url = await urlSchema.findOne({ short_url: id });

    if (!url) {
      return res.status(404).send('URL not found');
    }

    url.clicks += 1;
    await url.save();
    return res.redirect(url.original_url);
  } catch (error) {
    console.error('Error during URL redirection:', error);
    return res.status(500).send('Server Error');
  }
};

export const getUrl = async (customUrl) => {
  try {
    return await urlSchema.findOne({ short_url: customUrl });
  } catch (error) {
    console.error('Error checking URL availability:', error);
    throw new Error(error.message || 'Failed to check URL availability');
  }
};
