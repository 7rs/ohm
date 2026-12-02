let slugs = ["travelersbackpack","sophisticated-backpacks","sophisticated-core","l2backpack","reliable-backpacks","packed-up-backpacks","yyzs-backpack","modular-backpacks","nyfs-wearable-backpacks","more-backpack-upgrades"]
for s in $slugs {
  let v = (http get -H {User-Agent: "modpack-research/1.0"} $"https://api.modrinth.com/v2/project/($s)/version?loaders=%5B%22forge%22%5D&game_versions=%5B%221.20.1%22%5D")
  let l = ($v | first)
  let f = ($l.files | where primary == true | first)
  let d = $"jar_($s)"
  mkdir $d
  http get -H {User-Agent: "modpack-research/1.0"} $f.url | save -f $"($d)/($f.filename)"
  print $"($s) ($l.version_number) ($f.filename) sha1=($f.hashes.sha1) deps=(($l.dependencies | each {|x| $'($x.project_id):($x.dependency_type)'}) | str join ',')"
}
