import type { PluginClientContext } from "@getpaseo/plugin/client";
import { KeySettings, KeySync } from "./client/settings";
import { bindNextHostKey } from "./client/web";

// 새 작업 공간 화면에서 다른 호스트를 골라도 단축키가 살아 있도록 창 전체에 한 번만 건다.
export default function contribute(client: PluginClientContext) {
  const stop = bindNextHostKey();
  client.addSettingsScreen({ id: "keys", title: "Shortcut", icon: "Keyboard", Component: KeySettings });
  // 새 작업 공간 화면이 열릴 때마다 저장된 단축키를 다시 읽는다.
  client.addNewWorkspaceItem({ id: "key-sync", Component: KeySync });
  return () => stop?.();
}
