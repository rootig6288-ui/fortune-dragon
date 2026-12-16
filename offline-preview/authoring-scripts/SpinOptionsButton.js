// Restored from the original Cocos module factory: SpinOptionsButton
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v3W=lf;
  if(!cc["_RF"]["push"](l,"3ee68qGxY9G3q+WVKsHebfZ","SpinOptionsButton")){
    if("vhlSC"!=="tDjDS"){
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=require("./GenericSettingButton"),M=cc["_decorator"],w=M["ccclass"],Q=M["property"],S=function(f){
        var v3F=v3W;
        function I(){
          var v3h=m;
          var R=null!==f&&f["apply"](this,arguments)||this;
          return R["autoSpinCircle"]=void 0x0,R["autoSpinCircleNormalSpriteFrame"]=void 0x0,R["autoSpinCircleDisableSpriteFrame"]=void 0x0,R['Kg']=void 0x0,R;
        }
        return __extends(I,f),I["prototype"]["playAutoSpinAnim"]=function(){
        }
        ,I["prototype"]["stopAutoSpinAnim"]=function(){
        }
        ,I["prototype"]["onLoad"]=function(){
          var v3b=v3F;
          f["prototype"]["onLoad"]["call"](this),this['Kg']=this["autoSpinCircle"]["getComponent"](cc["Sprite"]);
        }
        ,I["prototype"]["interactableButtonColor"]=function(R){
          var v3J=v3F;
          f["prototype"]["interactableButtonColor"]["call"](this,R),this['Kg']["spriteFrame"]=R?this["autoSpinCircleNormalSpriteFrame"]:this["autoSpinCircleDisableSpriteFrame"];
        }
        ,I["prototype"]["changeButtonPressedColor"]=function(R){
          var v3c=v3F;
          var Z={
          }
          ;
          Z["scale"]=0.9;
          var H={
          }
          ;
          H["scale"]=0x1;
          var G={
          }
          ;
          G["angle"]=-0x14;
          var O={
          }
          ;
          O["easing"]="sineOut";
          var C={
          }
          ;
          C["angle"]=0x0;
          var Y={
          }
          ;
          Y["easing"]="sineOut";
          R?cc["tween"](this["node"])['to'](0.05,Z)["start"]():(cc["tween"](this["node"])['to'](0.05,H)["start"](),cc["tween"](this["autoSpinCircle"])['to'](0.05,G,O)['to'](0.05,C,Y)["start"]());
        }
        ,__decorate([Q(cc["Node"])],I["prototype"],"autoSpinCircle",void 0x0),__decorate([Q(cc["SpriteFrame"])],I["prototype"],"autoSpinCircleNormalSpriteFrame",void 0x0),__decorate([Q(cc["SpriteFrame"])],I["prototype"],"autoSpinCircleDisableSpriteFrame",void 0x0),__decorate([w],I);
      }
      (A["default"]);
      V["default"]=S,cc["_RF"]["pop"]();
    }
    else{
      M['mv']&&V['mv'](),w['mv']=void 0x0;
      var f=Q["symbolSpine"]["setAnimation"](0x0,"win_idle",!0x0);
      S['Sv']=f["delayCallback"](0x3*f["animation"]["duration"])(M);
    }
  }

window.__FD_MODULES["SpinOptionsButton"]=module.exports;
}).call(this);
