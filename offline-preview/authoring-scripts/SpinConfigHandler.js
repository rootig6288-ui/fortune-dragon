// Restored from the original Cocos module factory: SpinConfigHandler
(function(){
var l=require;
var V=module;
var X=exports;

  'use strict';
  var v3x=lf;
  if(!cc["_RF"]["push"](V,"636ecG9L2tOfadXZr7kHqve","SpinConfigHandler")){
    if("hzqxq"==="lsiXQ"){
      if(this["buttonTheme"]){
        var w=Z["uiAppearanceHelper"]['v'](this["buttonTheme"]["domainKey"]+'.'+this["buttonTheme"]["colorKey"]+(".normal")),Q=H["uiAppearanceHelper"]['v'](this["buttonTheme"]["domainKey"]+'.'+this["buttonTheme"]["colorKey"]+(".disabled")),S=G?w:Q;
        this["turboSpinEffectAnim"]["node"]["opacity"]=S['a'],O["setNodeColorWithOpacity"](this["iconSprite"],S),C["setNodeColorWithOpacity"](this["spriteEffect"]["node"],S),Y["setNodeColorWithOpacity"](this["spriteLightEffectNode"],S),p["setNodeColorWithOpacity"](this["spriteLightShadowEffectNode"],S),N["setNodeColorWithOpacity"](this["sprite"]["node"],S);
      }
    }
    else{
      var A={
      }
      ;
      A["value"]=!0x0;
      Object["defineProperty"](X,"__esModule",A),X["initSpinConfig"]=X["featureConfig"]=void 0x0;
      var o={
      }
      ;
      o["minimumSpinningTime"]=0x0;
      o["regularSpinningTime"]=0x1;
      o["minimumTurboSpinningTime"]=0x0;
      o["regularTurboSpinningTime"]=0x1;
      o["fastStopFeature"]=!0x1;
      o["turboSpinFeature"]=!0x1;
      var M=o;
      X["featureConfig"]=M,X["initSpinConfig"]=function(w){
        var v3q=v3x;
        var Q=w["jurisdictionModel"],S=w["minimumSpinningTime"],I=w["regularSpinningTime"],R=w["minimumTurboSpinningTime"],Z=w["regularTurboSpinningTime"],H=M,G=Q["singlePlayMinDuration"],O=S,C=I,Y=void 0x0!==R?R:S,p=void 0x0!==Z?Z:I;
        G>0x0&&(O=w["minimumSpinningTimeOffset"]||0x0,C=w["regularSpinningTimeOffset"]||0x0,Y=w["minimumTurboSpinningTimeOffset"]||0x0,p=w["regularTurboSpinningTimeOffset"]||0x0),H["minimumSpinningTime"]=G+O,H["regularSpinningTime"]=G+C,H["minimumTurboSpinningTime"]=G+Y,H["regularTurboSpinningTime"]=G+p,H["turboSpinFeature"]=Q["turboSpinEnable"],H["fastStopFeature"]=Q["turboSpinEnable"],X["featureConfig"]=Object["freeze"](H);
      }
      ,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["SpinConfigHandler"]=module.exports;
}).call(this);
