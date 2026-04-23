/* Project specific Javascript goes here. */
// HTMX events handling
document.body.addEventListener('htmx:afterSwap', function(evt) {
  // Удаляем индикатор загрузки после подгрузки
  if (evt.detail.target.classList.contains('loading-indicator')) {
    evt.detail.target.remove();
  }
});

document.body.addEventListener('postsLoaded', function(evt) {
  console.log(`Page ${evt.detail.page} loaded, has next: ${evt.detail.hasNext}`);

  // Можно добавить аналитику или другие действия
  if (!evt.detail.hasNext) {
    // Достигнут конец списка
    document.querySelector('#posts-container').insertAdjacentHTML(
      'beforeend',
      '<p class="end-message">🎉 You\'ve reached the end!</p>'
    );
  }
});

// Плавная загрузка изображений (если будут)
document.body.addEventListener('htmx:afterSettle', function(evt) {
  const images = evt.detail.target.querySelectorAll('img[loading="lazy"]');
  images.forEach(img => {
    img.loading = 'lazy';
  });
});
