#!/bin/sh
# usage: dump_mixin_strings.sh <class files...>  (reads class bytes as data only, never runs them)
for f in "$@"; do
  echo "== $f"
  rg -a -o '[ -~]{4,}' "$f" | rg -v '^(Code|LineNumberTable|LocalVariableTable|SourceFile|StackMapTable|RuntimeInvisible|Signature|InnerClasses|Exceptions|this|java/lang/Object|<init>|\(\)V)' | rg 'spongepowered|Lnet/minecraft|Lcom/mojang|org/lwjgl|net/minecraft|com/mojang|^[a-zA-Z_0-9$]+\(|^\(.*\)|method|target' | rg -v 'Lorg/spongepowered/asm/mixin/(Final|Shadow|Unique|Mutable|Intrinsic);' | sort -u | tr '\n' ' '
  echo
done
