const form = document.querySelector("#studentForm");
const input = document.querySelector("#studentName");
const button = document.querySelector("#startButton");
const videoSection = document.querySelector("#video");
const videoTitle = document.querySelector("#video-title");
const revealElements = document.querySelectorAll(".reveal");
const storageKey = "atitoFinalRevision2StudentName";

const savedName = localStorage.getItem(storageKey);

const showVideo = (name, shouldScroll = true) => {
  videoSection.hidden = false;
  videoSection.classList.add("is-visible");
  videoTitle.textContent = `Welcome, ${name} \u{1F44B}`;

  if (shouldScroll) {
    window.setTimeout(() => {
      videoSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  }
};

const setLoading = (isLoading) => {
  button.classList.toggle("is-loading", isLoading);
  button.disabled = isLoading;
  button.setAttribute("aria-busy", String(isLoading));
};

if (savedName) {
  input.value = savedName;
  showVideo(savedName, false);
}

window.addEventListener("load", () => {
  input.focus({ preventScroll: true });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const studentName = input.value.trim();

  if (!studentName) {
    form.classList.remove("has-error");
    void form.offsetWidth;
    form.classList.add("has-error");
    input.setAttribute("aria-invalid", "true");
    input.focus();
    return;
  }

  form.classList.remove("has-error");
  input.setAttribute("aria-invalid", "false");
  setLoading(true);

  window.setTimeout(() => {
    localStorage.setItem(storageKey, studentName);
    setLoading(false);
    showVideo(studentName);
  }, 650);
});

input.addEventListener("input", () => {
  if (input.value.trim()) {
    form.classList.remove("has-error");
    input.setAttribute("aria-invalid", "false");
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealElements.forEach((element) => observer.observe(element));
