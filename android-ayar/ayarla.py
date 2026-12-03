# CI'da `npx cap add android` sonrasi calisir: yatay ekran, tam ekran, imza, surum.
import os, re, sys

def oku(p):
    with open(p, encoding='utf-8') as f:
        return f.read()

def yaz(p, s):
    with open(p, 'w', encoding='utf-8') as f:
        f.write(s)

# 1) Yatay (sensor) + tam ekran
man = 'android/app/src/main/AndroidManifest.xml'
s = oku(man)
if 'screenOrientation' not in s:
    s = s.replace('<activity', '<activity\n            android:screenOrientation="sensorLandscape"', 1)
# Donanim ozellikleri her zaman istege bagli (Play "zorunlu donanim" hatasi olmasin)
if 'android.hardware.screen.landscape' not in s:
    s = s.replace('<application', '<uses-feature android:name="android.hardware.screen.landscape" android:required="false" />\n    <uses-feature android:name="android.hardware.screen.portrait" android:required="false" />\n    <uses-feature android:name="android.hardware.touchscreen" android:required="false" />\n\n    <application', 1)
# Google Play satın alma izni (premium ürün; eklenti de ekler ama Play Console bunu arar, garanti olsun)
if 'com.android.vending.BILLING' not in s:
    s = s.replace('<application', '<uses-permission android:name="com.android.vending.BILLING" />\n\n    <application', 1)
if 'gms.ads.APPLICATION_ID' not in s:
    s = s.replace('</application>', '    <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="@string/admob_app_id" />\n    </application>', 1)
yaz(man, s)

# AdMob uygulama kimligi
strs = 'android/app/src/main/res/values/strings.xml'
t = oku(strs)
if 'admob_app_id' not in t:
    t = t.replace('</resources>', '    <string name="admob_app_id">ca-app-pub-7983529419004158~6629249968</string>\n</resources>')
yaz(strs, t)

stl = 'android/app/src/main/res/values/styles.xml'
s = oku(stl)
tam = '<item name="android:windowFullscreen">true</item>\n        <item name="android:windowLayoutInDisplayCutoutMode">shortEdges</item>'
s = re.sub(r'(<style name="AppTheme\.NoActionBar"[^>]*>)', r'\1\n        ' + tam, s)
s = re.sub(r'(<style name="AppTheme\.NoActionBarLaunch"[^>]*>)', r'\1\n        ' + tam, s)
yaz(stl, s)

# 2) Surum
kod = os.environ.get('SURUM_KODU', '1')
ad = os.environ.get('SURUM_AD', '1.0')
gr = 'android/app/build.gradle'
s = oku(gr)
s = re.sub(r'versionCode \d+', 'versionCode ' + kod, s)
s = re.sub(r'versionName "[^"]*"', 'versionName "' + ad + '"', s)

# 3) Imza (ortam degiskenlerinden)
if 'signingConfigs' not in s:
    imza = '''
    signingConfigs {
        release {
            storeFile file(System.getenv("KS_DOSYA") ?: "../popeye.keystore")
            storePassword System.getenv("KS_SIFRE")
            keyAlias System.getenv("KS_TAKMA")
            keyPassword System.getenv("KS_SIFRE")
        }
    }
'''
    s = s.replace('buildTypes {', imza.strip('\n') + '\n    buildTypes {', 1)
    s = re.sub(r'(buildTypes\s*\{\s*release\s*\{)', r'\1\n            signingConfig signingConfigs.release', s, 1)
yaz(gr, s)
# 3b) Optimizasyon (R8): kod kucultme + kaynak kucultme; Capacitor/AdMob siniflari korunur
s = re.sub(r'minifyEnabled\s+false', 'minifyEnabled true\n            shrinkResources true', s, 1)
s = s.replace("getDefaultProguardFile('proguard-android.txt')", "getDefaultProguardFile('proguard-android-optimize.txt')")
yaz(gr, s)
pr = 'android/app/proguard-rules.pro'
kurallar = """
# --- Capacitor + AdMob (R8 bunlari silmesin) ---
-keep class com.getcapacitor.** { *; }
-keep @com.getcapacitor.annotation.CapacitorPlugin public class * { *; }
-keep class * extends com.getcapacitor.Plugin { *; }
-keep class com.getcapacitor.community.admob.** { *; }
-keep class ee.forgr.nativepurchases.** { *; }
-keep class com.android.billingclient.** { *; }
-keep class air.popeye.** { *; }
-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod,JavascriptInterface
-keepclassmembers class * { @android.webkit.JavascriptInterface <methods>; }
-keepclassmembers class * { @com.getcapacitor.PluginMethod public <methods>; }
-dontwarn com.getcapacitor.**
"""
eski = oku(pr) if os.path.exists(pr) else ''
if 'Capacitor + AdMob' not in eski:
    yaz(pr, eski + kurallar)
# 4) Play: minSdk 24 (otomatik koruma), hedef/derleme SDK 36 (en guncel)
vg = 'android/variables.gradle'
if os.path.exists(vg):
    v = oku(vg)
    v = re.sub(r'minSdkVersion\s*=\s*\d+', 'minSdkVersion = 24', v)
    v = re.sub(r'compileSdkVersion\s*=\s*\d+', 'compileSdkVersion = 36', v)
    v = re.sub(r'targetSdkVersion\s*=\s*\d+', 'targetSdkVersion = 36', v)
    yaz(vg, v)
# 5) Gercek tam ekran (immersive): saat/bildirim cubugu ve gezinme cubugu gizli, kaydirinca gecici gorunur
for kok,_,dosyalar in os.walk('android/app/src/main/java'):
    if 'MainActivity.java' in dosyalar:
        ma=os.path.join(kok,'MainActivity.java')
        paket=re.search(r'package\s+([\w.]+);',oku(ma)).group(1)
        yaz(ma,"""package %s;

import android.os.Build;
import android.os.Bundle;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.webkit.WebView;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override public void onCreate(Bundle b) {
        super.onCreate(b);
        tamEkran();
        try {
            WebView w = getBridge().getWebView();
            ViewCompat.setOnApplyWindowInsetsListener(w, (v, ins) -> { bosluksuz(); return WindowInsetsCompat.CONSUMED; });
        } catch (Exception e) {}
    }
    private void bosluksuz() {
        try {
            WebView w = getBridge().getWebView();
            ViewGroup.LayoutParams p = w.getLayoutParams();
            if (p instanceof ViewGroup.MarginLayoutParams) { ((ViewGroup.MarginLayoutParams) p).setMargins(0, 0, 0, 0); w.setLayoutParams(p); }
            w.setPadding(0, 0, 0, 0);
        } catch (Exception e) {}
    }
    @Override public void onResume() { super.onResume(); tamEkran(); }
    @Override public void onWindowFocusChanged(boolean odak) { super.onWindowFocusChanged(odak); if (odak) tamEkran(); }
    private void tamEkran() {
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode = Build.VERSION.SDK_INT >= 30 ? WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS : WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.hide(WindowInsetsCompat.Type.systemBars());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        bosluksuz();
    }
}
""" % paket)
        print('tam ekran:',ma)
# 6) Saydam simge (v0.025, kullanıcı isteği): uyarlanabilir simgenin zemini saydam, telefonda Popeye zeminsiz görünür.
# Ön katman (assets/icon-foreground.png) logoyu Android'in kesmediği iç daireye sığdırır.
import glob
for xml in glob.glob('android/app/src/main/res/mipmap-anydpi*/ic_launcher*.xml'):
    yaz(xml, """<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@android:color/transparent"/>
    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
</adaptive-icon>
""")
    print('saydam simge:', xml)

print('ayarlandi', kod, ad)
