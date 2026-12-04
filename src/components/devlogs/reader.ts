const body = document.querySelector<HTMLElement>("[data-prose]")!;
const bar = document.querySelector<HTMLElement>("[data-progress]")!;
const details = document.querySelector<HTMLDetailsElement>(
  ".reading aside details",
);
const desktop = matchMedia("(min-width:64rem) and (min-height:36rem)");
function disclosure() {
  if (details) details.open = desktop.matches;
}
desktop.addEventListener("change", disclosure);
disclosure();
const links = Array.from(details?.querySelectorAll("a") ?? [], (link) => ({
  link,
  heading: document.getElementById(decodeURIComponent(link.hash.slice(1)))!,
}));
let pending = false;
function measure() {
  pending = false;
  const top = bar.getBoundingClientRect().bottom;
  const rect = body.getBoundingClientRect();
  const progress =
    rect.height <= innerHeight - top
      ? rect.bottom <= innerHeight
        ? 1
        : 0
      : Math.min(
          1,
          Math.max(0, (top - rect.top) / (rect.height - innerHeight + top)),
        );
  bar.style.transform = "scaleX(" + progress + ")";
  const active = links
    .filter(({ heading }) => heading.getBoundingClientRect().top <= top + 48)
    .at(-1);
  for (const item of links) {
    if (item === active) item.link.setAttribute("aria-current", "location");
    else item.link.removeAttribute("aria-current");
  }
}
function schedule() {
  if (!pending) {
    pending = true;
    requestAnimationFrame(measure);
  }
}
const resize = new ResizeObserver(schedule);
resize.observe(body);
resize.observe(document.querySelector("article")!);
details?.addEventListener("toggle", schedule);
addEventListener("resize", schedule);
addEventListener("scroll", schedule, { passive: true });
measure();
const share = document.querySelector<HTMLElement>("[data-sharing]")!;
const feedback = share.querySelector("output")!;
const url = share.dataset.url || location.origin + location.pathname;
function copy(
  button: HTMLButtonElement,
  value: string,
  output: HTMLOutputElement,
) {
  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(value);
      output.value = share.dataset.success!;
    } catch {
      output.value = share.dataset.error!;
      if (output === feedback) output.value += " " + value;
    }
  });
}
copy(share.querySelector("button[data-link]")!, url, feedback);
if (typeof navigator.share === "function") {
  const native = share.querySelector<HTMLButtonElement>("[data-native]")!;
  native.hidden = false;
  native.addEventListener("click", async () => {
    try {
      await navigator.share({ title: document.title, url });
    } catch (error) {
      if (!(error instanceof Error && error.name === "AbortError"))
        feedback.value = share.dataset.failure!;
    }
  });
}
for (const block of body.querySelectorAll("pre")) {
  block.tabIndex = 0;
  const controls = document.createElement("div"),
    button = document.createElement("button"),
    output = document.createElement("output");
  button.textContent = body.dataset.copy!;
  controls.append(button, output);
  block.before(controls);
  copy(button, block.innerText, output);
}
