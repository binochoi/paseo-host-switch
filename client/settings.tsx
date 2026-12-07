import { useSettings, type PluginSurfaceProps } from "@getpaseo/plugin/client";
import { SettingsAction, SettingsCard, SettingsSection } from "@getpaseo/plugin/client/ui";
import { useEffect, useState } from "react";
import { DEFAULT_KEY, keyLabel, keySettings } from "../shared/settings";
import { isMac, recordKey, setKey } from "./web";

/** 저장된 단축키를 키 감시 코드에 알려 준다. 화면에는 아무것도 그리지 않는다. */
export function KeySync() {
  const settings = useSettings(keySettings);
  const key = settings.status === "ready" ? settings.values.nextHost : DEFAULT_KEY;
  useEffect(() => setKey(key), [key.code, key.mod, key.shift, key.alt]);
  return null;
}

/** Settings → Plugins → Host switch 화면. 단축키를 바꾸고 되돌린다. */
export function KeySettings(_props: PluginSurfaceProps) {
  const settings = useSettings(keySettings);
  const [waiting, setWaiting] = useState(false);
  if (settings.status !== "ready") return null;
  const key = settings.values.nextHost;
  const save = (nextHost: typeof key) => settings.save({ ...settings.values, nextHost }, settings.revision);

  const change = async () => {
    setWaiting(true);
    const next = await recordKey();
    setWaiting(false);
    if (next && (await save(next))) setKey(next);
  };

  return (
    <SettingsSection title="Shortcut">
      <SettingsCard>
        <SettingsAction
          label="Next host"
          hint={
            waiting
              ? "Press the new keys. Esc cancels."
              : `Now ${keyLabel(key, isMac())}. Works on the New workspace screen. Pick keys Paseo does not use, or turn off the Paseo shortcut with the same keys in Settings → Shortcuts.`
          }
          actionLabel={waiting ? "Waiting…" : "Change"}
          disabled={waiting}
          onPress={change}
        />
        <SettingsAction
          label="Reset"
          hint={`Go back to ${keyLabel(DEFAULT_KEY, isMac())}.`}
          actionLabel="Reset"
          disabled={waiting}
          onPress={async () => (await save(DEFAULT_KEY)) && setKey(DEFAULT_KEY)}
        />
      </SettingsCard>
    </SettingsSection>
  );
}
