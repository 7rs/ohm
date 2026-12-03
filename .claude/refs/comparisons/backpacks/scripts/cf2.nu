for s in ["travelers-backpack","sophisticated-backpacks","backpacked"] {
  let j = (open $"cf_($s).json")
  print $"== ($s) keys: (($j | columns) | str join ',')"
  let fl = ($j | get -o files | default [])
  print $"files in widget: ($fl | length)"
  let v = ($j | get -o versions | default {})
  if ($v | describe | str starts-with "record") {
    for k in ($v | columns | where {|c| $c == "1.20.1" }) {
      let items = ($v | get $k)
      print $"($k): ($items | length) files; newest:"
      print ($items | first 3 | select name type uploaded_at downloads | to md)
    }
  }
}
