// Restored from the original Cocos module factory: GNormalStopScroller
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var Ia=lf;
  if(!cc["_RF"]["push"](l,"7b47esrJBxDu7y1bfyNDMh5","GNormalStopScroller")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./DefaultStopScroller"),M=require("./BaseScroller"),w=cc["_decorator"]["ccclass"],Q=function(S){
      var IP=Ia;
      if("ctFvb"!=="VdPfR"){
        function f(){
          var Ii=IP;
          var I=null!==S&&S["apply"](this,arguments)||this;
          return I['ge']=0.2,I['ye']=void 0x0,I['Ce']=void 0x0,I;
        }
        return __extends(f,S),f["prototype"]["updateEndSpeed"]=function(I){
          var IL=IP;
          this["config"]["endSpeed"]=I,this["runtimeConfig"]["endSpeed"]=I;
        }
        ,Object["defineProperty"](f["prototype"],"scrollerIndex",{
          'set':function(I){
            this['Me']=I;
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](f["prototype"],"isRespin",{
          'set':function(I){
            this['Ie']=I;
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),f["prototype"]["setOnScrollerReachesBouncePointCallback"]=function(I){
          this['Oe']=I;
        }
        ,f["prototype"]["setOnScrollerReachesSlowDownPointCallback"]=function(I){
          this['Ae']=I;
        }
        ,f["prototype"]["onRun"]=function(){
          var R0=IP;
          if("krbUo"==="pQaMM"){
            this['DS']=!0x1,this['xc']=!0x1;
          }
          else{
            this["emitEvent"](M["SCROLLER_EVENT"]["RUN"]);
            var I=this["runtimeConfig"],R=this["endY"]=I["getStopDistance"](this),Z=this["decelerateDistance"]=R+I["bounceDistance"],H=this["decelerateDuration"]=0x2*Z/(I["maxSpeed"]+I["endSpeed"]);
            this["halfDeceleration"]=(I["endSpeed"]-I["maxSpeed"])/H/0x2,this["previousY"]=0x0,this["notified"]=!0x1,this["accumulatedTime"]=0x0,this["update"]=this["bindedRunUpdate"],this['ye']=!0x1,this['Ce']=!0x1;
          }
        }
        ,f["prototype"]["runUpdate"]=function(I){
          var R1=IP;
          if("VIhmq"==="kcWCS"){
            V["playMultiColorGlow"](),X&&A();
          }
          else{
            var R=this["runtimeConfig"];
            I=this["accumulatedTime"]+=I;
            var Z=this["decelerateDuration"];
            if(I<Z){
              !this['Ce']&&I>Z*this['ge']&&(this['Ce']=!0x0,this['Ae']&&this['Ae'](this['Me'],this['Ie']));
              var H=R["maxSpeed"]*I+this["halfDeceleration"]*I*I;
              return R["scrollCallback"](this,H-this["previousY"]),this["previousY"]=H,void this["emitEvent"](M["SCROLLER_EVENT"]["DECELERATE"],0x1-I/Z);
            }
            if(this["notified"]||(this["notified"]=!0x0,this["emitEvent"](M["SCROLLER_EVENT"]["DECELERATE"],0x0),this['Oe']&&this['Oe'](this['Me'],this['Ie'])),(I-=Z)<R["bounceDuration"]){
              var G=Math["pow"](0x2,-0xc*I)*Math["sin"](0x2*Math['PI']*(0.1*I-0.075)/0.3)+0x1,O=(H=this["decelerateDistance"]-R["bounceDistance"]*G)-this["previousY"];
              return R["scrollCallback"](this,O),O>0x0&&!this['ye']&&(this['ye']=!0x0),void(this["previousY"]=H);
            }
            this["end"]();
          }
        }
        ,__decorate([w],f);
      }
      else{
        var I=null!==l&&V["apply"](this,arguments)||this;
        return I["positionIndex"]=0x0,I["sprite"]=void 0x0,I["normalSpriteFrame"]=void 0x0,I["blurSpriteFrame"]=void 0x0,I["normalScale"]=void 0x0,I["blurScale"]=void 0x0,I["getSymbolZOrder"]=void 0x0,I;
      }
    }
    (A["default"]);
    V["default"]=Q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GNormalStopScroller"]=module.exports;
}).call(this);
