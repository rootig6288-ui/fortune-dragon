// Restored from the original Cocos module factory: NumberRollCurveController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var es=lf;
  if(!cc["_RF"]["push"](l,"a0a6doEXuNKgJy7Sh2yc8T3","NumberRollCurveController")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./NumberCurvedController"),M=require("./NumberRollBaseController"),w=cc["_decorator"],Q=w["ccclass"],S=w["property"],f=function(I){
      var eQ=es;
      function R(){
        var ew=m;
        var H=null!==I&&I["apply"](this,arguments)||this;
        return H["displayController"]=void 0x0,H;
      }
      var Z={
      }
      ;
      Z["type"]=A["default"];
      Z["override"]=!0x0;
      return __extends(R,I),__decorate([S(Z)],R["prototype"],"displayController",void 0x0),__decorate([Q],R);
    }
    (M["default"]);
    V["default"]=f,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["NumberRollCurveController"]=module.exports;
}).call(this);
