# Mixin overlap of candidates with the installed jars

## hp.jar

- same class and method as an installed mixin: 50 pairs; hard-conflict candidates: 6

| Target class | Method | Candidate hook | Installed mods on the same method (kind) | Hard? |
|---|---|---|---|---|
| Entity | getTeleportTarget | Inject  | iceandfire-ce(Inject) | no |
| ClassInstanceMultiMap | <init> | Redirect @Lnet/minecraft/util/collection/TypeFilterableList;elementsBy | asyncparticles(Inject), asyncparticles(Redirect), harium(Inject) | no |
| ClassInstanceMultiMap | <init> | Redirect @Lnet/minecraft/util/collection/TypeFilterableList;allElement | asyncparticles(Inject), asyncparticles(Redirect), harium(Inject) | no |
| ClassInstanceMultiMap | <init> | Redirect @Lcom/google/common/collect/Maps;newHashMap()Ljava/util/HashM | asyncparticles(Inject), asyncparticles(Redirect), harium(Inject) | no |
| ClassInstanceMultiMap | <init> | Redirect @Lcom/google/common/collect/Lists;newArrayList()Ljava/util/Ar | asyncparticles(Inject), asyncparticles(Redirect), harium(Inject) | no |
| ClassInstanceMultiMap | m_13533_ | Overwrite  | harium(Overwrite) | YES: Overwrite |
| Entity | move | Inject  | create(Inject), harium(Redirect), lionfish-api(ModifyVariable), parcool(Inject), touhou-little-maid(Inject), vanillabackport(Inject), vanillabackport(WrapOperation) | no |
| ServerLevel | tickChunk | Redirect @Lnet/minecraft/server/world/ServerWorld;getTopPosition(Lnet/ | ad-astra(Inject), bedrockoid(WrapOperation), create-steam-n-rails(WrapOperation), data-anchor(Inject), harium(Redirect) | no |
| PalettedContainer | m_63084_ | Overwrite  | ferrite-core(Overwrite), harium(Overwrite) | YES: Overwrite |
| PalettedContainer | m_63120_ | Overwrite  | ferrite-core(Overwrite), harium(Overwrite) | YES: Overwrite |
| ServerGamePacketListenerImpl | tick | Redirect @Lnet/minecraft/server/network/ServerPlayerEntity;updatePosit | ad-astra(Inject), vanillabackport(Inject) | no |
| Ingredient | test | Overwrite  | modernfix(Inject) | YES: Overwrite |
| Mob | checkDespawn | Redirect @Lnet/minecraft/world/World;getClosestPlayer(Lnet/minecraft/e | botania(ModifyVariable), lmd(Inject) | no |
| ServerChunkCache | tickChunks | Redirect @Lnet/minecraft/server/world/ThreadedAnvilChunkStorage;entryI | harium(Redirect) | no |
| ChunkMap | tick | Inject  | lazychunkload-forge-1.3.0.jar(Inject), modernfix(Inject) | no |

