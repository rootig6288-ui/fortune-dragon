// Restored from the original Cocos module factory: DefaultStartScroller
(function(){
var l=require;
var V=module;
var X=exports;

  'use strict';
  var Sp=lf;
  if(!cc["_RF"]["push"](V,"a9e6d7qkYZPw5K5UPSZUUME","DefaultStartScroller")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A);
    var M={
    }
    ;
    M["scrollCallback"]=void 0x0;
    M["maxSpeed"]=-0x13b0;
    M["accelerateDuration"]=0.15;
    M["accelerateFactor"]=1.68;
    M["accelerateDistance"]=-0x17a;
    M["bounceDistance"]=0x3c;
    M["bounceDuration"]=0.15;
    M["bounceFactor"]=1.84;
    var w=require("./BaseScroller"),Q=M,S=function(f){
      var Sy=Sp;
      function I(R){
        var SN=m;
        if("TuyMA"!=="udRYm"){
          var Z=f["call"](this,__assign(__assign({
          }
          ,Q),R))||this;
          return Z["accumulatedTime"]=0x0,Z["previousY"]=0x0,Z["bindedRunUpdate"]=void 0x0,Z["bindedEndUpdate"]=void 0x0,Z["bindedRunUpdate"]=Z["runUpdate"]["bind"](Z),Z["bindedEndUpdate"]=Z["endUpdate"]["bind"](Z),Z;
        }
        else{
          var H=this["topController"];
          H&&H["viewDidAppear"](M);
        }
      }
      return __extends(I,f),I["prototype"]["onReset"]=function(){
        var Sd=Sy;
        if("yYCSm"!=="yYCSm"){
          var R=R/(Z-0x1)*H,Z=G(R)*O,H=C(R)*Y;
          this['na'](p-N*Z-y*H,d-x*Z-q*H,0x1),this['na'](W,h,0x0);
        }
        else{
          this["update"]=void 0x0;
        }
      }
      ,I["prototype"]["onRun"]=function(){
        var St=Sy;
        this["emitEvent"](w["SCROLLER_EVENT"]["RUN"]),this["accumulatedTime"]=0x0,this["previousY"]=0x0,this["update"]=this["bindedRunUpdate"];
      }
      ,I["prototype"]["onEnd"]=function(){
        var Sx=Sy;
        if("xornk"==="xornk"){
          this["update"]=this["bindedEndUpdate"],this["emitEvent"](w["SCROLLER_EVENT"]["END"]);
        }
        else{
          var R=cc["instantiate"](this["buttonPrefab"]);
          R["parent"]=this["node"];
          var Z=R["getComponent"](V["default"]);
          Z["index"]=X,Z["delegate"]=this,Z["init"](),A["push"](Z);
        }
      }
      ,I["prototype"]["runUpdate"]=function(R){
        var Sq=Sy;
        if("pfjvQ"==="pfjvQ"){
          var Z=this["runtimeConfig"];
          R=this["accumulatedTime"]+=R;
          var H=Z["bounceDuration"];
          if(R<=H){
            var G=0x1-Math["pow"](0x1-R/H,Z["bounceFactor"]),O=Z["bounceDistance"]*G;
            return Z["scrollCallback"](this,O-this["previousY"]),void(this["previousY"]=O);
          }
          R-=H;
          var C=Z["accelerateDuration"];
          if(R<C)return G=Math["pow"](R/C,Z["accelerateFactor"]),O=Z["accelerateDistance"]*G+Z["bounceDistance"],Z["scrollCallback"](this,O-this["previousY"]),this["previousY"]=O,void this["emitEvent"](w["SCROLLER_EVENT"]["ACCELERATE"],G);
          this["emitEvent"](w["SCROLLER_EVENT"]["ACCELERATE"],0x1),this["end"]();
        }
        else{
          this["disableTouchEvent"](),l&&(this['xn']["showClickEffect"](V["getLocation"]()),this['xn']["showFlash"]());
          var Y=this['ns'];
          this['ns']=void 0x0,Y&&Y();
        }
      }
      ,I["prototype"]["endUpdate"]=function(R){
        var SW=Sy;
        this["runtimeConfig"]["scrollCallback"](this,R*this["runtimeConfig"]["maxSpeed"]);
      }
      ,I;
    }
    (w["default"]);
    X["default"]=S,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["DefaultStartScroller"]=module.exports;
}).call(this);
