// Restored from the original Cocos module factory: ClickEffectController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var SQ=lf;
  if(!cc["_RF"]["push"](l,"9c1bbOo47dBVKQhy7Uc4JE2","ClickEffectController")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=cc["_decorator"],M=A["ccclass"],w=A["property"],Q=function(S){
      var Sf=SQ;
      function f(){
        var SS=m;
        var I=null!==S&&S["apply"](this,arguments)||this;
        return I["flashSpriteNode"]=void 0x0,I["clickEffectNode"]=void 0x0,I['Gs']=void 0x0,I;
      }
      return __extends(f,S),f["prototype"]["onLoad"]=function(){
        var Sn=Sf;
        this['Gs']=this["clickEffectNode"]["getComponent"](cc["Animation"]);
      }
      ,f["prototype"]["showClickEffect"]=function(I){
        var SI=Sf;
        var R=this["node"]["convertToNodeSpaceAR"](I);
        this["clickEffectNode"]["setPosition"](R),this['Gs']["play"]("click_effect");
      }
      ,f["prototype"]["showFlash"]=function(){
        var SR=Sf;
        this["flashSpriteNode"]["runAction"](cc["sequence"](cc["spawn"](cc["scaleTo"](0.3,0x96),cc["sequence"](cc["delayTime"](0.05),cc["fadeOut"](0.3))),cc["callFunc"](this['Ts'],this)));
      }
      ,f["prototype"]['Ts']=function(){
        var SZ=Sf;
        var I=this["flashSpriteNode"];
        I["opacity"]=0x80,I["scale"]=0x0;
      }
      ,__decorate([w(cc["Node"])],f["prototype"],"flashSpriteNode",void 0x0),__decorate([w(cc["Node"])],f["prototype"],"clickEffectNode",void 0x0),__decorate([M],f);
    }
    (cc["Component"]);
    V["default"]=Q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["ClickEffectController"]=module.exports;
}).call(this);
