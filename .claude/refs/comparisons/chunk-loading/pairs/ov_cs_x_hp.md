# Mixin overlap of candidates with the installed jars

## chunksending-1.20.1-4.1.jar

- same class and method as an installed mixin: 24 pairs; hard-conflict candidates: 0

| Target class | Method | Candidate hook | Installed mods on the same method (kind) | Hard? |
|---|---|---|---|---|
| ChunkMap | playerLoadedChunk | Inject  | alltheleaks(Inject), data-anchor(Inject) | no |
| ServerPlayer | tick | Inject  | botania(Inject), create-steam-n-rails(Redirect), platform(Inject), yungs-api(Inject) | no |
| ChunkMap | playerLoadedChunk | Inject @Lorg/apache/commons/lang3/mutable/MutableObject;setValue(Lja | alltheleaks(Inject), data-anchor(Inject) | no |
| LevelChunk | setBlockState | Inject  | harium(Inject), harium(Redirect), solix(Redirect) | no |
| LevelChunk | setBlockEntity | Inject  | create(Inject), superb-warfare(Inject) | no |
| ServerEntity | sendChanges | ModifyVariable  | small-ships(ModifyExpressionValue), vanillabackport(Inject) | no |
| ServerEntity | sendChanges | Inject  | small-ships(ModifyExpressionValue), vanillabackport(Inject) | no |
| ServerEntity | addPairing | Inject  | data-anchor(Inject) | no |

