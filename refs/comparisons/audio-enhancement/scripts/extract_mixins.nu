def main [mods: string, out: string] {
  mkdir $out
  let jars = (ls $"($mods)/*.jar" | get name)
  for j in $jars {
    let d = ($out | path join ($j | path basename | str replace -r '\.jar$' ''))
    mkdir $d
    ^7z x -y -bso0 -bsp0 $"-o($d)" $j "-ir!*ixin*" | ignore
  }
  $jars | length
}
