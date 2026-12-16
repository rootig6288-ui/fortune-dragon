// Restored from the original Cocos module factory: GenericSettingButton
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var C6=lf;
  if(!cc["_RF"]["push"](l,"aeaa7CV0CtEMo2Sab7CGMw1","GenericSettingButton")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./ButtonTheme"),M=require("./UIAppearanceHelper"),w=require("./Utils"),Q=cc["_decorator"],S=Q["ccclass"],f=Q["property"],I=function(R){
      var C8=C6;
      function Z(){
        var C7=m;
        var H=null!==R&&R["apply"](this,arguments)||this;
        return H["iconSprite"]=void 0x0,H["collider"]=void 0x0,H["buttonTheme"]=void 0x0,H["circleCollider"]=void 0x0,H["normalSpriteFrame"]=void 0x0,H["disableSpriteFrame"]=void 0x0,H['In']=!0x0,H['Wn']=cc['v2'](),H['Fn']=cc['v2'](),H['Vn']=!0x1,H['zn']=!0x1,H['qn']=!0x1,H["willHideOnceClick"]=!0x0,H['si']=void 0x0,H;
      }
      return __extends(Z,R),Z["prototype"]["onLoad"]=function(){
        var C9=C8;
        var H;
        if(this["enableTouchInteraction"](),null===(H=this["circleCollider"])||void 0x0===H||(H["opacity"]=0x0),this['si']=this["iconSprite"]["getComponent"](cc["Sprite"]),this["buttonTheme"]){
          var G=M["uiAppearanceHelper"]['v'](this["buttonTheme"]["domainKey"]+'.'+this["buttonTheme"]["colorKey"]+(".normal"));
          w["setNodeColorWithOpacity"](this["iconSprite"],G);
        }
      }
      ,Z["prototype"]["setIconSprite"]=function(H){
        var Cv=C8;
        this["iconSprite"]["getComponent"](cc["Sprite"])["spriteFrame"]=H;
      }
      ,Z["prototype"]["destroy"]=function(){
        var CK=C8;
        return this["disableTouchInteraction"](),R.prototype.destroy.call(this);
      }
      ,Z["prototype"]["onClick"]=function(){
      }
      ,Z["prototype"]["buttonActivate"]=function(H){
        var CD=C8;
        H?(this["node"]["active"]=!0x0,w["deferCallback"](this)(this["enableTouchInteraction"])):(this["disableTouchInteraction"](),this["node"]["active"]=!0x1);
      }
      ,Object["defineProperty"](Z["prototype"],"isInteractable",{
        'get':function(){
          return this['In'];
        }
        ,'set':function(H){
          var Cm=C8;
          if("IoxGO"==="NVWsL"){
            var G=this;
            this['kn']=l["delayCallback"](0.5)(function(){
              var Cl=Cm;
              G['kn']=G["emptyFunc"],G["startSymbolShake"]();
            }
            );
          }
          else{
            this['In']=H,this["interactableButtonColor"](H),H?this["enableTouchInteraction"]():(this["disableTouchInteraction"](),this['qn']=!0x1);
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Z["prototype"]['Kn']=function(H){
        var CV=C8;
        if(this['In']){
          this['qn']=!0x0,this['Fn']=this['Wn']=H["touch"]["getLocation"]();
          var G=this['Yn'](H);
          this['Vn']=!G,this['Jn'](G);
        }
        else H["stopPropagation"]();
      }
      ,Z["prototype"]['ki']=function(H){
        var CX=C8;
        var G,O;
        this['qn']&&(this['In']?(this['Fn']=H["touch"]["getLocation"](),this["circleCollider"]&&(this['Vn']||(this['Fn']=H["touch"]["getLocation"](),G=cc['v2'](0x0,this['Wn']['y']),O=cc['v2'](0x0,this['Fn']['y']),G["sub"](O)["mag"]()>0x3c&&(this['Jn'](!0x1),this['Vn']=!0x0),H["stopPropagation"]()))):H["stopPropagation"]());
      }
      ,Z["prototype"]['Qn']=function(H){
        var CA=C8;
        if("mOLKt"==="HSbWE"){
          var G=Z["containerNode"],O=H["containerSize"]?G["containerSize"]:G["getContentSize"](),C=O["width"],Y=O["height"];
          G["width"]=C,G["height"]=Y;
          for(var p=O["numberOfColumn"],N=C["numberOfRow"],y=Y["numberOfButton"]?E["numberOfButton"]:p*N,d=C/p,x=Y/N,q=0x0;
          q<y;
          q++){
            var W=this['Yy']["get"](),F=void 0x0,b=void 0x0;
            if(W)F=W["getComponent"](J["default"]),b=W["getComponent"](cc["Button"]);
            else{
              W=new cc["Node"]("payout_button");
              var J=new cc["Node"]("background");
              W["addChild"](J),b=W["addComponent"](cc["Button"]),F=W["addComponent"](g["default"]),b["target"]=J,W["height"]=T["buttonHeight"]?x["buttonHeight"]:x,W["width"]=N["buttonWidth"]?d["buttonWidth"]:d,b["transition"]=cc["Button"]["Transition"]["COLOR"],b["pressedColor"]=cc["Color"]["GRAY"];
              var E=J["addComponent"](cc["Sprite"]);
              E["sizeMode"]=cc["Sprite"]["SizeMode"]["CUSTOM"],P["buttonBase"]&&(E["spriteFrame"]=G["buttonBase"]["spriteFrame"]),J["height"]=x,J["width"]=d;
            }
            W["parent"]=G;
            var U=k["buttonPosition"];
            U?W["setPosition"](U[q]):this['Jy'](G,W,q,C,Y,p,N),this['ds']["push"](W),this['qy']["push"](F),this['Ky']["push"](b);
          }
        }
        else{
          this['qn']&&(this['In']?this['Vn']||(H["stopPropagation"](),this['Jn'](!0x1),this["onClick"](),this["willHideOnceClick"]&&this['Zn']()):H["stopPropagation"]());
        }
      }
      ,Z["prototype"]['Xn']=function(H){
        var Co=C8;
        this['qn']&&(this['In']?this['Vn']||(H["stopPropagation"](),this['Jn'](!0x1)):H["stopPropagation"]());
      }
      ,Z["prototype"]["changeButtonColor"]=function(H){
        var CM=C8;
        this["changeButtonPressedColor"](H);
      }
      ,Z["prototype"]['Jn']=function(H){
        var Cs=C8;
        this['Vn']||this["changeButtonPressedColor"](H);
      }
      ,Z["prototype"]["changeButtonPressedColor"]=function(H){
        var Cw=C8;
        if(this["buttonTheme"]){
          var G=M["uiAppearanceHelper"]['v'](this["buttonTheme"]["domainKey"]+'.'+this["buttonTheme"]["colorKey"]+(".normal")),O=M["uiAppearanceHelper"]['v'](this["buttonTheme"]["domainKey"]+'.'+this["buttonTheme"]["colorKey"]+(".pressed"));
          w["setNodeColorWithOpacity"](this["iconSprite"],H?O:G);
        }
      }
      ,Z["prototype"]["interactableButtonColor"]=function(H){
        var CQ=C8;
        this['si']["spriteFrame"]=H?this["normalSpriteFrame"]:this["disableSpriteFrame"];
      }
      ,Z["prototype"]['Yn']=function(H){
        var CS=C8;
        var G=this["circleCollider"];
        if(!G)return!0x0;
        var O=H["touch"]?H["touch"]["getLocation"]():H["getLocation"](),C=G["convertToNodeSpaceAR"](O),Y=G["width"]/0x2;
        return C['x']*C['x']+C['y']*C['y']<=Y*Y;
      }
      ,Z["prototype"]['$n']=function(H){
        var Cf=C8;
        this["circleCollider"]&&(this['Yn'](H)?this["circleCollider"]["opacity"]=0xff:this["circleCollider"]["opacity"]=0x0);
      }
      ,Z["prototype"]['Zn']=function(){
        var Cn=C8;
        var H;
        this["circleCollider"]&&(this['Vn']=!0x1,null===(H=this["circleCollider"])||void 0x0===H||(H["opacity"]=0x0));
      }
      ,Z["prototype"]["enableTouchInteraction"]=function(){
        var CI=C8;
        if("JSbqd"==="pryHH"){
          this['Nf']&&this['Nf'](l,this['P']===V["RESPIN"]);
        }
        else{
          if(!this['zn']){
            this['zn']=!0x0;
            var H=this["collider"];
            H['on'](cc["Node"]["EventType"]["TOUCH_START"],this['Kn'],this),H['on'](cc["Node"]["EventType"]["TOUCH_MOVE"],this['ki'],this),H['on'](cc["Node"]["EventType"]["TOUCH_END"],this['Qn'],this),H['on'](cc["Node"]["EventType"]["TOUCH_CANCEL"],this['Xn'],this),H['on'](cc["Node"]["EventType"]["MOUSE_ENTER"],this['$n'],this),H['on'](cc["Node"]["EventType"]["MOUSE_MOVE"],this['$n'],this),H['on'](cc["Node"]["EventType"]["MOUSE_LEAVE"],this['Zn'],this);
          }
        }
      }
      ,Z["prototype"]["disableTouchInteraction"]=function(){
        var CR=C8;
        if(this['zn']){
          this['zn']=!0x1;
          var H=this["collider"];
          H["off"](cc["Node"]["EventType"]["TOUCH_START"],this['Kn'],this),H["off"](cc["Node"]["EventType"]["TOUCH_MOVE"],this['ki'],this),H["off"](cc["Node"]["EventType"]["TOUCH_END"],this['Qn'],this),H["off"](cc["Node"]["EventType"]["TOUCH_CANCEL"],this['Xn'],this),H["off"](cc["Node"]["EventType"]["MOUSE_ENTER"],this['$n'],this),H["off"](cc["Node"]["EventType"]["MOUSE_MOVE"],this['$n'],this),H["off"](cc["Node"]["EventType"]["MOUSE_LEAVE"],this['Zn'],this),this["circleCollider"]["opacity"]=0x0;
        }
      }
      ,__decorate([f(cc["Node"])],Z["prototype"],"iconSprite",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"collider",void 0x0),__decorate([f(A)],Z["prototype"],"buttonTheme",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"circleCollider",void 0x0),__decorate([f(cc["SpriteFrame"])],Z["prototype"],"normalSpriteFrame",void 0x0),__decorate([f(cc["SpriteFrame"])],Z["prototype"],"disableSpriteFrame",void 0x0),__decorate([S],Z);
    }
    (cc["Component"]);
    V["default"]=I,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GenericSettingButton"]=module.exports;
}).call(this);
