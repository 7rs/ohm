def main [repo: string, modsdir: string] {
  let inst = (ls $"($modsdir)/*.jar" | get name | path basename)
  let metas = (ls $"($repo)/mods/*.pw.toml" | get name | each {|f| let t = (open $f); {slug: ($f | path basename | str replace ".pw.toml" ""), filename: $t.filename, side: $t.side}})
  let missing = ($metas | where {|m| not ($m.filename in $inst)})
  let extra = ($inst | where {|i| not ($i in ($metas | get filename))})
  print $"metafiles: ($metas | length), instance jars: ($inst | length), metafile files not in instance: ($missing | length), instance jars not in metafiles: ($extra | length)"
  print "--- metafile file not in instance"; print ($missing | to csv)
  print "--- instance jar not in metafiles"; print ($extra | str join "\n")
}
