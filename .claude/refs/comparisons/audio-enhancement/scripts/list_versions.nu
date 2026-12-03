def main [slug: string] {
  let ua = "mod-research-script/1.0"
  let v = (http get --headers [User-Agent $ua] $"https://api.modrinth.com/v2/project/($slug)/version?loaders=%5B%22forge%22%5D&game_versions=%5B%221.20.1%22%5D")
  $v | sort-by date_published | each {|x| $"($x.version_number) | ($x.date_published | str substring 0..10) | ($x.version_type) | dl=($x.downloads) | gv=($x.game_versions | str join '/') | ($x.files.0.filename) | ($x.files.0.size) | sha1=($x.files.0.hashes.sha1) | url=($x.files.0.url)"} | str join "\n"
}
