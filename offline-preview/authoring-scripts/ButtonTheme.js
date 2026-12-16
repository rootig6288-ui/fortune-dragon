// Restored from the original Cocos module factory: ButtonTheme
(function(){
var l=require;
var V=module;
var X=exports;

  'use strict';
  var Qi=lf;
  if(!cc["_RF"]["push"](V,"2a5d1nUeQZE9KCVbljwPCZP","ButtonTheme")){
    X["__esModule"]=!0x0,X["default"]=void 0x0;
    var A={
    }
    ;
    A["NONE"]=0x0;
    A["COLOR"]=0x1;
    A["SPRITE"]=0x2;
    A["SCALE"]=0x3;
    var M={
    }
    ;
    M["tooltip"]='';
    M["default"]='';
    var w=require("./UIAppearanceHelper"),Q=cc["Enum"](A),S=cc["Class"]({
      'extends':cc["Component"],'ctor':function(){
      }
      ,'editor':!0x1,'properties':{
        'transition':{
          'default':Q["NONE"],'tooltip':'','type':Q,'animatable':!0x1,'notify':function(){
            this['us']();
          }
        }
        ,'domainKey':M,'colorKey':{
          'tooltip':'','default':'','notify':function(){
            this['ls']();
          }
        }
      }
      ,'onLoad':function(){
        var QL=Qi;
        this['ds']=this["node"]["getComponent"](cc["Button"]),this['us'](),this['ls']();
      }
      ,'us':function(){
        var S0=Qi;
        var f=this['ds'];
        f&&(f["transition"]=this["transition"]);
      }
      ,'ls':function(){
        var S1=Qi;
        if("CMFDI"==="CMFDI"){
          var f=this['ds'];
          if(f&&this["transition"]==Q["COLOR"]){
            this["domainKey"],this["colorKey"];
            var I=w["uiAppearanceHelper"]['v'](this["domainKey"]+'.'+this["colorKey"]+(".normal")),R=w["uiAppearanceHelper"]['v'](this["domainKey"]+'.'+this["colorKey"]+(".pressed")),Z=w["uiAppearanceHelper"]['v'](this["domainKey"]+'.'+this["colorKey"]+(".hover")),H=w["uiAppearanceHelper"]['v'](this["domainKey"]+'.'+this["colorKey"]+(".disabled"));
            I&&(f["node"]["opacity"]=I["getA"](),f["normalColor"]=I,f["pressedColor"]=R,f["hoverColor"]=Z,f["disabledColor"]=H);
          }
        }
        else{
          M["uiStateStatus"]=R["End"],w&&Q(),(null==S?void 0x0:f["after"])&&Q["after"]();
        }
      }
    }
    );
    X["default"]=S,V["exports"]=X["default"],cc["_RF"]["pop"]();
  }

window.__FD_MODULES["ButtonTheme"]=module.exports;
}).call(this);
