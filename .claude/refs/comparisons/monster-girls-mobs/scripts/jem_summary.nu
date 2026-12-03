# Summarize CEM .jem files of one extracted pack. Reads only; nothing from the pack is executed.
# usage: nu jem_summary.nu <extracted pack dir> <cem dir relative to it>
def main [root: string, cem: string = "assets/minecraft/optifine/cem"] {
  let dir = ($root | path join $cem)
  ls $dir | get name | where { |n| $n | str ends-with ".jem" } | sort | each { |f|
    let j = (open --raw $f | decode utf-8 | from json)
    let models = ($j | get -o models | default [])
    let names = ($models | each { |m| $m | get -o part | default ($m | get -o id | default "?") })
    let anim_count = ($models | each { |m| $m | get -o animations | default [] | length } | math sum)
    let refs = ($models | each { |m| $m | get -o model | default "" } | where { |s| $s != "" })
    {
      file: ($f | path basename)
      texture: ($j | get -o texture | default "")
      textureSize: ($j | get -o textureSize | default [] | each { |n| $n | into string } | str join "x")
      parts: ($models | length)
      anim_blocks: $anim_count
      jpm_refs: ($refs | str join ",")
      part_names: ($names | str join ",")
    }
  } | to md
}
