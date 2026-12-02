document.querySelectorAll('.project-demo-play').forEach((button) => {
  const video = button.parentElement.querySelector('video');

  button.hidden = false;
  button.addEventListener('click', () => {
    video.play().catch(() => video.focus());
  });
  video.addEventListener('playing', () => {
    if (document.activeElement === button) video.focus();
    button.hidden = true;
  }, { once: true });
});
