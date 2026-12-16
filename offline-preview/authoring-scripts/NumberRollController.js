// Restored from the original Cocos module factory: NumberRollController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var eA=lf;
  if(!cc["_RF"]["push"](l,"6ce4aSiKeVGJZPyEX2VbsSD","NumberRollController")){
    if("vHsqL"==="oHdLm"){
      this["multiplierContentNode"]["active"]=!0x0;
    }
    else{
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=require("./NumberDisplayController"),M=require("./NumberRollBaseController"),w=cc["_decorator"],Q=w["ccclass"],S=w["property"],f=function(I){
        var eM=eA;
        function R(){
          var eo=m;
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
  }

window.__FD_MODULES["NumberRollController"]=module.exports;
}).call(this);
