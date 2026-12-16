// Restored from the original Cocos module factory: FreeSpinUIHelper
(function(){
var K=require;
var V=module;
var X=exports;

  'use strict';
  var nb=lf;
  if(!cc["_RF"]["push"](V,"cdfbb1m4cVCeLS00es6djLg","FreeSpinUIHelper")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A);
    var M=require("./GDataSource"),w=require("./GSlotTransactionModel"),Q=require("./SkipHandler"),S=require("./BaseUIHelper"),I=require("./MainSceneHolderHandler"),R=require("./SettingMenuHelper"),Z=require("./GeneralAudio"),H=require("./AudioManager"),G=require("./SettingMenuHandlers"),O=function(C){
      var nc=nb;
      function Y(p,N,y,d){
        var nJ=m;
        var x=C["call"](this,p,N,y,d)||this;
        return x["name"]="Free Spin UI Helper",x;
      }
      return __extends(Y,C),Y["prototype"]["extraPreSpinningCleanup"]=function(){
        var ne=nc;
        this["dataSource"]["transactionModel"]["stateTransitionTo"]===w["SpinType"]["FREESPIN"]&&this["updateFreeSpinCount"](),C["prototype"]["extraPreSpinningCleanup"]["call"](this),H["playSfx"](Z["GENERAL_AUDIO"]["fsSpin"]);
      }
      ,Y["prototype"]["renderFeatureAfterResult"]=function(p){
        var nE=nc;
        if("NAcXt"==="NAcXt"){
          p&&p();
        }
        else{
          var N=this["dataSource"]["transactionModel"]["stateTransitionTo"]===V["SpinType"]["NORMAL"]?"setup":"idle";
          X["transitionCompleteCallback"](N)(A);
        }
      }
      ,Y["prototype"]["renderFeatureBeforePrize"]=function(p){
        p&&p();
      }
      ,Y["prototype"]["renderFeatureAfterPrize"]=function(p){
        p&&p();
      }
      ,Y["prototype"]["showTotalWin"]=function(p){
        var nU=nc;
        var N=this["generalControllers"]["clickEffectController"],y=this["generalControllers"]["totalWinController"],d=this["dataSource"]["transactionModel"]["freeSpin"];
        d&&d["accumulatedWin"]&&d["totalStep"]?(Q["default"]["init"](y["node"],N),y["show"](d["accumulatedWin"],d["totalStep"],function(){
          p&&p();
        }
        )):p&&p();
      }
      ,Y["prototype"]["hideTotalWin"]=function(N){
        var nz=nc;
        var y=this["dataSource"]["transactionModel"]["freeSpin"],x=function(){
          var nB=nz;
          if("EzKqe"==="tuuJD"){
            X&&A["removeFromParent"](!0x1),W&&M();
          }
          else{
            N&&N();
          }
        }
        ;
        if(y&&y["accumulatedWin"]&&y["totalStep"]){
          var q=this["generalControllers"],W=q["backgroundController"],F=q["slotBackgroundController"],J=q["footerController"],E=q["multiplierController"],U=q["discoBallController"],z=q["spinButtonController"],B=q["totalWinController"],j=q["freeSpinRemainingController"],k=q["dragonAvatarController"],g=q["infoboardController"];
          k["instantSetMainGameAvatar"](),I["mainSceneHolderHandler"]["clearEffect"](),I["mainSceneHolderHandler"]["setHolderPosition"](!0x1),E["setMaskWidth"](!0x1),E["resetUpdateMaskCount"](),W["clearScaleEffect"](),W["setBackgroundUI"](!0x1),U["reset"](),U["resetDiscoBallMove"](),F["setBackgroundUI"](!0x1),J["setBackgroundUI"](!0x1),R["settingMenuHelper"]["setHidden"](!0x1),G["setSettingMenuButtonsInteractable"](R["settingMenuHelper"],M["gameDataSource"],!0x1),z["show"](),z["setSpinButtonVisible"](),z["disableButton"](),g["resetInfoboard"](!0x1),j["hide"](),B["hide"](x);
        }
        else x();
      }
      ,Y["prototype"]["updateFreeSpinCount"]=function(){
        var nj=nc;
        var p=this["dataSource"]["transactionModel"]["freeSpin"],N=this["generalControllers"]["freeSpinRemainingController"];
        p&&void 0x0!==p["step"]&&p["step"]>=0x1&&N["decrementFreeSpinAmount"](p["step"]-0x1);
      }
      ,Y;
    }
    (S["default"]);
    X["default"]=O,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["FreeSpinUIHelper"]=module.exports;
}).call(this);
