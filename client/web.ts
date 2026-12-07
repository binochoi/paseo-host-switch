/// 웹(데스크톱 앱)에서만 쓰는 화면 조작. 다른 환경에서는 아무 일도 하지 않는다.
import { Platform } from "react-native";
import { DEFAULT_KEY, type Key } from "../shared/settings";

const PREFIX = "new-workspace-host-picker-option-";
const TRIGGER = '[data-testid="host-picker-trigger"]';
const wait = () => new Promise<void>((done) => setTimeout(done, 25));
const page = globalThis as any;
const onWeb = () => Platform.OS === "web" && !!page.document;

let current: Key = DEFAULT_KEY;
let recording = false;

/** 설정에서 읽은 단축키로 바꾼다. */
export function setKey(key: Key) {
  current = key;
}

export function isMac() {
  return /Mac/.test(page.navigator?.platform ?? "");
}

function readKey(event: any): Key {
  return {
    code: event.code,
    mod: isMac() ? event.metaKey : event.ctrlKey,
    shift: event.shiftKey,
    alt: event.altKey,
  };
}

const same = (a: Key, b: Key) =>
  a.code === b.code && a.mod === b.mod && a.shift === b.shift && a.alt === b.alt;

/** 새 작업 공간 화면에서 정한 단축키를 누르면 다음 호스트를 고른다. */
export function bindNextHostKey() {
  if (!onWeb()) return;
  let busy = false;
  const onKey = (event: any) => {
    if (recording || !same(readKey(event), current)) return;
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

/** 다음에 누르는 키 조합을 받아 돌려준다. Esc를 누르면 null. */
export function recordKey(): Promise<Key | null> {
  if (!onWeb()) return Promise.resolve(null);
  recording = true;
  return new Promise((done) => {
    const onKey = (event: any) => {
      // 수정 키만 누른 동안은 기다린다.
      if (/^(Meta|Control|Shift|Alt)/.test(event.code)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      page.removeEventListener("keydown", onKey, true);
      recording = false;
      done(event.code === "Escape" ? null : readKey(event));
    };
    page.addEventListener("keydown", onKey, true);
  });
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
