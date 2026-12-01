# Mixin overlap of candidates with the installed jars

## drd-mc1.20.1-forge-1.0.4.jar

- same class and method as an installed mixin: 22 pairs; hard-conflict candidates: 1

| Target class | Method | Candidate hook | Installed mods on the same method (kind) | Hard? |
|---|---|---|---|---|
| Minecraft | tick | Inject  | AsyncParticles-20.1.4.4+1.20.1.jar(Redirect), Audio Improvements v2.0.1 (Forge 1.20.1).jar(Inject), TravelersTitles-1.20-Forge-4.0.2.jar(Inject), VanillaBackport-forge-1.20.1-1.2.2.jar(Inject), VanillaBackport-forge-1.20.1-1.2.2.jar(WrapOperation), bettercombat-forge-1.9.0+1.20.1.jar(Inject), modernfix-forge-5.27.91+mc1.20.1.jar(Inject), punchy-moves-1.0.9b-forge-1.20.1.jar(Inject), rrls-4.0.6.1+mc1.20.1-forge.jar(WrapOperation) | no |
| SodiumWorldRenderer | setupTerrain | Inject  | oculus-mc1.20.1-1.8.0.jar(Redirect) | no |
| VideoSettingsScreen | init | Inject @Lnet/minecraft/client/gui/components/OptionsList;addSmall([L | betterbiomeblend-forge-1.20.1-1.4.0.jar(ModifyArg), oculus-mc1.20.1-1.8.0.jar(ModifyArg) | no |
| LevelRenderer | allChanged | Redirect @Lnet/minecraft/client/Options;getEffectiveRenderDistance()I | create-1.20.1-6.0.8.jar(Inject), embeddium-0.3.31+mc1.20.1.jar(Inject), embeddium-0.3.31+mc1.20.1.jar(Redirect), oculus-mc1.20.1-1.8.0.jar(Inject), superbwarfare-0.8.9.2-mc1.20.1-65d985a64-all.jar(Inject) | YES: same Redirect call |
| LevelRenderer | setupRender | Redirect @Lnet/minecraft/client/Options;getEffectiveRenderDistance()I | Steam_Rails-1.7.3+forge-mc1.20.1.jar(Redirect) | no |

