for s in ["travelers-backpack","sophisticated-backpacks","backpacked","wearable-backpacks","iron-backpacks"] {
  let j = (open $"cf_($s).json")
  let f = ($j.files? | default [])
  let v = ($j | get -o versions | default {})
  let all = ($v | columns | each {|k| $v | get $k | each {|x| $x | insert key $k } } | flatten)
  let fg = ($all | where {|x| ($x.name | str contains "1.20.1") or ($x.versions? | default [] | any {|y| $y == "1.20.1"}) })
  print $"== ($s) id=($j.id) downloads=($j.downloads.total? | default $j.downloads) updated=($j.last_fetch? | default '')"
  print ($j | get -o downloads | to json -r)
  print ($j | get -o download | select -o name type uploaded_at downloads versions | to json -r)
  print ($j | get -o urls | to json -r)
}
