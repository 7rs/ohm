let slugs = ["travelersbackpack","sophisticated-backpacks","sophisticated-core","more-backpack-upgrades","beans-backpacks","packed-up-backpacks","yyzs-backpack","useful-backpacks","l2backpack","upgradable-backpack","backpacks","nyfs-wearable-backpacks","reliable-backpacks","saturn-backpacks","semis-backpacks","modular-backpacks","rpg-backpacks","ardas-backpack","bag-of-holding","backpacked","sleeping-bags","bundle-craft","advanced-shulkerboxes","ender-pouch","sophisticated-storage","iron-backpacks","wearable-backpacks","simple-backpacks"]
for s in $slugs {
  let p = (try { http get -H {User-Agent: "modpack-research/1.0"} $"https://api.modrinth.com/v2/project/($s)" } catch { null })
  if $p == null { print $"($s): NOT FOUND"; continue }
  let v = (try { http get -H {User-Agent: "modpack-research/1.0"} $"https://api.modrinth.com/v2/project/($s)/version?loaders=%5B%22forge%22%5D&game_versions=%5B%221.20.1%22%5D" } catch { [] })
  let n = ($v | length)
  let latest = if $n > 0 { $v | first } else { null }
  let lv = if $latest == null { "none" } else { $"($latest.version_number) ($latest.version_type) ($latest.date_published | str substring 0..9) ($latest.files.0.filename)" }
  print $"($s) | dl=($p.downloads) | upd=($p.updated | str substring 0..9) | client=($p.client_side) server=($p.server_side) | forge1201 files=($n) | latest=($lv) | loaders=($p.loaders | str join ',') | status=($p.status)"
}
