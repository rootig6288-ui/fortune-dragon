// Restored from the original Cocos module factory: GameAudioAdapter
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var O1=lf;
  if(!cc["_RF"]["push"](l,"8c0ecQgQvxM3oNottpd7IZl","GameAudioAdapter")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./AudioAdapter"),M=require("./AudioManager"),w=function(Q){
      var O3=O1;
      function S(f,I){
        var O2=m;
        var R=Q["call"](this,f)||this;
        return R['Dn']=void 0x0,R['Un']=void 0x0,R['Un']=I,R;
      }
      return __extends(S,Q),S["prototype"]["load"]=function(){
        var O4=O3;
        var f=this;
        Q["prototype"]["load"]["call"](this);
        var I=function(){
          var O5=O4;
          if("shyUh"!=="iiQVt"){
            f["off"]("loaderror",R),f['Dn']=M["registerAudio"](f,f['Un']);
          }
          else{
            var Z=this['eg'];
            this['eg']=void 0x0,Z&&Z(),this['hg']();
          }
        }
        ,R=function(){
          var O6=O4;
          f["off"]("load",I);
        }
        ;
        this["once"]("load",I),this["once"]("loaderror",R);
      }
      ,S["prototype"]["unload"]=function(){
        var O7=O3;
        M["unregisterAudio"](this,this['Dn']),Q["prototype"]["unload"]["call"](this);
      }
      ,S;
    }
    (A["default"]);
    V["default"]=w,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GameAudioAdapter"]=module.exports;
}).call(this);
