// Restored from the original Cocos module factory: Transitions
(function(){
var V=require;
var X=module;
var A=exports;

  'use strict';
  var v7n=lf;
  if(!cc["_RF"]["push"](X,"50983hndUVDxpsamQa9XMwX","Transitions")){
    var M={
    }
    ;
    M["value"]=!0x0;
    Object["defineProperty"](A,"__esModule",M),A["ToFreeSpinTransition"]=A["ToNormalSpinTransition"]=void 0x0;
    var w=require("./GSlotTransactionModel"),Q=require("./Utils"),I=require("./GDataSource"),R=require("./SettingMenuHelper"),Z=require("./GameEventHandler"),H=require("./BGMHandler"),G=require("./InfoboardController"),O=require("./NotifyHelper"),C=require("./AudioManager"),Y=require("./GeneralAudio"),N=require("./GameUtils"),y=require("./MainSceneHolderHandler"),x=require("./SpaceBarInterrupter"),q=require("./GUtils"),W=require("./SettingMenuHandlers"),F=function(E){
      var v7R=v7n;
      function U(){
        var v7I=m;
        var z=null!==E&&E["apply"](this,arguments)||this;
        return z['Be']=void 0x0,z['Zt']=void 0x0,z;
      }
      return __extends(U,E),U["prototype"]["instantRun"]=function(z,B){
        var v7Z=v7R;
        this['Be']=z["generalControllers"],this['Zt']=z["loadingController"],Q["sequenceCallback"](this['$C']["bind"](this),this['tM']["bind"](this),this['iM']["bind"](this))(B);
      }
      ,U["prototype"]["run"]=function(z,B){
        var v7H=v7R;
        this['Be']=z["generalControllers"],this['Zt']=z["loadingController"],Q["sequenceCallback"](this['sM']["bind"](this),this['$C']["bind"](this),this['tM']["bind"](this),this['iM']["bind"](this),this['eM']["bind"](this),this['nM']["bind"](this),this['oM']["bind"](this))(B);
      }
      ,U["prototype"]['sM']=function(z){
        var v7G=v7R;
        if("ysETb"!=="yuufv"){
          var B=function(){
            z&&z();
          }
          ;
          I["gameDataSource"]["transactionModel"]["accumulatedWinAmount"]>0x0?B():((0x0,O["showFullLoadingPage"])(),Q["delayCallback"](0.3)(B));
        }
        else{
          return this["multiplierContentNode"];
        }
      }
      ,U["prototype"]['eM']=function(z){
        var v7O=v7R;
        if("MHZkx"==="MHZkx"){
          var B=function(){
            z&&z();
          }
          ;
          I["gameDataSource"]["transactionModel"]["accumulatedWinAmount"]>0x0?B():((0x0,O["hideFullLoadingPage"])(),Q["delayCallback"](0.3)(B));
        }
        else{
          this["setupTouchAction"]();
        }
      }
      ,U["prototype"]['tM']=function(z){
        var v7C=v7R;
        var B=function(){
          z&&z();
        }
        ,j=this['Be'],k=j["paySelectEffectController"],g=j["slotTintController"],T=j["wildEffectController"],P=j["slotController"],L=j["sureWinController"],v0=I["gameDataSource"]["transactionModel"],v1=v0["winLines"],v2=v0["previousWinPos"],v3=v0["wildPositions"],v4=I["gameDataSource"]["systemModel"]["featureBuy"];
        if(v4&&v4["isSupported"]&&L&&(L["setHasWinLine"]=!!v1,L["checkIfCanShowInfo"]()),v1&&v1["rawData"]&&g["fadeIn"](0x0),v1&&v1["rawData"]||v2){
          var v5=v1&&v1["rawData"]?v1["rawData"]:null,v6=P["getSlotItem"](v3);
          T["spawnWildItem"](v3,v6),k["playAllLines"](v5,!0x0,R["settingMenuHelper"]["turboSpinOn"],B);
        }
        else B();
      }
      ,U["prototype"]['$C']=function(z){
        var v7Y=v7R;
        var j=this['Be'],k=j["spinButtonController"],T=j["settingMenuFooterController"],P=j["backgroundController"],L=j["slotBackgroundController"],v0=j["footerController"],v1=j["symbolPayoutController"],v2=j["multiplierController"],v3=j["slotController"],v4=j["sureWinController"],v5=j["discoBallController"],v6=j["dragonAvatarController"],v7=j["multiplierNumberController"],v8=j["freeSpinRemainingController"],v9=j["paySelectEffectController"],vv=j["wildEffectController"],vK=I["gameDataSource"]["transactionModel"],vD=vK["reels"],vm=vK["stateTransitionTo"],vl=vK["accumulatedWinAmount"],vV=vK["wildPositions"],vX=I["gameDataSource"]["systemModel"]["featureBuy"];
        y["mainSceneHolderHandler"]["clearEffect"](),y["mainSceneHolderHandler"]["setHolderPosition"](!0x1),v2["setMaskWidth"](!0x1),v2["stopSpinAnimationVfx"](),v2["resetUpdateMaskCount"](),P["clearScaleEffect"](),k["setSpinButtonVisible"](),v5["reset"](),v5["resetDiscoBallMove"](),v8&&v8["hide"](),v7["setIsFreeSpin"]=!0x1,v6["instantSetMainGameAvatar"](),v5["showDiscoBall"](),P["setBackgroundUI"](!0x1),L["setBackgroundUI"](!0x1),v0["setBackgroundUI"](!0x1),v3["isFreeSpin"]=!0x1,vm===w["SpinType"]["NORMAL"]&&T["returnHolder"](),R["settingMenuHelper"]["setHidden"](!0x1),R["settingMenuHelper"]["isIdle"]()&&k["show"](),vm!==w["SpinType"]["NORMAL"]?(W["setSettingMenuButtonsInteractable"](R["settingMenuHelper"],I["gameDataSource"],!0x1),k["disableButton"]()):(W["setSettingMenuButtonsInteractable"](R["settingMenuHelper"],I["gameDataSource"],!0x0),k["enableButton"]()),R["settingMenuHelper"]["setWinAmount"](vl),v1["setReelData"](vD),v4["setIsFreeSpin"]=!0x1,v4["checkIfCanShowInfo"](),v4["initSureWinPosition"](),vX&&vX["isSupported"]?(v4["setCostPerSpin"](q["getCostPerSpin"]({
          'sureWin':vX}
        )),R["settingMenuHelper"]["isIdle"]()?v4["show"](!0x0):v4["hide"](!0x0)):v4["hide"](!0x0),v9["setIsFreeSpin"](vm===w["SpinType"]["FREESPIN"]);
        var vA=v3["getSlotItem"](vV);
        vv["spawnWildItem"](vV,vA),z&&z();
      }
      ,U["prototype"]['iM']=function(z){
        var v7p=v7R;
        if("iAGTx"==="iAGTx"){
          var B=I["gameDataSource"]["transactionModel"],j=B["accumulatedWinAmount"],k=B["stateTransitionFrom"],T=B["singleSpinAccumulatedWin"],P=B["totalWinAmount"],L=B["betSizeValue"],v0=B["betLevelValue"],v1=B["multiplierSize"],v2=I["gameDataSource"]["systemModel"],v3=v2["maxLineNumber"],v4=v2["winThresholds"],v5=this['Be']["infoboardController"],v6=k===w["SpinType"]["FREESPIN"],v7=T>0x0,v8=v4["getAllThresholds"](L,v0,v3);
          if(v6&&j>0x0&&N["checkOperatorProfit"](j,I["gameDataSource"])){
            if("TbPVJ"!=="TbPVJ"){
              for(var vK=this["outerCellsMatrix"]["length"]-0x1,vD=0x0;
              vD<=vK;
              vD++){
                if(!((C-=this["outerCellsMatrix"][vD]["itemCount"])>=0x0))return vD;
                if(vD===vK)return null;
              }
            }
            else{
              var v9=j;
              v8["bigWinThreshold"]&&T>=v8["bigWinThreshold"]?v5["instantEffect"](G["InfoBoardType"]["BIG_WIN"],v9,!0x0):v8["mediumWinThreshold"]&&T>=v8["mediumWinThreshold"]?v5["instantEffect"](G["InfoBoardType"]["MEDIUM_WIN"],v9,!0x0):v5["instantEffect"](G["InfoBoardType"]["SMALL_WIN"],v9,!0x0),C["playSfx"](Y["GENERAL_AUDIO"]["infobarAfterBigwin"]);
            }
          }
          else if(v7&&N["checkOperatorProfit"](T,I["gameDataSource"])){
            if("VFYzU"!=="NHWim"){
              v9=P;
              var vv=v1["includes"](!0x0);
              v8["bigWinThreshold"]&&T>=v8["bigWinThreshold"]?v5["instantEffect"](G["InfoBoardType"]["BIG_WIN"],v9,vv):v8["mediumWinThreshold"]&&T>=v8["mediumWinThreshold"]?v5["instantEffect"](G["InfoBoardType"]["MEDIUM_WIN"],v9,vv):v5["instantEffect"](G["InfoBoardType"]["SMALL_WIN"],v9,vv);
            }
            else{
              this["wildBgSpriteNode"]["opacity"]=0x0,this["wildSurfaceGlowAnim"]["node"]["opacity"]=0x0,this["wildSurfaceGlowAnim"]["setCurrentTime"](0x0),this["wildSurfaceGlowAnim"]["stop"](),this["trailHeadNode"]["opacity"]=0x0,this["trailHeadNode"]["position"]=cc['v3'](0x0,0x0,0x0),this["trailParticle"]["node"]["opacity"]=0x0,this["trailParticle"]["node"]["position"]=cc['v3'](0x0,0x0,0x0),this["trailParticle"]["stopSystem"]();
            }
          }
          else v5["resetInfoboard"](!0x1);
          z&&z();
        }
        else{
          if(!(this['l']["length"]>=this["particleCount"])){
            var vK=this["nodePool"]["get"]();
            vK||(vK=cc["instantiate"](this["particlePrefab"])),this['p'](vK),vK["getComponent"](cc["Animation"])["play"]();
          }
        }
      }
      ,U["prototype"]['oM']=function(z){
        var v7N=v7R;
        H["turnOffBonusBgm"](),H["playNormalBgm"](),z&&z();
      }
      ,U["prototype"]['nM']=function(z){
        var v7y=v7R;
        if("ntNpi"!=="ntNpi"){
          var j=this;
          return function(k){
            var v7d=v7y;
            var g=j['pi'],T=g["transactionModel"],P=g["playerModel"],L=T["accumulatedWinAmount"],v0=P["balance"];
            j["settingMenuHelper"]["setBalance"](v0),A["settingMenuHelper"]["setWinAmount"](L),k&&k();
          }
          ;
        }
        else{
          var B={
          }
          ;
          B["displayState"]="End";
          B["flowType"]="BonusGame";
          Z["emitGameFlowStateChangedEvent"](B),z&&z();
        }
      }
      ,U["prototype"]["destroy"]=function(){
        var v7t=v7R;
        return this['Be']=void 0x0,this['Zt']=void 0x0,E.prototype.destroy.call(this);
      }
      ,U;
    }
    (cc["Object"]);
    A["ToNormalSpinTransition"]=F;
    var J=function(E){
      var v7x=v7n;
      if("zwGsx"==="bMJsr"){
        if(void 0x0===W&&(H=!0x1),void 0x0===F&&(W=0x0),J["GENERAL_AUDIO"]["hasOwnProperty"](R)&&U[E]&&U["isPlaying"](z[B]))if(j){
          var U=v7["getInstantVolume"](v8[v9]);
          vv["fade"](U,0x0,vK,vD[vm]),vl["once"]("fade",function(){
            var v7q=v7x;
            U["stop"](vw[vQ]);
          }
          ,vo[vM]);
        }
        else v4["stop"](v5[v6]);
      }
      else{
        function U(){
          var v7W=v7x;
          var z=null!==E&&E["apply"](this,arguments)||this;
          return z['Be']=void 0x0,z['bu']=void 0x0,z['Zt']=void 0x0,z['cM']=!0x1,z;
        }
        return __extends(U,E),U["prototype"]["instantRun"]=function(z,B){
          var v7h=v7x;
          if("yHqYO"!=="DrGNL"){
            this['Be']=z["generalControllers"],this['bu']=z["bonusControllers"],this['Zt']=z["loadingController"],Q["sequenceCallback"](this['rM']["bind"](this),this['hM']["bind"](this),this['aM']["bind"](this),this['tM']["bind"](this),this['iM']["bind"](this),this['uM']["bind"](this),this['oM']["bind"](this),Q["delayCallback"](0x1))(B);
          }
          else{
            M["playArcAnim"]();
          }
        }
        ,U["prototype"]["run"]=function(z,B){
          var v7F=v7x;
          if("gaTWd"==="rLATN"){
            var j=cc["Camera"]["main"];
            cc["Tween"]["stopAllByTarget"](j),j["zoomRatio"]=M["zoomRatio"],this['ws']=void 0x0,this['As']=void 0x0;
          }
          else{
            this['Be']=z["generalControllers"],this['bu']=z["bonusControllers"],this['Zt']=z["loadingController"],Q["sequenceCallback"](this['lM']["bind"](this),this['fM']["bind"](this),this['hM']["bind"](this),this['dM']["bind"](this),this['rM']["bind"](this),this['aM']["bind"](this),this['iM']["bind"](this))(B);
          }
        }
        ,U["prototype"]['uM']=function(z){
          var v7b=v7x;
          if("XbSAo"!=="JLBKD"){
            this['Be']["backgroundController"]["liftDiscoBall"](z);
          }
          else{
            var B=this["pgIcon"]["getComponent"](cc["Animation"]),j=this["pgIcon"]["getComponent"](cc["Sprite"]);
            M?B["play"]():(B["setCurrentTime"](0x0),B["stop"](),j["spriteFrame"]=this["pgIconOffSpriteFrame"]);
          }
        }
        ,U["prototype"]['hM']=function(z){
          var v7J=v7x;
          var B=this['Be']["slotController"];
          B["isFreeSpin"]=!0x0,B["unmarkFastStop"](),B["disableTouchEvent"](),x["spaceBarInterrupter"]["pause"](),z&&z();
        }
        ,U["prototype"]['lM']=function(z){
          var v7c=v7x;
          var B=this['Be']["spinButtonController"];
          W["setSettingMenuButtonsInteractable"](R["settingMenuHelper"],I["gameDataSource"],!0x1),B["disableButton"](),z&&z();
        }
        ,U["prototype"]['aM']=function(z){
          var v7e=v7x;
          var j=this['Be'],k=j["spinButtonController"],T=j["backgroundController"],P=j["slotBackgroundController"],L=j["footerController"],v0=j["symbolPayoutController"],v1=j["multiplierController"],v2=j["paySelectEffectController"],v3=j["sureWinController"],v4=j["dragonAvatarController"],v5=j["discoBallController"],v6=j["multiplierNumberController"],v7=j["freeSpinRemainingController"],v8=j["slotController"],v9=j["wildEffectController"],vv=I["gameDataSource"]["transactionModel"],vK=vv["accumulatedWinAmount"],vD=vv["freeSpin"],vm=vv["stateTransitionTo"],vl=vv["wildPositions"],vV=I["gameDataSource"]["systemModel"]["featureBuy"];
          if(vD){
            var vX=vD["step"];
            v7["show"](vX);
          }
          if(v6["setIsFreeSpin"]=!0x0,v1["playSpinAnimationVfx"](),k["hide"](),k["disableButton"](),W["setSettingMenuButtonsInteractable"](R["settingMenuHelper"],I["gameDataSource"],!0x1),R["settingMenuHelper"]["setHidden"](!0x0),v0["hidePopOutItem"](),v0["clearOnClickCallback"](),v0["disablePanel"](),vV&&vV["isSupported"]&&(v3["setIsFreeSpin"]=!0x0,v3["checkIfCanShowInfo"](),v3["hide"](!0x0)),!0x1===this['cM']){
            vK>0x0&&R["settingMenuHelper"]["setWinAmount"](vK),v4["instantSetBonusGameAvatar"](),v5["hideDiscoBall"](),T["setBackgroundUI"](!0x0),P["setBackgroundUI"](!0x0),L["setBackgroundUI"](!0x0),v1["setMaskWidth"](!0x0),T["instantSetScaleEffect"](),y["mainSceneHolderHandler"]["instantSetScaleHolder"](),y["mainSceneHolderHandler"]["setHolderPosition"](!0x0);
            var vA=v8["getSlotItem"](vl);
            v9["spawnWildItem"](vl,vA);
          }
          v2["setIsFreeSpin"](vm===w["SpinType"]["FREESPIN"]),z&&z();
        }
        ,U["prototype"]['tM']=function(z){
          var v7U=v7x;
          var B=function(){
            var v7E=m;
            if("nXsiA"==="nXsiA"){
              z&&z();
            }
            else{
              if("number"==typeof Q)(v8=this['N'][J])&&v8["muted"]!==v2&&(v8["muted"]=g,this['q'](I["AUDIO_ADAPTER_EVENT"]["MUTE"],R));
              else{
                if(this['j']=C,0x0===this['L'])return;
                for(var v7 in this['N']){
                  var v8;
                  (v8=this['N'][v7])["muted"]!==y&&(v8["muted"]=v3,this['q'](x["AUDIO_ADAPTER_EVENT"]["MUTE"],+v7));
                }
              }
            }
          }
          ,j=this['Be'],k=j["paySelectEffectController"],g=j["slotTintController"],T=j["wildEffectController"],P=j["slotController"],L=j["sureWinController"],v0=I["gameDataSource"]["transactionModel"],v1=v0["winLines"],v2=v0["previousWinPos"],v3=v0["wildPositions"],v4=I["gameDataSource"]["systemModel"]["featureBuy"];
          if(v4&&v4["isSupported"]&&L&&(L["setHasWinLine"]=!!v1,L["checkIfCanShowInfo"]()),v1&&v1["rawData"]&&g["fadeIn"](0x0),v1&&v1["rawData"]||v2){
            var v5=v1&&v1["rawData"]?v1["rawData"]:null,v6=P["getSlotItem"](v3);
            T["spawnWildItem"](v3,v6),k["playAllLines"](v5,!0x0,R["settingMenuHelper"]["turboSpinOn"],B);
          }
          else B();
        }
        ,U["prototype"]['rM']=function(z){
          var v7z=v7x;
          this['Be']["settingMenuFooterController"]["changeHolder"](this['Zt']["settingMenuFooterHolder"]),z&&z();
        }
        ,U["prototype"]['iM']=function(z){
          var v7B=v7x;
          var B=I["gameDataSource"]["transactionModel"],j=B["accumulatedWinAmount"],k=B["stateTransitionTo"],g=B["singleSpinAccumulatedWin"],T=B["totalWinAmount"],P=this['Be']["infoboardController"];
          if(!0x1===this['cM']&&R["settingMenuHelper"]["setWinAmount"](j),g>0x0&&!0x1===this['cM']){
            var L=I["gameDataSource"]["transactionModel"],v0=L["betSizeValue"],v1=L["betLevelValue"],v2=I["gameDataSource"]["systemModel"],v3=v2["maxLineNumber"],v4=v2["winThresholds"]["getAllThresholds"](v0,v1,v3),v5=k!==w["SpinType"]["FREESPIN"],v6=v5?g:T;
            v4["bigWinThreshold"]&&g>=v4["bigWinThreshold"]?P["instantEffect"](G["InfoBoardType"]["MEDIUM_WIN"],v6,!0x1):v4["mediumWinThreshold"]&&g>=v4["mediumWinThreshold"]?P["instantEffect"](G["InfoBoardType"]["MEDIUM_WIN"],v6,v5):P["instantEffect"](G["InfoBoardType"]["SMALL_WIN"],v6,v5);
          }
          else P["resetInfoboard"](!0x0);
          z&&z();
        }
        ,U["prototype"]['dM']=function(z){
          var v7j=v7x;
          var B=this,j=this['Be'],k=j["backgroundController"],T=j["slotBackgroundController"],P=j["footerController"],L=j["multiplierController"],v0=j["spinButtonController"],v1=j["settingMenuFooterController"],v2=j["bonusIntroController"],v3=j["discoBallController"],v4=j["dragonAvatarController"],v5=j["sureWinController"],v6=j["freeSpinRemainingController"],v7=j["paySelectEffectController"],v8=j["infoboardController"],v9=I["gameDataSource"]["transactionModel"],vv=v9["freeSpin"],vK=v9["stateTransitionTo"];
          v6["hide"](),v5&&v5["hide"](),Q["sequenceCallback"](function(vD){
            var v7k=v7j;
            v2["playMultiColorGlow"](),L["discoBallMoveHalfWay"](),v3["discoBallMoveHalfWay"](vD);
          }
          ,function(vD){
            var v7g=v7j;
            if("Oqvbg"!=="Oqvbg"){
              V["freeSpinUiHelper"]["hideTotalWin"](function(){
                I&&vK();
              }
              );
            }
            else{
              H["playBonusIntroBgm"](function(){
                var v7T=v7g;
                if("fnlVD"==="fnlVD"){
                  B['oM']();
                }
                else{
                  return this["disableTouchInteraction"](),M.prototype.destroy.call(this);
                }
              }
              ),L["discoBallTeaseSuccuess"](),v3["discoBallTeaseSuccuess"](vD);
            }
          }
          ,function(vD){
            var v7u=v7j;
            vv&&v6["show"](vv["step"]+0x1),v8["resetInfoboard"](!0x0),k["setBackgroundUI"](!0x0),T["setBackgroundUI"](!0x0),P["setBackgroundUI"](!0x0),y["mainSceneHolderHandler"]["fadeOffSettingMenu"](),v0["fadeOffSpinButton"](),v1["changeHolder"](B['Zt']["settingMenuFooterHolder"]),k["playOnGateAnim"](),T["playDoorFlashAnim"](),Q["sequenceCallback"](P["playFadeInFooter"]["bind"](P,0.3),Q["delayCallback"](0.5))(function(){
              var v7r=v7u;
              k["cleanOnGateAnim"](),P["playFadeOutFooter"]();
            }
            ),v7["setIsFreeSpin"](vK===w["SpinType"]["FREESPIN"]),v2["playBonusFeature"](vD),v3["setToBonusIntroHolder"]();
          }
          ,Q["delayCallback"](1.5),function(vD){
            var v7a=v7j;
            if("sksfa"==="VNtvm"){
              var vm=this;
              this['at'](),this["bonusDiscoBallFlashHolder"]["opacity"]=0xff,this["bonusDiscoBallFlashAnimations"]["forEach"](function(vV,vX){
                var v7P=v7a;
                vV["node"]["opacity"]=0x0===vX||0x3===vX?0xaa:0xff,vV["play"]();
              }
              );
              var vl=function(){
                var v7i=v7a;
                var vV=vm['X'];
                vV&&vV(),vm['X']=void 0x0,vm['X']=vm["sequenceCallback"](vm['ut']["bind"](vm),vl["delayCallback"](6.3))(vl);
              }
              ;
              vl();
            }
            else{
              y["mainSceneHolderHandler"]["moveDownSlotHolder"](vD),v3["discoBallScaleDown"](),v4["playFadeOutMainDragon"]();
            }
          }
          ,function(vD){
            var v7L=v7j;
            v2["playFadeOffBonusFeature"](),v2["playFadeOffGlow"](),Q["delayCallback"](0.35)(function(){
              var v80=v7L;
              v2["playArcAnim"]();
            }
            ),L["extendMultiplierEffect"](vD);
          }
          ,function(vD){
            var v81=v7j;
            if("yIIhB"==="yIIhB"){
              L["playSpinAnimationVfx"](),v4["playFlyToMultiplierAnim"](),v4["playFadeInBonusDragon"](),vD&&vD();
            }
            else{
              return this['un'];
            }
          }
          ,Q["delayCallback"](0.75),function(vD){
            var v82=v7j;
            k["liftDiscoBall"](vD);
          }
          ,Q["delayCallback"](0x1))(function(){
            var v83=v7j;
            if("iJiGr"==="iJiGr"){
              B['cM']=!0x0,v3["resetHolderToDefault"](),v2["cleanUpAllEffects"](),L["cleanupStayEffect"](),vv&&v6["show"](vv["step"]),z&&z();
            }
            else{
              var vD,vm=v0["lv_type"];
              vm&&(vD=this["nodePools"][vm]),vD&&vD["put"](V);
            }
          }
          );
        }
        ,U["prototype"]['vM']=function(z){
          var v84=v7x;
          H["turnOffNormalBgm"](),z&&z();
        }
        ,U["prototype"]['oM']=function(z){
          var v85=v7x;
          H["playBonusBgm"](),z&&z();
        }
        ,U["prototype"]['fM']=function(z){
          var v86=v7x;
          if("CFMxB"==="CFMxB"){
            var B={
            }
            ;
            B["displayState"]="Start";
            B["flowType"]="BonusGame";
            Z["emitGameFlowStateChangedEvent"](B),z&&z();
          }
          else{
            C&&B();
          }
        }
        ,U["prototype"]["destroy"]=function(){
          var v87=v7x;
          return this['Be']=void 0x0,this['Zt']=void 0x0,this['bu']=void 0x0,E.prototype.destroy.call(this);
        }
        ,U;
      }
    }
    (cc["Object"]);
    A["ToFreeSpinTransition"]=J,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["Transitions"]=module.exports;
}).call(this);
