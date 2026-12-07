import { defineSettings } from "@getpaseo/plugin";
import { z } from "zod";

// 단축키 한 개. mod는 맥에서 Cmd, 윈도·리눅스에서 Ctrl이다.
export const keySchema = z.object({
  code: z.string(),
  mod: z.boolean(),
  shift: z.boolean(),
  alt: z.boolean(),
});
export type Key = z.infer<typeof keySchema>;

export const DEFAULT_KEY: Key = { code: "KeyB", mod: true, shift: false, alt: false };

export const keySettings = defineSettings({
  id: "keys",
  scope: "host",
  version: 1,
  schema: z.object({ nextHost: keySchema.default(DEFAULT_KEY) }),
});

/** 화면에 보일 이름. 예: ⌘B, Ctrl+Shift+K */
export function keyLabel(key: Key, mac: boolean) {
  const name = key.code.replace(/^Key|^Digit/, "");
  // 맥은 ⌥⇧⌘ 순서로 붙여 쓰고, 다른 곳은 Ctrl+Alt+Shift+키로 쓴다.
  if (mac) return (key.alt ? "⌥" : "") + (key.shift ? "⇧" : "") + (key.mod ? "⌘" : "") + name;
  const list = [key.mod && "Ctrl", key.alt && "Alt", key.shift && "Shift", name];
  return list.filter(Boolean).join("+");
}
