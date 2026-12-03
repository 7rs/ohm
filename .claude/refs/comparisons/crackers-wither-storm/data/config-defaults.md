# Config keys of the Cracker's Wither Storm Mod 4.2.1 (jar `witherstormmod-1.20.1-4.2.1-all.jar`)

Source: the three config classes `WitherStormModConfig$ServerConfig`, `$CommonConfig`, `$ClientConfig`, read with `javap -c -p` (Measured by reading). The default of a boolean is the `iconst_0`/`iconst_1` pushed right before the key's `ldc` (`aload_0, aload_0, iconst_N, Boolean.valueOf`). The defaults of the numeric keys are the three values pushed before the key: the order default, min, max is an inference from the other keys; it is marked.

Where the file goes: the server keys are per world (`serverconfig/witherstormmod-server.toml`, so a shipped value goes in `defaultconfigs/`); the common keys go in `config/witherstormmod-common.toml`; the client keys go in `config/witherstormmod-client.toml`. A client file that Forge writes at mod load is probably created before Default Options runs (as Chloride and Oculus were), so a client value would need `config/`, not `extra/config/` (inference; check the first-launch log).

## Server (per world)

| Key | Default | What it does (the jar's comment) | Note for ohm |
| --- | --- | --- | --- |
| `shouldChunkLoadWhenNoPlayers` | `false` | Chunk loading when no players are online | Read in `WitherStormModChunkLoader.tick`: with the flag off, the loader keeps the chunks only while a player is online (branch order read; the unload call not traced). The Modrinth page says the storm is "always active": that holds only with the flag on. |
| `chunkLoadingRadius` | `12` (range 6 to 32, inference) | Chunk loading radius of the storm | Used by `WitherStormEntity.loadRadius()`. A square of (2r+1)^2 chunks is inference (625 at 12). |
| `evolutionAttributeModifier` | `1.0` (range 0.01 to 32.0, inference) | Evolution rate; higher is slower; "Cannot be lower than 0" | The wiki FAQ says the quickest allowed is 0.1; the bytecode minimum is 0.01 (inference on the argument order). |
| `removeNearbyJunk` | `true` | Junk items near the storm are destroyed at once; disabling "will cause massive server side and potential FPS lag" | Keep on. |
| `clustersRemoveItems` | `true` | Block clusters remove non-immune items | Item loss. |
| `tractorBeamClusterPickUp` | `true` | The storm's tractor beams pick up block clusters | World damage. |
| `canPickupMobClusters` | `true` | The tractor beams pick up mob clusters | Mob loss. |
| `tractorBeamsRemoveFluids` | `true` | Tractor beams remove fluids | World damage. |
| `lowerBlockResistance` | `true` | Lowers the resistance of blocks in the path of the storm | World damage. |
| `convertFallingBlocks` | `false` | The storm converts falling blocks | Off. |
| `mobsRunIntoPortals` | `true` | Mobs go into nearby Nether portals | Gameplay. |
| `preventWitherStormCamping` | `true` | Players temporarily respawn elsewhere (per comment) | Gameplay. |
| `witherStormInvulnerability` | `true` | Storm invulnerable while it regenerates | Gameplay. |
| `witherSicknessEnabled` | `true` | Wither sickness | Gameplay. Not read exactly (pre-value ambiguous). |
| `formidibombFuseEnabled` | `true` | Formidibomb auto-detonation | Gameplay. |
| `canAttackHeads` | `true` | Heads can be attacked | Gameplay. |
| `healFromChomp` | `false` | Storm heals on a chomp | Off. |
| `instantChomp` | `false` | Heads chomp at once | Off. |
| `shouldPlayGlobalSoundsCrossDimensionally` | `false` | Global sounds across dimensions | Off. |
| `tractorBeamBlockSearchRadius` | `10` (range 4 to 256, inference) | Search radius of the tractor beams | Not verified. |

## Common (`config/witherstormmod-common.toml`, enforced)

| Key | Default | What it does | Note for ohm |
| --- | --- | --- | --- |
| `autoSpawnWitherStorm` | `false` | Storm spawns on its own after `autoSpawnTime` minutes | Off: the storm is summoned by hand. |
| `autoSpawnTime` | not read reliably | Minutes before auto spawn | Only matters if the above is on. |
| `blockClustersDropItems` | `false` | Block clusters drop items | Off. |
| `injectCustomAiBehavior` | `true` | Custom AI injected into mobs (list `injectAiMobBlacklist`) | How the injection is done was not read. Check against L2Hostility and Improved Mobs in game. |
| `shouldPickUpVehicles` | `true` | Storm picks up vehicles | Vehicles: Immersive Vehicles, Small Ships, Steam 'n' Rails are installed. |
| `playerCannotDismountTentacles` | `true` | Players cannot dismount tentacles | Gameplay. |

## Client (`config/witherstormmod-client.toml`)

| Key | Default | What it does (the jar's comment) | Note for ohm |
| --- | --- | --- | --- |
| `distantRenderer` | `true` | "allows for the Wither Storm to be rendered from much greater distances than what vanilla allows. Disable if you're facing issues with it" | The option the reports point to (DH and Oculus). Its effect with DH was not tested. |
| `distantFog` | `true` | Fog on the storm at distance | |
| `renderDistantDebris` | `true` | Debris drawn at distance | Turn off to disable the debris cloud at distance. |
| `renderDebrisCloud` | `true` | Debris cloud around the storm | |
| `vertexBufferRendering` | `true` | "more performant rendering" | |
| `chromaticAberration` | `true` | Screen effect | |
| `witherStormLOD` | `false` | Low-res models when far | |
| `lowResModels` | `false` | Larger cubes in phase 4 and up | |

Key bindings: none. No class uses `KeyMapping`, and the English lang file has no `key.*` entries (Measured by reading). The key rule of `.claude/refs/notes.md` does not apply.

Mod resources: the wiki asks for "Mod Resources" at the top of the resource pack list (crossbow ender pearl texture; the mass may not unload when it dies). In `config/defaultoptions/extra/options.txt` the list is `vanilla, tacz_resources, mod_resources, mod/punchy, file/...`, so `mod_resources` is not last. Whether this matters was not tested.
