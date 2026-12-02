let slugs = ["l2backpack","reliable-backpacks","packed-up-backpacks","yyzs-backpack","modular-backpacks","nyfs-wearable-backpacks","more-backpack-upgrades","beans-backpacks","useful-backpacks","backpacks","bag-of-holding","upgradable-backpack","saturn-backpacks","semis-backpacks","rpg-backpacks","ardas-backpack","ender-pouch","advanced-shulkerboxes","sleeping-bags","bundle-craft"]
for s in $slugs {
  let p = (http get -H {User-Agent: "modpack-research/1.0"} $"https://api.modrinth.com/v2/project/($s)")
  print $"($s) | ($p.title) | ($p.description | str substring 0..160)"
}
let cf = (open cf_backpacked.json)
let d = ($cf.description | str replace -a -r '<[^>]*>' ' ' | str replace -a -r '\s+' ' ')
print ($d | str substring 0..700)
print ($d | parse -r '(?i)(.{60}framework.{60})' | first 2 | to json -r)
print ($cf.license? | to json -r)
