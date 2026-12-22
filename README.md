![Shinobi Ball — Iori at dusk](cover.jpg)

# Shinobi Ball

Three shinobi per side. Take the rooftops, break through the defense, and score five baskets before the other clan.

**[Download ShinobiBallSetup.exe](https://github.com/kwasimedia/shinobi_ball/releases/download/v0.1.2/ShinobiBallSetup.exe)** · [Release history](https://github.com/kwasimedia/shinobi_ball/releases)

## Play on Windows x64

1. Run `ShinobiBallSetup.exe` and choose **Install**. The installer uses .NET Framework 4.8 and downloads the latest stable game from GitHub (about 3.1 GB). Allow 7 GB free. Setup and game are unsigned.
2. Choose **Play**. No separate icon pack or ZIP utility is required. To resume an interrupted download, run setup again and use the same folder.
3. Use the **Shinobi Ball** desktop shortcut. It checks for new releases and offers **Update & Play** or **Play current version**. Setup uses a small patch when one matches your version, otherwise the full build. Updates are verified before switching.

**Coming from v0.1.0?** The original setup shortcut can install the update, but downloads the full build. To use a patch, run the new setup once. If you installed to a custom location, use **Change folder** to select your existing Shinobi Ball folder. Choose **Update & Play**. Keep about 4 GB free for rebuilding the updated game locally. Manual ZIP copies are not managed installations.

Setup installs per user in `%LOCALAPPDATA%\Kwasi Media Gaming\Shinobi Ball` unless you change the location. To remove the game, close it and delete the installed game folder and shortcut. Manual installations are separate.

### Manual download (optional alternative)

1. Download every part from `.zip.001` through `.zip.032` into one folder, not GitHub's “Source code” links.
2. Extract `.001` with 7-Zip (it reads the rest of the parts), or follow the release notes for Windows' built-in alternative. Keep `ShinobiBall.exe` and `ShinobiBall.pck` together.
3. Run `PlayShinobiBall.exe` to play and check for updates. Or run `ShinobiBall.exe` directly to skip the update check. Godot is not required.

The optional launcher contacts GitHub for the latest version and offers to open its release page. It never installs anything automatically. To update, close the game and extract the new release into a fresh folder. The Windows build is unsigned.

## 3v3 Online

One player hosts and plays. The host's computer runs the match; there is no separate matchmaking service. Use the same game version and play with people you trust.

- **Host:** Select **3v3 Online → Host Room** and choose the stage and two different clans. Wait for everyone to join before starting.
- **Online:** Leave Network set to Online. Copy the six-character room code and share it with friends. No IP address or router setup is required.
- **Same network:** Switch Network to Local network if you want the older same-Wi-Fi room.
- **Guests:** Paste the six-character code into **Join by code**, then choose **Join room**. Select an AI seat to move to it. Each side has three seats. A new room gets a new code.
- Empty seats are filled by AI. Guests who disconnect are replaced by AI. No joining mid-match. The match continues while menus are open. Leaving as host ends the session.

The numbered seat is your character for the match. Passing does not switch control online.

## Options

Open **Options** on the title screen or while paused to adjust master volume, music and sound effects. Select a controller or keyboard binding and press the new input. Assigning an occupied input swaps the two bindings. Use **Reset Controls** to restore defaults. Changes are saved on your PC.

## Credits

Made with [Godot Engine](https://godotengine.org/license/). [Godot third-party notices](https://github.com/godotengine/godot/blob/4.8-stable/COPYRIGHT.txt). The optional launcher uses [.NET](https://github.com/dotnet/runtime/blob/main/LICENSE.TXT). Online rooms use Epic Online Services.
