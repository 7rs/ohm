# Mixin overlap of candidates with the installed jars

## lodestone-1.20.1-1.6.4.1.jar

- same class and method as an installed mixin: 5 pairs; hard-conflict candidates: 0

| Target class | Method | Candidate hook | Installed mods on the same method (kind) | Hard? |
|---|---|---|---|---|
| LevelRenderer | renderLevel | Inject @net.minecraft.client.renderer.PostChain.process(F)V | goety-2.5.61.1.jar(Inject) | no |
| LevelRenderer | renderLevel | Inject  | goety-2.5.61.1.jar(Inject) | no |
| ScreenEffectRenderer | renderScreenEffect | Inject @Lnet/minecraft/client/player/LocalPlayer;isSpectator()Z | goety-2.5.61.1.jar(Inject) | no |
| Entity | playStepSound | ModifyVariable @Lnet/minecraft/world/level/block/SoundType;getStepSound()Lne | goety-2.5.61.1.jar(Inject) | no |
| Entity | playStepSound | Inject @Lnet/minecraft/world/entity/Entity;playSound(Lnet/minecraft/ | goety-2.5.61.1.jar(Inject) | no |

