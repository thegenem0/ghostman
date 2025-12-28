{ pkgs, ... }:

let
  # Create a webkitgtk wrapper with 4.0 compatibility for Wails
  webkitgtk-compat = pkgs.runCommand "webkitgtk-4.0-compat" { } ''
    mkdir -p $out/lib/pkgconfig

    # Create symlinks for 4.0 compatibility (Wails needs webkit2gtk-4.0)
    ln -s ${pkgs.webkitgtk_4_1.dev}/lib/pkgconfig/webkit2gtk-4.1.pc $out/lib/pkgconfig/webkit2gtk-4.0.pc
    ln -s ${pkgs.webkitgtk_4_1.dev}/lib/pkgconfig/webkit2gtk-web-extension-4.1.pc $out/lib/pkgconfig/webkit2gtk-web-extension-4.0.pc
    ln -s ${pkgs.webkitgtk_4_1.dev}/lib/pkgconfig/javascriptcoregtk-4.1.pc $out/lib/pkgconfig/javascriptcoregtk-4.0.pc
  '';
in {
  languages = {
    go = {
      enable = true;
      version = "1.25.5";
    };
    javascript.enable = true;
    typescript.enable = true;
  };

  packages = with pkgs; [
    nodejs-slim_latest
    pnpm

    # Wails dependencies for Linux
    pkg-config
    gtk3
    gtk3.dev
    webkitgtk_4_1
    webkitgtk_4_1.dev
    webkitgtk-compat # Our compatibility layer
    glib
    glib.dev
    cairo
    cairo.dev
    pango
    pango.dev
    gdk-pixbuf
    gdk-pixbuf.dev
    harfbuzz
    harfbuzz.dev
    atk
    atk.dev
    libsoup_3
    libsoup_3.dev
    zlib
    zlib.dev

    # Additional build tools
    gcc
    upx
  ];

  # Set up comprehensive environment for Wails
  env = {
    PKG_CONFIG_PATH = pkgs.lib.concatStringsSep ":" [
      "${webkitgtk-compat}/lib/pkgconfig" # Our 4.0 compatibility layer first
      "${pkgs.gtk3.dev}/lib/pkgconfig"
      "${pkgs.webkitgtk_4_1.dev}/lib/pkgconfig"
      "${pkgs.pango.dev}/lib/pkgconfig"
      "${pkgs.glib.dev}/lib/pkgconfig"
      "${pkgs.harfbuzz.dev}/lib/pkgconfig"
      "${pkgs.atk.dev}/lib/pkgconfig"
      "${pkgs.cairo.dev}/lib/pkgconfig"
      "${pkgs.gdk-pixbuf.dev}/lib/pkgconfig"
      "${pkgs.libsoup_3.dev}/lib/pkgconfig"
      "${pkgs.zlib.dev}/lib/pkgconfig"
    ];

    LD_LIBRARY_PATH = pkgs.lib.makeLibraryPath [
      pkgs.gtk3
      pkgs.webkitgtk_4_1
      pkgs.glib
      pkgs.cairo
      pkgs.pango
      pkgs.gdk-pixbuf
      pkgs.harfbuzz
      pkgs.atk
      pkgs.libsoup_3
      pkgs.zlib
      pkgs.stdenv.cc.cc.lib
    ];

    CGO_ENABLED = "1";
  };

  enterShell = ''
    # Ensure all Wails dependencies are available
    export PATH="${
      pkgs.lib.makeBinPath [
        pkgs.gtk3
        pkgs.webkitgtk_4_1
        pkgs.gcc
        pkgs.stdenv.cc
      ]
    }:$PATH"
    export GDK_BACKEND=wayland
  '';

}
