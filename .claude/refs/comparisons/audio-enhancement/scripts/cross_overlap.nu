def norm [m: string] { $m | split row "," | each {|x| $x | str replace -r '\(.*$' '' | str trim} | str join "," }
def main [cand: string, inst: string] {
  let c = (open $cand | where kind != "Shadow" and kind != "Accessor" and kind != "Invoker" | update method {|r| norm $r.method})
  let i = (open $inst | where kind != "Shadow" and kind != "Accessor" and kind != "Invoker" | update method {|r| norm $r.method})
  print "=== ExtraSounds vs Sounds: same target class (method overlap marked *)"
  let es = ($c | where {|r| $r.mod | str starts-with "extrasounds"})
  let so = ($c | where {|r| $r.mod | str starts-with "sounds"})
  let t = ($es | get target | uniq | where {|x| $x in ($so | get target)})
  for x in $t { 
    let a = ($es | where target == $x | each {|r| $"($r.kind):($r.method)"} | uniq | str join ",")
    let b = ($so | where target == $x | each {|r| $"($r.kind):($r.method)"} | uniq | str join ",")
    print $"($x | path basename) | ES ($a) | Sounds ($b)"
  }
  print "=== Sounds/ExtraSounds/AmbientSounds vs installed (same target AND same method), aggregated"
  for cand_name in ["extrasounds" "sounds" "ambientsounds"] {
    let cc = ($c | where {|r| $r.mod | str starts-with $cand_name})
    let hits = ($cc | each {|cr| $i | where target == $cr.target | where {|ir| ($cr.method | split row "," | any {|m| $m != "" and ($m in ($ir.method | split row ","))})} | each {|ir| $"($cand_name) ($cr.kind) ($cr.target | path basename).($cr.method) <> ($ir.mod | str substring 0..24) ($ir.kind)"}} | flatten | uniq)
    print $"($cand_name): ($hits | length)"
    print ($hits | first 25 | str join "\n")
  }
  print "=== SPR SoundEvent.getRange / Entity.playSound / LocalPlayer.playSound / ClientLevel.tick installed hits"
  print ($i | where target in ["net/minecraft/sounds/SoundEvent" "net/minecraft/world/entity/Entity" "net/minecraft/client/player/LocalPlayer"] | where {|r| $r.method =~ "getRange|playSound"} | each {|r| $"($r.mod | str substring 0..30) ($r.target | path basename) ($r.kind) ($r.method)"} | uniq | str join "\n")
}
