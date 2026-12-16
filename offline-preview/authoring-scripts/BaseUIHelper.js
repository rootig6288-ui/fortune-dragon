// Restored from the original Cocos module factory: BaseUIHelper
(function(){
var V=require;
var X=module;
var A=exports;

  'use strict';
  var sS=lf;
  if(!cc["_RF"]["push"](X,"2812f5C+XBLlawtmUK+BfZU","BaseUIHelper")){
    var w={
    }
    ;
    w["value"]=!0x0;
    Object["defineProperty"](A,"__esModule",w);
    var Q=require("./GDataSource"),I=require("./GSlotTransactionModel"),R=require("./Transitions"),Z=require("./GConstants"),H=require("./InfoboardController"),G=require("./SkipHandler"),O=require("./SettingMenuHelper"),Y=require("./SpaceBarInterrupter"),N=require("./Utils"),x=require("./SlotProperties"),q=(require("./TweaksData"),require("./AudioManager")),W=require("./GeneralAudio"),F=require("./GameUtils"),J=require("./GUtils"),E=require("./MainSceneHolderHandler"),U=require("./AutoSpinHandler"),z=require("./SlotGameTools"),B=require("./VoxHandler"),j=require("./ReplayModeHandler"),k=require("./SettingMenuHandlers"),T=(function(){
      var sf=sS;
      if("SkwrW"==="SkwrW"){
        function P(L,v0,v1,v2){
          var sn=sf;
          if("AqWCE"!=="wnhZr"){
            this["name"]="Base UI Helper",this["unsubscribeUpdateSymWinCount"]=void 0x0,this['Yt']=0x1,this['Jt']=0x1,this['Qt']=0x1,this["generalControllers"]=v0,this["bonusControllers"]=v1,this['Zt']=v2,this["dataSource"]=L;
          }
          else{
            this['AS']=w;
          }
        }
        return P["prototype"]["destroy"]=function(){
          var sI=sf;
          if("DLXMP"!=="SgsMo"){
            this["unsubscribeUpdateSymWinCount"]&&this["unsubscribeUpdateSymWinCount"](),this["unsubscribeUpdateSymWinCount"]=void 0x0,this["dataSource"]=this["generalControllers"]=this["bonusControllers"]=void 0x0;
          }
          else{
            var L=N["payload"];
            V['qp'](L["type"],L["data"]);
          }
        }
        ,P["prototype"]["onStateFullyIdle"]=function(){
          var sR=sf;
          var L=this["dataSource"]["transactionModel"],v0=L["stateTransitionFrom"],v1=L["stateTransitionTo"],v2=L["winLines"],v3=L["winValues"],v4=L["freeSpin"],v5=this["dataSource"]["systemModel"]["featureBuy"],v6=this["generalControllers"],v7=v6["paySelectEffectController"],v8=v6["symbolPayoutController"],v9=v6["slotTintController"],vv=v6["sureWinController"],vK=v5&&v5["isSupported"],vD=!!v4,vm=v0===I["SpinType"]["FREESPIN"]&&v1===I["SpinType"]["NORMAL"];
          v2?(v7["playAlternateLine"](v2,v3),v9["fadeIn"](0.2)):(v7["stopPaySelect"](),v9["fadeOut"](0.2)),vK&&(vm||!0x1===vD)&&(vv["setIsInteractable"](!0x0),vv["setIsAutoSpin"]=U["shouldAutoSpin"](),vv["setHasWinLine"]=!!v2,vv["checkIfCanShowInfo"]()),v8["enablePanel"](),v8["setupButtonEvent"]();
        }
        ,P["prototype"]["preSpinningCleanup"]=function(){
          var sZ=sf;
          if("BeqkS"==="BeqkS"){
            var L=this["dataSource"]["transactionModel"],v0=L["stateTransitionTo"],v1=L["stateTransitionFrom"],v2=L["accumulatedWinAmount"],v3=L["freeSpin"],v4=L["winLines"],v5=this["dataSource"]["systemModel"]["featureBuy"],v6=this["generalControllers"],v7=v6["infoboardController"],v8=v6["symbolPayoutController"],v9=v6["sureWinController"],vv=v5&&v5["isSupported"],vK=!!v3,vD=v1===I["SpinType"]["FREESPIN"]&&v0===I["SpinType"]["NORMAL"],vm=v2;
            if(v7["infoboardState"]!==H["InfoBoardState"]["SHOWING_MESSAGE"]&&vm>0x0){
              if("yMVTY"==="yMVTY"){
                var vl=v0===I["SpinType"]["FREESPIN"];
                v7["resetInfoboard"](vl,Z["INFOBOARD_TIMING"]["DELAY_RESET"],!0x0);
              }
              else{
                var vV={
                }
                ;
                vV["scale"]=0.98;
                var vX={
                }
                ;
                vX["easing"]=vo["TweenEasingTypes"]["cubicOut"];
                var vA={
                }
                ;
                vA["scale"]=0.98;
                var vo={
                }
                ;
                vo["easing"]=vm["TweenEasingTypes"]["cubicOut"];
                var vM={
                }
                ;
                vM["scale"]=0.95;
                var vs={
                }
                ;
                vs["easing"]=I["TweenEasingTypes"]["cubicOut"];
                var vw={
                }
                ;
                vw["scale"]=0.95;
                this["background"]["stopAllActions"](),cc["tween"](this["background"])['to'](v1["ZOOM_OUT_DURATION"],vV,vX)["start"](),this["bnsBackground"]["stopAllActions"](),cc["tween"](this["bnsBackground"])['to'](vM["ZOOM_OUT_DURATION"],vA,vo)["start"](),this["mainGateHolder"]["stopAllActions"](),cc["tween"](this["mainGateHolder"])['to'](v7["ZOOM_OUT_DURATION"],vM,vs)["start"](),this["bonusGateHolder"]["stopAllActions"](),cc["tween"](this["bonusGateHolder"])['to'](vs["ZOOM_OUT_DURATION"],vw,{
                  'easing':vw["TweenEasingTypes"]["cubicOut"]}
                )["start"]();
              }
            }
            vv&&(vD||!0x1===vK)&&(v9["setIsInteractable"](!0x1),v9["setIsAutoSpin"]=U["shouldAutoSpin"](),v9["setHasWinLine"]=!!v4),v8["hidePopOutItem"](),v8["disablePanel"](),v8["clearOnClickCallback"](),j["replayModeHandler"]["replayCompleted"]()||Y["spaceBarInterrupter"]["resume"](),this["extraPreSpinningCleanup"]();
          }
          else{
            A["multiplierSpinVfxAnimation"]["stop"](),v3["multiplierSpinVfxAnimation"]["setCurrentTime"](0x0),T["multiplierSpinVfxAnimation"]["node"]["active"]=!0x1,v1["multiplierSpinVfxAnimation"]["node"]["stopAllActions"](),w['yl']=!0x1;
          }
        }
        ,P["prototype"]["extraPreSpinningCleanup"]=function(){
          var sH=sf;
          var L=this["dataSource"]["transactionModel"],v0=L["stateTransitionTo"],v1=L["wildPositions"],v2=this["generalControllers"],v3=v2["paySelectEffectController"],v4=v2["slotTintController"],v5=v2["slotController"],v6=v2["multiplierController"],v7=v2["multiplierNumberController"],v8=v2["wildEffectController"];
          v6["cleanup"](),v7["cleanup"]();
          var v9=v5["getSlotItem"](v1);
          v8["spinOutWildItem"](v9),v3["enableMask"](),v8["enableMask"](),v0!==I["SpinType"]["NORMAL"]&&v0!==I["SpinType"]["FREESPIN"]||(v3["stopPaySelect"](!0x0),v4["fadeOut"](0.2)),v8["cleanWildItemList"]();
        }
        ,P["prototype"]["renderTeaseBeforeResult"]=function(L){
          var sG=sf;
          if("BtDPr"==="BtDPr"){
            var v0=this;
            N["sequenceCallback"](function(v1){
              var sO=sG;
              var v2=v0["generalControllers"],v3=v2["backgroundController"],v4=v2["dragonAvatarController"],v5=v2["bonusIntroController"],v6=v2["multiplierController"],v7=v2["discoBallController"],v8=v2["sureWinController"],v9=v0["dataSource"]["transactionModel"]["stateTransitionTo"],vv=function(){
                var sC=sO;
                var vK=v0["dataSource"]["systemModel"]["featureBuy"];
                vK&&vK["isSupported"]&&v9===I["SpinType"]["NORMAL"]&&v8["show"](),v1&&v1();
              }
              ;
              v8&&v8["hide"](),v3["zoomOutEffect"](),E["mainSceneHolderHandler"]["zoomOutEffect"](),v9===I["SpinType"]["FREESPIN"]?(v4["playTeaseSuccess"](),vv()):(v4["playTeaseFail"](),N["sequenceCallback"](N["spawnCallback"](function(vK){
                var sY=sO;
                v5["playMultiColorGlow"](),vK&&vK();
              }
              ,function(vK){
                var sN=sO;
                v7["discoBallMoveHalfWay"](vK),v6["discoBallMoveHalfWay"]();
              }
              ),function(vK){
                var sy=sO;
                v5["stopMultiColorGlow"](),v7["discoBallTeaseFailed"](),v6["discoBallTeaseFailed"](),v3["zoomInEffect"](),E["mainSceneHolderHandler"]["zoomInEffect"](vK);
              }
              ,function(vK){
                var sd=sO;
                v6["fadeOffMultiplierFireEffect"](),N["delayCallback"](0.2)(function(){
                  var st=sd;
                  if("rZlBh"==="HZrKw"){
                    N&&V();
                  }
                  else{
                    v5["cleanUpAllEffects"](),vK&&vK();
                  }
                }
                );
              }
              )(vv));
            }
            ,function(v1){
              var sx=sG;
              if("FIXHf"!=="KYSzi"){
                var v2=function(){
                  v1&&v1();
                }
                ;
                if(v0["dataSource"]["transactionModel"]["stateTransitionTo"]===I["SpinType"]["FREESPIN"]){
                  var v3=new R["ToFreeSpinTransition"]();
                  var v4={
                  }
                  ;
                  v4["generalControllers"]=v0["generalControllers"];
                  v4["bonusControllers"]=v0["bonusControllers"];
                  v4["loadingController"]=v0['Zt'];
                  v3["run"](v4,function(){
                    var sq=sx;
                    if("kuOIx"==="Lcebr"){
                      var v5=this["runtimeConfig"];
                      z=this["accumulatedTime"]+=x;
                      var v6=v5["bounceDuration"];
                      if(v7<=v6){
                        var v7=0x1-J["pow"](0x1-N/v6,v5["bounceFactor"]),v8=v5["bounceDistance"]*v7;
                        return v5["scrollCallback"](this,v8-this["previousY"]),void(this["previousY"]=v8);
                      }
                      Z-=v6;
                      var v9=v5["accelerateDuration"];
                      if(H<v9)return v7=G["pow"](O/v9,v5["accelerateFactor"]),v8=v5["accelerateDistance"]*v7+v5["bounceDistance"],v5["scrollCallback"](this,v8-this["previousY"]),this["previousY"]=v8,void this["emitEvent"](k["SCROLLER_EVENT"]["ACCELERATE"],v7);
                      this["emitEvent"](Y["SCROLLER_EVENT"]["ACCELERATE"],0x1),this["end"]();
                    }
                    else{
                      v3["destroy"](),v2();
                    }
                  }
                  );
                }
                else v2();
              }
              else{
                R[T["ENABLED"]=0x0]="ENABLED",v2[w["DISABLED"]=0x1]="DISABLED",Q[z["AUTOSPIN"]=0x2]="AUTOSPIN";
              }
            }
            )(function(){
              L&&L();
            }
            );
          }
          else{
            if(this["betAmountHolder"]){
              this["betAmountLabel"]["node"]["setPosition"](-this["betAmountHolder"]["width"]/0x2+0x78,0x0);
              var v1=this["betAmountLabel"]["node"];
              v1["scale"]=v1["width"]/this["betAmountHolder"]["width"]<=0x1?0x1:0x1/(v1["width"]/this["betAmountHolder"]["width"]);
            }
          }
        }
        ,P["prototype"]["renderFeatureAfterResult"]=function(L){
          var sW=sf;
          var v0=this["generalControllers"],v1=v0["wildEffectController"],v2=v0["dragonAvatarController"],v3=v0["multiplierController"],v4=v0["discoBallController"],v5=this["dataSource"]["transactionModel"],v6=v5["wildPositions"],v7=v5["winLines"],v8=v5["freeSpin"];
          (function(v9){
            var sh=sW;
            if(v7||v8)v9&&v9();
            else if(v6["length"]>0x0){
              v2["playWildCollect"]();
              var vv=function(){
                v9&&v9();
              }
              ,vK=0x0,vD=function(){
                var sF=sh;
                vK++,q["playSfx"](W["GENERAL_AUDIO"]["luckFly"]),vK<v6["length"]?v1["playWildCollect"](v4["playHittedEffects"]["bind"](v4),v3["updateMultiplierMaskSize"]["bind"](v3),vD):v1["playWildCollect"](v4["playHittedEffects"]["bind"](v4),v3["updateMultiplierMaskSize"]["bind"](v3),vv);
              }
              ;
              vD();
            }
            else v9&&v9();
          }
          (function(){
            L&&L();
          }
          ));
        }
        ,P["prototype"]["playAllLines"]=function(L,v0){
          var sJ=sf;
          var v1=function(){
            var sb=m;
            if("EPPqn"==="hlhhp"){
              this["gateSpriteNode"]["opacity"]=0x0,this["gateSpriteNode"]["stopAllActions"](),this['nt']();
            }
            else{
              v0&&v0();
            }
          }
          ,v2=this["generalControllers"],v3=v2["paySelectEffectController"],v4=v2["slotTintController"],v5=this["dataSource"]["transactionModel"],v6=v5["winLines"],v7=v5["previousWinPos"],v8=O["settingMenuHelper"]["turboSpinOn"];
          v6&&v6["rawData"]||v7?(this['Xt'](L),v3["playAllLines"](v6["rawData"],!0x0,v8,v1),v4["fadeIn"](0.2)):v1();
        }
        ,P["prototype"]["playSmallWin"]=function(L,v0){
          var sc=sf;
          var v1=this,v2=this["generalControllers"],v3=v2["infoboardController"],v4=v2["slotController"],v5=v2["clickEffectController"],v6=v2["multiplierController"],v7=v2["multiplierNumberController"],v8=v2["dragonAvatarController"],v9=this["dataSource"]["transactionModel"],vv=v9["winLines"],vK=v9["multiplierSize"],vD=v9["freeSpin"],vm=v9["multiplier"],vl=function(){
            var se=sc;
            if("jQlHG"!=="jQlHG"){
              if(!this["reloadCells"]&&this["content"]["children"]["length"]){
                this["dragElastic"]=!0x1;
                var vo=I["touch"],vM=cc['v2'](vo["getLocation"]()['x'],vo["getLocation"]()['y']);
                this["currentPos"]=vM,this["startPos"]&&(this['Li'](this["startPos"]['x'],this["currentPos"]['x'])&&this["selected"]?this["dir"]!=R["RIGHT"]&&this["startPos"]['x']>this["currentPos"]['x']?(this["dir"]=Z["RIGHT"],this["itemOffSet"]=this["cellSize"],this['wi'](),this["cancelCloseBook"]&&this["cancelCloseBook"]()):this["dir"]!=H["LEFT"]&&this["startPos"]['x']<this["currentPos"]['x']?(this["dir"]=G["LEFT"],this["itemOffSet"]=-this["cellSize"],this['wi']()):(this['Mi'](this["currIndex"]),this["cancelCloseBook"]&&this["cancelCloseBook"]()):(this['Mi'](this["currIndex"]),this["cancelCloseBook"]&&this["cancelCloseBook"]()),this["snapPause"]=!0x1,this['Di'](O,vX));
              }
            }
            else{
              v1["updateBalance"](),N["delayCallback"](0.5)(v0);
            }
          }
          ;
          G["default"]["init"](v4["node"],v5);
          var vV=function(vo){
            var sE=sc;
            void 0x0===vo&&(vo=!vv),v8["playWin"](H["InfoBoardType"]["SMALL_WIN"],!0x1),v3["playWin"](H["InfoBoardType"]["SMALL_WIN"],L,vo,vm,vl);
          }
          ,vX=!!vD;
          if(F["checkOperatorProfit"](L,this["dataSource"]))if(this["checkIfGotMultiplier"](vK)&&vv){
            if("WhjYe"!=="lgMvF"){
              var vA=this["getMultiplierItem"]();
              N["sequenceCallback"](N["spawnCallback"](function(vo){
                var sU=sc;
                if("AjJZn"!=="AjJZn"){
                  if(this['$p']("turboOffButtonLocaleIcon"),!this['eb'])throw w("SettingMenuHelper :: turboOffButtonLocaleIcon : Cannot find turboOffButtonLocaleIcon. Please setup using settingMenuLocaleIcons setter first!");
                  return this['eb'];
                }
                else{
                  var vM=function(){
                    vo&&vo();
                  }
                  ,vs=J["getWinAmountBeforeMultiplier"](v1["dataSource"]);
                  F["checkOperatorProfit"](vs,v1["dataSource"])?v3["playWin"](H["InfoBoardType"]["SMALL_WIN"],J["getWinAmountBeforeMultiplier"](v1["dataSource"]),!0x1,vm,vM):vM();
                }
              }
              ,function(vo){
                var sB=sc;
                for(var vM=0x0,vs=function(){
                  var sz=m;
                  vM===vA["length"]-0x1?vo&&vo():vM++;
                }
                ,vw=0x0;
                vw<vA["length"];
                vw++)vA[vw]["moveAndScaleMultiplier"](vs);
              }
              ,function(vo){
                var sj=sc;
                v6["playMultiplierEffect"](vA),vo&&vo();
              }
              ),N["delayCallback"](0.4),function(vo){
                var sk=sc;
                v7["playMultiplierFlyingEffect"](vA,vX,vo),v6["fadeOffMultiplierEffect"]();
              }
              ,function(vo){
                var sg=sc;
                v7["playFinalMultiplierFlyToInfobar"](v6["playInfobarEffect"]["bind"](v6),!0x1,vo);
              }
              )(function(){
                var sT=sc;
                v6["onDiscoBallMaskAnim"](),vV(!0x0);
              }
              );
            }
            else{
              var vH=vG["cos"](F/0xb4*vx['PI'])*J*v5,vG=v2["sin"](E/0xb4*U['PI'])*z*B,vO=(0x0,j["getRandomFromRange"])(k['x'],vh['x']),vC=(0x0,T["getRandomFromRange"])(vC['y'],vH['y']),vY=vO['x']+vH/0x3,vp=P['y']+vG/0x3,vN=v0['x']+vH/0x3*0x2,vy=L['y']+vG/0x3*0x2,vd=v0['x']+vH,vt=v1['y']+vG,vx=0x3c*v2/0x3,vq=(0x0,v3["getAccelerationDistance"])(vO,vx),vW=(0x0,v4["getAccelerationDistance"])(vC,vx),vh=0x2*vx,vF=(0x0,v5["getAccelerationDistance"])(vO,vh),vb=(0x0,v6["getAccelerationDistance"])(vC,vh),vJ=0x3*vx,vc=(0x0,v7["getAccelerationDistance"])(vO,vJ),ve=(0x0,v8["getAccelerationDistance"])(vC,vJ),vE=vd>0x0?0x1:-0x1;
              return[cc['v2'](vY-vq*vE,vp-vW),cc['v2'](vN-vF*vE,vy-vb),cc['v2'](vd-vc*vE,vt-ve)];
            }
          }
          else vV();
          else v3["resetInfoboard"](vX),this["updateBalance"](),v0&&v0();
        }
        ,P["prototype"]["playMediumWin"]=function(L,v0){
          var su=sf;
          if("kHMCl"!=="kHMCl"){
            this["swGoldenFrameGlow"]["stopAllActions"](),this["swGoldenFrameGlow"]["opacity"]=0x0;
          }
          else{
            var v1=this,v2=this["generalControllers"],v3=v2["infoboardController"],v4=v2["slotController"],v5=v2["clickEffectController"],v6=v2["multiplierController"],v7=v2["multiplierNumberController"],v8=v2["dragonAvatarController"],v9=this["dataSource"]["transactionModel"],vv=v9["winLines"],vK=v9["multiplierSize"],vD=v9["multiplier"],vm=v9["stateTransitionFrom"],vl=v9["freeSpin"],vV=function(){
              var sr=su;
              v1["updateBalance"](),Y["spaceBarInterrupter"]["unsubscribeEventInterrupter"]("medium_win"),N["delayCallback"](0.7)(v0);
            }
            ;
            G["default"]["init"](v4["node"],v5);
            var vX=function(){
              var sa=su;
              v8["playWin"](H["InfoBoardType"]["MEDIUM_WIN"],!0x1),v3["playWin"](H["InfoBoardType"]["MEDIUM_WIN"],L,!vv,vD,vV);
            }
            ;
            if(F["checkOperatorProfit"](L,this["dataSource"]))if(this["checkIfGotMultiplier"](vK)&&vv){
              var vA=this["getMultiplierItem"](),vo=vm===I["SpinType"]["FREESPIN"];
              N["sequenceCallback"](N["spawnCallback"](function(vs){
                var si=su;
                var vw=function(){
                  var sP=m;
                  if("WnFJk"==="WnFJk"){
                    vs&&vs();
                  }
                  else{
                    for(var vS in(v3=vV,vf))if(vM[vS])for(var vf=Q[vS],vn=0x0,vI=vf["length"];
                    vn<vI;
                    vn++)vf[vn]["setRate"](vK);
                  }
                }
                ,vQ=J["getWinAmountBeforeMultiplier"](v1["dataSource"]);
                F["checkOperatorProfit"](vQ,v1["dataSource"])?v3["playWin"](H["InfoBoardType"]["SMALL_WIN"],J["getWinAmountBeforeMultiplier"](v1["dataSource"]),!0x1,vD,vw):vw();
              }
              ,function(vs){
                var w0=su;
                for(var vw=0x0,vQ=function(){
                  var sL=m;
                  vw===vA["length"]-0x1?vs&&vs():vw++;
                }
                ,vS=0x0;
                vS<vA["length"];
                vS++)vA[vS]["moveAndScaleMultiplier"](vQ);
              }
              ,function(vs){
                var w1=su;
                v6["playMultiplierEffect"](vA),vs&&vs();
              }
              ),N["delayCallback"](0.4),function(vs){
                var w2=su;
                if("qjjjp"==="JqMRD"){
                  var vw=this;
                  var vQ={
                  }
                  ;
                  vQ["opacity"]=0x0;
                  this['Xg']||(this['gy'](),this["windowPopoutHolder"]["stopAllActions"](),cc["tween"](this["windowPopoutHolder"])['to'](this["FADE_DURATION"],vQ)["start"](),this['Sy'](),this['ny']=w["delayCallback"](this["SHOW_INFO_INTERVAL"])(function(){
                    var w3=w2;
                    vw["checkIfCanShowInfo"]();
                  }
                  ));
                }
                else{
                  v7["playMultiplierFlyingEffect"](vA,vo,vs),v6["fadeOffMultiplierEffect"]();
                }
              }
              ,function(vs){
                var w4=su;
                if("nwxxj"!=="nwxxj"){
                  var vw=v1[vM];
                  vw["once"](Q["WebAudioEvent"]["SEEK"],function(){
                    var w5=w4;
                    vw['q'](H["AUDIO_ADAPTER_EVENT"]["SEEK"],+G);
                  }
                  ),vw["seek"](vX),vw["off"](R["WebAudioEvent"]["SEEK"]);
                }
                else{
                  v7["playFinalMultiplierFlyToInfobar"](v6["playInfobarEffect"]["bind"](v6),!0x1,vs);
                }
              }
              )(function(){
                var w6=su;
                v6["onDiscoBallMaskAnim"](),vX();
              }
              );
            }
            else vX();
            else{
              if("AvooY"!=="AvooY"){
                this['Te'](),this['al'](),this['ul'](),this['ll'](),this['fl'](this['nl']["run"]["bind"](this['nl']));
              }
              else{
                var vM=!!vl;
                v3["resetInfoboard"](vM),this["updateBalance"](),v0&&v0();
              }
            }
          }
        }
        ,P["prototype"]["playBigWin"]=function(L,v0,v1){
          var w7=sf;
          if("DVfoE"==="KThyw"){
            this["disableMouseHover"](),this["onHideMouseOverEffect"]&&this["onHideMouseOverEffect"](),this["onStopAllAnimations"]&&this["onStopAllAnimations"]();
          }
          else{
            var v2=this,v3=this["generalControllers"],v4=v3["infoboardController"],v5=v3["bigWinController"],v6=v3["clickEffectController"],v7=v3["slotController"],v8=v3["multiplierController"],v9=v3["multiplierNumberController"],vv=v3["dragonAvatarController"],vK=this["dataSource"]["transactionModel"],vD=vK["multiplierSize"],vm=vK["multiplier"],vl=vK["freeSpin"],vV=vK["totalWinAmount"],vX=!!vl,vA=function(){
              var w8=w7;
              var vs,vw,vQ;
              vs=!0x1,vw=J["getCostPerSpin"](),vQ=N["toDecimalWithExp"](0x32*vw,0x0),vl&&vV>=vQ&&(vs=!0x0),vv["playWin"](H["InfoBoardType"]["BIG_WIN"],vs),v4["playWin"](H["InfoBoardType"]["BIG_WIN"],L,!0x0,vm,function(){
              }
              ),q["playSfx"](W["GENERAL_AUDIO"]["infobarAfterBigwin"]),q["playSfx"](W["GENERAL_AUDIO"]["voxAfterBigwin"]),G["default"]["init"](v7["node"],v6),v2["updateBalance"](),N["delayCallback"](0x1)(v1);
            }
            ,vo=function(){
              var w9=w7;
              G["default"]["init"](v5["node"],v6),v5["play"](L,v0,vA);
            }
            ;
            if(this["checkIfGotMultiplier"](vD)){
              var vM=this["getMultiplierItem"]();
              N["sequenceCallback"](N["spawnCallback"](function(vs){
                var wv=w7;
                var vw=function(){
                  vs&&vs();
                }
                ,vQ=J["getWinAmountBeforeMultiplier"](v2["dataSource"]);
                F["checkOperatorProfit"](vQ,v2["dataSource"])?v4["playWin"](H["InfoBoardType"]["SMALL_WIN"],J["getWinAmountBeforeMultiplier"](v2["dataSource"]),!0x1,vm,vw):vw();
              }
              ,function(vs){
                var wK=w7;
                if("ZWUmc"==="aHIBf"){
                  'use strict';
                  var vf={
                  }
                  ;
                  vf["value"]=!0x0;
                  cc["_RF"]["push"](vK,"6dfbcU2JztKwJwq07s0yDy3","GApiClient.spec")||(v8["defineProperty"](v3,"__esModule",vf),vX["onRequestSent"]=R["onRequestReceived"]=void 0x0,Z["onRequestReceived"]=function(vn,vI){
                    var wD=wK;
                    var vR=J["get"]("automation")&&N["get"]("automation")["GameData"];
                    var vZ={
                    }
                    ;
                    vZ["error"]=vn;
                    vZ["result"]=vI;
                    vR&&vR["emit"]("RequestReceived",vZ);
                  }
                  ,vA["onRequestSent"]=function(){
                    var wm=wK;
                    var vn=J["get"]("automation")&&N["get"]("automation")["GameData"];
                    vn&&vn["emit"]("RequestSent");
                  }
                  ,cc["_RF"]["pop"]());
                }
                else{
                  for(var vw=0x0,vQ=function(){
                    var wl=wK;
                    vw===vM["length"]-0x1?vs&&vs():vw++;
                  }
                  ,vS=0x0;
                  vS<vM["length"];
                  vS++)vM[vS]["moveAndScaleMultiplier"](vQ);
                }
              }
              ,function(vs){
                var wV=w7;
                if("UiiRS"!=="UiiRS"){
                  return this['Il']["size"]()>0x0?this['Il']["get"]()["getComponent"]("MultiplierNumberItemController"):cc["instantiate"](this["multiplierPrefab"])["getComponent"]("MultiplierNumberItemController");
                }
                else{
                  v8["playMultiplierEffect"](vM),vs&&vs();
                }
              }
              ),N["delayCallback"](0.4),function(vs){
                var wX=w7;
                if("GXkmm"==="GXkmm"){
                  v9["playMultiplierFlyingEffect"](vM,vX,vs),v8["fadeOffMultiplierEffect"]();
                }
                else{
                  V["sequenceCallback"](this['He']["bind"](this),this['Ge']["bind"](this))(function(){
                    v4&&vV();
                  }
                  );
                }
              }
              ,function(vs){
                var wA=w7;
                v9["playFinalMultiplierFlyToInfobar"](v8["playInfobarEffect"]["bind"](v8),!0x0,vs);
              }
              )(function(){
                var wo=w7;
                v8["onDiscoBallMaskAnim"](),vo();
              }
              );
            }
            else vo();
          }
        }
        ,P["prototype"]["checkIfGotMultiplier"]=function(L){
          var wM=sf;
          return!!L["includes"](!0x0);
        }
        ,P["prototype"]["getMultiplierItem"]=function(){
          var ws=sf;
          var L=this["generalControllers"]["slotController"],v0=this["dataSource"]["transactionModel"],v1=v0["multiplierTrain"],v2=v0["freeSpin"],v3=L["getAllTrainSlotItem"](),v4=!!v2,v5=[];
          return v1["length"]%0x2==0x0?v4&&(v5=x["TWO_MULTIPLIER_INDEX"]):v5=v4?x["THREE_MULTIPLIER_INDEX"]:x["ONE_MULTIPLIER_INDEX"],v3["filter"](function(v6,v7){
            var ww=ws;
            if("CvAbf"!=="CvAbf"){
              this['U_']=w;
            }
            else{
              return v5["includes"](v7);
            }
          }
          );
        }
        ,P["prototype"]["renderFeatureBeforePrize"]=function(L){
          var wQ=sf;
          var v0=this["dataSource"]["transactionModel"],v1=v0["winLines"],v2=v0["previousWinPos"],v3=this["generalControllers"],v4=v3["paySelectEffectController"],v5=v3["slotTintController"];
          v1||v2||(v4["stopPaySelect"](),v5["fadeOut"](0.2)),L&&L();
        }
        ,P["prototype"]["renderFeatureAfterPrize"]=function(L){
          var wS=sf;
          if("pOBBQ"!=="pOBBQ"){
            this['oh']=void 0x0,this['rh']=void 0x0,this['hh']=void 0x0,this["_id"]=void 0x0,this['P']=void 0x0,this['ah']=0x0,this['uh']=0x0,this['lh']=0x0,this['fh']=0x0,this['dh']=void 0x0,this['vh']=0x0,this["_id"]=[],this['P']=[],this['rh']=U["data"];
            var v0=this['oh']=new cc["Node"]("LineController");
            v0["setParent"](z["holder"]);
            var v1=this['hh']=v0["addComponent"](B["LineGraphics"]);
            void 0x0!==j["srcBlendFactor"]&&(v1["srcBlendFactor"]=k["srcBlendFactor"]),void 0x0!==B["dstBlendFactor"]&&(v1["dstBlendFactor"]=T["dstBlendFactor"]),void 0x0!==v3["shader"]&&(v1["shader"]=H["shader"]),void 0x0!==v2["thickness"]&&(v1["lineWidth"]=P["thickness"]),void 0x0!==X["join"]&&(v1["lineJoin"]=L["join"]),void 0x0!==v0["cap"]&&(v1["lineCap"]=v1["cap"]),void 0x0!==v2["miterLimit"]&&(v1["miterLimit"]=v3["miterLimit"]),this['lh']=void 0x0!==v4["fillDuration"]?v5["fillDuration"]:v6,this['fh']=void 0x0!==v7["cycleDuration"]?v8["cycleDuration"]:v9,void 0x0!==vv["reversed"]&&(v1["isReversed"]=vK["reversed"]),void 0x0!==vD["premultiplyAlpha"]&&(v1["usePremultiplyAlpha"]=vm["premultiplyAlpha"]),v1["smoothness"]=void 0x0!==vl["smoothness"]?vV["smoothness"]:vX,v1["taper"]=void 0x0!==vA["taper"]?vo["taper"]:vM;
            var v2=vs["color"];
            if(void 0x0!==v2)if(vw["isArray"](v2))if(v2["length"]>=0x2){
              var v3=this['dh']=new cc["Texture2D"](),v4=vS["generateTextureData"](v2);
              v3["initWithData"](v4,cc["Texture2D"]["PixelFormat"]["RGBA8888"],v2["length"],0x1),v1["texture"]=v3,v1["useTexture"]=!0x0;
            }
            else v1["strokeColor"]=v2[0x0],v1["useTexture"]=!0x1;
            else v1["strokeColor"]=v2,v1["useTexture"]=!0x1;
            this["reset"]();
          }
          else{
            L&&L();
          }
        }
        ,P["prototype"]["showSettingMenu"]=function(){
          var wf=sf;
          var L=this["generalControllers"],v0=L["spinButtonController"],v1=L["settingMenuFooterController"];
          v0["show"](),k["setSettingMenuButtonsInteractable"](O["settingMenuHelper"],Q["gameDataSource"],!0x0),O["settingMenuHelper"]["setHidden"](!0x1),v1["returnHolder"]();
        }
        ,P["prototype"]["hideSettingMenu"]=function(){
          var wn=sf;
          if("yYZcn"==="yYZcn"){
            this["generalControllers"]["spinButtonController"]["disableButton"](),k["setSettingMenuButtonsInteractable"](O["settingMenuHelper"],Q["gameDataSource"],!0x1);
          }
          else{
            for(var L=0x0;
            L<A['GM']["length"];
            L++)if(R['GM'][L]["positionIndex"]===T){
              var v0=Q['GM'][L];
              v0["playWildWin"](),v0["tintWildItem"](!0x0,!0x0),v0["isAtBackground"]&&(v0["setIsAtBackground"]=!0x1,v0["node"]["removeFromParent"](!0x1),z["wildForegroundMask"]["node"]["addChild"](v0["node"]));
            }
          }
        }
        ,P["prototype"]["updateBalance"]=function(L){
          var wI=sf;
          if("GjvNr"==="oLddL"){
            if(this['X_'][A]){
              var v2=cc["instantiate"](this['X_'][Q])["getComponent"]("GenericSettingButton");
              return v2["onClick"]=z,this['ip'][x]=!0x1,this['sp'][I]=v2,v2;
            }
          }
          else{
            var v0=this["dataSource"]["playerModel"]["balance"],v1=this["dataSource"]["transactionModel"]["accumulatedWinAmount"];
            v1>0x0&&O["settingMenuHelper"]["setWinAmount"](v1),O["settingMenuHelper"]["setBalance"](v0),L&&L();
          }
        }
        ,P["prototype"]['$t']=function(){
          var wR=sf;
          var L=this["generalControllers"]["sureWinController"],v0=this["dataSource"]["systemModel"]["maxLineNumber"],v1=this["dataSource"]["transactionModel"],v2=v1["betSizeValue"]*v1["betLevelValue"]*v0*(L["isSureWin"]?0x5:0x1);
          return N["toDecimalWithExp"](v2,0x2);
        }
        ,P["prototype"]['Xt']=function(L){
          var wZ=sf;
          var v0=this['$t'](),v1=this["generalControllers"]["sureWinController"],v2=this["dataSource"]["transactionModel"]["multiplier"],v3=this["getWinThreshold"]();
          if(v2<=0x1&&L>=v3["bigWinThreshold"])q["playSfx"](W["GENERAL_AUDIO"]["winHighlightBigwin"]);
          else if(v2<=0x1&&v3["mediumWinThreshold"]&&L>=v3["mediumWinThreshold"]&&L<v3["bigWinThreshold"])q["playSfx"](W["GENERAL_AUDIO"]["prizeInfobarTotalwinMedwinOnly"]);
          else if(0x5*v0<=L){
            switch(q["playSfx"](W["GENERAL_AUDIO"]["winHighlight3"]),this['Qt']){
              case 0x1:B["voxHandler"]["playVox"]("voxWh3A");
              break;
              case 0x2:B["voxHandler"]["playVox"]("voxWh3B");
            }
            this['Qt']>=0x2?this['Qt']=0x1:this['Qt']++;
          }
          else if(0x5*v0>L&&v0<=L){
            switch(q["playSfx"](W["GENERAL_AUDIO"]["winHighlight2"]),this['Jt']){
              case 0x1:B["voxHandler"]["playVox"]("voxWh2A");
              break;
              case 0x2:B["voxHandler"]["playVox"]("voxWh2B");
              break;
              case 0x3:B["voxHandler"]["playVox"]("voxWh2C");
            }
            this['Jt']>=0x3?this['Jt']=0x1:this['Jt']++;
          }
          else{
            if("EeSxb"==="EeSxb"){
              q["playSfx"](W["GENERAL_AUDIO"]["winHighlight1"]);
              var v4=v1["isSureWin"]?0x2:0x0;
              switch(this['Yt']){
                case 0x1:B["voxHandler"]["playVox"]("voxWh1A");
                break;
                case 0x2+v4:B["voxHandler"]["playVox"]("voxWh1B");
                break;
                case 0x3+0x2*v4:B["voxHandler"]["playVox"]("voxWh1C");
              }
              this['Yt']>=0x3+0x3*v4?this['Yt']=0x1:this['Yt']++;
            }
            else{
              var v5=v4["settingMenuHelper"]["betLevelValue"]*T["settingMenuHelper"]["betSizeValue"]*v1["settingMenuHelper"]["betLineValue"];
              return w&&(v5*=Q["sureWin"]["betMultiplier"]),z["toDecimalWithExp"](v5,0x2);
            }
          }
        }
        ,P["prototype"]["getWinThreshold"]=function(){
          var wH=sf;
          if("CGBLN"==="BHazI"){
            this["removeItemAtBottom"](),V=X[A["length"]-0x1];
          }
          else{
            return z["getWinThresholds"](this["dataSource"]);
          }
        }
        ,P;
      }
      else{
        R(),T["playSfx"](A["GENERAL_AUDIO"]["bgmFsIntro"]),w["delayCallback"](5.59)(function(){
          x&&I();
        }
        );
      }
    }
    ());
    A["default"]=T,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["BaseUIHelper"]=module.exports;
}).call(this);
