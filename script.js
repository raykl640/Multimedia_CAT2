const video = document.getElementById('wildlife-video');
const toggleBtn = document.getElementById('toggle-btn');

toggleBtn.addEventListener('click', () => {
  if (video.paused) {
    video.hidden = false;
    video.play();
    toggleBtn.textContent = 'Hide Video';
    toggleBtn.setAttribute('aria-pressed', 'true');
  } else {
    video.pause();
    video.hidden = true;
    toggleBtn.textContent = 'Play Video';
    toggleBtn.setAttribute('aria-pressed', 'false');
  }
});
