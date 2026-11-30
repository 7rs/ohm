def main [csv: string] {
  let j = (open $csv | update hard {|r| ($r.hard | into string) == "true"} | update same_method {|r| ($r.same_method | into string) == "true"})
  print "=== HARD (same method; Redirect, ModifyConstant or Overwrite on either side)"
  let hard = ($j | where hard | each {|r| $"($r.candidate) | ($r.cclass) | ($r.ckind) | ($r.target).($r.cmethod) <> ($r.imod) | ($r.ikind) ($r.imethod)"} | uniq | sort)
  print ($hard | str join "\n")
  print ""
  print "=== same-method pairs on sound classes (candidate | kind | target.method | installed mod | kind), counts"
  let snd = [SoundEngine Channel Library Listener SoundBuffer SoundBufferLibrary MusicManager SoundManager AL10 OggAudioStream ChannelAccess SimpleSoundInstance AbstractSoundInstance Options LevelRenderer]
  let agg = ($j | where same_method | where {|r| $r.target in $snd} | each {|r| $"($r.candidate) | ($r.ckind) | ($r.target).($r.cmethod) | ($r.imod) | ($r.ikind)"} | group-by {|x| $x} | transpose k v | each {|g| $"(($g.v | length))x ($g.k)"} | sort)
  print ($agg | str join "\n")
}
