// Restored from the original Cocos module factory: SpineConfigHandler
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v3e=lf;
  if(!cc["_RF"]["push"](l,"c4c25M7MypGgrDRTceQlO+E","SpineConfigHandler")){
    if("YrGAE"!=="YrGAE"){
      X["reset"](),A["removeAll"](),this["factory"]["put"](o)||M["destroy"]();
    }
    else{
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X),V["spineConfigHandler"]=void 0x0;
      var A=(function(){
        var v3E=v3e;
        function o(){
          this['Yg']={
          }
          ;
        }
        return o["prototype"]["setSymbolSpine"]=function(M){
          this['Yg']=M;
        }
        ,o["prototype"]["getSymbolSpine"]=function(M){
          var v3U=v3E;
          var w=this['Yg'][M];
          if(w)return w[0x0];
          throw Error("SpineConfigHandler: getSymbolSpine - Cannot find spine with index "+M);
        }
        ,o["prototype"]["getShadowSpine"]=function(M){
          var v3z=v3E;
          var w=this['Yg'][M];
          if(w)return w[0x1];
          throw Error("SpineConfigHandler: getSymbolSpine - Cannot find spine with index "+M);
        }
        ,o;
      }
      ());
      V["spineConfigHandler"]=new A(),cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["SpineConfigHandler"]=module.exports;
}).call(this);
