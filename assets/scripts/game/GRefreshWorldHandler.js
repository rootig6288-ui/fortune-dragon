// Restored from the original Cocos module factory: GRefreshWorldHandler
(function(){
var K=require;
var V=module;
var X=exports;

  'use strict';
  var RZ=lf;
  if(!cc["_RF"]["push"](V,"cbf2eLS8jhMtJRrg3dgJDcJ","GRefreshWorldHandler")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A);
    var M=require("./RefreshWorldHandler"),w=require("./GDataSource"),Q=require("./GApiClient"),S=require("./BGMHandler"),I=require("./AudioManager"),R=require("./Utils"),Z=require("./AutoSpinHandler"),H=require("./GSlotTransactionModel"),G=require("./SettingMenuHelper"),O=function(C){
      var RG=RZ;
      function Y(p){
        var RH=m;
        var N=C["call"](this,w["gameDataSource"],Q["gameApiClient"])||this;
        return N["setupUICallback"]=void 0x0,N['Zt']=p["loadingController"],N['Be']=N['Zt']["generalControllers"],N;
      }
      return __extends(Y,C),Y["prototype"]["cleanup"]=function(){
        var RO=RG;
        if("yQorQ"!=="yQorQ"){
          Q[M["cellUpdateActionInsert"]=0x0]="cellUpdateActionInsert",y[w["cellUpdateActionRemove"]=0x1]="cellUpdateActionRemove",Q[S["cellUpdateActionUpdate"]=0x2]="cellUpdateActionUpdate";
        }
        else{
          var p=this['Be'],N=p["spinButtonController"],y=p["symbolPayoutController"],d=p["paySelectEffectController"],x=p["wildEffectController"];
          p["slotTintController"]["cleanup"](),N["cleanupAllEffects"](),y["hidePopOutItem"](),y["clearOnClickCallback"](),y["disablePanel"](),d["stopPaySelect"](),x["cleanWildItemList"](!0x0);
        }
      }
      ,Y["prototype"]["enableSpinButton"]=function(){
        var RC=RG;
        if("sSbEk"!=="sSbEk"){
          X===w?Q["playSfx"](S["GENERAL_AUDIO"][O]):w["stopAudioIfPlaying"](I["GENERAL_AUDIO"][R],!0x0,0.1);
        }
        else{
          this['Be']["spinButtonController"]["idle"]();
        }
      }
      ,Y["prototype"]["disableSpinButton"]=function(){
        var RY=RG;
        if("VZeku"!=="VZeku"){
          if(this["elastic"]=this["originalElastic"],!this['Bo']&&this["content"]["children"]["length"]&&this["enabledInHierarchy"]&&!this['Gc'](Q,M)){
            this['zi']=O;
            var N=cc['v2'](0x0,0x0);
            this["vertical"]?(N=cc['v2'](0x0,-0.1*w["getScrollY"]()),this['Hc']()):this["horizontal"]&&(N=cc['v2'](-0.1*I["getScrollY"](),0x0),this['Vi']()),this['Ji']=0x0,this['Qi'](N),this['Zi']||(this['Ui'](),this["schedule"](this['Xi'],0x1/0x3c),this['Zi']=!0x0,this['qi']()),this['ji'](R);
          }
        }
        else{
          var p=this['Be']["spinButtonController"];
          Z["exitAutoSpin"](p),p["idle"]();
        }
      }
      ,Y["prototype"]["hideLoadingPage"]=function(p){
        p&&p();
      }
      ,Y["prototype"]["showLoadingPage"]=function(p){
        p&&p();
      }
      ,Y["prototype"]["setupNewWorld"]=function(p){
        var Rp=RG;
        if("oEgUl"!=="BWNCs"){
          R["sequenceCallback"](this['He']["bind"](this),this['Ge']["bind"](this))(function(){
            p&&p();
          }
          );
        }
        else{
          this['Be']=K["generalControllers"],this["onReelStopCallback"]=this['Nf']["bind"](this),this["onReelReachEndCallback"]=this['cS']["bind"](this),this["onInterruptCallback"]=this['qc']["bind"](this),this["onFastSpinEffectStarts"]=this['rS']["bind"](this),this["onFastSpinEffectEnds"]=this['hS']["bind"](this),this["onSlotStopCallback"]=this['aS']["bind"](this),this["onReelReachesBouncePointCallback"]=this['uS']["bind"](this),this["onTrainReelStopCallback"]=this['lS']["bind"](this),this["onTrainReelInterruptCallback"]=this['fS']["bind"](this),this["onTrainReelReachEndCallback"]=this['dS']["bind"](this);
        }
      }
      ,Y["prototype"]['He']=function(p){
        var RN=RG;
        if("uzJDE"==="uzJDE"){
          var N=w["gameDataSource"]["transactionModel"],y=N["reels"],d=N["multiplierTrain"],x=this['Be'],q=x["slotController"],W=x["symbolPayoutController"],F=function(){
            var Ry=RN;
            if("UzKWW"==="upZZs"){
              return this['Np'];
            }
            else{
              p&&p();
            }
          }
          ;
          q["setReelData"](y,d),q["reloadData"](y,d),W["setReelData"](y),W["setupButtonEvent"](),W["enablePanel"](),this["setupUICallback"]?R["deferCallback"](!0x0)(this["setupUICallback"]["bind"](this,F)):F();
        }
        else{
          var b=G;
          return b["symbolIndex"]=V,b;
        }
      }
      ,Y["prototype"]['Ge']=function(p){
        var Rd=RG;
        if("KAtGY"!=="KAtGY"){
          var k=-w[Q["length"]-0x1]["listViewIndex"]*this['ga'];
          for(S=U["length"]-0x1;
          k>=0x0;
          ){
            var g;
            (g=G[O])['x']=0x0,g['y']=k-g["height"]*g["anchorY"]+g["height"],k=C(g),Y--;
          }
        }
        else{
          var N=w["gameDataSource"]["transactionModel"],y=N["winLines"],x=N["winValues"],q=N["sureWinState"],W=this['Be'],F=W["paySelectEffectController"],b=W["slotTintController"],J=W["sureWinController"],E=w["gameDataSource"]["systemModel"]["featureBuy"],U=w["gameDataSource"]["isGameReplay"],z=w["gameDataSource"]["nextGameReplayInfo"];
          if(J)if(U){
            var B=!!z['fb'];
            J["setIsSureWinOn"](B),J["checkIfShowSettingMenuFrame"](B),G["settingMenuHelper"]["updateBetValues"](),J["hide"](!0x0);
          }
          else{
            if("Wjxtl"!=="OMUEK"){
              var j=E&&E["isSupported"];
              G["settingMenuHelper"]["updateBetValues"](),j?(B=!(!E||0x1!==q),J["setIsSureWinOn"](B),J["checkIfShowSettingMenuFrame"](B),G["settingMenuHelper"]["updateBetValues"](),J["show"]()):(J["checkIfShowSettingMenuFrame"](!0x1),J["hide"]());
            }
            else{
              var k=this,g=function(){
                var Rt=Rd;
                var T=k["generalControllers"]["settingController"],P=k["gameDataSource"]["systemModel"]["featureBuy"],L=k["generalControllers"]["sureWinController"];
                P&&P["isSupported"]&&T["isShowingDefaultMenu"]()&&L["setCostPerSpin"](g["getCostPerSpin"]({
                  'sureWin':P}
                ));
              }
              ;
              G["settingMenuHelper"]["baseBet"]=O["I18n"]['t']("General.BaseBet"),C["setupSettingMenu"]({
                'apiClient':Y["gameApiClient"],'dataSource':p["gameDataSource"],'settingMenuHelper':N["settingMenuHelper"],'isProgressiveGame':!0x1,'showForfeitProgressReminder':!0x1,'toggleEffectMuted':y["toggleEffectMuted"],'toggleMusicMuted':z["toggleMusicMuted"],'betChangeCallback':g,'reevaluateBetCallback':g,'additionalBetCalculation':function(L,v0,v1){
                  var Rx=Rd;
                  var v2=k["generalControllers"]["sureWinController"],v3=L*v0*v1,v4=k["gameDataSource"]["systemModel"]["featureBuy"],v5=v3["gameDataSource"]["isGameReplay"],v6=x["gameDataSource"]["nextGameReplayInfo"];
                  if(v2)if(v2["getIsSureWin"]&&v4&&v4["isSupported"])v3*=null==v4?void 0x0:v4["betMultiplier"];
                  else if(v5&&v6){
                    var v7=z["gameDataSource"]["transactionModel"]["deserializerTransactionInfo"](v6);
                    v7["swf"]&&(v3=v7["tbb"]);
                  }
                  return U["toDecimalWithExp"](v3,0x2);
                }
                ,'callback':b}
              );
            }
          }
          (function(k){
            var Rq=Rd;
            y&&(b["fadeIn"](0.2),F["playAlternateLine"](y,x)),k&&k();
          }
          (function(){
            p&&p();
          }
          ));
        }
      }
      ,Y["prototype"]['Te']=function(p){
        var RW=RG;
        this['Ne'](),w["gameDataSource"]["transactionModel"]["stateTransitionTo"]===H["SpinType"]["NORMAL"]?S["playNormalBgm"]():S["playBonusBgm"](),p&&p();
      }
      ,Y["prototype"]['Ne']=function(){
        var Rh=RG;
        S["stopAllBgm"](),I["generalGameAudio"]["stop"]();
      }
      ,Y["prototype"]["loadResource"]=function(p){
        this['Te'](),p&&p();
      }
      ,Y["prototype"]["releaseResource"]=function(p){
        p&&p();
      }
      ,Y;
    }
    (M["default"]);
    X["default"]=O,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GRefreshWorldHandler"]=module.exports;
}).call(this);
