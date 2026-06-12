
// Query-String: widgetId=loc_11Cf2Jb1ASw&colorSchema=custom&separators=000000&links=c63326&time=8b8787&widget.title=Wir%20freuen%20uns%20auf%20Ihre%20Empfehlung&format=short&animate=true&widget.width=156&widget.height=3

var domStyle = document.createElement("link");
domStyle.type = "text/css";
domStyle.rel = "stylesheet";
domStyle.href = "https://www.golocal.de/css/f95daa5868/golocalWidget.css";
document.getElementsByTagName("head")[0].appendChild(domStyle);


/*

var domScript = document.createElement("script");
domScript.src = "https://ajax.googleapis.com/ajax/libs/jquery/1.11.0/jquery.min.js";
document.getElementsByTagName("head")[0].appendChild(domScript);

now jQuery is loaded inside of jQuery.glWidget.js in a way shown on http://alexmarandon.com/articles/web_widget_jquery/
*/

var domScript;
domScript = document.createElement("script");
domScript.setAttribute("type","text/javascript");
domScript.src = "https://www.golocal.de/widget-code/location/072b9598df9db8490bda8c062448010d/?widgetId=loc_11Cf2Jb1ASw&colorSchema=custom&separators=000000&links=c63326&time=8b8787&widget.title=Wir%20freuen%20uns%20auf%20Ihre%20Empfehlung&format=short&animate=true&widget.width=156&widget.height=3";
document.getElementsByTagName("head")[0].appendChild(domScript);
