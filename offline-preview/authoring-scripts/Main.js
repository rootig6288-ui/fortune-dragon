// Restored from the original Cocos module factory: Main
(function(){
var V=require;
var X=module;
var Q=exports;

  'use strict';
  var qN=lf;
  if(!cc["_RF"]["push"](X,"af1c3qRcnhGUrMBKr2N69LZ","Main")){
    var R={
    }
    ;
    R["value"]=!0x0;
    Object["defineProperty"](Q,"__esModule",R);
    var Z=require("./GDataSource"),Y=require("./GApiClient"),x=require("./GSlotTransactionModel"),q=require("./Transitions"),W=require("./AudioManager"),F=require("./GRefreshWorldHandler"),J=require("./ReplayModeHandler"),U=require("./SlotCallbackHandler"),z=require("./BGMHandler"),j=require("./RequestHandler"),k=require("./GameInitializationHandler"),P=require("./MultiResHandler"),L=require("./NotifyHelper"),v0=require("./AnalyticsHelper"),v1=require("./Utils"),v2=require("./SettingMenuHelper"),v3=require("./UIAppearanceHelper"),v4=require("./SpaceBarInterrupter"),v5=require("./AppStateMachine"),v6=require("./SettingMenuHandlers"),v7=require("./GameEventHandler"),v8=require("./TransactionStateMachineHandler"),v9=require("./NormalGameState"),vv=require("./FreeSpinGameState"),vK=require("./GameLayout"),vD=require("./SlotProperties"),vm=require("./GConstants"),vl=require("./SpinConfigHandler"),vV=require("./GUtils"),vX=cc["_decorator"]["ccclass"],vA=function(vo){
      var qy=qN;
      if("CnGtl"!=="kIosR"){
        function vM(){
          var qd=qy;
          var vs=null!==vo&&vo["apply"](this,arguments)||this;
          return vs["generalControllers"]=Object["create"](null),vs["bonusControllers"]=Object["create"](null),vs['Zt']=void 0x0,vs['Uu']=!0x0,vs;
        }
        return __extends(vM,vo),vM["prototype"]["onLoad"]=function(){
          var qt=qy;
          var vs={
          }
          ;
          vs["enableSessionSocket"]=!0x0;
          k["initializeGame"]({
            'dataSource':Z["gameDataSource"],'apiClient':Y["gameApiClient"],'multiResHandler':P["default"],'notifyConfig':{
              'theme':L["ThemeType"]["SLOT"],'buttonColor':v3["uiAppearanceHelper"]['v']("game.theme_color"),'buttonTitleColor':v3["uiAppearanceHelper"]['v']("game.white_color"),'titleColor':v3["uiAppearanceHelper"]['v']("game.white_color"),'messageColor':v3["uiAppearanceHelper"]['v']("game.white_color")}
            ,'gameTitle':{
              'name':shell["I18n"]['t']("FD.Title"),'fontFamily':v3["uiAppearanceHelper"]['v']("game.theme_font_family")}
            ,'callback':this['ku']["bind"](this),'refreshWorldCallback':this['ju']["bind"](this),'updateBalanceCallback':function(vw){
              var qx=qt;
              v2["settingMenuHelper"]["setBalance"](vw);
            }
            ,'gameLayoutInfo':vK["gameLayout"],'autoDeductBalance':!0x0,'socketConfig':vs,'betButtonClickCallback':this['xu']["bind"](this),'updateAudioPlayRateCallback':this['Wu']["bind"](this),'gameResultVerifyConfig':!0x0,'shouldBecomeSD':{
              'checkResolution':!0x0,'callback':function(vw){
                var qq=qt;
                Z["gameDataSource"]["isHDVersion"]=!vw;
              }
            }
          }
          );
        }
        ,vM["prototype"]['ku']=function(){
          var qW=qy;
          if("OjJjc"!=="OjJjc"){
            this["node"]['on'](cc["Node"]["EventType"]["TOUCH_START"],this['Et'],this),this["node"]['on'](cc["Node"]["EventType"]["TOUCH_MOVE"],this['Lt'],this),this["node"]['on'](cc["Node"]["EventType"]["TOUCH_END"],this['Pt'],this),this["node"]['on'](cc["Node"]["EventType"]["TOUCH_CANCEL"],this['Rt'],this),this["node"]['on'](cc["Node"]["EventType"]["MOUSE_ENTER"],this['Dt'],this),this["node"]['on'](cc["Node"]["EventType"]["MOUSE_LEAVE"],this['Ut'],this);
          }
          else{
            v1["sequenceCallback"](this['Fu']["bind"](this),this['Vu']["bind"](this),this['zu']["bind"](this),this['Bu']["bind"](this),this['qu']["bind"](this),this['Ku']["bind"](this),this['Yu']["bind"](this),this['Ju']["bind"](this),v1["deferCallback"](this),this['Qu']["bind"](this),this['Zu']["bind"](this),this['Xu']["bind"](this),this['$u']["bind"](this),this['tl']["bind"](this))(this['il']["bind"](this));
          }
        }
        ,vM["prototype"]['Fu']=function(vs){
          var qh=qy;
          var vw={
          }
          ;
          vw["minimumSpinningTime"]=0.3;
          vw["regularSpinningTime"]=0.9;
          vw["minimumTurboSpinningTime"]=0.3;
          vw["regularTurboSpinningTime"]=0.6;
          vw["regularSpinningTimeOffset"]=-0.85;
          vw["minimumSpinningTimeOffset"]=-0.85;
          vw["jurisdictionModel"]=Z["gameDataSource"]["systemModel"]["operatorJurisdiction"];
          vl["initSpinConfig"](vw),vs&&vs();
        }
        ,vM["prototype"]['ju']=function(vs){
          var qF=qy;
          var vw=function(){
            vs&&vs();
          }
          ;
          if(Z["gameDataSource"]["isGameReplaying"]){
            var vQ=this['sl'](vw);
            this["generalControllers"]["refreshWorld"]["refreshWorldByFeatureMode"](function(){
              vQ&&vQ();
            }
            );
          }
          else this['el'](vw);
        }
        ,vM["prototype"]['sl']=function(vs){
          var qb=qy;
          var vw=this;
          return J["replayModeHandler"]["replayStarted"]()?(J["replayModeHandler"]["completeReplay"](),function(){
            var qJ=qb;
            v1["delayCallback"](0.5)(function(){
              var qc=qJ;
              vs(),v1["deferCallback"](vw)(function(){
                var qe=qc;
                vw['nl']["exit"]({
                  'after':function(){
                    var qE=qe;
                    if("Noifx"!=="Noifx"){
                      return this['De']["indexOfScroller"](R);
                    }
                    else{
                      J["replayModeHandler"]["stopReplay"](function(){
                        var qU=qE;
                        if("XzWAy"==="hMmrk"){
                          z[V["NEW"]=0x1]="NEW";
                        }
                        else{
                          J["replayModeHandler"]["endReplay"]();
                        }
                      }
                      );
                    }
                  }
                }
                );
              }
              );
            }
            );
          }
          ):(J["replayModeHandler"]["startReplay"](),function(){
            var qz=qb;
            vw['nl']["exit"]({
              'after':function(){
                var qB=qz;
                if("LUnMS"==="LUnMS"){
                  vs();
                }
                else{
                  z["hideLine"](V);
                }
              }
            }
            );
          }
          );
        }
        ,vM["prototype"]['el']=function(vs){
          var qj=qy;
          Z["gameDataSource"]["transactionModel"]["previousGameState"]===x["SpinType"]["NORMAL"]?this["generalControllers"]["refreshWorld"]["refreshWorldByChangeWalletIdle"](function(){
            vs&&vs();
          }
          ):vs&&vs();
        }
        ,vM["prototype"]['Vu']=function(vs){
          var qk=qy;
          if("NVpAG"!=="dnbdg"){
            var vw=Date["now"]();
            v0["sendEvent"](shell['ga']["CATEGORY_QUERY"],shell['ga']["EVENT_READ_INFO"]),shell["setProgressVisible"](!0x1),L["showMessage"](shell["I18n"]['t']("General.LoadingInfo"));
            var vQ={
            }
            ;
            vQ["eatk"]=Z["gameDataSource"]["systemModel"]["extraAssetTableKey"];
            var vS=vQ;
            this['ol'](function(){
              var qg=qk;
              if("zRIqK"!=="dmlYZ"){
                shell['ga']["sendTiming"](shell['ga']["CATEGORY_QUERY"],shell['ga']["EVENT_READ_INFO"],Date["now"]()-vw),vs&&vs();
              }
              else{
                this['ah']=z,this["getMaterial"](0x0)["setProperty"]("time",vQ);
              }
            }
            ,vS);
          }
          else{
            if(this['W']=z,0x0===this['L'])return;
            for(var vf in this['N']){
              var vn;
              (vn=this['N'][vf])["loop"]=X;
            }
          }
        }
        ,vM["prototype"]['ol']=function(vs,vw){
          var qT=qy;
          if("Xeywx"!=="bXEZp"){
            j["doAPIRequestWithWalletCheck"]({
              'name':"Get Game Info",'apiRequest':Y["gameApiClient"]["getGameInfo"]["bind"](Y["gameApiClient"]),'apiRequestParam':vw,'retryMessage':shell["I18n"]['t']("General.LoadingInfoRetry"),'errorTitle':shell["I18n"]['t']("General.ErrorLaunchFailed")}
            ,this['cl'](vs));
          }
          else{
            var vQ=this["topController"];
            vQ&&(vQ["enabled"]=!0x1);
          }
        }
        ,vM["prototype"]['cl']=function(vs){
          return function(vw,vQ){
            var qu=m;
            if(vQ&&vQ['dt']){
              var vS=Z["gameDataSource"]["systemModel"],vf=vS["betLevelList"],vn=vS["betSizeList"],vI=vS["maxLineNumber"],vR=Z["gameDataSource"]["transactionModel"],vZ=vR["betSizeValue"],vH=vR["betLevelValue"],vG=Z["gameDataSource"]["playerModel"]["minimumBetAmount"];
              v2["settingMenuHelper"]["betSizeList"]=vn,v2["settingMenuHelper"]["betSizeValue"]=vZ,v2["settingMenuHelper"]["betLevelList"]=vf,v2["settingMenuHelper"]["betLevelValue"]=vH,v2["settingMenuHelper"]["betLineValue"]=vI,v2["settingMenuHelper"]["minimumBetAmount"]=vG,vs(vw,vQ);
            }
          }
          ;
        }
        ,vM["prototype"]['Bu']=function(vs){
          var qa=qy;
          var vw=this,vQ=function(){
            var qr=m;
            if("wTtbh"!=="Qqxbc"){
              var vS=vw["generalControllers"]["settingController"],vf=Z["gameDataSource"]["systemModel"]["featureBuy"],vn=vw["generalControllers"]["sureWinController"];
              vf&&vf["isSupported"]&&vS["isShowingDefaultMenu"]()&&vn["setCostPerSpin"](vV["getCostPerSpin"]({
                'sureWin':vf}
              ));
            }
            else{
              this["node"]["opacity"]=0x0;
            }
          }
          ;
          v2["settingMenuHelper"]["baseBet"]=shell["I18n"]['t']("General.BaseBet"),v6["setupSettingMenu"]({
            'apiClient':Y["gameApiClient"],'dataSource':Z["gameDataSource"],'settingMenuHelper':v2["settingMenuHelper"],'isProgressiveGame':!0x1,'showForfeitProgressReminder':!0x1,'toggleEffectMuted':W["toggleEffectMuted"],'toggleMusicMuted':W["toggleMusicMuted"],'betChangeCallback':vQ,'reevaluateBetCallback':vQ,'additionalBetCalculation':function(vS,vf,vn){
              var qP=qa;
              if("RTpFP"==="RTpFP"){
                var vI=vw["generalControllers"]["sureWinController"],vR=vS*vf*vn,vZ=Z["gameDataSource"]["systemModel"]["featureBuy"],vH=Z["gameDataSource"]["isGameReplay"],vG=Z["gameDataSource"]["nextGameReplayInfo"];
                if(vI)if(vI["getIsSureWin"]&&vZ&&vZ["isSupported"])vR*=null==vZ?void 0x0:vZ["betMultiplier"];
                else if(vH&&vG){
                  var vO=Z["gameDataSource"]["transactionModel"]["deserializerTransactionInfo"](vG);
                  vO["swf"]&&(vR=vO["tbb"]);
                }
                return v1["toDecimalWithExp"](vR,0x2);
              }
              else{
                this["symbolRow"]=0x1,this["symbolColumn"]=0x1,this['Tu']&&this['Nu']&&R["getGameContext"]()["emit"]("Game.SymbolRemoved",this);
              }
            }
            ,'callback':vs}
          );
        }
        ,vM["prototype"]['qu']=function(vs){
          var qi=qy;
          this['Zt']=this["getComponent"]("LoadingController"),this['Zt']&&(this['Zt']["setup"](),this["generalControllers"]=this['Zt']["generalControllers"],this["bonusControllers"]=this['Zt']["bonusControllers"]),vs&&vs();
        }
        ,vM["prototype"]['Ku']=function(vs){
          var qL=qy;
          L["showMessage"](shell["I18n"]['t']("General.LoadingResource")),this['Zt']&&this['Zt']["loadGeneralBundle"](vs,!0x0);
        }
        ,vM["prototype"]['Yu']=function(vs){
          var W0=qy;
          if("NxxuV"==="NxxuV"){
            var vw=this,vQ=this["generalControllers"];
            v6["initializeSettingMenu"]({
              'dataSource':Z["gameDataSource"],'settingMenuHelper':v2["settingMenuHelper"],'settingController':vQ["settingController"],'settingWalletPanelController':vQ["settingMenuFooterController"],'spinButtonController':vQ["spinButtonController"],'settingMenuChangedHandling':function(vS){
                var W1=W0;
                if("yhNJZ"==="yhNJZ"){
                  var vf=vw["generalControllers"]["sureWinController"];
                  if(vS)vQ["spinButtonController"]["hide"](),vf&&vf["hide"](!0x0);
                  else{
                    var vn=Z["gameDataSource"]["systemModel"]["featureBuy"];
                    vn&&vn["isSupported"]?vf["show"]():vf["hide"](),vQ["spinButtonController"]["show"]();
                  }
                }
                else{
                  this["eventListener"](z,V);
                }
              }
              ,'callback':vs}
            );
          }
          else{
            this['KS']=z,this['kc']["setReelData"](V);
          }
        }
        ,vM["prototype"]['Ju']=function(vs){
          var W2=qy;
          if("Uogrf"==="Uogrf"){
            vs&&vs();
          }
          else{
            var vw=z["touch"]["getLocation"](),vQ=this["clickPos"],vS=this["timer"];
            this['Li'](vQ['x'],vw['x'])||this['Li'](vQ['y'],vw['y'])||!vS||V["now"]()-vS>0x78||this['a_']();
          }
        }
        ,vM["prototype"]['Zu']=function(vs){
          var W3=qy;
          if("hpRnm"==="zsqMo"){
            this["node"]["active"]=!0x0;
          }
          else{
            var vw=this["generalControllers"],vQ=vw["slotController"],vS=vw["clickEffectController"],vf=Z["gameDataSource"]["transactionModel"],vn=vf["reels"],vI=vf["originalReels"],vR=vf["stateTransitionTo"];
            vQ["init"](vn,vI,vR),vQ["setClickEffectController"](vS),vQ["setSpinTiming"](vl["featureConfig"]["minimumSpinningTime"],vl["featureConfig"]["regularSpinningTime"]);
            var vZ={
            }
            ;
            vZ["generalControllers"]=this["generalControllers"];
            var vH=new U["SlotCallbackHandler"](vZ),vG=vH["onReelStopCallback"],vO=vH["onSlotStopCallback"],vC=vH["onFastSpinEffectStarts"],vY=vH["onFastSpinEffectEnds"],vp=vH["onInterruptCallback"],vN=vH["onReelReachesBouncePointCallback"],vy=vH["onTrainReelReachEndCallback"],vd=vH["onTrainReelStopCallback"],vt=vH["onTrainReelInterruptCallback"],vx=vH["onReelReachEndCallback"];
            vQ["setSlotFastScrollEffectStartCallback"](vC),vQ["setSlotFastScrollEffectEndCallback"](vY),vQ["setOnSpinStopCallback"](vO),vQ["setOnInterruptCallback"](vp),vQ["setReelReachBottomCallback"](vx),vQ["setReelStopCallback"](vG),vQ["setOnReelReachesBouncePointCallback"](vN),vQ["setTrainReelReachBottomCallback"](vy),vQ["setTrainReelCallback"](vd),vQ["setTrainReelInterruptCallback"](vt),vs&&vs();
          }
        }
        ,vM["prototype"]['Qu']=function(vs){
          var W4=qy;
          var vw=this["generalControllers"]["sureWinController"],vQ=Z["gameDataSource"]["systemModel"]["featureBuy"];
          vQ&&vQ["isSupported"]?vw["setCostPerSpin"](vV["getCostPerSpin"]({
            'sureWin':vQ}
          )):vw["hide"](!0x0),(this["generalControllers"]["refreshWorld"]=new F["default"]({
            'loadingController':this['Zt']}
          ))["setupUICallback"]=this['$u']["bind"](this),vs&&vs();
        }
        ,vM["prototype"]['Xu']=function(vs){
          var W5=qy;
          if("UCZoq"==="BQANm"){
            void 0x0===vn&&(vv=0xe1);
            var vI=this["background"];
            vI["active"]=x,vI["opacity"]=v7;
          }
          else{
            var vw={
            }
            ;
            vw["numberOfColumn"]=vD["SLOT_SIZE"]["column"];
            vw["numberOfRow"]=vD["SLOT_SIZE"]["row"];
            vw["payoutData"]=vm["PAY_OUT_DATA"];
            vw["containerSize"]={
            }
            ;
            vw["containerSize"]["width"]=vD["SLOT_ITEM_SIZE"]["width"]*vD["SLOT_SIZE"]["column"]+0x23;
            vw["containerSize"]["height"]=vD["SLOT_ITEM_SIZE"]["height"]*vD["SLOT_SIZE"]["row"];
            var vQ=this["generalControllers"]["symbolPayoutController"],vS=Z["gameDataSource"]["transactionModel"]["reels"],vf=vw;
            var vn={
            }
            ;
            vn["height"]=vf["containerSize"]["height"]+0x78;
            vn["width"]=vf["containerSize"]["width"]+0x19;
            vQ["setReelData"](vS),vQ["setTintConfig"](vn),vQ["init"](vf),vQ["disablePanel"](),vs&&vs();
          }
        }
        ,vM["prototype"]['$u']=function(vs){
          var W6=qy;
          var vw=Z["gameDataSource"]["transactionModel"],vQ=vw["stateTransitionFrom"],vS=vw["stateTransitionTo"];
          switch(this['Uu']=!0x0,vS){
            case x["SpinType"]["NORMAL"]:switch(vQ){
              case x["SpinType"]["NORMAL"]:case x["SpinType"]["FREESPIN"]:var vf=new q["ToNormalSpinTransition"](),vn=function(){
                var W7=W6;
                vf["destroy"](),vs&&vs();
              }
              ;
              var vI={
              }
              ;
              vI["generalControllers"]=this["generalControllers"];
              vI["loadingController"]=this['Zt'];
              vf["instantRun"](vI,vn);
            }
            break;
            case x["SpinType"]["FREESPIN"]:var vR=new q["ToFreeSpinTransition"]();
            var vZ={
            }
            ;
            vZ["generalControllers"]=this["generalControllers"];
            vZ["bonusControllers"]=this["bonusControllers"];
            vZ["loadingController"]=this['Zt'];
            vn=function(){
              var W8=W6;
              vR["destroy"](),vs&&vs();
            }
            ,vR["instantRun"](vZ,vn);
          }
        }
        ,vM["prototype"]['tl']=function(vs){
          var W9=qy;
          var vw=this;
          v7["subscribeGamePauseEvent"](),v7["subscribeGameResumeEvent"](),v7["setGamePlayUIBlockEventCallback"](function(vQ){
            var Wv=W9;
            var vS=vw["generalControllers"]["spinButtonController"];
            vQ?vS["node"]["pauseSystemEvents"](!0x0):vS["node"]["resumeSystemEvents"](!0x0);
          }
          ),vs&&vs();
        }
        ,vM["prototype"]['il']=function(){
          var WK=qy;
          shell["setProgressVisible"](!0x1),L["showMessage"](shell["I18n"]['t']("General.LoadingCompleted")),shell["requestGameStart"](!0x0,this['hl']["bind"](this));
        }
        ,vM["prototype"]['hl']=function(){
          var WD=qy;
          if("bQDpl"!=="pYIiy"){
            this['Te'](),this['al'](),this['ul'](),this['ll'](),this['fl'](this['nl']["run"]["bind"](this['nl']));
          }
          else{
            if(this["winButton"]["interactable"]=V,X?(this["winButton"]["node"]['on'](cc["Node"]["EventType"]["MOUSE_ENTER"],this['H_'],this),this["winButton"]["node"]['on'](cc["Node"]["EventType"]["MOUSE_LEAVE"],this['B_'],this)):(this['B_'](),this["winButton"]["node"]["off"](cc["Node"]["EventType"]["MOUSE_ENTER"],this['H_'],this),this["winButton"]["node"]["off"](cc["Node"]["EventType"]["MOUSE_LEAVE"],this['B_'],this)),void 0x0===this['A_'])throw vv("SettingInfoFooter :: interactableWinButton : Please call boot() to setup default label color first!");
            this["winValueNode"]["color"]=this["freeSpinValue"]["node"]["color"]=this['A_'];
          }
        }
        ,vM["prototype"]['dl']=function(){
          var Wm=qy;
          this['nl']=void 0x0,this['ll'](),this['nl']["run"]();
        }
        ,vM["prototype"]['Te']=function(){
          var Wl=qy;
          var vs=Z["gameDataSource"]["transactionModel"]["stateTransitionTo"];
          W["toggleAudioGameStarted"](),vs===x["SpinType"]["NORMAL"]?z["playNormalBgm"](!0x0):z["playBonusBgm"]();
        }
        ,vM["prototype"]['al']=function(){
          var WV=qy;
          if("NTShv"==="aAmoO"){
            this["onRun"](),R["sequenceCallback"](this["spin"]["bind"](this),this["callApi"]["bind"](this))(this["exit"]["bind"](this));
          }
          else{
            v4["spaceBarInterrupter"]["init"]({
              'spinButtonClickCallback':this["generalControllers"]["spinButtonController"]["clickSpinButton"]["bind"](this["generalControllers"]["spinButtonController"]),'reelClickCallback':this["generalControllers"]["slotController"]["onKeyBoardDownClicked"]["bind"](this["generalControllers"]["slotController"])}
            );
          }
        }
        ,vM["prototype"]['ul']=function(){
          var WX=qy;
          var vs={
          }
          ;
          vs["displayState"]="Start";
          vs["flowType"]="BonusGame";
          Z["gameDataSource"]["transactionModel"]["stateTransitionTo"]===x["SpinType"]["FREESPIN"]&&v7["emitGameFlowStateChangedEvent"](vs);
        }
        ,vM["prototype"]['fl']=function(vs){
          var WA=qy;
          var vw=Z["gameDataSource"]["transactionModel"],vQ=vw["stateTransitionTo"],vS=vw["stateTransitionFrom"],vf=void 0x0===vw["freeSpin"]?"setup":"idle";
          vS===x["SpinType"]["FREESPIN"]&&vQ===x["SpinType"]["NORMAL"]&&(vf="setup"),v8["initState"](vf),vs&&vs();
        }
        ,vM["prototype"]['ll']=function(){
          var Wo=qy;
          this['nl']=new v5["default"]({
            'getNextAppState':this['vl']["bind"](this),'exitAppStateMachineCallback':this['dl']["bind"](this)}
          );
        }
        ,vM["prototype"]['vl']=function(){
          var WM=qy;
          var vs,vw=Z["gameDataSource"]["transactionModel"],vQ=vw["stateTransitionFrom"],vS=vw["stateTransitionTo"];
          switch(vQ){
            case x["SpinType"]["NORMAL"]:vs=vS===x["SpinType"]["NORMAL"]?this['_l']():this['pl']();
            break;
            case x["SpinType"]["FREESPIN"]:vs=vS===x["SpinType"]["NORMAL"]?this['Uu']?this['_l']():{
              'nextState':this['_l'](),'enterStateTransition':this['bl']["bind"](this)}
            :this['pl']();
          }
          return this['Uu']=!0x1,vs;
        }
        ,vM["prototype"]['_l']=function(){
          var Ws=qy;
          var vs={
          }
          ;
          vs["generalControllers"]=this["generalControllers"];
          vs["bonusControllers"]=this["bonusControllers"];
          vs["loadingController"]=this['Zt'];
          var vw=vs;
          return new v9["default"](Z["gameDataSource"],vw,this['Uu']);
        }
        ,vM["prototype"]['pl']=function(){
          var Ww=qy;
          var vs={
          }
          ;
          vs["generalControllers"]=this["generalControllers"];
          vs["bonusControllers"]=this["bonusControllers"];
          vs["loadingController"]=this['Zt'];
          var vw=vs;
          return new vv["default"](Z["gameDataSource"],vw,this['Uu']);
        }
        ,vM["prototype"]['bl']=function(vs){
          var WQ=qy;
          var vw=new q["ToNormalSpinTransition"]();
          var vQ={
          }
          ;
          vQ["generalControllers"]=this["generalControllers"];
          vQ["loadingController"]=this['Zt'];
          vw["run"](vQ,function(){
            var WS=WQ;
            vw["destroy"](),vs&&vs();
          }
          );
        }
        ,vM["prototype"]['zu']=function(vs){
          var Wf=qy;
          if("eveRX"!=="eveRX"){
            this['gf']=X["now"](),this['Sf']="number"==typeof vv&&x>0x0?v7:this['Sf'],this['W']||this['Af']();
          }
          else{
            W["init"](),vs&&vs();
          }
        }
        ,vM["prototype"]['xu']=function(){
          var Wn=qy;
          this["generalControllers"]["spinButtonController"]["clickSpinButton"]();
        }
        ,vM["prototype"]['Wu']=function(vs){
          var WI=qy;
          W["updatePlayRate"](vs);
        }
        ,__decorate([vX],vM);
      }
      else{
        return this['Iy'];
      }
    }
    (cc["Component"]);
    Q["default"]=vA,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["Main"]=module.exports;
}).call(this);
