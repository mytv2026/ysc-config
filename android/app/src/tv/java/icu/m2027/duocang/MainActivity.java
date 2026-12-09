package icu.m2027.duocang;

import android.app.Activity;
import android.graphics.Color;
import android.os.Bundle;
import android.view.KeyEvent;
import android.view.ViewGroup;
import android.webkit.CookieManager;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
    private WebView web;
    private static final String HOME = "https://cfg.m2027.icu/admin";
    private static final String JS_INIT =
        "(function(){ if(window.__tvInit) return; window.__tvInit=1;"
        + "var d=document.createElement('div');"
        + "d.style.cssText='position:fixed;z-index:2147483647;width:30px;height:30px;border:3px solid #22f5ff;border-radius:50%;background:rgba(34,245,255,.35);box-shadow:0 0 12px #22f5ff;pointer-events:none;transition:left .06s,top .06s;left:0;top:0';"
        + "document.documentElement.appendChild(d);"
        + "var x=Math.round(window.innerWidth/2), y=Math.round(window.innerHeight/2);"
        + "function draw(){d.style.left=(x-15)+'px';d.style.top=(y-15)+'px';}"
        + "window.__tvMove=function(dir){var st=Math.max(24,Math.round(Math.min(window.innerWidth,window.innerHeight)/14));"
        + "if(dir=='up')y-=st;if(dir=='down')y+=st;if(dir=='left')x-=st;if(dir=='right')x+=st;"
        + "x=Math.max(0,Math.min(window.innerWidth-1,x));y=Math.max(0,Math.min(window.innerHeight-1,y));draw();};"
        + "window.__tvClick=function(){var el=document.elementFromPoint(x,y);"
        + "if(el){['mouseover','mousemove','mousedown','mouseup'].forEach(function(t){el.dispatchEvent(new MouseEvent(t,{bubbles:true,cancelable:true,clientX:x,clientY:y}));});"
        + "try{el.click();}catch(e){}}};"
        + "window.__tvScroll=function(dy){window.scrollBy(0,dy);};"
        + "draw();})();";
    private static final String JS_TICK = "if(window.__tvInit){window.__tvInit();if(window.__tvMove)window.__tvMove('none');}";

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().setStatusBarColor(Color.parseColor("#02171c"));
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        CookieManager.getInstance().setAcceptCookie(true);
        CookieManager.getInstance().setAcceptThirdPartyCookies(web, true);
        web.setWebViewClient(new WebViewClient() {
            @Override public void onPageFinished(WebView v, String url) { v.evaluateJavascript(JS_INIT, null); }
        });
        web.setWebChromeClient(new WebChromeClient());
        web.setFocusable(true);
        web.requestFocus();
        setContentView(web, new ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        web.loadUrl(HOME);
    }

    private void js(String code) { if (web != null) web.evaluateJavascript(code, null); }

    @Override
    public boolean onKeyDown(int code, KeyEvent e) {
        if (web == null) return super.onKeyDown(code, e);
        switch (code) {
            case KeyEvent.KEYCODE_DPAD_UP:    js("window.__tvMove&&window.__tvMove('up')"); return true;
            case KeyEvent.KEYCODE_DPAD_DOWN:  js("window.__tvMove&&window.__tvMove('down')"); return true;
            case KeyEvent.KEYCODE_DPAD_LEFT:  js("window.__tvMove&&window.__tvMove('left')"); return true;
            case KeyEvent.KEYCODE_DPAD_RIGHT: js("window.__tvMove&&window.__tvMove('right')"); return true;
            case KeyEvent.KEYCODE_DPAD_CENTER:
            case KeyEvent.KEYCODE_ENTER:      js("window.__tvClick&&window.__tvClick()"); return true;
            case KeyEvent.KEYCODE_PAGE_UP:    js("window.__tvScroll&&window.__tvScroll(-window.innerHeight*0.8)"); return true;
            case KeyEvent.KEYCODE_PAGE_DOWN:  js("window.__tvScroll&&window.__tvScroll(window.innerHeight*0.8)"); return true;
            case KeyEvent.KEYCODE_BACK:
                if (web.canGoBack()) { web.goBack(); return true; }
                return super.onKeyDown(code, e);
            default: return super.onKeyDown(code, e);
        }
    }
}
