Press Cmd+B (Ctrl+B on Windows and Linux) on the New workspace screen to move the Host field to the next connected host. Each press moves one step down the host list and wraps around after the last host.

## How it works

The plugin listens for the shortcut only while the New workspace screen is open. It opens the host picker, finds the host that is selected now, and picks the one after it. On other screens the plugin ignores the key.

## Setup

Paseo's own "Toggle left sidebar" shortcut also uses Cmd+B (Ctrl+B on Windows and Linux) and takes the key first. Open Settings > Shortcuts and move or remove that shortcut, or Cmd+B keeps toggling the sidebar.

No accounts or tokens are needed. It needs Paseo 0.16.0 or later and at least two connected hosts. It works in the desktop app and in the web app. On iOS and Android it does nothing.

## Data and permissions

The plugin has no daemon code. It reads only the host names shown in the host picker, keeps nothing, and sends nothing over the network.

## Limits

It relies on the host picker in the current Paseo interface. If a later release changes that picker, the shortcut may stop working until the plugin is updated.
