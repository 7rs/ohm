# Map every sound file of a resource pack to the vanilla sound events (1.20.1 sounds.json) that play it.
# Reads only. usage: nu sound_events.nu <vanilla sounds.json> <extracted pack dir>
def main [sounds_json: string, pack_root: string] {
  let vanilla = (open --raw $sounds_json | decode utf-8 | from json)
  let rows = ($vanilla | transpose event def | each { |e|
    let list = ($e.def | get -o sounds | default [])
    $list | each { |s|
      let name = (if ($s | describe | str starts-with "string") { $s } else { $s | get -o name | default "" })
      { event: $e.event, file: ($name | str replace "minecraft:" "") }
    }
  } | flatten)
  let base = ($pack_root | str replace -a "\\" "/") + "/assets/minecraft/sounds"
  let pattern = $base + "/**/*.ogg"
  ls ($pattern | into glob) | get name | each { |p|
    let f = ($p | str replace -a "\\" "/" | str replace $"($base)/" "" | str replace ".ogg" "")
    let ev = ($rows | where file == $f | get event | uniq)
    { file: $f, in_vanilla: (($ev | length) > 0), vanilla_events: ($ev | str join ", ") }
  } | sort-by file | to md
}
