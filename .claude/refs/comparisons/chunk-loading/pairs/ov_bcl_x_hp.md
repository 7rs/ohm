# Mixin overlap of candidates with the installed jars

## bcl-5.4.jar

- same class and method as an installed mixin: 10 pairs; hard-conflict candidates: 0

| Target class | Method | Candidate hook | Installed mods on the same method (kind) | Hard? |
|---|---|---|---|---|
| ChunkMap | setViewDistance | ModifyArg @Lnet/minecraft/server/level/ChunkMap$DistanceManager;updateP | hp.jar(Inject), hp.jar(Redirect) | no |
| ServerPlayer | <init> | Inject  | alltheleaks(Inject), modernfix(WrapWithCondition) | no |
| ServerPlayer | restoreFrom | Inject  | timeless-and-classics-zero(Inject) | no |
| ServerGamePacketListenerImpl | handleMovePlayer | Inject @Lnet/minecraft/network/protocol/PacketUtils;ensureRunningOnS | irons-lib(ModifyArg), parcool(Inject), vanillabackport(Inject) | no |
| ServerChunkCache | getChunk | Redirect @Lnet/minecraft/server/level/ServerChunkCache;getChunkFutureM | modernfix(Inject) | no |

