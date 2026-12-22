![Shinobi Ball — Iori at dusk](cover.jpg)

# Shinobi Ball

Three shinobi per side. Take the rooftops, break through the defense, and score five baskets before the other clan.

**[Download ShinobiBallSetup.exe](https://github.com/kwasimedia/shinobi_ball/releases/download/v0.1.0/ShinobiBallSetup.exe)** · [Release history](https://github.com/kwasimedia/shinobi_ball/releases)

## Play on Windows x64

1. Run `ShinobiBallSetup.exe` and choose **Install**. The installer uses .NET Framework 4.8 and downloads the latest stable game from GitHub (about 3.18 GB for v0.1.0). Allow 7 GB free. Setup and game are unsigned.
2. Choose **Play**. No separate icon pack or ZIP utility is required. To resume an interrupted download, run setup again and use the same folder.
3. Use the **Shinobi Ball** desktop shortcut. It checks for new releases and offers **Update & Play** or **Play current version**. Updates download the full build, verify it and switch versions only after extraction succeeds.

Setup installs per user in `%LOCALAPPDATA%\Kwasi Media Gaming\Shinobi Ball` unless you change the location. To remove the game, close it and delete the installed game folder and shortcut. Manual installations are separate.

### Manual download (optional alternative for v0.1.0)

1. Download both `.zip.001` and `.zip.002` into one folder, not GitHub's “Source code” links.
2. Extract `.001` with 7-Zip (it reads both parts), or follow the release notes for Windows' built-in alternative. Keep `ShinobiBall.exe` and `ShinobiBall.pck` together.
3. Run `PlayShinobiBall.exe` to play and check for updates. Or run `ShinobiBall.exe` directly to skip the update check. Godot is not required.

For the **v0.1.0 desktop icon**, close the game and extract `ShinobiBall-0.1.0-Icons.zip` into the folder containing `ShinobiBall.pck`, replacing both executables. Right-click `PlayShinobiBall.exe` → Show more options → Send to → Desktop (create shortcut).

The optional launcher contacts GitHub for the latest version and offers to open its release page. It never installs anything automatically. To update, close the game and extract the new release into a fresh folder. The Windows build is unsigned.

## 3v3 Online (experimental)

One player hosts and plays. The host's computer runs the match; there is no separate matchmaking service. Use the same game version and play with people you trust.

- **Host:** Select **3v3 Online → Host Room**, choose the stage and two different clans, then share your address privately. Wait for everyone to join before starting.
- **Guests:** Enter the host's IP address and choose **Join Room**. Select an AI seat to move to it. Each side has three seats.
- On a home network use the host computer's local IP. For internet play the host needs a reachable address and inbound **UDP 24568**. Some routers require port forwarding. Carrier-grade NAT can prevent direct connections; a private virtual LAN is another option.
- Empty seats are filled by AI. Guests who disconnect are replaced by AI. No joining mid-match. The match continues while menus are open. Leaving as host ends the session.

The numbered seat is your character for the match. Passing does not switch control online. Use the in-game **Controls** and **Moves & Skills** menus for keyboard and controller bindings.

## Credits

Made with [Godot Engine](https://godotengine.org/license/). [Godot third-party notices](https://github.com/godotengine/godot/blob/4.8-stable/COPYRIGHT.txt). The optional launcher uses [.NET](https://github.com/dotnet/runtime/blob/main/LICENSE.TXT).
