# OHM: Optimized Hardcore Modpack

*── In the sky, Deep underground, In a twilight forest, Among the stars, A new world awaits you.*

The enemies are strong, clever and many. There is a lot to learn. However, run through the forest like a beast, cast spells, command maids who can do anything, dogs of many talents and dragons, spark an industrial revolution, build cars, ships and aircraft, forge guns, arm yourself and ── **Rule this world.**

### 🚀 Blazing Fast

OHM includes mods that optimize rendering and processing, plus:

- Lower render resolution with FSR upscaling
- Shorter vanilla render distance, extended with LoD
- Tuned default video and shader settings

### 🎮 Ultimate Gameplay Experience

A minimap, a recipe viewer, modern vehicles and industry mods enhance the gameplay. Above all, the pack removes inconveniences. Of course, plenty of rewarding tasks remain.

### ✨ Lightweight But Realistic

Shader packs with realistic effects such as shadows and reflections, and resource packs with animations and new textures, are included. The goal is realistic graphics that don't need high-end hardware like the latest AAA games.

---

[List of mods and more details are here.](docs/modlist.md)

<details>
<summary>Table of contents</summary>

- [System Requirements](#system-requirements)
  - [PC](#pc)
  - [Server](#server)
- [Installation](#installation)
  - [Get modpack file](#get-modpack-file)
  - [Install on your PC](#install-on-your-pc)
  - [Install on your server](#install-on-your-server)
- [Configuration](#configuration)
  - [Memory on your PC](#memory-on-your-pc)
  - [Memory on your server](#memory-on-your-server)
- [Update](#update)
  - [Update on your PC](#update-on-your-pc)
  - [Update on your server](#update-on-your-server)
- [Links](#links)
  - [Contributing](#contributing)
  - [Benchmark](#benchmark)

</details>

## System Requirements

### PC

Every tier runs at stable 60 FPS with the default settings.

| | Minimum | Normal | High |
| --- | --- | --- | --- |
| Shader pack | None | Mellow or Complementary Reimagined | BSL or Solas |
| Processor | Intel Core i5-8400 / AMD Ryzen 5 2600 | Intel Core i5-10400 / AMD Ryzen 5 3600 | Intel Core i5-12400 / AMD Ryzen 5 5600 |
| Memory | 12 GB (6 GB for the game) | 16 GB (8 GB for the game) | 32 GB (12 GB for the game) |
| Graphics | NVIDIA GeForce GTX 1050 Ti / AMD Radeon RX 560 (4 GB VRAM) | NVIDIA GeForce GTX 1660 / AMD Radeon RX 5500 XT (6 GB VRAM) | NVIDIA GeForce RTX 3060 / AMD Radeon RX 6600 (8 GB VRAM) |
| Storage | 10 GB free, SSD | 10 GB free, SSD | 10 GB free, SSD |
| Software | Prism Launcher, Java 17, OpenGL 3.3 | Prism Launcher, Java 17, OpenGL 4.3 | Prism Launcher, Java 17, OpenGL 4.3 |

### Server

The server runs at stable 20 TPS with the default settings.

| | Requirement |
| --- | --- |
| Processor | 4 cores, Intel Core i5-10400 / AMD Ryzen 5 3600 or better |
| Memory | 8 GB (6 GB for the server) |
| Storage | 10 GB free, SSD |
| Software | 64-bit Linux, Java 17, Git |

## Installation

### Get modpack file

1. [Open the latest release.](https://github.com/7rs/ohm/releases/latest)
2. Download `ohm-<tag>-modrinth.mrpack` (for example `ohm-0.1.0_1-modrinth.mrpack`) under **Assets**.

<details>
<summary>From a clone</summary>

1. [Install Git.](https://git-scm.com/install/)

   <details>
   <summary>Install Git with a package manager</summary>

   | Platform | Command |
   | --- | --- |
   | ![Windows](https://api.iconify.design/logos/microsoft-windows-icon.svg?height=16) WinGet | `winget install --exact --id Git.Git --source winget` |
   | ![Windows](https://api.iconify.design/logos/microsoft-windows-icon.svg?height=16) [Chocolatey](https://chocolatey.org/install) | `choco install git` |
   | ![Windows](https://api.iconify.design/logos/microsoft-windows-icon.svg?height=16) [Scoop](https://scoop.sh/) (community) | `scoop install git` |
   | ![macOS](https://cdn.simpleicons.org/apple/000000/white?size=16) ![Linux](https://cdn.simpleicons.org/linux?size=16) [Homebrew](https://brew.sh/) | `brew install git` |
   | ![macOS](https://cdn.simpleicons.org/apple/000000/white?size=16) [MacPorts](https://www.macports.org/install.php) | `sudo port install git` |
   | ![macOS](https://cdn.simpleicons.org/apple/000000/white?size=16) Xcode Command Line Tools | `xcode-select --install` |
   | ![Debian](https://cdn.simpleicons.org/debian?size=16) ![Ubuntu](https://cdn.simpleicons.org/ubuntu?size=16) APT | `sudo apt install git` |
   | ![Fedora](https://cdn.simpleicons.org/fedora?size=16) DNF | `sudo dnf install git` |
   | ![Arch Linux](https://cdn.simpleicons.org/archlinux?size=16) Pacman | `sudo pacman -S git` |
   | ![openSUSE](https://cdn.simpleicons.org/opensuse?size=16) Zypper | `sudo zypper install git` |
   | ![Alpine Linux](https://cdn.simpleicons.org/alpinelinux?size=16) apk (as root) | `apk add git` |

   </details>

2. [Install Go 1.23 or newer.](https://go.dev/doc/install)

   <details>
   <summary>Install Go with a package manager</summary>

   | Platform | Command |
   | --- | --- |
   | ![Windows](https://api.iconify.design/logos/microsoft-windows-icon.svg?height=16) WinGet | `winget install --exact --id GoLang.Go` |
   | ![Windows](https://api.iconify.design/logos/microsoft-windows-icon.svg?height=16) [Scoop](https://scoop.sh/) (community) | `scoop install go` |
   | ![Windows](https://api.iconify.design/logos/microsoft-windows-icon.svg?height=16) [Chocolatey](https://chocolatey.org/install) (community) | `choco install golang` |
   | ![macOS](https://cdn.simpleicons.org/apple/000000/white?size=16) ![Linux](https://cdn.simpleicons.org/linux?size=16) [Homebrew](https://brew.sh/) | `brew install go` |
   | ![macOS](https://cdn.simpleicons.org/apple/000000/white?size=16) [MacPorts](https://www.macports.org/install.php) | `sudo port install go` |
   | ![Linux](https://cdn.simpleicons.org/linux?size=16) [Snap](https://snapcraft.io/docs/installing-snapd) | `sudo snap install --classic go` |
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
   | ![Windows](https://api.iconify.design/logos/microsoft-windows-icon.svg?height=16) [Scoop](https://scoop.sh/) (community) | `scoop bucket add games`, then `scoop install prismlauncher` |
   | ![Windows](https://api.iconify.design/logos/microsoft-windows-icon.svg?height=16) [Chocolatey](https://chocolatey.org/install) (community) | `choco install prismlauncher` |
   | ![macOS](https://cdn.simpleicons.org/apple/000000/white?size=16) ![Linux](https://cdn.simpleicons.org/linux?size=16) [Homebrew](https://brew.sh/) | `brew install --cask prismlauncher` |
   | ![macOS](https://cdn.simpleicons.org/apple/000000/white?size=16) [MacPorts](https://www.macports.org/install.php) | `sudo port install PrismLauncher` |
   | ![Linux](https://cdn.simpleicons.org/linux?size=16) Flathub | `flatpak install flathub org.prismlauncher.PrismLauncher` (needs [Flathub](https://flathub.org/setup) enabled) |

   </details>

2. [Get the `.mrpack` (Installation).](#installation)
3. In Prism Launcher, click **Add Instance**, choose **Import**, select the `.mrpack` file under **Local file** and click **OK**.
4. Launch the instance.

### Install on your server

1. [Install Java 17.](https://adoptium.net/temurin/releases/?version=17)

   <details>
   <summary>Install Java 17 with a package manager or a version manager</summary>

   | Platform | Command |
   | --- | --- |
   | ![Debian](https://cdn.simpleicons.org/debian?size=16) ![Ubuntu](https://cdn.simpleicons.org/ubuntu?size=16) APT | `sudo apt install openjdk-17-jre-headless` |
   | ![Arch Linux](https://cdn.simpleicons.org/archlinux?size=16) Pacman | `sudo pacman -S jre17-openjdk-headless` |
   | ![openSUSE](https://cdn.simpleicons.org/opensuse?size=16) Zypper | `sudo zypper install java-17-openjdk-headless` |
   | ![Alpine Linux](https://cdn.simpleicons.org/alpinelinux?size=16) apk (as root) | `apk add openjdk17-jre-headless` |
   | ![Linux](https://cdn.simpleicons.org/linux?size=16) [Homebrew](https://brew.sh/) | `brew install openjdk@17`, then add `$(brew --prefix openjdk@17)/bin` to `PATH` |
   | ![Linux](https://cdn.simpleicons.org/linux?size=16) [SDKMAN!](https://sdkman.io/) | `sdk install java <17.x.y-tem>` (the identifier is in `sdk list java`) |
   | ![Linux](https://cdn.simpleicons.org/linux?size=16) [mise](https://mise.jdx.dev/) | `mise use --global java@temurin-17` |

   </details>

2. [Install Git.](https://git-scm.com/install/)

   <details>
   <summary>Install Git with a package manager</summary>

   | Platform | Command |
   | --- | --- |
   | ![Debian](https://cdn.simpleicons.org/debian?size=16) ![Ubuntu](https://cdn.simpleicons.org/ubuntu?size=16) APT | `sudo apt install git` |
   | ![Fedora](https://cdn.simpleicons.org/fedora?size=16) DNF | `sudo dnf install git` |
   | ![Arch Linux](https://cdn.simpleicons.org/archlinux?size=16) Pacman | `sudo pacman -S git` |
   | ![openSUSE](https://cdn.simpleicons.org/opensuse?size=16) Zypper | `sudo zypper install git` |
   | ![Alpine Linux](https://cdn.simpleicons.org/alpinelinux?size=16) apk (as root) | `apk add git` |
   | ![Linux](https://cdn.simpleicons.org/linux?size=16) [Homebrew](https://brew.sh/) | `brew install git` |

   </details>

3. [Download `forge-1.20.1-47.4.28-installer.jar` into your server directory.](https://maven.minecraftforge.net/net/minecraftforge/forge/1.20.1-47.4.28/forge-1.20.1-47.4.28-installer.jar) Then install Forge:

   ```sh
   java -jar forge-1.20.1-47.4.28-installer.jar --installServer
   ```

4. [Download `packwiz-installer-bootstrap.jar` from the releases page into the same directory.](https://github.com/packwiz/packwiz-installer-bootstrap/releases)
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

7. Start the server with `run.sh`, which the Forge installer created. The first start stops after it writes `eula.txt`: set `eula=true` and start again. [Set the memory (Configuration).](#memory-on-your-server)

## Configuration

### Memory on your PC

1. In Prism Launcher, right-click the instance, choose **Edit** and open **Settings** > **Java**.
2. Check **Memory** and set **Maximum memory allocation** to 6144 to 12288 MiB (6 to 12 GB).

### Memory on your server

Open `user_jvm_args.txt` in the server directory, uncomment the `-Xmx` line and set the maximum memory to 6 to 12 GB, for example:

```
-Xmx8G
```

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

## Links

### Contributing

[See CONTRIBUTING.md.](CONTRIBUTING.md)

### Benchmark

[See benchmark.md.](docs/benchmark.md)
