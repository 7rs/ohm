# Mixin overlap of candidates with the installed jars

## jar_travelersbackpack/travelersbackpack-forge-1.20.1-9.1.59.jar

- same class and method as an installed mixin: 5 pairs; hard-conflict candidates: 0

| Target class | Method | Candidate hook | Installed mods on the same method (kind) | Hard? |
|---|---|---|---|---|
| Minecraft | pickBlock | Inject @Lnet/minecraft/world/entity/player/Inventory;findSlotMatchin | mods(Inject) | no |
| ItemEntity | tick | Inject  | mods(Inject) | no |

## jar_l2backpack/l2backpack-2.6.0.jar

- same class and method as an installed mixin: 5 pairs; hard-conflict candidates: 0

| Target class | Method | Candidate hook | Installed mods on the same method (kind) | Hard? |
|---|---|---|---|---|
| Main | onMouseScrolled | WrapOperation @Lnet/minecraft/world/inventory/Slot;getItem()Lnet/minecraft/ | mods(WrapOperation) | no |
| NetworkHooks | openScreen | Inject  | mods(Inject) | no |
| AbstractContainerScreen | onClose | Inject  | mods(Inject) | no |
| ServerPlayer | openMenu | Inject  | mods(Inject) | no |

## jar_reliable-backpacks/reliable_backpacks-forge-1.20.1-1.8.3.jar

- same class and method as an installed mixin: 15 pairs; hard-conflict candidates: 0

| Target class | Method | Candidate hook | Installed mods on the same method (kind) | Hard? |
|---|---|---|---|---|
| CapeLayer | render | Inject  | mods(Inject), mods(Redirect), mods(WrapOperation) | no |
| ItemEntity | tick | Inject  | mods(Inject) | no |
| Player | tick | Inject  | mods(Inject) | no |
| Slot | mayPlace | Inject  | mods(Inject) | no |
| Slot | mayPickup | Inject  | mods(Inject) | no |

## jar_packed-up-backpacks/packedup-1.1.2-forge-mc1.20.1.jar

- same class and method as an installed mixin: 15 pairs; hard-conflict candidates: 0

| Target class | Method | Candidate hook | Installed mods on the same method (kind) | Hard? |
|---|---|---|---|---|
| Minecraft | tick | Inject  | mods(Inject), mods(Redirect), mods(WrapOperation) | no |
| Minecraft | setScreen | Inject @Lnet/minecraft/client/MouseHandler;releaseMouse()V | mods(Inject), mods(ModifyVariable), mods(WrapOperation) | no |

## jar_yyzs-backpack/yyzsbackpack-0.0.11-reborn+1.20.1.jar

- same class and method as an installed mixin: 25 pairs; hard-conflict candidates: 0

| Target class | Method | Candidate hook | Installed mods on the same method (kind) | Hard? |
|---|---|---|---|---|
| AbstractContainerScreen | mouseClicked | Redirect @Lnet/minecraft/client/gui/screens/inventory/AbstractContaine | mods(ModifyExpressionValue) | no |
| AbstractContainerScreen | mouseClicked | Inject  | mods(ModifyExpressionValue) | no |
| Inventory | findSlotMatchingItem | Inject  | mods(Inject) | no |
| CraftingMenu | <init> | Inject  | mods(Redirect) | no |
| CraftingMenu | quickMoveStack | Redirect @Lnet/minecraft/world/inventory/CraftingMenu;moveItemStackTo( | mods(Inject) | no |
| CreativeModeInventoryScreen | selectTab | Inject  | mods(Inject) | no |
| CreativeModeInventoryScreen | slotClicked | Inject  | mods(Inject) | no |
| CreativeModeInventoryScreen | mouseScrolled | Inject  | mods(Inject) | no |
| InventoryMenu | <init> | Inject  | mods(Redirect) | no |
| InventoryMenu | quickMoveStack | Redirect @Lnet/minecraft/world/inventory/InventoryMenu;moveItemStackTo | mods(Inject) | no |
| Player | addAdditionalSaveData | Inject  | mods(Inject) | no |
| Player | readAdditionalSaveData | Inject  | mods(Inject) | no |
| Player | tick | Inject  | mods(Inject) | no |
| PlayerRenderer | <init> | Inject  | mods(Inject) | no |

## jar_modular-backpacks/modular_backpacks-0.1.10.jar

- same class and method as an installed mixin: 38 pairs; hard-conflict candidates: 0

| Target class | Method | Candidate hook | Installed mods on the same method (kind) | Hard? |
|---|---|---|---|---|
| AbstractContainerScreen | renderSlotHighlight | Inject  | mods(Inject) | no |
| AbstractContainerScreen | renderSlot | Redirect @Lnet/minecraft/client/gui/GuiGraphics;renderItemDecorations( | mods(Inject), mods(ModifyVariable) | no |
| CapeLayer | render | Inject  | mods(Inject), mods(Redirect), mods(WrapOperation) | no |
| ExperienceOrb | repairPlayerItems | Inject  | mods(Inject), mods(ModifyVariable) | no |
| GameRenderer | getFov | Inject  | mods(Inject), mods(ModifyVariable) | no |
| ItemEntity | hurt | Inject  | mods(Inject) | no |
| ItemInHandLayer | renderArmWithItem | Inject  | mods(Inject), mods(WrapOperation) | no |
| Player | isScoping | Inject  | mods(Inject) | no |
| PowderSnowBlock | canEntityWalkOnPowderSnow | Inject  | mods(Inject) | no |
| Slot | mayPickup | Inject  | mods(Inject) | no |
| Slot | mayPlace | Inject  | mods(Inject) | no |

## jar_nyfs-wearable-backpacks/wearablebackpacks-forge-1.20.1-1.1.1.jar

- same class and method as an installed mixin: 5 pairs; hard-conflict candidates: 0

| Target class | Method | Candidate hook | Installed mods on the same method (kind) | Hard? |
|---|---|---|---|---|
| TitleScreen | init | Inject  | mods(Inject) | no |
| PersistentEntitySectionManager | addEntity | Inject  | mods(Inject) | no |

