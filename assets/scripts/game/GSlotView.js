// Restored from the original Cocos module factory: GSlotView
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var Hp=lf;
  if(!cc["_RF"]["push"](l,"b090dnytalIDLNkFZVpTCZ5","GSlotView")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=function(o){
      var Hy=Hp;
      function M(){
        var HN=m;
        return null!==o&&o["apply"](this,arguments)||this;
      }
      return __extends(M,o),M["prototype"]["init"]=function(w){
        var Hd=Hy;
        this["offsetX"]+=w["offsetX"],o["prototype"]["init"]["call"](this,w);
      }
      ,M;
    }
    (require("./SlotView")["default"]);
    V["default"]=A,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GSlotView"]=module.exports;
}).call(this);
