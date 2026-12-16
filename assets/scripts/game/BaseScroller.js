// Restored from the original Cocos module factory: BaseScroller
(function(){
var l=require;
var V=module;
var X=exports;

  'use strict';
  var Mb=lf;
  if(!cc["_RF"]["push"](V,"7a55d+EM2dKr590KKrgiTXR","BaseScroller")){
    if("HqpWz"==="lhaKm"){
      o['xc']?M['Zf']():(X(w),Q&&S());
    }
    else{
      var A;
      var o={
      }
      ;
      o["value"]=!0x0;
      var M={
      }
      ;
      M["RUN"]="run";
      M["END"]="end";
      M["ACCELERATE"]="accelerate";
      M["DECELERATE"]="decelerate";
      Object["defineProperty"](X,"__esModule",o),X["SCROLLER_EVENT"]=X["ScrollerState"]=void 0x0,function(Q){
        var MJ=Mb;
        if("KjAQa"!=="KjAQa"){
          this['mS']["onSpinStop"]=M;
        }
        else{
          Q[Q["IDLE"]=0x0]="IDLE",Q[Q["RUNNING"]=0x1]="RUNNING",Q[Q["ENDED"]=0x2]="ENDED";
        }
      }
      (A=X["ScrollerState"]||(X["ScrollerState"]={
      }
      )),X["SCROLLER_EVENT"]=Object["freeze"](M);
      var w=function(Q){
        var Me=Mb;
        function S(f){
          var Mc=m;
          var I=Q["call"](this)||this;
          return I["state"]=A["IDLE"],I["config"]=void 0x0,I["runtimeConfig"]=void 0x0,I["config"]=f,I["runtimeConfig"]=__assign({
          }
          ,f),I;
        }
        return __extends(S,Q),Object["defineProperty"](S["prototype"],"isPlaying",{
          'get':function(){
            var ME=Me;
            if("GqdVp"!=="GqdVp"){
              'use strict';
              cc["_RF"]["push"](M,"dec3c3clmFKpaYEDuWXqsW2","Appearance")||cc["_RF"]["pop"]();
            }
            else{
              return this["state"]===A["RUNNING"];
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](S["prototype"],"isEnded",{
          'get':function(){
            var MU=Me;
            if("aKhpW"!=="knRji"){
              return this["state"]===A["ENDED"];
            }
            else{
              M["prototype"]["start"]["call"](this),cc["director"]["once"](cc["Director"]["EVENT_AFTER_DRAW"],this['Ia'],this);
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),S["prototype"]["setConfig"]=function(f){
          var Mz=Me;
          Object["assign"](this["config"],f);
        }
        ,S["prototype"]["updateRunTimeConfig"]=function(f){
          var MB=Me;
          Object["assign"](this["runtimeConfig"],f);
        }
        ,S["prototype"]["getRunTimeConfig"]=function(){
          var Mj=Me;
          if("WAWCx"==="WAWCx"){
            return __assign({
            }
            ,this["runtimeConfig"]);
          }
          else{
            var f=this['Wl'];
            this["navigator"]["popController"](f);
          }
        }
        ,S["prototype"]["reset"]=function(){
          var Mk=Me;
          if("lEVUa"==="lEVUa"){
            this["state"]=A["IDLE"],this["runtimeConfig"]=__assign({
            }
            ,this["config"]),this["onReset"]();
          }
          else{
            var f=this["betLineValue"]*this["betLevelValue"]*this["betSizeValue"];
            if(void 0x0!==this['Zb']&&f<this['Zb']&&this['Xb']&&(!this['jb']||f>this['jb'])){
              var I=this['Xb'][l["toFixed"](this['Zb'],0x2)];
              this["betSizeValue"]=I["betSize"],this["betLevelValue"]=I["betLevel"];
            }
            else this["betSizeValue"]=this["betSizeList"][0x0],this["betLevelValue"]=this["betLevelList"][0x0];
          }
        }
        ,S["prototype"]["run"]=function(){
          var Mg=Me;
          this["state"]===A["IDLE"]&&(this["state"]=A["RUNNING"],this["onRun"]());
        }
        ,S["prototype"]["end"]=function(){
          var MT=Me;
          this["state"]!==A["ENDED"]&&(this["state"]=A["ENDED"],this["onEnd"]());
        }
        ,S["prototype"]["onReset"]=function(){
        }
        ,S["prototype"]["onRun"]=function(){
        }
        ,S["prototype"]["onEnd"]=function(){
        }
        ,S["prototype"]["emitEvent"]=function(f,I){
          var Mu=Me;
          if("qCWZf"==="qCWZf"){
            var R={
            }
            ;
            R["scroller"]=this;
            R["speedFactor"]=I;
            var Z=R;
            this["emit"](f,Z);
          }
          else{
            var H=C+Y[p];
            if(N<H/y)return d?(x-q)/H>=W?(this['RC']=h+0x1,H):(this['RC']=F,b):J&&c<(H+A)/0x2/E?(this['RC']=U,z):(this['RC']=B+0x1,H);
            j=H;
          }
        }
        ,S;
      }
      (cc["EventTarget"]);
      X["default"]=w,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["BaseScroller"]=module.exports;
}).call(this);
