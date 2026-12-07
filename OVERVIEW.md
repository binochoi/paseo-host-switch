Press a shortcut on the New workspace screen to move the Host field to the next connected host. The default is Cmd+B (Ctrl+B on Windows and Linux), and you can change it. Each press moves one step down the host list and wraps around after the last host.

## How it works

The plugin listens for the shortcut only while the New workspace screen is open. It opens the host picker, finds the host that is selected now, and picks the one after it. On other screens the plugin ignores the key.

## Setup

Open Settings → Plugins → Host switch to see the shortcut. Select Change and press the new keys, or select Reset to go back to Cmd+B.

Paseo's own "Toggle left sidebar" shortcut also uses Cmd+B (Ctrl+B on Windows and Linux) and takes the key first. Either pick other keys for Host switch, or move or remove that Paseo shortcut in Settings → Shortcuts.

No accounts or tokens are needed. It needs Paseo 0.18.0 or later and at least two connected hosts. It works in the desktop app and in the web app. On iOS and Android it does nothing.

## Data and permissions

The plugin reads only the host names shown in the host picker. It saves the chosen shortcut as a plugin setting on the host. It sends nothing over the network.

## Limits

It relies on the host picker in the current Paseo interface. If a later release changes that picker, the shortcut may stop working until the plugin is updated. The shortcut is set on each host where the plugin is installed.
