if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const snow = document.querySelector(".snow");
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < 60; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = "❄";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${6 + Math.random() * 10}px`;
    flake.style.opacity = 0.35 + Math.random() * 0.65;
    flake.style.animationDuration = `${7 + Math.random() * 9}s`;
    flake.style.animationDelay = `${-Math.random() * 16}s`;
    flake.style.setProperty("--drift", `${Math.random() * 120 - 60}px`);
    fragment.appendChild(flake);
  }

  snow.appendChild(fragment);
}
