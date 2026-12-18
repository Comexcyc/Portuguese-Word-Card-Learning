// Run from this directory on macOS with swift render.swift
import AppKit
let W=1320, H=2868
func color(_ n:Int)->NSColor {
 NSColor(srgbRed:CGFloat(n>>16)/255,green:CGFloat(n>>8&255)/255,blue:CGFloat(n&255)/255,alpha:1)
}
let blue=color(0x1549A0), cream=color(0xFFF5DC), ink=color(0x12294A), yellow=color(0xFFBF29), red=color(0xEF5938), mint=color(0x97DAC8)
func draw(_ path:String,_ w:Int,_ h:Int,_ paint:()->Void) {
 let rep=NSBitmapImageRep(bitmapDataPlanes:nil,pixelsWide:w,pixelsHigh:h,bitsPerSample:8,samplesPerPixel:3,hasAlpha:false,isPlanar:false,colorSpaceName:.deviceRGB,bytesPerRow:0,bitsPerPixel:32)!
 NSGraphicsContext.saveGraphicsState()
 let context=NSGraphicsContext(bitmapImageRep:rep)!
 NSGraphicsContext.current=context
 context.imageInterpolation = .high
 let t=NSAffineTransform()
 t.translateX(by:0,yBy:CGFloat(h));t.scaleX(by:1,yBy:-1);t.concat()
 NSGraphicsContext.current=NSGraphicsContext(cgContext:context.cgContext,flipped:true)
 paint()
 NSGraphicsContext.restoreGraphicsState()
 try! rep.representation(using:.png,properties:[:])!.write(to:URL(fileURLWithPath:path))
}
func text(_ s:String,_ font:String,_ size:CGFloat,_ x:CGFloat,_ y:CGFloat,_ col:NSColor,_ center:Bool=false) {
 let a:[NSAttributedString.Key:Any]=[.font:NSFont(name:font,size:size)!, .foregroundColor:col]
 let width=(s as NSString).size(withAttributes:a).width
 let start=center ? x-width/2 : x
 precondition(start>25 && start+width<1295,s)
 (s as NSString).draw(at:CGPoint(x:start,y:y),withAttributes:a)
}
func box(_ c:NSColor,_ x:CGFloat,_ y:CGFloat,_ w:CGFloat,_ h:CGFloat,_ r:CGFloat=0){
 c.setFill();NSBezierPath(roundedRect:NSRect(x:x,y:y,width:w,height:h),xRadius:r,yRadius:r).fill()
}
func tri(_ c:NSColor,_ x:CGFloat,_ y:CGFloat,_ r:CGFloat){
 let p=NSBezierPath()
 p.move(to:NSPoint(x:x,y:y+r));p.line(to:NSPoint(x:x+r,y:y+r));p.line(to:NSPoint(x:x+r,y:y));p.close();c.setFill();p.fill()
}
let pages:[(String,String,String,String,NSColor,NSColor,NSColor,NSColor)]=[
("home","PORTUGUÊS","每天学点欧洲葡语","从生活场景出发  ·  A1 – B1",blue,cream,yellow,red),
("scenes","NO DIA A DIA","今天要去哪儿？","21 个场景，从超市购物到城市问路",yellow,ink,red,blue),
("front","OUVIR","先听一遍葡语","单词朗读，三档语速随时切换",mint,ink,blue,yellow),
("back","EM CONTEXTO","翻面，听懂一句话","葡语例句，配上中文和英文翻译",cream,ink,red,blue),
("forms","FORMAS","单复数，放一起记","点开词形变化，听听读音有何不同",yellow,ink,blue,red),
("match","REVER","葡语中文配一对","复习到期词，每组最多五对",blue,cream,yellow,mint)]
var files=[String]()
for (i,page) in pages.enumerated(){
 let (id,pt,headline,sub,bg,fg,a,b)=page
 let path="zh-Hans/0\(i+1)-\(id).png"
 files.append(path)
 draw(path,W,H){
 box(bg,0,0,1320,2868)
 box(a,-435,CGFloat(635+i*73),930,930,465)
 tri(b,835,1400,785)
 box(b,-120,2260,600,600,300)
 box(a,958,2515,740,740,370)
 box(a,88,85,48,48,24);tri(b,142,85,48);box(fg,202,85,48,48)
 text(pt,"AvenirNext-Bold",37,286,82,fg)
 text("0\(i+1) / 06","AvenirNext-DemiBold",37,1090,83,fg)
 box(fg,88,170,1144,3)
 text(headline,"PingFangSC-Semibold",120,660,206,fg,true)
 text(sub,"PingFangSC-Medium",52,660,392,fg,true)
 let img=NSImage(contentsOfFile:"captures/\(id).png")!
 let w:CGFloat=1012, h=w*2868/1320, x=(1320-w)/2, y:CGFloat=557
 let rect=NSRect(x:x,y:y,width:w,height:h)
 box(ink,x-18,y-18,w+36,h+36,146)
 NSGraphicsContext.saveGraphicsState()
 NSBezierPath(roundedRect:rect,xRadius:128,yRadius:128).addClip()
 img.draw(in:rect,from:.zero,operation:.copy,fraction:1,respectFlipped:true,hints:nil)
 NSGraphicsContext.restoreGraphicsState()
 }
}
draw("preview.png",2099,756){
 box(ink,0,0,2099,756)
 for (i,file) in files.enumerated(){
 NSImage(contentsOfFile:file)!.draw(in:NSRect(x:18+i*347,y:18,width:330,height:717),from:.zero,operation:.copy,fraction:1,respectFlipped:true,hints:nil)
 }
}
