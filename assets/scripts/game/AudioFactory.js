// Restored from the original Cocos module factory: AudioFactory
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var XB=lf;
  if(!cc["_RF"]["push"](l,"bf4b5cdVNdI7rQp2MPM3CWN","AudioFactory")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./AudioAdapterConstant"),o=(function(){
      var Xk=XB;
      function M(){
        var Xj=m;
        this["maxStackSound"]=A["MAX_STACK_SOUND"],this['J']=[];
      }
      return M["prototype"]["put"]=function(w){
        var Xg=Xk;
        return this['J']["length"]<this["maxStackSound"]&&(this['J']["push"](w),!0x0);
      }
      ,M["prototype"]["get"]=function(){
        var XT=Xk;
        if("ARRVF"==="ARRVF"){
          return this['J']["pop"]();
        }
        else{
          X&&A['dt']&&o&&M();
        }
      }
      ,M["prototype"]["size"]=function(){
        var Xu=Xk;
        return this['J']["length"];
      }
      ,M["prototype"]["destroy"]=function(){
        var Xr=Xk;
        this['J']["forEach"](function(w){
          var Xa=Xr;
          w["destroy"]();
        }
        ),this['J']=[];
      }
      ,M;
    }
    ());
    V["default"]=o,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["AudioFactory"]=module.exports;
}).call(this);
