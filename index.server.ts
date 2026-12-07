import type { PluginServerContext } from "@getpaseo/plugin/server";
import { keySettings } from "./shared/settings";

// 단축키 설정을 데몬에 저장해 둔다.
export default function contribute(server: PluginServerContext) {
  server.registerSettings(keySettings);
  return () => {};
}
