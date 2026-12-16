// Restored from the original Cocos module factory: GPrizeState
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var Rm=lf;
  if(!cc["_RF"]["push"](l,"1bc197DlcRPcppGyyBAgvdB","GPrizeState")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./GSlotTransactionModel"),M=require("./Utils"),w=(require("./TweaksData"),require("./TransactionStateMachineHandler")),Q=require("./PrizeState"),S=require("./SettingMenuHelper"),f=require("./SlotGameTools"),I=require("./GUtils"),R=function(Z){
      var Rl=Rm;
      if("dYgnl"==="dYgnl"){
        function H(G,O,C){
          var RV=Rl;
          var Y=Z["call"](this,G,O["generalControllers"],C)||this;
          return Y["generalControllers"]=O["generalControllers"],Y["uiHelper"]=O["uiHelper"],Y["setSlotController"](Y["generalControllers"]["slotController"]),Y["setSpinButtonController"](Y["generalControllers"]["spinButtonController"]),Y;
        }
        return __extends(H,Z),H["prototype"]["renderPrize"]=function(){
          var RX=Rl;
          M["sequenceCallback"](this["renderFeatureBeforePrize"]["bind"](this),M["spawnCallback"](this["renderLines"]["bind"](this),M["sequenceCallback"](this["updateGameState"]["bind"](this),this["playPrize"]["bind"](this))),this["renderFeatureAfterPrize"]["bind"](this))(this["exit"]["bind"](this));
        }
        ,H["prototype"]["renderLines"]=function(G){
          var RA=Rl;
          if(this["dataSource"]["transactionModel"]["winLines"]){
            if("hKttl"==="CZOPV"){
              var C=this['Re'][X];
              this['We'][A]=N;
              for(var Y=C["getVisibleItems"](),p=0x0,N=Y["length"];
              p<N;
              p++)Y[p]["setBlur"](M);
            }
            else{
              var O=I["getWinAmountBeforeMultiplier"](this["dataSource"]);
              this["playAllLines"](O,G);
            }
          }
          else G&&G();
        }
        ,H["prototype"]["playAllLines"]=function(G,O){
          var Ro=Rl;
          if("nSpno"!=="hvOud"){
            this["uiHelper"]["playAllLines"](G,O);
          }
          else{
            return this["tabBar"]["getSelectedItem"]();
          }
        }
        ,H["prototype"]["renderFeatureBeforePrize"]=function(G){
          var RM=Rl;
          this["uiHelper"]["renderFeatureBeforePrize"](G);
        }
        ,H["prototype"]["renderFeatureAfterPrize"]=function(G){
          var Rs=Rl;
          this["uiHelper"]["renderFeatureAfterPrize"](G);
        }
        ,H["prototype"]["playPrize"]=function(G){
          var Rw=Rl;
          if("Wguxx"!=="Wguxx"){
            var N,y=this['vi'][V];
            if(y){
              if(!(N=y["get"]())){
                var d=this['_i'][y];
                N=cc["instantiate"](d);
              }
              N["lv_type"]=M;
            }
            return N;
          }
          else{
            var O=this["dataSource"]["transactionModel"]["totalWinAmount"],C=this["getWinThresholds"](),Y=O;
            if(C["bigWinThreshold"]&&Y>=C["bigWinThreshold"])f["emitSocialBigWinStart"](),this["runBigPrizeState"](Y,function(){
              var RQ=Rw;
              f["emitSocialBigWinEnd"](),G();
            }
            );
            else if(C["mediumWinThreshold"]&&Y>=C["mediumWinThreshold"])this["runMediumPrizeState"](Y,G);
            else if(Y>0x0)this["runSmallPrizeState"](Y,G);
            else{
              if("inysw"!=="inysw"){
                M&&(C&&w["shouldAutoSpin"]()&&Q["exitAutoSpin"](S["generalControllers"]["spinButtonController"]),f["transitionCompleteCallback"]("result")(p));
              }
              else{
                var p=this["dataSource"]["playerModel"]["balance"];
                S["settingMenuHelper"]["setBalance"](p),G&&G();
              }
            }
          }
        }
        ,H["prototype"]["runSmallPrizeState"]=function(G,O){
          var RS=Rl;
          this["uiHelper"]["playSmallWin"](G,O);
        }
        ,H["prototype"]["runMediumPrizeState"]=function(G,O){
          var Rf=Rl;
          this["uiHelper"]["playMediumWin"](G,O);
        }
        ,H["prototype"]["runBigPrizeState"]=function(G,O){
          var Rn=Rl;
          this["uiHelper"]["playBigWin"](G,this["getWinThresholds"](),O);
        }
        ,H["prototype"]["updateGameState"]=function(G){
          var RI=Rl;
          var O=this["dataSource"]["transactionModel"]["stateTransitionTo"]===A["SpinType"]["NORMAL"]?"setup":"idle";
          M["sequenceCallback"](w["transitionCompleteCallback"]("prize"),w["goToStateCallback"](O,!0x0))(function(){
            G&&G();
          }
          );
        }
        ,H["prototype"]["onDestroy"]=function(G){
          var RR=Rl;
          if("gItqH"==="gItqH"){
            this["uiHelper"]=this["generalControllers"]=void 0x0,G();
          }
          else{
            this['OS']=K;
          }
        }
        ,H;
      }
      else{
        var G=null!==l&&V["apply"](this,arguments)||this;
        return G['Tv']=0x0,G['Nv']=0.2,G['Ev']=0.2,G;
      }
    }
    (Q["default"]);
    V["default"]=R,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GPrizeState"]=module.exports;
}).call(this);
