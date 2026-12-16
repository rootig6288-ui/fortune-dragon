// Restored from the original Cocos module factory: PrizeState
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var Uf=lf;
  if(!cc["_RF"]["push"](l,"b8e16tOyU5GT4m5ZQseMAOn","PrizeState")){
    if("yUolk"!=="yUolk"){
      var R=A["call"](this,w(M({
      }
      ,R),w))||this;
      return R["accumulatedTime"]=0x0,R["previousY"]=0x0,R["bindedRunUpdate"]=void 0x0,R["bindedEndUpdate"]=void 0x0,R["bindedRunUpdate"]=R["runUpdate"]["bind"](R),R["bindedEndUpdate"]=R["endUpdate"]["bind"](R),R;
    }
    else{
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=require("./AutoSpinHandler"),M=require("./SlotAnalyticsEnum"),w=require("./UIState"),Q=require("./SlotGameTools"),S=require("./SettingMenuHelper"),f=require("./Utils"),I=(require("./TweaksData"),function(R){
        var UI=Uf;
        function Z(H,G,O){
          var Un=m;
          var C=R["call"](this,H,G,O)||this;
          return C["name"]="Prize State",C;
        }
        return __extends(Z,R),Z["prototype"]["setSlotController"]=function(H){
          var UR=UI;
          this["slotController"]=H;
        }
        ,Z["prototype"]["setSpinButtonController"]=function(H){
          var UZ=UI;
          this["spinButtonController"]=H;
        }
        ,Z["prototype"]["run"]=function(){
          var UH=UI;
          R["prototype"]["run"]["call"](this),this["spinButtonController"]["isAutoSpin"]()&&this["enableSpinAction"](),this["renderPrize"]();
        }
        ,Z["prototype"]["exit"]=function(){
          var UG=UI;
          this["disableSpinAction"](),R["prototype"]["exit"]["call"](this);
        }
        ,Z["prototype"]["destroy"]=function(){
          var UO=UI;
          if("NNdJv"!=="xgRzp"){
            R.prototype.destroy.call(this),this["spinButtonController"]=void 0x0,this["slotController"]=void 0x0;
          }
          else{
            this["preSetMustEmptySlot"](l);
            var H=this['kc'],G=this['Yc'](V);
            H["setReelData"](G);
          }
        }
        ,Z["prototype"]["onReady"]=function(){
        }
        ,Z["prototype"]["onRun"]=function(){
        }
        ,Z["prototype"]["onForceExit"]=function(H){
          var UC=UI;
          if("YttbF"!=="YttbF"){
            this['uh']=l,this["getMaterial"](0x0)["setProperty"]("visibility",V);
          }
          else{
            H();
          }
        }
        ,Z["prototype"]["onExit"]=function(H){
          H();
        }
        ,Z["prototype"]["onDestroy"]=function(H){
          var UY=UI;
          if("fVGqt"==="fVGqt"){
            H();
          }
          else{
            (V=new cc["Node"]("container"))["width"]=this["nodeNumberWidth"],this["numberContainer"]["addChild"](X);
            var G=new cc["Node"]("numberSprite");
            G["addComponent"](cc["Sprite"]),A["addChild"](G);
          }
        }
        ,Z["prototype"]["runBigPrizeState"]=function(H,G){
          G&&G();
        }
        ,Z["prototype"]["runMediumPrizeState"]=function(H,G){
          G&&G();
        }
        ,Z["prototype"]["runNoWinPrizeState"]=function(H){
          var Up=UI;
          if("DDTJZ"!=="QJOkG"){
            var G=this["dataSource"]["playerModel"]["balance"];
            S["settingMenuHelper"]["setBalance"](G),H&&H();
          }
          else{
            this["uiStateMachine"]=void 0x0,this["dataSource"]=void 0x0,this["generalControllers"]=void 0x0,this["currentSubState"]=void 0x0,this["normalUiHelper"]["destroy"](),this["normalUiHelper"]=this["respinUiHelper"]=void 0x0,K();
          }
        }
        ,Z["prototype"]["renderPrize"]=function(){
          var UN=UI;
          f["spawnCallback"](this["renderLines"]["bind"](this),this["playPrize"]["bind"](this))(this["exit"]["bind"](this));
        }
        ,Z["prototype"]["renderLines"]=function(H){
          var Uy=UI;
          this["dataSource"]["transactionModel"]["winLines"]?this["playAllLines"](H):H&&H();
        }
        ,Z["prototype"]["playAllLines"]=function(H){
          var Ud=UI;
          if("VYcLE"!=="VoDpW"){
            H();
          }
          else{
            this['gM']=K;
          }
        }
        ,Z["prototype"]["playPrize"]=function(H){
          var Ut=UI;
          if("dZUii"==="dZUii"){
            var G=this,O=this["getWinThresholds"](),C=this["dataSource"]["transactionModel"]["totalWinAmount"];
            Q["isBigWinThreshold"](C,O)?f["sequenceCallback"](Q["emitSocialBigWinStart"],function(Y){
              var Ux=Ut;
              G["runBigPrizeState"](C,Y);
            }
            ,Q["emitSocialBigWinEnd"])(H):Q["isMediumWinThreshold"](C,O)?this["runMediumPrizeState"](C,H):C>0x0?this["runSmallPrizeState"](C,H):this["runNoWinPrizeState"](H);
          }
          else{
            l&&this['Sp']["emit"]("Game.RequestTransactionInfo",void 0x0,function(Y){
              var Uq=Ut;
              X(Y["response"]);
            }
            );
          }
        }
        ,Z["prototype"]["getWinThresholds"]=function(){
          var UW=UI;
          return Q["getWinThresholds"](this["dataSource"]);
        }
        ,Z["prototype"]["onClickSpinButton"]=function(){
          var Uh=UI;
          if("eYmgH"!=="eYmgH"){
            return this['pn'];
          }
          else{
            var H=this["spinButtonController"];
            A["exitAutoSpin"](H),H["disableButton"](),this["disableSpinAction"]();
          }
        }
        ,Z["prototype"]["enableSpinAction"]=function(){
          var UF=UI;
          this["spinButtonController"]["setOnClickCallback"](this["onClickSpinButton"]["bind"](this,M["SpinTrigger"]["CLICK"]));
        }
        ,Z["prototype"]["disableSpinAction"]=function(){
          var Ub=UI;
          this["spinButtonController"]["clearOnClickCallback"]();
        }
        ,Z;
      }
      (w["default"]));
      V["default"]=I,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["PrizeState"]=module.exports;
}).call(this);
