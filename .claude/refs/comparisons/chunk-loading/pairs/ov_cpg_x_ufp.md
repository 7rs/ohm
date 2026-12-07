# Mixin overlap of candidates with the installed jars

## Chunk-Pregenerator-1.20-4.6.1.jar

- same class and method as an installed mixin: 5 pairs; hard-conflict candidates: 0

| Target class | Method | Candidate hook | Installed mods on the same method (kind) | Hard? |
|---|---|---|---|---|
| ServerLevel | <init> | Redirect @Lnet/minecraft/world/level/levelgen/WorldOptions;seed()J | ad-astra(Inject), harium(Inject), modernfix(ModifyExpressionValue), modernfix(WrapOperation) | no |
| MinecraftServer | createLevels | ModifyArg @Lnet/minecraft/server/level/ServerLevel;<init>(Lnet/minecraf | ae2(Inject) | no |

