// Restored from the original Cocos module factory: TimedWinRollController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v72=lf;
  if(!cc["_RF"]["push"](l,"bbc6c4tBJdFQ76rTU5OtO2a","TimedWinRollController")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./NumberDisplayController"),M=require("./TimedWinRollBaseController"),w=cc["_decorator"],Q=w["ccclass"],S=w["property"],f=function(I){
      var v74=v72;
      function R(){
        var v73=m;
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

window.__FD_MODULES["TimedWinRollController"]=module.exports;
}).call(this);
