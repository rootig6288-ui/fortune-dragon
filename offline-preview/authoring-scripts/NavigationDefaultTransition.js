// Restored from the original Cocos module factory: NavigationDefaultTransition
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var bG=lf;
  if(!cc["_RF"]["push"](l,"2472eYgH9NBWJvtIuLXvIEh","NavigationDefaultTransition")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["DefaultNavigationPopTransition"]=V["DefaultNavigationPushTransition"]=void 0x0;
    var A=require("./ViewControllerTransition"),M=function(Q){
      var bC=bG;
      function S(){
        var bO=m;
        return null!==Q&&Q["apply"](this,arguments)||this;
      }
      return __extends(S,Q),S["prototype"]["transitionDuration"]=function(){
      }
      ,S["prototype"]["animateTransition"]=function(f,I){
        var bY=bC;
        var R=f["getToController"](),Z=f["getFromController"](),H=f["getContainer"](),G=(Z["node"]["anchorX"]-H["anchorX"]-0x1)*H["width"],O=(Z["node"]["anchorY"]-H["anchorY"])*H["height"];
        Z["node"]["runAction"](cc["sequence"](cc["moveTo"](0.4,cc['v2'](G,O))["easing"](cc["easeSineIn"]()),cc["callFunc"](function(){
          var bp=bY;
          if("afVqf"!=="DmJCf"){
            Z["node"]["setPosition"](G,O);
          }
          else{
            for(var p=this["layoutSetting"]["spacingLeft"]+this["layoutSetting"]["spacingRight"],N=this["outerCellsMatrix"][Q]["itemCount"]-0x1;
            0x0<S;
            )if(N>=0x0)this['so']&&this['so'](),this['Co'](this["outerCellsMatrix"][f][N]),N--;
            else{
              if(this["contentLayout"]["paddingTop"]+=this["outerCellsMatrix"][C]["height"]+this["layoutSetting"]["spacingY"],this["outerCellsMatrix"][Y]["freeWidth"]=this["viewSize"]["width"]-p,(p+=0x1)>=this["outerCellsMatrix"]["length"]-0x1||!this["outerCellsMatrix"][N][0x0])return;
              N=this["outerCellsMatrix"][y]["itemCount"]-0x1,d=this["content"]['y']-this["contentLayout"]["paddingTop"]-this["outerCellsMatrix"][x]["height"];
            }
          }
        }
        )));
        var C=(R["node"]["anchorX"]-H["anchorX"])*H["width"],Y=(R["node"]["anchorY"]-H["anchorY"])*H["height"];
        R["node"]["runAction"](cc["sequence"](cc["moveTo"](0.4,cc['v2'](C,Y))["easing"](cc["easeSineIn"]()),cc["callFunc"](function(){
          var bN=bY;
          R["node"]["setPosition"](C,Y),I&&I();
        }
        )));
      }
      ,S["prototype"]["animationEnd"]=function(){
      }
      ,S;
    }
    (A["default"]);
    V["DefaultNavigationPushTransition"]=M;
    var w=function(Q){
      var by=bG;
      if("uziiu"!=="yWebL"){
        function S(){
          var bd=by;
          return null!==Q&&Q["apply"](this,arguments)||this;
        }
        return __extends(S,Q),S["prototype"]["transitionDuration"]=function(){
        }
        ,S["prototype"]["animateTransition"]=function(f,I){
          var bt=by;
          var R=f["getToController"](),Z=f["getFromController"](),H=f["getContainer"](),G=(Z["node"]["anchorX"]-H["anchorX"]+0x1)*H["width"],O=(Z["node"]["anchorY"]-H["anchorY"])*H["height"];
          Z["node"]["runAction"](cc["sequence"](cc["moveTo"](0.4,cc['v2'](G,O))["easing"](cc["easeSineIn"]()),cc["callFunc"](function(){
            var bx=bt;
            Z["node"]["setPosition"](G,O);
          }
          )));
          var C=(R["node"]["anchorX"]-H["anchorX"])*H["width"],Y=(R["node"]["anchorY"]-H["anchorY"])*H["height"];
          R["node"]["runAction"](cc["sequence"](cc["moveTo"](0.4,cc['v2'](C,Y))["easing"](cc["easeSineIn"]()),cc["callFunc"](function(){
            var bq=bt;
            R["node"]["setPosition"](C,Y),I&&I();
          }
          )));
        }
        ,S["prototype"]["animationEnd"]=function(){
        }
        ,S;
      }
      else{
        l["goToStateCallback"]("prize",!0x0)(V);
      }
    }
    (A["default"]);
    V["DefaultNavigationPopTransition"]=w,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["NavigationDefaultTransition"]=module.exports;
}).call(this);
