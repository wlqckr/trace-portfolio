const candidateSection = document.querySelector("#saved-candidates");
const saveButton = document.querySelector("#save-candidate");
const removeButton = document.querySelector("#remove-candidate");
const savedItem = document.querySelector("#saved-candidate");
const emptyMessage = document.querySelector("#candidate-empty");
const statusMessage = document.querySelector("#candidate-status");
const storageKey = "trace-portfolio:save:birthday-01-rabbit";

let saved = false;

function showSavedState() {
  saveButton.textContent = saved ? "후보 저장 취소" : "후보 저장";
  saveButton.setAttribute("aria-pressed", String(saved));
  savedItem.hidden = !saved;
  emptyMessage.hidden = saved;
}

function refreshSavedState() {
  try {
    saved = localStorage.getItem(storageKey) === "1";
    showSavedState();
  } catch {
    saveButton.disabled = true;
    removeButton.disabled = true;
    emptyMessage.textContent = "이 브라우저에서는 저장한 후보를 불러올 수 없습니다.";
    statusMessage.textContent = "이 브라우저에서는 후보 저장을 사용할 수 없습니다.";
  }
}

function setSaved(nextSaved) {
  try {
    if (nextSaved) {
      localStorage.setItem(storageKey, "1");
    } else {
      localStorage.removeItem(storageKey);
    }
  } catch {
    statusMessage.textContent = "저장 상태를 변경하지 못했습니다. 브라우저의 저장소 설정을 확인해 주세요.";
    return false;
  }
  saved = nextSaved;
  showSavedState();
  statusMessage.textContent = saved ? "실버 토끼 펜던트를 후보에 저장했어요." : "후보에서 삭제했어요.";
  return true;
}

saveButton.addEventListener("click", () => setSaved(!saved));
removeButton.addEventListener("click", () => {
  if (setSaved(false)) candidateSection.focus({ preventScroll: true });
});

refreshSavedState();
window.addEventListener("pageshow", refreshSavedState);
window.addEventListener("storage", (event) => {
  if (event.key === storageKey || event.key === null) refreshSavedState();
});
