import axios from 'axios';

const BASE_URL = 'https://pixabay.com/api/';
const API_KEY = '58992947-01137586132e63c1f80084e89';

export const getImagesByQuery = async (query, page) => {
  const response = await axios.get(BASE_URL, {
    params: {
      key: API_KEY,
      q: query,
      image_type: 'photo',
      orientation: 'horizontal',
      safesearch: true,
      page,
      per_page: 15,
    },
  });

  return response.data;
};
