// Restored from the original Cocos module factory: SystemFeatureHandler
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v5U=lf;
  if(!cc["_RF"]["push"](l,"c9080q97lVM/pqPyA6WOfJi","SystemFeatureHandler")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["checkSpinValidity"]=V["handleSystemEvent"]=V["getReevaluateBet"]=void 0x0;
    var A=require("./SlotAnalyticsEnum"),M=require("./Utils"),w=require("./GameEventHandler");
    V["getReevaluateBet"]=Q,V["handleSystemEvent"]=function(S){
      var v5z=v5U;
      if("BElft"==="TCLId"){
        var R=null!==l&&V["apply"](this,arguments)||this;
        return R["numberSpriteAtlas"]=void 0x0,R["numberBlurSpriteAtlas"]=void 0x0,R["numberSprite"]=[],R["numberBlurSprite"]=[],R["kSprite"]=void 0x0,R["srcBlendFactor"]=cc["macro"]["BlendFactor"]["SRC_ALPHA"],R["dstBlendFactor"]=cc["macro"]["BlendFactor"]["ONE_MINUS_SRC_ALPHA"],R["nodeNumberWidth"]=0x8d,R["nodeNumberY"]=0x0,R["nodeNumberScale"]=0x1,R["commaWidth"]=0x32,R["commaY"]=0x0,R["commaScale"]=0x1,R["decimalWidth"]=0x3c,R["decimalY"]=0x0,R["decimalScale"]=0x1,R["decimalNumberWidth"]=0x79,R["decimalNumberY"]=0x1,R["decimalNumberScale"]=0.9,R["multiplySpriteWidth"]=0x32,R["multiplySpriteY"]=0x0,R["multiplySpriteScale"]=0x1,R["layoutSpacingX"]=0x0,R["layoutSpacingY"]=0x0,R["blurScale"]=0x1,R["spriteColor"]="FFFFFF",R["disableFixedWidth"]=!0x1,R["enablePrefixNumber"]=!0x1,R['bd']=!0x1,R['md']=0x0,R['Sd']=!0x1,R['gd']='0',R['yd']=0x0,R['Cd']=0x0,R["attributesForNumberContainer"]=void 0x0,R;
      }
      else{
        var f=S["settingMenuHelper"],I=S["betChangedHandler"];
        M["sequenceCallback"](Q(f,I))(S["callback"]);
      }
    }
    ,V["checkSpinValidity"]=function(S){
      var v5B=v5U;
      var f=S["callback"],I=S["getCostPerSpinFunction"],R=S["dataSource"],Z=I();
      var H={
      }
      ;
      H["totalBet"]=Z;
      w["emitRequestPlayEvent"](H,function(G){
        var v5j=v5B;
        G?f(A["SpinCredits"]["CASH"]):Z>R["playerModel"]["balance"]?f(A["SpinCredits"]["INSUFFICIENT"]):f(A["SpinCredits"]["BET_INVALID"]);
      }
      );
    }
    ,cc["_RF"]["pop"]();
  }
  function Q(S,f){
    var v5k=v5U;
    if("XheQP"!=="XheQP"){
      this["runtimeConfig"]["scrollCallback"](this,K*this["runtimeConfig"]["maxSpeed"]);
    }
    else{
      return function(I){
        var v5g=v5k;
        if("LTOAj"==="LTOAj"){
          S["reevaluateBet"]()?f?f(I):(S["updateBetValues"](),I&&I()):I&&I();
        }
        else{
          this['Bo']=K;
        }
      }
      ;
    }
  }

window.__FD_MODULES["SystemFeatureHandler"]=module.exports;
}).call(this);
