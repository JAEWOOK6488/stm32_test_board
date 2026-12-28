const board = document.querySelector("#board");
const poster = document.querySelector("#poster");
const status = document.querySelector("#viewer-status");
const buttons = document.querySelectorAll("[data-orbit]");

function showFallback() {
  poster.hidden = false;
  status.textContent = "3D 모델을 열 수 없어 조립 이미지를 표시합니다.";
  for (const button of buttons) button.disabled = true;
}

board.addEventListener("load", () => {
  poster.hidden = true;
  status.textContent = "드래그로 회전 · 휠 또는 두 손가락으로 확대";
  for (const button of buttons) button.disabled = false;
});
board.addEventListener("error", showFallback);

for (const button of buttons) {
  button.addEventListener("click", () => {
    board.cameraOrbit = button.dataset.orbit;
    board.cameraTarget = "auto auto auto";
    // A drag or zoom updates the camera without changing these preset properties.
    board.requestUpdate("cameraOrbit");
    board.requestUpdate("cameraTarget");
    board.requestUpdate("fieldOfView");
  });
}

const library = document.createElement("script");
library.type = "module";
library.crossOrigin = "anonymous";
library.integrity = "sha384-wjsPzEO+lXOf7d9csIDfAQpPt2OKuUU3m0K9qsdKIuzX4N8czSF6hdh23eAbZa3p";
library.src = "https://ajax.googleapis.com/ajax/libs/model-viewer/4.4.0/model-viewer.min.js";
library.addEventListener("error", showFallback);
document.head.append(library);
