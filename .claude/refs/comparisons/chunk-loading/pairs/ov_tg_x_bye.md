# Mixin overlap of candidates with the installed jars

## tg.jar

- same class and method as an installed mixin: 5 pairs; hard-conflict candidates: 0

| Target class | Method | Candidate hook | Installed mods on the same method (kind) | Hard? |
|---|---|---|---|---|
| NoiseChunk | <init> | ModifyArg @Lnet/minecraft/world/level/levelgen/NoiseRouter;mapAll(Lnet/ | byepregen-1.1.3.3.jar(Inject), byepregen-1.1.3.3.jar(ModifyArg), byepregen-1.1.3.3.jar(Redirect), irons-spells-n-spellbooks(Inject) | no |

