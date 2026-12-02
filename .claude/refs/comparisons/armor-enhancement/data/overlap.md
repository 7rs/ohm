# Mixin overlap of candidates with the installed jars

## cand/immersive_armors-1.7.3+1.20.1-forge.jar

- same class and method as an installed mixin: 10 pairs; hard-conflict candidates: 0

| Target class | Method | Candidate hook | Installed mods on the same method (kind) | Hard? |
|---|---|---|---|---|
| Gui | renderHotbar | Inject  | immersive-ui(Inject), immersive-ui(ModifyArg) | no |
| HumanoidArmorLayer | renderArmor | Inject  | uranus(Inject) | no |
| HumanoidArmorLayer | render | Inject  | irons-lib(WrapWithCondition) | no |
| CapeLayer | render | Inject  | caelus(Inject), oculus(Inject), punchymoves(WrapOperation), shoulder-surfing-reloaded(Redirect) | no |

