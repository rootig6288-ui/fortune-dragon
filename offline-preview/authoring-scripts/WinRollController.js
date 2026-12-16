// Restored from the original Cocos module factory: WinRollController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var vK8=lf;
  if(!cc["_RF"]["push"](l,"00616+xbv9I/qAMwXqWbdkY","WinRollController")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./NumberDisplayController"),M=require("./WinRollBaseController"),w=cc["_decorator"],Q=w["ccclass"],S=w["property"],f=function(I){
      var vK9=vK8;
      if("fJulB"==="bZJGS"){
        var Z=this,H=this["settingMenuController"];
        this['Up']||this['kp']?H["isSettingBetReminderBoardShowed"]()||(this['Vb']=this['Pb'],this['zb']=this["betSizeValue"],this['qb']=this["betLevelValue"],this['Yb']=this['Kb'],M["selectedBet"]!==this['Yb']&&(this['Sp']["emit"]("SlotMenu.GetShowChangeBetReminder",void 0x0,function(C){
          var vKv=vK9;
          var Y='';
          C["response"]?(Y=Z["I18n"]['t']("BetOptions.BetChangeProgressRemind"),H["setBetChangeReminderLabel"](Y)):Z['Sp']["emit"]("SlotMenu.GetShowForfeitProgressReminder",void 0x0,function(p){
            var vKK=vKv;
            p["response"]&&(Y=C["I18n"]['t']("BetOptions.BetChangeForfeitProgressRemind"),H["setBetChangeReminderLabel"](Y));
          }
          ),H["showBetReminderBoard"](Z["formatCurrency"](H(Z['Vb'])));
        }
        ),this['Qb']&&this['Qb']())):this['tm'](f(M["selectedBetAmount"]));
      }
      else{
        function Z(){
          var vKD=vK9;
          if("EivGw"==="IVfQR"){
            if(this['xl']&&this['xl']["length"]>0x1)return this['xl'][this['xl']["length"]-0x2];
          }
          else{
            return null!==I&&I["apply"](this,arguments)||this;
          }
        }
        var R={
        }
        ;
        R["type"]=A["default"];
        R["override"]=!0x0;
        return __extends(Z,I),__decorate([S(R)],Z["prototype"],"displayController",void 0x0),__decorate([Q],Z);
      }
    }
    (M["default"]);
    V["default"]=f,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["WinRollController"]=module.exports;
}).call(this);
