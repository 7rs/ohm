# Print "slug<TAB>file name<TAB>url<TAB>sha1" for the newest 1.20.1 file(s) of one Modrinth project versions JSON.
# usage: nu alt_urls.nu <data/alt dir> <slug> <count>
def main [dir: string, slug: string, n: int = 1] {
  let vs = (open --raw ($dir | path join $"($slug)_versions.json") | decode utf-8 | from json | where { |v| "1.20.1" in $v.game_versions })
  $vs | first $n | each { |v| let f = ($v.files | first); $"($slug)\t($v.version_number)\t($f.filename)\t($f.url)\t($f.hashes.sha1)" } | str join "\n"
}
