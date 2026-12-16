// Restored from the original Cocos module factory: GSlotSystemModel
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var H9=lf;
  if(!cc["_RF"]["push"](l,"da7370UVvFMp7e7sB5mN1ZV","GSlotSystemModel")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./SlotSystemModel"),M=require("./SureWinModel"),w=function(Q){
      var HK=H9;
      function S(){
        var Hv=m;
        if("SpEQC"!=="SpEQC"){
          this['mS']["onFastScrollEffectStart"]=K;
        }
        else{
          var f=null!==Q&&Q["apply"](this,arguments)||this;
          return f['tn']=void 0x0,f;
        }
      }
      return __extends(S,Q),S["prototype"]["updateGameInfo"]=function(f){
        var HD=HK;
        Q["prototype"]["updateGameInfo"]["call"](this,f),this['tn']=M["generateSureWinModel"](f);
      }
      ,Object["defineProperty"](S["prototype"],"featureBuy",{
        'get':function(){
          return this['tn'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),S;
    }
    (A["default"]);
    V["default"]=w,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GSlotSystemModel"]=module.exports;
}).call(this);
