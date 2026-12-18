Place downloaded slippy-map tiles here, grouped by zoom:

  images/tiles/17/<x>_<y>.png

Generate them with tools/download_tiles.ps1 (see docs/SETUP_WINDOWS.md).
Zeus bundles this folder into the .zpk; the on-watch path used by
CANVAS.drawImage is "images/tiles/<zoom>/<x>_<y>.png".
