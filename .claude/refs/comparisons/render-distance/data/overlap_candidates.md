# Mixin overlap of candidates with the installed jars

## betterfpsdist-1.20.1-6.0.jar

- same class and method as an installed mixin: 9 pairs; hard-conflict candidates: 0

| Target class | Method | Candidate hook | Installed mods on the same method (kind) | Hard? |
|---|---|---|---|---|
| LevelRenderer | renderChunkLayer | Redirect @Lnet/minecraft/client/renderer/chunk/ChunkRenderDispatcher$R | DistantHorizons-3.3.3-1.20.1-fabric-forge.jar(Inject), oculus-mc1.20.1-1.8.0.jar(Inject) | no |
| LevelRenderer | renderChunkLayer | Redirect @Lnet/minecraft/client/renderer/chunk/ChunkRenderDispatcher$C | DistantHorizons-3.3.3-1.20.1-fabric-forge.jar(Inject), oculus-mc1.20.1-1.8.0.jar(Inject) | no |
| SodiumGameOptionPages | general | Redirect @Lme/jellysquid/mods/sodium/client/gui/options/OptionGroup$Bu | oculus-mc1.20.1-1.8.0.jar(Redirect) | no |
| VideoSettingsScreen | init | Inject @Lnet/minecraft/client/gui/components/OptionsList;addSmall([L | betterbiomeblend-forge-1.20.1-1.4.0.jar(ModifyArg), oculus-mc1.20.1-1.8.0.jar(ModifyArg) | no |

## farsight-1.20.1-5.8.jar

- same class and method as an installed mixin: 28 pairs; hard-conflict candidates: 0

| Target class | Method | Candidate hook | Installed mods on the same method (kind) | Hard? |
|---|---|---|---|---|
| Options | load | Inject  | colorwheel-forge-1.3.2+mc1.20.1.jar(Inject), create-1.20.1-6.0.8.jar(Inject), defaultoptions-forge-1.20.1-18.0.5.jar(Inject), oculus-mc1.20.1-1.8.0.jar(Inject), punchy-moves-1.0.9b-forge-1.20.1.jar(Inject), superbwarfare-0.8.9.2-mc1.20.1-65d985a64-all.jar(Inject) | no |
| ClientPacketListener | handleLogin | Redirect @Lnet/minecraft/network/protocol/game/ClientboundLoginPacket; | DistantHorizons-3.3.3-1.20.1-fabric-forge.jar(Inject), ShoulderSurfing-Forge-1.20.1-5.3.1.jar(Inject), oculus-mc1.20.1-1.8.0.jar(Inject), xaerominimap-forge-1.20.1-26.6.0.jar(Inject), xaeroworldmap-forge-1.20.1-1.47.0.jar(Inject) | no |
| ClientPacketListener | handleForgetLevelChunk | Inject  | embeddium-0.3.31+mc1.20.1.jar(Inject), solix.9447088.jar(Redirect) | no |
| ClientPacketListener | updateLevelChunk | Inject  | xaerominimap-forge-1.20.1-26.6.0.jar(Inject), xaeroworldmap-forge-1.20.1-1.47.0.jar(Inject) | no |
| Minecraft | tick | Inject  | AsyncParticles-20.1.4.4+1.20.1.jar(Redirect), Audio Improvements v2.0.1 (Forge 1.20.1).jar(Inject), TravelersTitles-1.20-Forge-4.0.2.jar(Inject), VanillaBackport-forge-1.20.1-1.2.2.jar(Inject), VanillaBackport-forge-1.20.1-1.2.2.jar(WrapOperation), bettercombat-forge-1.9.0+1.20.1.jar(Inject), modernfix-forge-5.27.91+mc1.20.1.jar(Inject), punchy-moves-1.0.9b-forge-1.20.1.jar(Inject), rrls-4.0.6.1+mc1.20.1-forge.jar(WrapOperation) | no |
| Minecraft | updateLevelInEngines | Inject  | alltheleaks.9640602.jar(Inject), oculus-mc1.20.1-1.8.0.jar(Inject) | no |

## cupboard-1.20.1-4.2.jar

- same class and method as an installed mixin: 6 pairs; hard-conflict candidates: 0

| Target class | Method | Candidate hook | Installed mods on the same method (kind) | Hard? |
|---|---|---|---|---|
| Entity | load | Inject @Lnet/minecraft/world/entity/Entity;setYBodyRot(F)V | Data_Anchor-forge-1.20.1-1.0.0.24.jar(Inject), balm-forge-1.20.1-7.3.44.jar(Inject), improvedmobs-1.20.1-1.13.7-forge.jar(Inject) | no |
| Entity | load | Inject @Lnet/minecraft/CrashReport;forThrowable(Ljava/lang/Throwable | Data_Anchor-forge-1.20.1-1.0.0.24.jar(Inject), balm-forge-1.20.1-7.3.44.jar(Inject), improvedmobs-1.20.1-1.13.7-forge.jar(Inject) | no |

