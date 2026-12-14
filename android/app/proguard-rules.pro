# Keep Capacitor Core, WebView JS Bridge, Plugins & ClueGleam Activity intact
-keep class com.cluegleam.brainlab.** { *; }
-keep class com.getcapacitor.** { *; }
-keep @com.getcapacitor.annotation.CapacitorPlugin class * { *; }
-keepclassmembers class * {
    @com.getcapacitor.PluginMethod <methods>;
    @android.webkit.JavascriptInterface <methods>;
}
-keep class com.google.android.gms.ads.** { *; }
-dontwarn com.getcapacitor.**
