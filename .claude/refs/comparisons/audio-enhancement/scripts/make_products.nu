def main [] {
  let cands = [extrasoundsforge ambientsounds sound sound-physics-remastered audio-improvements]
  let comps = (open data/modrinth_competitors.json | get slug)
  let read = (open data/modrinth_candidates.json | append (open data/modrinth_competitors.json) | select slug forge1201_count forge1201_latest)
  open data/scan_round1.json | each {|r|
    let rd = ($read | where slug == $r.slug)
    let status = (if $r.slug in $cands { "candidate (jar read)" } else if $r.slug in $comps { "competitor (Modrinth versions read, jar not read)" } else { "listed by search, not classified or read" })
    {slug: $r.slug, title: $r.title, downloads: $r.downloads, updated: $r.updated, client: $r.client, server: $r.server, found_by_queries: $r.queries, status: $status, forge1201_files: ($rd | get -o 0.forge1201_count | default ""), newest_forge1201: ($rd | get -o 0.forge1201_latest | default "" | str substring 0..70)}
  } | to csv | save -f products.csv
}
