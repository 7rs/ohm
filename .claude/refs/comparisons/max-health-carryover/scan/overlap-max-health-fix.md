# Mixin overlap of candidates with the installed jars

## MaxHealthFix-Forge-1.20.1-12.0.4.jar

- same class and method as an installed mixin: 11 pairs; hard-conflict candidates: 0

| Target class | Method | Candidate hook | Installed mods on the same method (kind) | Hard? |
|---|---|---|---|---|
| LivingEntity | readAdditionalSaveData | Inject  | irons-spells-n-spellbooks(Inject), vanillabackport(Inject) | no |
| LivingEntity | tick | Inject  | ad-astra(Inject), bedrockoid(Inject), enhanced-celestials-2-core(Inject), iceandfire-ce(Inject), platform(Inject), timeless-and-classics-zero(Inject), vanillabackport(Inject) | no |
| PlayerList | respawn | Inject @Lnet/minecraft/server/level/ServerPlayer;setHealth(F)V | data-anchor(Inject) | no |

