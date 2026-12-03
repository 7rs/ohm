def main [out: string, ...queries: string] {
  let ua = "mod-research-script/1.0"
  let facets = '[["versions:1.20.1"],["categories:forge"],["project_type:mod"]]' | url encode
  mut rows = []
  for q in $queries {
    let qe = ($q | url encode)
    let r = (try { http get --headers [User-Agent $ua] $"https://api.modrinth.com/v2/search?query=($qe)&facets=($facets)&limit=40&index=downloads" } catch { {hits: []} })
    for h in $r.hits {
      $rows = ($rows | append {
        query: $q
        slug: $h.slug
        title: $h.title
        downloads: $h.downloads
        updated: ($h.date_modified | str substring 0..10)
        client: $h.client_side
        server: $h.server_side
        categories: ($h.display_categories | str join "/")
        desc: $h.description
      })
    }
  }
  let uniq = ($rows | group-by slug | transpose slug rs | each {|g|
    let f = ($g.rs | first)
    {slug: $g.slug, title: $f.title, downloads: $f.downloads, updated: $f.updated, client: $f.client, server: $f.server, cats: $f.categories, queries: ($g.rs | get query | uniq | str join "|"), desc: $f.desc}
  } | sort-by downloads --reverse)
  $uniq | to json | save -f $out
  $uniq | length
}
