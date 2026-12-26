import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const lightbox = GLightbox({
  selector: '.gallery a',
  captionDelay: 250,
  loop: true,
});

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');
const LoadMore = document.querySelector('.btn-load-more');

export const createGallery = images => {
  const markup = images
    .map(
      ({
        largeImageURL,
        webformatURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) => `<li class="gallery-item">
        <a href="${largeImageURL}" data-description="${tags}">
          <img class="gallery-image" src="${webformatURL}" alt="${tags}" />
          <div class="gallery-item-note">
            <div class="gallery-item-note-item">
              <h2>likes:</h2>
              <p>${likes}</p>
            </div>
            <div class="gallery-item-note-item">
              <h2>views:</h2>
              <p>${views}</p>
            </div>
            <div class="gallery-item-note-item">
              <h2>comments:</h2>
              <p>${comments}</p>
            </div>
            <div class="gallery-item-note-item">
              <h2>downloads:</h2>
              <p>${downloads}</p>
            </div>
          </div>
        </a>
      </li>`
    )
    .join('');

  gallery.insertAdjacentHTML('beforeend', markup);
  lightbox.reload();
};

export const clearGallery = () => {
  gallery.innerHTML = '';
};

export const showLoader = () => {
  loader.classList.remove('is-hidden');
};

export const hideLoader = () => {
  loader.classList.add('is-hidden');
};

export const showLoadMoreButton = () => {
  LoadMore.classList.remove('is-hidden');
};

export const hideLoadMoreButton = () => {
  LoadMore.classList.add('is-hidden');
};
