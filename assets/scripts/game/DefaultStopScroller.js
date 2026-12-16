// Restored from the original Cocos module factory: DefaultStopScroller
(function(){
var l=require;
var V=module;
var X=exports;

  'use strict';
  var Sh=lf;
  if(!cc["_RF"]["push"](V,"080a20w+h1E6aNSIb84n3TU","DefaultStopScroller")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A);
    var M={
    }
    ;
    M["scrollCallback"]=void 0x0;
    M["getStopDistance"]=void 0x0;
    M["maxSpeed"]=-0x13b0;
    M["endSpeed"]=-0x1248;
    M["bounceDistance"]=-0x3c;
    M["bounceDuration"]=0.15;
    M["bounceFactor"]=1.84;
    var w=require("./BaseScroller"),Q=M,S=function(f){
      var Sb=Sh;
      function I(R){
        var SF=m;
        var Z=f["call"](this,__assign(__assign({
        }
        ,Q),R))||this;
        return Z["changeSpeedDuration"]=0x0,Z["changeSpeedTimer"]=0x0,Z["previousMaxSpeed"]=0x0,Z["accumulatedTime"]=0x0,Z["previousY"]=0x0,Z["endY"]=0x0,Z["decelerateDistance"]=0x0,Z["decelerateDuration"]=0x0,Z["halfDeceleration"]=0x0,Z["notified"]=!0x1,Z["bindedIdleUpdate"]=void 0x0,Z["bindedRunUpdate"]=void 0x0,Z["bindedIdleUpdate"]=Z["idleUpdate"]["bind"](Z),Z["bindedRunUpdate"]=Z["runUpdate"]["bind"](Z),Z;
      }
      return __extends(I,f),I["prototype"]["onReset"]=function(){
        var SJ=Sb;
        this["endY"]=0x0,this["previousY"]=0x0,this["changeSpeedDuration"]=0x0,this["notified"]=!0x1,this["update"]=this["bindedIdleUpdate"];
      }
      ,I["prototype"]["onRun"]=function(){
        var Sc=Sb;
        this["emitEvent"](w["SCROLLER_EVENT"]["RUN"]);
        var R=this["runtimeConfig"],Z=this["endY"]=R["getStopDistance"](this),H=this["decelerateDistance"]=Z+R["bounceDistance"],G=this["decelerateDuration"]=0x2*H/(R["maxSpeed"]+R["endSpeed"]);
        this["halfDeceleration"]=(R["endSpeed"]-R["maxSpeed"])/G/0x2,this["previousY"]=0x0,this["notified"]=!0x1,this["accumulatedTime"]=0x0,this["update"]=this["bindedRunUpdate"];
      }
      ,I["prototype"]["onEnd"]=function(){
        var Se=Sb;
        this["notified"]||(this["notified"]=!0x0,this["emitEvent"](w["SCROLLER_EVENT"]["DECELERATE"],0x0));
        var R=this["endY"];
        0x0===R&&(R=this["runtimeConfig"]["getStopDistance"](this));
        var Z=R-this["previousY"];
        Z&&this["runtimeConfig"]["scrollCallback"](this,Z),this["update"]=void 0x0,this["emitEvent"](w["SCROLLER_EVENT"]["END"]);
      }
      ,I["prototype"]["idleUpdate"]=function(R){
        var SE=Sb;
        var Z=this["changeSpeedDuration"];
        if(Z){
          var H=this["changeSpeedTimer"]+=R;
          if(!(H>=Z)){
            var G=this["previousMaxSpeed"],O=G+(this["runtimeConfig"]["maxSpeed"]-G)*H/Z;
            return void this["runtimeConfig"]["scrollCallback"](this,R*O);
          }
          this["changeSpeedDuration"]=0x0;
        }
        this["runtimeConfig"]["scrollCallback"](this,R*this["runtimeConfig"]["maxSpeed"]);
      }
      ,I["prototype"]["runUpdate"]=function(R){
        var SU=Sb;
        var Z=this["runtimeConfig"];
        R=this["accumulatedTime"]+=R;
        var H=this["decelerateDuration"];
        if(R<H){
          if("VVxpv"==="VVxpv"){
            var G=Z["maxSpeed"]*R+this["halfDeceleration"]*R*R;
            return Z["scrollCallback"](this,G-this["previousY"]),this["previousY"]=G,void this["emitEvent"](w["SCROLLER_EVENT"]["DECELERATE"],0x1-R/H);
          }
          else{
            this['Cm']=l,this['Mm']=V;
          }
        }
        this["notified"]||(this["notified"]=!0x0,this["emitEvent"](w["SCROLLER_EVENT"]["DECELERATE"],0x0)),R-=H;
        var O=Z["bounceDuration"];
        if(R<O){
          var C=0x1-Math["pow"](0x1-R/O,Z["bounceFactor"]);
          return G=this["decelerateDistance"]-Z["bounceDistance"]*C,Z["scrollCallback"](this,G-this["previousY"]),void(this["previousY"]=G);
        }
        this["end"]();
      }
      ,I["prototype"]["getDecelerateDuration"]=function(){
        var Sz=Sb;
        return this["decelerateDuration"];
      }
      ,I["prototype"]["changeIdleSpeed"]=function(R,Z){
        var SB=Sb;
        var H=this["runtimeConfig"];
        this["previousMaxSpeed"]=H["maxSpeed"],H["maxSpeed"]=Z,this["changeSpeedDuration"]=R,this["changeSpeedTimer"]=0x0;
      }
      ,I;
    }
    (w["default"]);
    X["default"]=S,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["DefaultStopScroller"]=module.exports;
}).call(this);
