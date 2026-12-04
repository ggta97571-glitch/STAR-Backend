# STAR Backend

**STAR Backend** is the backend service for Project STAR, a production-grade Fortnite Chapter 1 Season 3 community server targeting Fortnite 3.6 CL-4019403. It is a fork of [Core-Backend](https://github.com/PongooDev/Core-Backend), rebranded and adapted for Project STAR.

STAR Backend runs on your own PC with no database: accounts are created automatically the first time you log in with a new name, and everything is saved as JSON files. Each Fortnite build gets the routes and profiles it needs, worked out from that build's own client.

This repository does NOT include Fortnite game files, a launcher, a redirect, or the gameserver.

> STAR Backend is an independent community project. It is not affiliated with, endorsed by, or supported by Epic Games.
>
> Based on Core-Backend by PongooDev. Licensed under GPL-3.0.

[Project STAR](https://github.com/STAR-Fortnite) · [STAR GameServer](https://github.com/STAR-Fortnite/STAR-GameServer) · [STAR Launcher](https://github.com/STAR-Fortnite/STAR-Launcher)

## Version support

**STAR Focus:** Fortnite Chapter 1 Season 3 (Version 3.6, CL-4019403)

STAR Backend is based on Core-Backend and inherits its broad version support, but Project STAR focuses on and is optimized for Fortnite 3.6 CL-4019403.

|| Status | Fortnite versions |
|| --- | --- |
|| STAR Target ✅ | 3.6 (CL-4019403) |
|| Full support ✅ | 1.1 – 11.01 |
|| In development 🚧 | 11.10 |

STAR Backend follows Core V2: one build at a time, each build fully working before the next, skipping builds nobody has a copy of. Full support is always one range: every build from the first version to the last one listed. Fortnite 3.4 and 4.3 are not supported: nobody has a copy of them, so the range skips them.

## Contents

- [Running](#running)
- [Play with friends](#play-with-friends)
- [Config options](#config-options)
- [Contributing](#contributing)
- [Credits](#credits)
- [License](#license)

## Running

### Requirements
- Windows 10 or Windows 11
- [Node.js](https://nodejs.org) 22 or newer

### Run steps
1. Clone the repository:

   ```
   git clone https://github.com/STAR-Fortnite/STAR-Backend
   cd STAR-Backend
   ```

2. Install the dependencies:

   ```
   npm install
   ```

3. Start the backend:

   ```
   npm start
   ```

The backend listens on port `5595`, on `127.0.0.1` only: other PCs can't connect until you turn on remote access. Fortnite needs a redirect that sends its requests to `127.0.0.1:5595`.

The admin panel is at `http://127.0.0.1:5595/admin`, only from the same PC (no login; it refuses other machines and other sites).

## License

STAR Backend is licensed under the GNU General Public License v3.0, the same license as Core-Backend.

See [LICENSE](LICENSE) for the full text.

### Third-Party Notices

STAR Backend is based on Core-Backend by PongooDev. The following projects are the basis for STAR Backend:

- Core-Backend: https://github.com/PongooDev/Core-Backend (GPL-3.0)
- Core V2: https://github.com/PongooDev/CoreV2 (GPL-3.0)

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for complete third-party attributions.
