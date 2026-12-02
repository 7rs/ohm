def norm [m: string] { $m | split row "," | each {|x| $x | str replace -r '\(.*$' '' | str replace -r '^.*;' '' | str trim} | str join "," }
def main [cand: string, inst: string, out: string] {
  let c = (open $cand | where kind != "Shadow" | where kind != "Accessor" | where kind != "Invoker" | update method {|r| norm $r.method})
  let i = (open $inst | where kind != "Shadow" | where kind != "Accessor" | where kind != "Invoker" | update method {|r| norm $r.method})
  let ctargets = ($c | get target | uniq)
  let hits = ($i | where target in $ctargets)
  let joined = ($c | each {|cr|
    $hits | where target == $cr.target | each {|ir|
      let same = (($cr.method | split row ",") | any {|m| $m != "" and ($m in ($ir.method | split row ","))})
      let hard = ($same and (($cr.kind in [Redirect ModifyConstant Overwrite]) or ($ir.kind in [Redirect ModifyConstant Overwrite])))
      {candidate: ($cr.mod | str substring 0..14), cclass: ($cr.class | path basename), target: ($cr.target | path basename), ckind: $cr.kind, cmethod: $cr.method, imod: ($ir.mod | str substring 0..28), ikind: $ir.kind, imethod: $ir.method, same_method: $same, hard: $hard}
    }
  } | flatten)
  $joined | to csv | save -f $out
  print $"candidate rows: ($c | length); installed rows on the same targets: ($hits | length); pairs: ($joined | length); same method: ($joined | where same_method | length); HARD: ($joined | where hard | length)"
  print "--- same-method pairs"
  print ($joined | where same_method | select candidate ckind target cmethod imod ikind | table -e)
}
