// Restored from the original Cocos module factory: BetModifierButton
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var wG=lf;
  if(!cc["_RF"]["push"](l,"076aehdcx9HQI7+9hg7FlGu","BetModifierButton")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./GenericSettingButton"),M=require("./Utils"),w=cc["_decorator"],Q=w["ccclass"],S=w["property"],f=function(I){
      var wC=wG;
      function R(){
        var wO=m;
        var Z=null!==I&&I["apply"](this,arguments)||this;
        return Z["buttonNode"]=void 0x0,Z["isIncreaseBet"]=!0x1,Z;
      }
      return __extends(R,I),R["prototype"]["setShowSettingToastCallback"]=function(Z){
        this['ti']=Z;
      }
      ,Object["defineProperty"](R["prototype"],"showSettingToast",{
        'get':function(){
          var wY=wC;
          if(!this['ti'])throw Error("BetModifierButton :: showSettingToast is undefined. Please set it using setShowSettingToastCallback");
          return this['ti'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),R["prototype"]["setHideSettingToastCallback"]=function(Z){
        this['ii']=Z;
      }
      ,Object["defineProperty"](R["prototype"],"hideSettingToast",{
        'get':function(){
          var wp=wC;
          if(!this['ii'])throw Error("BetModifierButton :: hideSettingToast is undefined. Please set it using setHideSettingToastCallback");
          return this['ii'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),R["prototype"]["increaseBet"]=function(Z,H,G){
        var wN=wC;
        if("dhGDc"!=="dhGDc"){
          var Y=this['Gg'],p=Y["spinButtonClickCallback"],N=Y["reelClickCallback"];
          l["callback"]=V?p:N;
        }
        else{
          var O=Z;
          if(void 0x0===H){
            if("XkUtN"!=="KPZoL"){
              for(var C=0x0;
              C<O["length"];
              C++)if(parseFloat(Z[C])>parseFloat(G)){
                if("sHuCg"==="sHuCg"){
                  H=C-0x1,G=Z[C-0x1];
                  break;
                }
                else{
                  var Y=V["get"]("bvframework")["XHRHelper"];
                  for(var p in Y)X["exports"][p]=Y[p];
                  A["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
                }
              }
            }
            else{
              var Y=V["get"]("bvframework")["ResourceQualifierHelper"];
              for(var p in Y)X["exports"][p]=Y[p];
              A["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
            }
          }
          else if(H>=O["length"]-0x1)return this["showSettingToast"](shell["I18n"]['t']("SettingMenu.BiggestBet"),0x2),{
            'selectedBet':H,'selectedBetAmount':G}
          ;
          if(void 0x0===H)throw Error("BetModifierButton :: increaseBet : selectedBet is undefined and cannot be located from selectedBetAmount ");
          return G=Z[++H],H>=O["length"]-0x1?this["showSettingToast"](shell["I18n"]['t']("SettingMenu.BiggestBet"),0x2):this["hideSettingToast"](),{
            'selectedBet':H,'selectedBetAmount':G}
          ;
        }
      }
      ,R["prototype"]["decreaseBet"]=function(Z,H,G){
        var wy=wC;
        if(void 0x0===H){
          for(var O=Z["length"]-0x1;
          O>=0x0;
          O--)if(parseFloat(Z[O])<parseFloat(G)){
            H=O+0x1,G=Z[O+0x1];
            break;
          }
        }
        else if(H<=0x0)return this["showSettingToast"](shell["I18n"]['t']("SettingMenu.SmallestBet"),0x2),{
          'selectedBet':H,'selectedBetAmount':G}
        ;
        if(void 0x0===H)throw Error("BetModifierButton :: decreaseBet : selectedBet is undefined and cannot be located from selectedBetAmount ");
        return G=Z[--H],H<=0x0?this["showSettingToast"](shell["I18n"]['t']("SettingMenu.SmallestBet"),0x2):this["hideSettingToast"](),{
          'selectedBet':H,'selectedBetAmount':G}
        ;
      }
      ,R["prototype"]["updateBetModifierColor"]=function(Z,H){
        var wd=wC;
        this["isIncreaseBet"]?this["isReachLimit"]=!!(H&&Z>=H):this["isReachLimit"]=Z<=0x0,this["interactableButtonColor"](this["isInteractable"]);
      }
      ,R["prototype"]["changeButtonPressedColor"]=function(Z){
        var wt=wC;
        if("TExap"==="Atrac"){
          var O=new cc["Node"]("multiplier_item")["addComponent"](this["multiplierItemConstructor"]);
          return O["init"](),O;
        }
        else{
          var H=this["buttonNode"];
          var G={
          }
          ;
          G["scale"]=Z?0.9:0x1;
          cc["Tween"]["stopAllByTarget"](H),cc["tween"](H)['to'](0.1,G)["start"]();
        }
      }
      ,R["prototype"]["interactableButtonColor"]=function(Z){
        var wx=wC;
        this["isReachLimit"]?this['si']["spriteFrame"]=this["disableSpriteFrame"]:this['si']["spriteFrame"]=Z?this["normalSpriteFrame"]:this["disableSpriteFrame"];
      }
      ,R["prototype"]["maxBet"]=function(Z){
        var wq=wC;
        if("yELLJ"!=="yELLJ"){
          this["winLabelOutlineColor"]=O;
        }
        else{
          var H=Z["length"]-0x1,G=Z[H];
          var O={
          }
          ;
          O["selectedBet"]=H;
          O["selectedBetAmount"]=G;
          return this["showSettingToast"](shell["I18n"]['t']("SettingMenu.BiggestBet"),0x2),O;
        }
      }
      ,R["prototype"]["buttonActivate"]=function(Z){
        var wW=wC;
        if("pHOFV"==="RUdqA"){
          V['gp']=void 0x0;
          for(var H=0x0;
          H<X["length"];
          H++)A[H]();
        }
        else{
          Z?(this["node"]["active"]=!0x0,this["node"]["parent"]&&(this["node"]["parent"]["active"]=!0x0),M["deferCallback"](this)(this["enableTouchInteraction"])):(this["disableTouchInteraction"](),this["node"]["active"]=!0x1,this["node"]["parent"]&&(this["node"]["parent"]["active"]=!0x1));
        }
      }
      ,__decorate([S(cc["Node"])],R["prototype"],"buttonNode",void 0x0),__decorate([S(cc["Boolean"])],R["prototype"],"isIncreaseBet",void 0x0),__decorate([Q],R);
    }
    (A["default"]);
    V["default"]=f,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["BetModifierButton"]=module.exports;
}).call(this);
