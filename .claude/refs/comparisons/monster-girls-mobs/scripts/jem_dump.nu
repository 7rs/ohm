# Print the structure of one .jem: top-level keys, per-part keys, texture fields and animation blocks. Reads only.
# usage: nu jem_dump.nu <path to .jem>
def main [file: string] {
  let j = (open --raw $file | decode utf-8 | from json)
  print ($j | columns | str join ",")
  $j | get models | each { |m|
    {
      part: ($m | get -o part | default "")
      id: ($m | get -o id | default "")
      keys: ($m | columns | str join ",")
      texture: ($m | get -o texture | default "")
      textureSize: ($m | get -o textureSize | default [] | each { |n| $n | into string } | str join "x")
      translate: ($m | get -o translate | default [] | each { |n| $n | into string } | str join ",")
      animations: ($m | get -o animations | default [] | to json -r)
      boxes: ($m | get -o boxes | default [] | length)
      sub: ($m | get -o submodels | default [] | length)
    }
  } | to md
}
