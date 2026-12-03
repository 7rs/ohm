# Mixin overlap of candidates with the installed jars

## cwsm/witherstormmod-1.20.1-4.2.1-all.jar

- same class and method as an installed mixin: 88 pairs; hard-conflict candidates: 0

| Target class | Method | Candidate hook | Installed mods on the same method (kind) | Hard? |
|---|---|---|---|---|
| Bee | isFlowerValid | Inject  | botania(Inject) | no |
| ClientLevel | getSkyColor | Redirect @(DDD)Lnet/minecraft/world/phys/Vec3; | embeddium(Redirect), superb-warfare(Inject) | no |
| ClientLevel | getCloudColor | Redirect @(DDD)Lnet/minecraft/world/phys/Vec3; | superb-warfare(Inject) | no |
| EntityRenderDispatcher | renderHitbox | Inject  | ad-astra(Inject), immersive-aircraft(Inject), superb-warfare(Inject) | no |
| GameRenderer | renderLevel | Inject  | chloride(Inject), immersive-aircraft(Inject), oculus(Inject), oculus(ModifyArg), oculus(Redirect), punchymoves(Inject), renderscale(Inject), shoulder-surfing-reloaded(Redirect), superb-warfare(Inject), timeless-and-classics-zero(Inject) | no |
| GameRenderer | bobView | Inject  | create-steam-n-rails(Inject), punchy-fpa(Inject), shoulder-surfing-reloaded(Inject), superb-warfare(Inject), timeless-and-classics-zero(Inject) | no |
| GameRenderer | close | Inject  | renderscale(Inject) | no |
| Gui | tick | Inject  | immersive-ui(Inject), punchymoves(Inject) | no |
| ItemEntity | tick | Redirect @Lnet/minecraft/world/entity/item/ItemEntity;setDeltaMovement | ad-astra(Inject), ae2(Inject), botania(Inject), healing-pretty-good(Inject) | no |
| ItemInHandRenderer | renderArmWithItem | Inject @Lnet/minecraft/client/renderer/ItemInHandRenderer;renderItem | ad-astra(Inject), irons-lib(Inject), irons-lib(WrapOperation), oculus(Inject), parcool(Inject), punchy-fpa(Inject), punchy-fpa(Redirect), superb-warfare(ModifyVariable), tenshilib(ModifyVariable), vanillabackport(Inject), vanillabackport(WrapOperation) | no |
| LevelRenderer | allChanged | Inject  | create(Inject), embeddium(Inject), embeddium(Redirect), oculus(Inject), superb-warfare(Inject) | no |
| LivingEntity | checkTotemDeathProtection | Inject @Lnet/minecraft/world/entity/LivingEntity;setHealth(F)V | l2-complements(Inject), l2hostility(Inject) | no |
| LivingEntity | checkTotemDeathProtection | Inject  | l2-complements(Inject), l2hostility(Inject) | no |
| LivingEntity | canAttack | Inject  | goety(Inject), l_enders-cataclysm(Inject), wither-reincarnated(Inject) | no |
| MusicManager | tick | Inject  | aether(ModifyVariable), audio-improvements(Inject), audio-improvements(Redirect), vanillabackport(Inject) | no |
| PanoramaRenderer | render | ModifyConstant @{'type': 'Lorg/spongepowered/asm/mixin/injection/Constant;', | aether(Inject) | no |
| Player | wantsToStopRiding | Inject  | ad-astra(Inject), immersive-aircraft(Inject), superb-warfare(Inject), touhou-little-maid(Inject) | no |
| Player | isScoping | Redirect @Lnet/minecraft/world/item/ItemStack;is(Lnet/minecraft/world/ | immersive-aircraft(Inject) | no |
| PlayerItemInHandLayer | renderArmWithItem | Redirect @Lnet/minecraft/world/item/ItemStack;is(Lnet/minecraft/world/ | parcool(Inject), superb-warfare(Inject) | no |
| PrimedTnt | tick | ModifyVariable  | ad-astra(Inject), improved-mobs(Inject) | no |
| SplashManager | apply | Inject  | botania(Inject) | no |
| TextureAtlas | upload | Inject  | ae2(Inject) | no |
| TitleScreen | render | Redirect @Lnet/minecraft/client/renderer/PanoramaRenderer;render(FF)V | iceandfire-ce(Inject), iceandfire-ce(WrapWithCondition), rrls(ModifyConstant) | no |

