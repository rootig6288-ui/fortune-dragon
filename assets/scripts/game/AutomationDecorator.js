// Restored from the original Cocos module factory: AutomationDecorator
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var AN=lf;
  var X={
  }
  ;
  X["value"]=!0x0;
  cc["_RF"]["push"](l,"607a1pUyWBLsphZz1avN+BH","AutomationDecorator")||(Object["defineProperty"](V,"__esModule",X),V["automationDec"]=void 0x0,V["automationDec"]=function(A){
    return function(o,M,w){
      var Ay=m;
      if(!w)return w;
      var Q=w["value"];
      return w["value"]=function(){
        var Ad=Ay;
        for(var S=[],f=0x0;
        f<arguments["length"];
        f++)S[f]=arguments[f];
        var I=System["get"]("automation");
        I&&A["func"]["apply"](A,__spread(S));
        var R=Q["apply"](this,S);
        return R;
      }
      ,w;
    }
    ;
  }
  ,cc["_RF"]["pop"]());

window.__FD_MODULES["AutomationDecorator"]=module.exports;
}).call(this);
