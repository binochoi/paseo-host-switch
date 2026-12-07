/// 웹(데스크톱 앱)에서만 쓰는 화면 조작. 다른 환경에서는 아무 일도 하지 않는다.
import { Platform } from "react-native";

const PREFIX = "new-workspace-host-picker-option-";
const TRIGGER = '[data-testid="host-picker-trigger"]';
const wait = () => new Promise<void>((done) => setTimeout(done, 25));

/** 새 작업 공간 화면에서 Cmd+B(윈도·리눅스는 Ctrl+B)를 누르면 다음 호스트를 고른다. */
export function bindNextHostKey() {
  const page = globalThis as any;
  if (Platform.OS !== "web" || !page.document) return;
  let busy = false;
  const onKey = (event: any) => {
    const mod = /Mac/.test(page.navigator?.platform ?? "") ? event.metaKey : event.ctrlKey;
    if (!mod || event.shiftKey || event.altKey || event.code !== "KeyB") return;
    // 새 작업 공간 화면이 아니면 그냥 둔다.
    if (!page.document.querySelector('[data-testid="new-workspace-project-picker-trigger"]')) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (busy) return;
    busy = true;
    pickNext(page.document).finally(() => (busy = false));
  };
  page.addEventListener("keydown", onKey, true);
  return () => page.removeEventListener("keydown", onKey, true);
}

async function pickNext(doc: any) {
  const options = () => Array.from(doc.querySelectorAll(`[data-testid^="${PREFIX}"]`)) as any[];
  // Host 칸에 적힌 이름이 지금 호스트다.
  const label = doc.querySelector(TRIGGER)?.textContent ?? "";
  if (!options().length) doc.querySelector(TRIGGER)?.click();
  for (let i = 0; i < 20 && !options().length; i++) await wait();
  const list = options();
  if (!list.length) return;
  const at = list.findIndex((item) => {
    const name = item.getAttribute("aria-label");
    return name && label.includes(name);
  });
  list[(at + 1) % list.length].click();
}
