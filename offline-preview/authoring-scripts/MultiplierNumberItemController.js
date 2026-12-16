// Restored from the original Cocos module factory: MultiplierNumberItemController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var hx=lf;
  if(!cc["_RF"]["push"](l,"bd73c8WzcJNJb8PQna0Rzc7","MultiplierNumberItemController")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=cc["_decorator"],M=A["ccclass"],w=A["property"],Q=function(S){
      var hW=hx;
      function f(){
        var hq=m;
        var I=null!==S&&S["apply"](this,arguments)||this;
        return I["numberDisplayNode"]=void 0x0,I["numberSprite"]=void 0x0,I['Qs']=void 0x0,I;
      }
      return __extends(f,S),f["prototype"]["init"]=function(){
        var hh=hW;
        this["numberDisplayNode"]&&(this['Qs']=this["numberDisplayNode"]["getComponent"]("NumberDisplayController"));
      }
      ,f["prototype"]["setupNormalNumber"]=function(I){
        var hF=hW;
        this["numberSprite"]["spriteFrame"]=I;
      }
      ,f["prototype"]["setupFinalNumber"]=function(I){
        var hb=hW;
        if("KZZeY"!=="KZZeY"){
          V!==this['W']&&(this['W']=X,A?this['Of'](void 0x0):this['Af']());
        }
        else{
          this['Qs']&&this['Qs']["displayNumber"](I);
        }
      }
      ,f["prototype"]["unuse"]=function(){
        var hJ=hW;
        if("HhKDO"!=="HhKDO"){
          return null!==l&&V["apply"](this,arguments)||this;
        }
        else{
          this['Qs']&&this['Qs']["clear"](),this["numberSprite"]&&(this["numberSprite"]["spriteFrame"]=void 0x0),this["node"]["stopAllActions"](),this["node"]["scale"]=0x0,this["node"]["opacity"]=0xff;
        }
      }
      ,__decorate([w(cc["Node"])],f["prototype"],"numberDisplayNode",void 0x0),__decorate([w(cc["Sprite"])],f["prototype"],"numberSprite",void 0x0),__decorate([M],f);
    }
    (cc["Component"]);
    V["default"]=Q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["MultiplierNumberItemController"]=module.exports;
}).call(this);
