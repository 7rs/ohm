for s in ["travelersbackpack","sophisticated-backpacks"] {
  let v = (http get -H {User-Agent: "modpack-research/1.0"} $"https://api.modrinth.com/v2/project/($s)/version?loaders=%5B%22forge%22%5D&game_versions=%5B%221.20.1%22%5D")
  let l = ($v | first)
  print $"== ($s) ($l.version_number)"
  print ($l.dependencies | to json -r)
  print ($l.files | select filename url size hashes.sha1 | to json -r)
  print ($v | first 12 | select version_number version_type date_published | to md)
}
