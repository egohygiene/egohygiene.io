// Install the first-party player only on explicit activation. Some browsers
// fetch sources even with preload="none" and a closed disclosure.
for (const group of document.querySelectorAll("[data-recording]")) {
  const button = group.querySelector("button");
  const audio = group.querySelector("audio");
  const status = group.querySelector('[role="status"]');
  const link = group.querySelector("a[data-file]");
  const captions = audio.querySelector("track");
  function unavailable() {
    audio.hidden = true;
    button.hidden = false;
    status.textContent = "Playback unavailable. Try the direct link.";
  }
  audio.addEventListener("error", unavailable);
  group.addEventListener("toggle", () => {
    if (!group.open) audio.pause();
  });
  button.addEventListener("click", () => {
    status.textContent = "";
    button.hidden = true;
    audio.hidden = false;
    for (const other of document.querySelectorAll("[data-recording] audio"))
      if (other !== audio) other.pause();
    captions.src = captions.dataset.file;
    audio.src = link.href;
    audio.focus();
    audio.play().catch(unavailable);
  });
  button.hidden = false;
}
