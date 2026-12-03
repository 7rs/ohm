# Merge CurseForge search result files (curse.tools proxy) into one table, one row per project.
# usage: nu cf_merge.nu <dir with search_*.json>
def main [dir: string] {
  let files = (ls $dir | get name | where { |n| ($n | path basename) | str starts-with "search_" })
  $files | each { |f|
    let term = ($f | path basename | str replace "search_" "" | str replace ".json" "" | str replace -a "_" " ")
    let j = (open --raw $f | decode utf-8 | from json)
    $j.data | each { |m| { term: $term, id: $m.id, slug: $m.slug, name: $m.name, downloads: $m.downloadCount, modified: ($m.dateModified | str substring 0..9), created: ($m.dateCreated | str substring 0..9), authors: ($m.authors | get name | str join ","), summary: $m.summary } }
  } | flatten | group-by slug | transpose slug items | each { |g| let f = ($g.items | first); { slug: $g.slug, name: $f.name, downloads: $f.downloads, modified: $f.modified, created: $f.created, authors: $f.authors, found_by: ($g.items | get term | uniq | str join "; "), summary: $f.summary } } | sort-by downloads --reverse | to md
}
