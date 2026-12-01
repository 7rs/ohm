param([string]$Root, [string]$Ns)
function Cnt($p, $filter) { if (Test-Path -LiteralPath $p) { (Get-ChildItem -LiteralPath $p -Recurse -File -Filter $filter | Measure-Object).Count } else { 0 } }
function Top($p) { if (Test-Path -LiteralPath $p) { (Get-ChildItem -LiteralPath $p -Directory | ForEach-Object { $_.Name + "=" + (Get-ChildItem -LiteralPath $_.FullName -Recurse -File | Measure-Object).Count }) -join " " } else { "-" } }
$a = Join-Path $Root "assets/$Ns"; $d = Join-Path $Root "data/$Ns"
"blockstates=" + (Cnt "$a/blockstates" "*.json") + " item_models=" + (Cnt "$a/models/item" "*.json") + " textures=" + (Cnt "$a/textures" "*.png") + " sounds=" + (Cnt "$a/sounds" "*")
"data top: " + (Top $d)
"worldgen: " + (Top "$d/worldgen")
"forge biome_modifier=" + (Cnt "$d/forge/biome_modifier" "*.json") + " dimension dir exists=" + (Test-Path "$d/dimension") + " dimension_type exists=" + (Test-Path "$d/dimension_type")
"classes=" + (Cnt (Join-Path $Root "$($Ns -replace '_m$','')") "*.class")
$lang = "$a/lang/en_us.json"
if (Test-Path $lang) { $j = Get-Content -Raw -Encoding UTF8 -LiteralPath $lang | ConvertFrom-Json; $keys = @($j.PSObject.Properties.Name); "en_us keys=" + $keys.Count + " item.=" + ($keys | Where-Object { $_ -like "item.*" }).Count + " block.=" + ($keys | Where-Object { $_ -like "block.*" }).Count + " fluid.=" + ($keys | Where-Object { $_ -like "fluid.*" }).Count + " entity.=" + ($keys | Where-Object { $_ -like "entity.*" }).Count + " biome.=" + ($keys | Where-Object { $_ -like "biome.*" }).Count + " dimension=" + ($keys | Where-Object { $_ -like "*dimension*" }).Count }
