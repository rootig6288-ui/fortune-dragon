// Restored from the original Cocos module factory: SlotSymbol
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v1H=lf;
  if(!cc["_RF"]["push"](l,"95c9eiMihhJPZX0QzA3D4uZ","SlotSymbol")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./BVFramework"),M=cc["_decorator"]["ccclass"],w=function(Q){
      var v1G=v1H;
      if("AScLC"!=="LnJAR"){
        function S(){
          var v1O=v1G;
          if("cFMcn"!=="ErCVh"){
            var f=null!==Q&&Q["apply"](this,arguments)||this;
            return f["symbolRow"]=0x1,f["symbolColumn"]=0x1,f['Tu']=!0x0,f['Nu']=!0x1,f;
          }
          else{
            var I,R,Z,H;
            var G={
            }
            ;
            G["top"]=Z["safeArea"]["normal"]["top"];
            G["left"]=H["safeArea"]["iphone_x"]["left"];
            G["bottom"]=G["safeArea"]["iphone_x"]["bottom"];
            G["right"]=O["safeArea"]["iphone_x"]["right"];
            return this['yM']||(this['yM']=(I=S["deviceHasNotch"](),R=f["isIphone"](),Z=M["isNotBrowserMode"](),H=I["is1959Supported"],I&&Z&&H?R["safeArea"]["iphone_x"]:I&&H?G:R&&Z?C["safeArea"]["iphone"]:Y["safeArea"]["normal"])),this['yM'];
          }
        }
        return __extends(S,Q),Object["defineProperty"](S["prototype"],"visible",{
          'get':function(){
            var v1C=v1G;
            if("KeMwK"==="kJEpj"){
              this['Sp']["emit"]("SlotMenu.SetBetSizeValue",l),this['ni']=V;
            }
            else{
              return this["node"]["active"];
            }
          }
          ,'set':function(f){
            var v1Y=v1G;
            this["node"]["active"]=f;
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),S["prototype"]["onLoad"]=function(){
          var v1p=v1G;
          if("OCBfp"!=="YPJnD"){
            this['Tu']&&(A["getGameContext"]()["emit"]("Game.SymbolCreated",this),this['Nu']=!0x0);
          }
          else{
            var f=this['rC'](),I=this["node"],R=I["width"],Z=I["height"],H=this["bottomNode"];
            H["setContentSize"](R,f),H['y']=f-Z;
          }
        }
        ,S["prototype"]["unuse"]=function(){
          var v1N=v1G;
          this["symbolRow"]=0x1,this["symbolColumn"]=0x1,this['Tu']&&this['Nu']&&A["getGameContext"]()["emit"]("Game.SymbolRemoved",this);
        }
        ,S["prototype"]["reuse"]=function(){
          var v1y=v1G;
          this['Tu']&&this['Nu']&&A["getGameContext"]()["emit"]("Game.SymbolCreated",this);
        }
        ,S["prototype"]["onDestroy"]=function(){
          var v1d=v1G;
          this['Tu']&&this['Nu']&&A["getGameContext"]()["emit"]("Game.SymbolRemoved",this);
        }
        ,S["prototype"]["enableEvent"]=function(f){
          this['Tu']=f;
        }
        ,__decorate([M],S);
      }
      else{
        this["showItem"](w,Q,S,f,M,I,R,Z,H);
      }
    }
    (cc["Component"]);
    V["default"]=w,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SlotSymbol"]=module.exports;
}).call(this);
