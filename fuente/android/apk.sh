#!/bin/sh
# Monta Empanao.apk.  Uso: FIRMA=ruta/empanao.jks CLAVE=contraseña VERSION=1 sh fuente/android/apk.sh
# Hacen falta las herramientas de Android: apt install aapt apksigner zipalign dalvik-exchange libandroid-23-java default-jdk
# Para que una versión nueva se instale encima de la anterior, usa la misma firma y sube VERSION.
set -e
A=$(cd "$(dirname "$0")" && pwd); W="$A/../.."; T=$(mktemp -d)
SDK=${SDK:-/usr/lib/android-sdk/platforms/android-23/android.jar}
mkdir "$T/assets" "$T/clases"
cp "$W/index.html" "$W/icono.png" "$W/manifest.json" "$A/../arte/portada.webp" "$T/assets/"
# RenderProcessGoneDetail existe desde Android 8, pero no en estas herramientas: se compila con un molde vacío que no va en la app
mkdir -p "$T/molde/android/webkit" "$T/moldec"; echo 'package android.webkit; public class RenderProcessGoneDetail {}' > "$T/molde/android/webkit/RenderProcessGoneDetail.java"
javac -nowarn -source 8 -target 8 -bootclasspath "$SDK" -d "$T/moldec" "$T/molde/android/webkit/RenderProcessGoneDetail.java"
javac -nowarn -encoding UTF-8 -source 8 -target 8 -bootclasspath "$SDK" -cp "$T/moldec" -d "$T/clases" "$A"/src/com/alvaro/empanao/*.java
dalvik-exchange --dex --min-sdk-version=26 --output="$T/classes.dex" "$T/clases"
aapt package -f -M "$A/AndroidManifest.xml" -S "$A/res" -A "$T/assets" -I "$SDK" -F "$T/a.apk" \
  --min-sdk-version 26 --target-sdk-version 34 --version-code "$VERSION" --version-name "1.$VERSION"
(cd "$T" && aapt add a.apk classes.dex >/dev/null)
zipalign -f 4 "$T/a.apk" "$T/b.apk"
apksigner sign --ks "$FIRMA" --ks-pass "pass:$CLAVE" --out "$W/Empanao.apk" "$T/b.apk"
rm -rf "$T" "$W/Empanao.apk.idsig"
apksigner verify --verbose "$W/Empanao.apk" | head -4
