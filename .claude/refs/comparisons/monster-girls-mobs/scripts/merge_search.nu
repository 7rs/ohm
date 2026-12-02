# Merge the Modrinth search result files into one table (one row per project, with the terms that found it).
# usage: nu merge_search.nu <dir with search_*.json>
def main [dir: string] {
  let files = (ls $dir | get name | where { |n| ($n | path basename) | str starts-with "search_" })
  let rows = ($files | each { |f|
    let term = ($f | path basename | str replace "search_" "" | str replace ".json" "" | str replace -a "_" " ")
    let j = (open --raw $f | decode utf-8 | from json)
    $j.hits | each { |h| {
      term: $term, slug: $h.slug, title: $h.title, downloads: $h.downloads, follows: $h.follows,
      updated: ($h.date_modified | str substring 0..9), created: ($h.date_created | str substring 0..9),
      cats: ($h.display_categories | str join ","), latest: ($h.latest_version | default ""), desc: $h.description
    } }
  } | flatten)
  $rows | group-by slug | transpose slug items | each { |g|
    let first = ($g.items | first)
    { slug: $g.slug, title: $first.title, downloads: $first.downloads, updated: $first.updated, created: $first.created,
      cats: $first.cats, found_by: ($g.items | get term | uniq | str join "; "), desc: $first.desc }
  } | sort-by downloads --reverse | to md
}
