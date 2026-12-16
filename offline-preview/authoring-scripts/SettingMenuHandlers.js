// Restored from the original Cocos module factory: SettingMenuHandlers
(function(){
var V=require;
var X=module;
var A=exports;

  'use strict';
  var gM=lf;
  if(!cc["_RF"]["push"](X,"e4a87/dIGtMT5oq5NQEGbT5","SettingMenuHandlers")){
    if("LpIoq"!=="LpIoq"){
      return this['gd'];
    }
    else{
      var M={
      }
      ;
      M["value"]=!0x0;
      Object["defineProperty"](A,"__esModule",M),A["handleSettingMenuMusicChange"]=A["additionalBetCalculation"]=A["updateDataSourceBetValue"]=A["getBetChangeCallback"]=A["updateBetChangesCallback"]=A["initializeSettingMenu"]=A["setSettingMenuButtonsInteractable"]=A["setupSettingMenu"]=void 0x0;
      var w={
      }
      ;
      w["settingMenuLibPath"]="lib/setting_menu/";
      var Q=require("./LaunchConfig"),S=require("./AnalyticsHelper"),I=require("./Utils"),R=w;
      A["setupSettingMenu"]=function(p){
        var gs=gM;
        var N=Object["assign"]({
        }
        ,R,p["settingMenuDependenciesPath"]),y=p["settingMenuHelper"],d=p["dataSource"],x=p["callback"];
        y["path"]=N["settingMenuLibPath"],y["showChangeBetReminder"]=p["isProgressiveGame"],y["showForfeitProgressReminder"]=p["showForfeitProgressReminder"],y["manualUpdateBetFactorCallBack"]=G(d,y,p["betChangeCallback"]),y["betModifierUpdateCallback"]=H(d,y,p["betChangeCallback"]),y["reevaluateBetCallback"]=O(d,p["reevaluateBetCallback"]),y["additionalBetCalculationCallback"]=p["additionalBetCalculation"]?p["additionalBetCalculation"]:C,y["changeSoundVolume"]=Y(p["toggleEffectMuted"],p["toggleMusicMuted"]);
        var q='1'!==Q["cs_Launch"]["noAudio"];
        y["audioConfigure"]=q,x&&x();
      }
      ,A["setSettingMenuButtonsInteractable"]=Z,A["initializeSettingMenu"]=function(p){
        var gw=gM;
        if("IZaQa"==="IZaQa"){
          var N=p["settingMenuHelper"],y=p["dataSource"],d=p["callback"];
          N["setSettingMenuController"](p["settingController"]),N["addSettingInfoFooter"](p["settingWalletPanelController"]),N["setupSettingMenuButtons"]();
          var x=y["playerModel"]["balance"];
          N["setBalance"](x),N["updateBetValues"](),Z(N,y,!0x1),d&&d();
        }
        else{
          C&&V();
        }
      }
      ,A["updateBetChangesCallback"]=H,A["getBetChangeCallback"]=G,A["updateDataSourceBetValue"]=O,A["additionalBetCalculation"]=C,A["handleSettingMenuMusicChange"]=Y,cc["_RF"]["pop"]();
    }
  }
  function Z(p,N,y,d,x){
    var gQ=gM;
    if(void 0x0===d&&(d=!0x0),void 0x0===x&&(x=!0x1),p["setAllButtonsInteractable"](y,d),y){
      var q='0'!==N["transactionModel"]["transactionId"];
      p["setVerifyInteractable"](q,x);
    }
    else p["setVerifyInteractable"](!0x1,x);
  }
  function H(p,N,y){
    return function(d,x){
      var gS=m;
      var q=p["systemModel"]["maxLineNumber"];
      N["betSizeValue"]=d,N["betLevelValue"]=x,O(p)(d,x),S["sendEvent"](shell['ga']["CATEGORY_GAME"],shell['ga']["EVENT_SLOT_CHANGE_BET"],{
        'amount':d*x*q}
      ),y&&y();
    }
    ;
  }
  function G(p,N,y){
    var gf=gM;
    if("bTtTS"==="bTtTS"){
      return function(d,x){
        var gn=gf;
        H(p,N)(d,x),N["updateBetValues"](),y&&y();
      }
      ;
    }
    else{
      this['Ly']["getButtonComponentList"]()["forEach"](function(d){
        var gI=gf;
        d["interactable"]=!0x1;
      }
      ),this["node"]["active"]=!0x1;
    }
  }
  function O(p,N){
    return function(y,d){
      var gR=m;
      p["transactionModel"]["betSizeValue"]=y,p["transactionModel"]["betLevelValue"]=d,N&&N();
    }
    ;
  }
  function C(p,N,y){
    var gZ=gM;
    return I["toDecimalWithExp"](p*N*y,0x2);
  }
  function Y(p,N){
    var gH=gM;
    if("Fnslw"!=="Fnslw"){
      var y=this["numbers"]["length"]-0x1;
      this["setLight"](y),this["content"]['x']=-this['mm']-0xb7*y;
    }
    else{
      return function(y){
        p(!y),N(!y);
      }
      ;
    }
  }

window.__FD_MODULES["SettingMenuHandlers"]=module.exports;
}).call(this);
