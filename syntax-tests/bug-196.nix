# from https://github.com/nix-community/vscode-nix-ide/issues/196
{
  absolute = /${foo}.nix;
  relative = ./${x}-${y};
  mixed = foo/bar/${baz}/wat;
  nested = ./prefix${toString (a / b)}.nix;
  division = a.${foo} / b.${bar};
  path = ./a.${foo}/b.${bar};
  adjacent = [ {}/tmp {}/${key}/foo ];
  selected = [ v.${k}/tmp v.${k}/${key}/file ];
}
