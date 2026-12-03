# Mixin overlap of candidates with the installed jars

## goety-2.5.61.1.jar

- same class and method as an installed mixin: 5 pairs; hard-conflict candidates: 0

| Target class | Method | Candidate hook | Installed mods on the same method (kind) | Hard? |
|---|---|---|---|---|
| Entity | playStepSound | Inject  | lodestone-1.20.1-1.6.4.1.jar(Inject), lodestone-1.20.1-1.6.4.1.jar(ModifyVariable) | no |
| LevelRenderer | renderLevel | Inject @Lcom/mojang/blaze3d/systems/RenderSystem;applyModelViewMatri | lodestone-1.20.1-1.6.4.1.jar(Inject) | no |
| ScreenEffectRenderer | renderScreenEffect | Inject  | lodestone-1.20.1-1.6.4.1.jar(Inject) | no |

