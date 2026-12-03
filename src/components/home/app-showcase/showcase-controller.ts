import { chapterAt } from "@/data/showcase";

class DevseeShowcase extends HTMLElement {
  connectedCallback() {
    const chapters = Array.from(
      this.querySelectorAll<HTMLElement>("[data-chapter]"),
    );
    const buttons = Array.from(
      this.querySelectorAll<HTMLButtonElement>("[data-choice]"),
    );
    const device = this.querySelector<HTMLElement>(".device")!;
    let image = device.querySelector("img")!;
    const sources = [
      image.cloneNode(true) as HTMLImageElement,
      ...Array.from(
        this.querySelectorAll<HTMLTemplateElement>("template"),
        (template) => template.content.querySelector("img")!,
      ),
    ];
    const count = this.querySelector<HTMLElement>("[data-count]")!,
      label = this.querySelector<HTMLElement>("[data-label]")!;
    const selector = this.querySelector<HTMLElement>(".selector")!;
    const abort = new AbortController();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let current = 0,
      painted = 0,
      generation = 0,
      line = 0;
    let observer: IntersectionObserver | undefined;
    const header = document.querySelector<HTMLElement>("[data-site-header]");
    const show = (index: number) => {
      if (index === current) return;
      current = index;
      const request = ++generation;
      chapters.forEach((c, i) =>
        c.toggleAttribute("data-current", i === index),
      );
      buttons.forEach((b, i) =>
        b.setAttribute("aria-pressed", String(i === index)),
      );
      count.textContent = String(index + 1).padStart(2, "0") + " / 06";
      label.textContent = buttons[index].title;
      if (index === painted) return;
      const next = document.importNode(sources[index], true);
      next.loading = "eager";
      const paint = () => {
        if (request !== generation || !this.isConnected) return;
        const old = image;
        image = next;
        painted = index;
        old.replaceWith(next);
        if (!reduced.matches) {
          const previous = device.querySelector("[data-outgoing]");
          previous?.remove();
          old.dataset.outgoing = "";
          old.alt = "";
          old.setAttribute("aria-hidden", "true");
          Object.assign(old.style, {
            position: "absolute",
            top: "var(--frame)",
            left: "var(--frame)",
            width: "calc(100% - 2 * var(--frame))",
            pointerEvents: "none",
          });
          device.append(old);
          const duration = parseFloat(
            getComputedStyle(device).getPropertyValue("--motion-hover"),
          );
          const fade = old.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration,
            easing: "ease-out",
          });
          fade.onfinish = () => old.remove();
        }
      };
      next
        .decode()
        .then(paint)
        .catch(() => {
          if (request === generation) {
            abort.abort();
            delete this.dataset.mode;
            selector.hidden = true;
            observer?.disconnect();
            resize.disconnect();
          }
        });
    };
    const sync = () => {
      if (this.dataset.mode === "desktop")
        show(
          chapterAt(
            chapters.map((c) => c.getBoundingClientRect().top),
            line,
          ),
        );
    };
    const configure = () => {
      const rem = parseFloat(
        getComputedStyle(document.documentElement).fontSize,
      );
      const head = header?.getBoundingClientRect().height ?? 0;
      const desktop =
        this.clientWidth >= 48 * rem && innerHeight - head >= 32 * rem;
      const previous = this.dataset.mode;
      observer?.disconnect();
      this.dataset.mode = desktop ? "desktop" : "compact";
      if (!desktop) return;
      line = Math.round(head + (innerHeight - head) * 0.42);
      if (
        previous === "compact" &&
        this.getBoundingClientRect().top < line &&
        this.getBoundingClientRect().bottom > line
      )
        scrollBy({
          top: chapters[current].getBoundingClientRect().top - line + 1,
          behavior: "instant",
        });
      observer = new IntersectionObserver(sync, {
        rootMargin: `-${line}px 0px -${Math.max(0, innerHeight - line - 2)}px 0px`,
      });
      chapters.forEach((c) => observer!.observe(c));
      sync();
    };
    buttons.forEach((button, i) =>
      button.addEventListener(
        "click",
        () => {
          if (this.dataset.mode === "desktop")
            scrollBy({
              top: chapters[i].getBoundingClientRect().top - line + 1,
              behavior: "instant",
            });
          show(i);
        },
        { signal: abort.signal },
      ),
    );
    const resize = new ResizeObserver(configure);
    if (header) resize.observe(header);
    window.addEventListener("resize", configure, { signal: abort.signal });
    selector.hidden = false;
    configure();
    this.dispose = () => {
      generation++;
      abort.abort();
      resize.disconnect();
      observer?.disconnect();
    };
  }
  private dispose?: () => void;
  disconnectedCallback() {
    this.dispose?.();
  }
}
if (!customElements.get("devsee-showcase"))
  customElements.define("devsee-showcase", DevseeShowcase);
