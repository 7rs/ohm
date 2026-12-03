# Summarize one Modrinth project JSON plus its versions JSON (1.20.1 builds only).
# usage: nu alt_summary.nu <data/alt dir> <slug>
def main [dir: string, slug: string] {
  let pf = ($dir | path join $"($slug)_project.json")
  let vf = ($dir | path join $"($slug)_versions.json")
  let p = (open --raw $pf | decode utf-8 | from json)
  if ($p | get -o title | is-empty) { print $"($slug): no project (($p | to json -r))"; return }
  print $"== ($p.title) [($p.slug)] downloads=($p.downloads) follows=($p.followers) updated=($p.updated | str substring 0..9) published=($p.published | str substring 0..9) cats=($p.categories | str join ',')+($p.additional_categories | str join ',') client=($p.client_side) server=($p.server_side)"
  print $"   versions listed: (($p.game_versions | str join ',')) loaders: (($p.loaders | str join ','))"
  print $"   desc: ($p.description)"
  let vs = (open --raw $vf | decode utf-8 | from json | where { |v| "1.20.1" in $v.game_versions })
  $vs | each { |v| { ver: $v.version_number, date: ($v.date_published | str substring 0..9), type: $v.version_type, gv: ($v.game_versions | str join ","), deps: ($v.dependencies | each { |d| $"($d.dependency_type):($d.project_id)" } | str join ","), file: ($v.files | first | get filename), size: ($v.files | first | get size), dl: $v.downloads } } | first 6 | to md
}
