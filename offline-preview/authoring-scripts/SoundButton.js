// Restored from the original Cocos module factory: SoundButton
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v2b=lf;
  if(!cc["_RF"]["push"](l,"47f2aqFJBBCiYjiG/SqB5jv","SoundButton")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./GenericSettingButton"),M=cc["_decorator"],w=M["ccclass"],Q=M["property"],S=function(f){
      var v2c=v2b;
      function I(){
        var v2J=m;
        var R=null!==f&&f["apply"](this,arguments)||this;
        return R["sprite"]=void 0x0,R["soundOn"]=void 0x0,R["soundOff"]=void 0x0,R;
      }
      return __extends(I,f),I["prototype"]["updateSprite"]=function(R){
        var v2e=v2c;
        this["sprite"]["spriteFrame"]=R?this["soundOn"]:this["soundOff"];
      }
      ,I["prototype"]["changeButtonPressedColor"]=function(R){
        var v2E=v2c;
        if("Oxlpj"!=="Oxlpj"){
          var O=G['GM'][X];
          O["playWildIdle"](),O["tintWildItem"](!0x1),O["isAtBackground"]||(O["setIsAtBackground"]=!0x0,O["node"]["removeFromParent"](!0x1),A["wildBackgroundMask"]["node"]["addChild"](O["node"]));
        }
        else{
          var Z={
          }
          ;
          Z["scale"]=0.9;
          var H={
          }
          ;
          H["scale"]=1.1;
          var G={
          }
          ;
          G["scale"]=0x1;
          R?cc["tween"](this["node"])['to'](0.05,Z)["start"]():cc["tween"](this["node"])['to'](0.05,H)['to'](0.1,G)["start"]();
        }
      }
      ,I["prototype"]["changeButtonColor"]=function(){
      }
      ,__decorate([Q(cc["Sprite"])],I["prototype"],"sprite",void 0x0),__decorate([Q(cc["SpriteFrame"])],I["prototype"],"soundOn",void 0x0),__decorate([Q(cc["SpriteFrame"])],I["prototype"],"soundOff",void 0x0),__decorate([w],I);
    }
    (A["default"]);
    V["default"]=S,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SoundButton"]=module.exports;
}).call(this);
