#!/usr/bin/env bash
# يعدّل مشروع الأندرويد المولَّد: الصلاحيات، أصوات الأذان، الأيقونات
set -euo pipefail

python3 - <<'PY'
p = "android/app/src/main/AndroidManifest.xml"
s = open(p, encoding="utf-8").read()
perms = [
    '<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />',
    '<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />',
    '<uses-permission android:name="android.permission.VIBRATE" />',
    '<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />',
    '<uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" />',
    '<uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />',
    '<uses-feature android:name="android.hardware.location.gps" android:required="false" />',
]
add = "".join("    " + x + "\n" for x in perms if x not in s)
s = s.replace("</manifest>", add + "</manifest>")
open(p, "w", encoding="utf-8").write(s)
PY

mkdir -p android/app/src/main/res/raw
cp assets/sounds/* android/app/src/main/res/raw/
cp -r assets/res/. android/app/src/main/res/
echo "android patched"
