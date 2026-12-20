import axios from 'axios';

const BASE_URL = 'https://pixabay.com/api/';
const API_KEY = '58992947-01137586132e63c1f80084e89';

export const getImagesByQuery = (query, page) => {
  return axios
    .get(BASE_URL, {
      params: {
        key: API_KEY,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
      },
    })
    .then(response => response.data);
};
