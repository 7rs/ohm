# Print the description body of a Modrinth project JSON. usage: nu body.nu <project json> <max chars>
def main [file: string, n: int = 2000] {
  open --raw $file | decode utf-8 | from json | get body | str substring 0..$n
}
