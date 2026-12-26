import WebKit
import AppKit
let a=CommandLine.arguments
let app=NSApplication.shared; app.setActivationPolicy(.prohibited)
let w=Double(a[2])!, h=Double(a[3])!
class D:NSObject,WKNavigationDelegate{
 func webView(_ v:WKWebView,didFinish n:WKNavigation!){
  let js=(try? String(contentsOfFile:CommandLine.arguments[5],encoding:.utf8)) ?? ""
  DispatchQueue.main.asyncAfter(deadline:.now()+1){v.evaluateJavaScript(js){r,e in print(r ?? "nil",e.map{"ERR \($0)"} ?? "")
   DispatchQueue.main.asyncAfter(deadline:.now()+1){v.takeSnapshot(with:nil){i,e in
    if let t=i?.tiffRepresentation,let b=NSBitmapImageRep(data:t){try! b.representation(using:.png,properties:[:])!.write(to:URL(fileURLWithPath:CommandLine.arguments[4]))}
    exit(0)}}}}}}
let v=WKWebView(frame:NSRect(x:0,y:0,width:w,height:h)); let d=D(); v.navigationDelegate=d
if a[1].hasPrefix("http"){v.load(URLRequest(url:URL(string:a[1])!))}else{let u=URL(fileURLWithPath:a[1]); v.loadFileURL(u,allowingReadAccessTo:u.deletingLastPathComponent())}
DispatchQueue.main.asyncAfter(deadline:.now()+30){print("timeout");exit(1)}
app.run()
