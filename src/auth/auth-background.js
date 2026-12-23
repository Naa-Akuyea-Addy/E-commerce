(() => {
  const urls = [8199186,8199218,7683897,7972353,5621976,5538006,6684534,6936136,7395452,7972540]
    .map(id => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`);
  const layer = document.createElement('div');
  layer.className = 'auth-bg';
  layer.setAttribute('aria-hidden', 'true');
  urls.forEach((url, index) => {
    const image = document.createElement('img');
    image.src = url;
    image.alt = '';
    if (index === 0) image.classList.add('active');
    layer.append(image);
  });
  document.body.prepend(layer);
  const images = [...layer.querySelectorAll('img')];
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let index = 0;
    setInterval(() => {
      images[index].classList.remove('active');
      index = (index + 1) % images.length;
      images[index].classList.add('active');
    }, 20000);
  }
})();
