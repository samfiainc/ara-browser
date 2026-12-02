import { createEffect, For, onCleanup, onMount, type JSX } from "solid-js";
import { Icon } from "./Icon";

/** Two icons in one spot; switching scales and blurs between them (transitions.dev icon swap). */
export function IconSwap(props: { a: string; b: string; showB: boolean }) {
  return (
    <span class="t-icon-swap">
      <Icon name={props.a} class={props.showB ? "off" : ""} />
      <Icon name={props.b} class={props.showB ? "" : "off"} />
    </span>
  );
}

/** A segmented control whose highlight glides to the chosen option (transitions.dev tabs sliding). */
export function Segmented<T extends string>(props: {
  value: T;
  options: [T, JSX.Element][];
  onChange: (v: T) => void;
  class?: string;
}) {
  let root!: HTMLDivElement;
  let pill!: HTMLSpanElement;
  const place = () => {
    const i = props.options.findIndex(([v]) => v === props.value);
    const btn = root?.querySelectorAll<HTMLButtonElement>(":scope > button")[i];
    if (!btn || !pill) return;
    pill.style.width = `${btn.offsetWidth}px`;
    pill.style.transform = `translateX(${btn.offsetLeft}px)`;
  };
  createEffect(() => {
    props.value;
    queueMicrotask(place);
  });
  onMount(() => {
    // Position without animating the first time.
    pill.style.transition = "none";
    place();
    requestAnimationFrame(() => (pill.style.transition = ""));
    const ro = new ResizeObserver(place);
    ro.observe(root);
    onCleanup(() => ro.disconnect());
  });
  return (
    <div ref={root} class={`t-tabs ${props.class ?? ""}`} onClick={(e) => e.stopPropagation()}>
      <span ref={pill} class="t-tabs-pill" />
      <For each={props.options}>
        {([v, label]) => (
          <button type="button" class={v === props.value ? "on" : ""} onClick={() => props.onChange(v)}>
            {label}
          </button>
        )}
      </For>
    </div>
  );
}
