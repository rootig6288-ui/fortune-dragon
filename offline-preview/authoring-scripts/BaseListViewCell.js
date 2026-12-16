// Restored from the original Cocos module factory: BaseListViewCell
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var MO=lf;
  if(!cc["_RF"]["push"](l,"24d8a0AiVJMa4yCegaay2ry","BaseListViewCell")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=cc["_decorator"],M=A["ccclass"],w=A["property"],Q=function(S){
      var MY=MO;
      function f(){
        var MC=m;
        var I=null!==S&&S["apply"](this,arguments)||this;
        return I["label"]=void 0x0,I["sprite"]=void 0x0,I["selectedBackgroundColor"]=void 0x0,I["normalBackgroundColor"]=void 0x0,I["endPos"]=void 0x0,I;
      }
      return __extends(f,S),f["prototype"]["onLoad"]=function(){
        var Mp=MY;
        this["setupTouchAction"]();
      }
      ,f["prototype"]["setupTouchAction"]=function(){
        var MN=MY;
        this["node"]['on'](cc["Node"]["EventType"]["TOUCH_START"],this['Et'],this),this["node"]['on'](cc["Node"]["EventType"]["TOUCH_MOVE"],this['Lt'],this),this["node"]['on'](cc["Node"]["EventType"]["TOUCH_END"],this['Pt'],this),this["node"]['on'](cc["Node"]["EventType"]["TOUCH_CANCEL"],this['Rt'],this),this["node"]['on'](cc["Node"]["EventType"]["MOUSE_ENTER"],this['Dt'],this),this["node"]['on'](cc["Node"]["EventType"]["MOUSE_LEAVE"],this['Ut'],this);
      }
      ,f["prototype"]["removeTouchAction"]=function(){
        var My=MY;
        this["node"]["off"](cc["Node"]["EventType"]["TOUCH_START"],this['Et'],this),this["node"]["off"](cc["Node"]["EventType"]["TOUCH_MOVE"],this['Lt'],this),this["node"]["off"](cc["Node"]["EventType"]["TOUCH_END"],this['Pt'],this),this["node"]["off"](cc["Node"]["EventType"]["TOUCH_CANCEL"],this['Rt'],this),this["node"]["off"](cc["Node"]["EventType"]["MOUSE_ENTER"],this['Dt'],this),this["node"]["off"](cc["Node"]["EventType"]["MOUSE_LEAVE"],this['Ut'],this);
      }
      ,f["prototype"]['Dt']=function(I){
        var Md=MY;
        this["mouseEnterAction"]&&this["mouseEnterAction"](I);
      }
      ,f["prototype"]['Ut']=function(I){
        var Mt=MY;
        if("AfThQ"==="AfThQ"){
          this["mouseLeaveAction"]&&this["mouseLeaveAction"](I);
        }
        else{
          this['kg']===A["AUTOSPIN"]&&(this['jg']=w["ENABLED"]),this['kg']===M["DISABLED"]&&(this['kg']=V["ENABLED"],this['jg']=w["ENABLED"],this["onEnableButton"]&&this["onEnableButton"]());
        }
      }
      ,f["prototype"]['Et']=function(I){
        var Mx=MY;
        var R=I["touch"],Z=cc['v2'](R["getLocation"]()['x'],R["getLocation"]()['y']);
        this["startPos"]=Z,this["node"]["color"]=this["selectedBackgroundColor"],this["touchStartAction"]&&this["touchStartAction"](I);
      }
      ,f["prototype"]['Lt']=function(I){
        var Mq=MY;
        this["node"]["color"]=this["normalBackgroundColor"],this["touchMoveAction"]&&this["touchMoveAction"](I);
      }
      ,f["prototype"]['Pt']=function(I){
        var MW=MY;
        var R=I["touch"],Z=cc['v2'](R["getLocation"]()['x'],R["getLocation"]()['y']);
        this["endPos"]=Z,this["node"]["color"]=this["normalBackgroundColor"],I["stopPropagationImmediate"](),this["touchEndAction"]&&this["touchEndAction"](I);
      }
      ,f["prototype"]['Rt']=function(I){
        var Mh=MY;
        var R=I["touch"],Z=cc['v2'](R["getLocation"]()['x'],R["getLocation"]()['y']);
        this["endPos"]=Z,this["node"]["color"]=this["normalBackgroundColor"],I["stopPropagationImmediate"](),this["touchCancelAction"]&&this["touchCancelAction"](I);
      }
      ,f["prototype"]["destroy"]=function(){
        var MF=MY;
        this["removeTouchAction"](),S.prototype.destroy.call(this);
      }
      ,__decorate([w(cc["Label"])],f["prototype"],"label",void 0x0),__decorate([w(cc["Sprite"])],f["prototype"],"sprite",void 0x0),__decorate([w(cc["Color"])],f["prototype"],"selectedBackgroundColor",void 0x0),__decorate([w(cc["Color"])],f["prototype"],"normalBackgroundColor",void 0x0),__decorate([M],f);
    }
    (cc["Component"]);
    V["default"]=Q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["BaseListViewCell"]=module.exports;
}).call(this);
