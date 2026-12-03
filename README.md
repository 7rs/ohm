# OHM: Optimized Hardcore Modpack

*── In the sky, Deep underground, In a twilight forest, Among the stars, A new world awaits you.*

The enemies are strong, clever and many. There is a lot to learn. However, run through the forest like a beast, cast spells, command maids who can do anything, dogs of many talents and dragons, spark an industrial revolution, build cars, ships and aircraft, forge guns, arm yourself and ── **Rule this world.**

### 🚀 Blazing Fast

OHM includes mods that speed up rendering and processing, from loading to world generation. On top of that:

- It renders at a lower resolution and upscales the image with FSR.
- The vanilla render distance is shortened, and far terrain is drawn as level-of-detail (LoD) chunks beyond it.
- Video and shader settings are preset for performance from the first launch.

### 🎮 Ultimate Gameplay Experience

A minimap, recipe lookup, fast travel, vehicles, ships, aircraft and industrial mods broaden how you play. Above all, the pack removes everyday inconveniences: tooltips tell you what you are looking at, and key bindings and Japanese text are ready from the first launch. None of this makes the game easy. There is still plenty of rewarding work to do.

### ✨ Lightweight But Realistic

Shader packs for realistic effects such as shadows and reflections, from light to heavy, and resource packs with animations and new textures are included. The resource packs are enabled from the first launch. No shader pack is selected, so pick one in Video Settings. OHM aims for graphics that are realistic yet feasible, not ones that need a high-end PC like the latest AAA games.

---

[List of mods and more details are here.](docs/modlist.md)

<details>
<summary>Table of contents</summary>

- [Installation](#installation)
  - [Get modpack file](#get-modpack-file)
  - [Install on your PC](#install-on-your-pc)
  - [Install on your server](#install-on-your-server)
- [Update](#update)
  - [Update on your PC](#update-on-your-pc)
  - [Update on your server](#update-on-your-server)
- [Contributing](#contributing)
- [Benchmark](#benchmark)

</details>

## Installation

### Get modpack file

1. [Open the latest release.](https://github.com/7rs/ohm/releases/latest)
2. Download `ohm-<tag>-modrinth.mrpack` (for example `ohm-0.1.0_1-modrinth.mrpack`) under **Assets**.

<details>
<summary>From a clone</summary>

1. Install [Git](https://git-scm.com/install/).

   <details>
   <summary>Install Git with a package manager</summary>

   | Platform | Command |
   | --- | --- |
   | ![Windows](https://api.iconify.design/logos/microsoft-windows-icon.svg?height=16) WinGet | `winget install --exact --id Git.Git --source winget` |
   | ![Windows](https://api.iconify.design/logos/microsoft-windows-icon.svg?height=16) Chocolatey | `choco install git` |
   | ![Windows](https://api.iconify.design/logos/microsoft-windows-icon.svg?height=16) Scoop (community) | `scoop install git` |
   | ![macOS](https://cdn.simpleicons.org/apple/000000/white?size=16) Homebrew | `brew install git` |
   | ![macOS](https://cdn.simpleicons.org/apple/000000/white?size=16) MacPorts | `sudo port install git` |
   | ![macOS](https://cdn.simpleicons.org/apple/000000/white?size=16) Xcode Command Line Tools | `xcode-select --install` |
   | ![Debian](https://cdn.simpleicons.org/debian?size=16) ![Ubuntu](https://cdn.simpleicons.org/ubuntu?size=16) APT | `sudo apt install git` |
   | ![Fedora](https://cdn.simpleicons.org/fedora?size=16) DNF | `sudo dnf install git` |
   | ![Arch Linux](https://cdn.simpleicons.org/archlinux?size=16) Pacman | `sudo pacman -S git` |
   | ![openSUSE](https://cdn.simpleicons.org/opensuse?size=16) Zypper | `sudo zypper install git` |
   | ![Alpine Linux](https://cdn.simpleicons.org/alpinelinux?size=16) apk (as root) | `apk add git` |

   </details>

2. Install [Go](https://go.dev/doc/install) 1.23 or newer.

   <details>
   <summary>Install Go with a package manager</summary>

   | Platform | Command |
   | --- | --- |
   | ![Windows](https://api.iconify.design/logos/microsoft-windows-icon.svg?height=16) WinGet | `winget install --exact --id GoLang.Go` |
   | ![Windows](https://api.iconify.design/logos/microsoft-windows-icon.svg?height=16) Scoop (community) | `scoop install go` |
   | ![Windows](https://api.iconify.design/logos/microsoft-windows-icon.svg?height=16) Chocolatey (community) | `choco install golang` |
   | ![macOS](https://cdn.simpleicons.org/apple/000000/white?size=16) Homebrew | `brew install go` |
   | ![macOS](https://cdn.simpleicons.org/apple/000000/white?size=16) MacPorts | `sudo port install go` |
   | ![Linux](https://cdn.simpleicons.org/linux?size=16) Snap | `sudo snap install --classic go` |
   | ![Debian](https://cdn.simpleicons.org/debian?size=16) ![Ubuntu](https://cdn.simpleicons.org/ubuntu?size=16) APT | `sudo apt install golang-go` |
   | ![Fedora](https://cdn.simpleicons.org/fedora?size=16) DNF | `sudo dnf install golang` |
   | ![Arch Linux](https://cdn.simpleicons.org/archlinux?size=16) Pacman | `sudo pacman -S go` |

   </details>

3. Install packwiz:

   ```sh
   go install github.com/packwiz/packwiz@latest
   ```

4. Clone the repository at a release and export:

   ```sh
   git clone --branch <tag> https://github.com/7rs/ohm.git
   cd ohm/modpacks/ohm
   packwiz modrinth export
   ```

   [Use the name of a release for `<tag>`, for example `0.1.0_1`.](https://github.com/7rs/ohm/releases)

</details>

### Install on your PC

1. [Install Prism Launcher.](https://prismlauncher.org/download/)

   <details>
   <summary>Install with a package manager</summary>

   | Platform | Command |
   | --- | --- |
   | ![Windows](https://api.iconify.design/logos/microsoft-windows-icon.svg?height=16) WinGet | `winget install --exact PrismLauncher.PrismLauncher` |
   | ![Windows](https://api.iconify.design/logos/microsoft-windows-icon.svg?height=16) Scoop (community) | `scoop bucket add games`, then `scoop install prismlauncher` |
   | ![Windows](https://api.iconify.design/logos/microsoft-windows-icon.svg?height=16) Chocolatey (community) | `choco install prismlauncher` |
   | ![macOS](https://cdn.simpleicons.org/apple/000000/white?size=16) Homebrew | `brew install --cask prismlauncher` |
   | ![macOS](https://cdn.simpleicons.org/apple/000000/white?size=16) MacPorts | `sudo port install PrismLauncher` |
   | ![Linux](https://cdn.simpleicons.org/linux?size=16) Flathub | `flatpak install flathub org.prismlauncher.PrismLauncher` (needs [Flathub](https://flathub.org/setup) enabled) |

   </details>

2. [Get the `.mrpack` (Installation).](#installation)
3. In Prism Launcher, click **Add Instance**, choose **Import**, select the `.mrpack` file under **Local file** and click **OK**.
4. Launch the instance.

### Install on your server

1. Install Java 17.

   <details>
   <summary>Install Java 17 with a package manager</summary>

   | Platform | Command |
   | --- | --- |
   | ![Debian](https://cdn.simpleicons.org/debian?size=16) ![Ubuntu](https://cdn.simpleicons.org/ubuntu?size=16) APT | `sudo apt install openjdk-17-jre-headless` |
   | ![Arch Linux](https://cdn.simpleicons.org/archlinux?size=16) Pacman | `sudo pacman -S jre17-openjdk-headless` |
   | ![openSUSE](https://cdn.simpleicons.org/opensuse?size=16) Zypper | `sudo zypper install java-17-openjdk-headless` |
   | ![Alpine Linux](https://cdn.simpleicons.org/alpinelinux?size=16) apk (as root) | `apk add openjdk17-jre-headless` |

   </details>

2. Install [Git](https://git-scm.com/install/).

   <details>
   <summary>Install Git with a package manager</summary>

   | Platform | Command |
   | --- | --- |
   | ![Debian](https://cdn.simpleicons.org/debian?size=16) ![Ubuntu](https://cdn.simpleicons.org/ubuntu?size=16) APT | `sudo apt install git` |
   | ![Fedora](https://cdn.simpleicons.org/fedora?size=16) DNF | `sudo dnf install git` |
   | ![Arch Linux](https://cdn.simpleicons.org/archlinux?size=16) Pacman | `sudo pacman -S git` |
   | ![openSUSE](https://cdn.simpleicons.org/opensuse?size=16) Zypper | `sudo zypper install git` |
   | ![Alpine Linux](https://cdn.simpleicons.org/alpinelinux?size=16) apk (as root) | `apk add git` |

   </details>

3. Install Forge:

   ```sh
   curl -LO https://maven.minecraftforge.net/net/minecraftforge/forge/1.20.1-47.4.28/forge-1.20.1-47.4.28-installer.jar
   java -jar forge-1.20.1-47.4.28-installer.jar --installServer
   ```

4. [Download `packwiz-installer-bootstrap.jar` from the latest release into the same directory.](https://github.com/packwiz/packwiz-installer-bootstrap/releases/latest)
5. Clone the repository at a release into the same directory:

   ```sh
   git clone --branch <tag> https://github.com/7rs/ohm.git
   ```

   [Use the name of a release for `<tag>`, for example `0.1.0_1`.](https://github.com/7rs/ohm/releases)

6. Install the server-side mods and configs from the clone:

   ```sh
   java -jar packwiz-installer-bootstrap.jar -g -s server ohm/modpacks/ohm/pack.toml
   ```

   `-g` turns off the GUI. `-s server` skips client-only mods.

7. Start the server with `run.sh` (`run.bat` on Windows), which the Forge installer created. The first start stops after it writes `eula.txt`: set `eula=true` and start again. Set memory in `user_jvm_args.txt`.

## Update

### Update on your PC

1. Back up your worlds.
2. [Get the new `.mrpack` (Installation).](#installation)
3. In Prism Launcher, right-click the instance, choose **Edit**, open the **Modrinth** page, click **Update From File**, select the new `.mrpack` file and confirm.

### Update on your server

1. Stop the server and back up the world.
2. Check out the new release in the clone:

   ```sh
   git -C ohm fetch --tags
   git -C ohm checkout <tag>
   ```

   [Use the name of the new release for `<tag>`.](https://github.com/7rs/ohm/releases)

3. [Run the command of step 6 of Install on your server again in the server directory.](#install-on-your-server)
4. Start the server.

## Contributing

[See CONTRIBUTING.md.](CONTRIBUTING.md)

## Benchmark

[See benchmark.md.](docs/benchmark.md)
