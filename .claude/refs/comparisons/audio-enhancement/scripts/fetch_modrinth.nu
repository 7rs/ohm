def main [out: string, ...slugs: string] {
  let ua = "mod-research-script/1.0"
  mut rows = []
  for s in $slugs {
    let p = (try { http get --headers [User-Agent $ua] $"https://api.modrinth.com/v2/project/($s)" } catch { null })
    if $p == null { $rows = ($rows | append {slug: $s, error: "not found"}); continue }
    let vurl = $"https://api.modrinth.com/v2/project/($s)/version?loaders=%5B%22forge%22%5D&game_versions=%5B%221.20.1%22%5D"
    let v = (try { http get --headers [User-Agent $ua] $vurl } catch { [] })
    let latest = ($v | sort-by date_published | last 1)
    let allv = (try { http get --headers [User-Agent $ua] $"https://api.modrinth.com/v2/project/($s)/version" } catch { [] })
    let lastany = ($allv | sort-by date_published | last 1)
    $rows = ($rows | append {
      slug: $s
      id: $p.id
      title: $p.title
      desc: $p.description
      downloads: $p.downloads
      followers: $p.followers
      published: $p.published
      updated: $p.updated
      loaders: ($p.loaders | str join ",")
      client: $p.client_side
      server: $p.server_side
      source: ($p.source_url? | default "")
      forge1201_count: ($v | length)
      forge1201_latest: ($latest | each {|x| $"($x.version_number) ($x.date_published) ($x.version_type) ($x.files.0.filename)"} | str join "")
      forge1201_deps: ($latest | each {|x| $x.dependencies | each {|d| $"($d.project_id):($d.dependency_type)"} | str join ","} | str join "")
      lastany: ($lastany | each {|x| $"($x.version_number) ($x.date_published) ($x.loaders | str join '/') ($x.game_versions | last)"} | str join "")
    })
  }
  $rows | to json | save -f $out
  $rows | select slug title downloads updated loaders client server forge1201_count forge1201_latest lastany | table -e
}
