import type { PluginClientContext } from "@getpaseo/plugin/client";
import { bindNextHostKey } from "./client/web";

// 새 작업 공간 화면에서 다른 호스트를 골라도 단축키가 살아 있도록 창 전체에 한 번만 건다.
export default function contribute(_client: PluginClientContext) {
  return bindNextHostKey() ?? (() => {});
}
