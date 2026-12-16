// Restored from the original Cocos module factory: GSlotDataHandler
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var Z2=lf;
  if(!cc["_RF"]["push"](l,"252c2wIIYpGlb6H/JLrEXo7","GSlotDataHandler")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./SlotDataHandler"),M=cc["_decorator"],w=M["ccclass"],Q=(M["property"],function(S){
      var Z4=Z2;
      function f(){
        var Z3=m;
        var I=null!==S&&S["apply"](this,arguments)||this;
        return I["isPreviousOddItemEmptySlot"]=void 0x0,I["isOddItemEmptySlot"]=void 0x0,I;
      }
      return __extends(f,S),f["prototype"]["setIsOddItemEmptySlot"]=function(I){
        var Z5=Z4;
        this["isPreviousOddItemEmptySlot"]=this["isOddItemEmptySlot"],this["isOddItemEmptySlot"]=I;
      }
      ,__decorate([w],f);
    }
    (A["default"]));
    V["default"]=Q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GSlotDataHandler"]=module.exports;
}).call(this);
