// Restored from the original Cocos module factory: SlotHandler
(function(){
var K=require;
var V=module;
var X=exports;

  'use strict';
  var iB=lf;
  if(!cc["_RF"]["push"](V,"c059bMD6MlB24L6QTq3K0Rf","SlotHandler")){
    if("DvVEK"!=="HvtWP"){
      var A={
      }
      ;
      A["value"]=!0x0;
      Object["defineProperty"](X,"__esModule",A),X["SlotHandler"]=void 0x0;
      var M=require("./SlotGenerator"),w=require("./SlotHelper"),Q=require("./GSlotItem"),S=require("./GSlotHelper"),I=require("./GSlotItemPool"),R=require("./SlotProperties"),Z=require("./GSlotView"),H=require("./SlotDataHandler"),G=require("./Utils"),O=(function(){
        var ik=iB;
        function C(){
          var ij=m;
          this['kc']=void 0x0,this['PS']=void 0x0,this['hd']=void 0x0,this['fd']=void 0x0,this['dd']=void 0x0,this['xc']=!0x1,this['RS']=!0x1,this['DS']=!0x1,this['sd']=void 0x0,this['Pe']=void 0x0,this['Le']=void 0x0,this['US']=void 0x0,this['kS']=void 0x0,this['jS']=void 0x0,this['xS']=void 0x0,this['WS']=void 0x0,this['FS']=void 0x0,this['VS']=void 0x0,this['zS']=void 0x0,this['qf']=void 0x0,this['qS']=void 0x0,this['KS']=[],this['YS']=void 0x0,this['$f']=void 0x0,this['vd']=void 0x0,this["isFastSpinning"]=!0x1,this["isReelStopped"]=[!0x0,!0x0,!0x0,!0x0,!0x0];
        }
        return C["prototype"]["init"]=function(Y){
          var ig=ik;
          if("flrSk"==="nYlql"){
            V["retrieveTransitionCallback"](),X&&A();
          }
          else{
            var N=this,y=this['Le']=Y["column"],x=this['Pe']=Y["row"],q=Y["slotItemSize"]["height"],W=Y["slotItemSize"]["width"],F=this['xS']=Y["maxSpeed"],J=cc["size"](W,q),E=this['WS']=__assign(__assign({
            }
            ,Y["startScrollerConfig"]),{
              'maxSpeed':F}
            ),U=__assign(__assign({
            }
            ,Y["stopScrollerConfig"]),{
              'maxSpeed':F}
            );
            this['FS']=Y["turboSpeedFactor"],this['VS']=Y["turboStartScrollerConfig"],this['zS']=Y["scrollInterval"],this['qf']=Y["stopScrollInterval"],this['qS']=Y["interruptScrollStopScrollerConfig"],this["onInterruptCallback"]=Y["onInterruptCallbackWrapper"],this["onReelReachBottomCallback"]=Y["onReelReachBottomCallbackWrapper"];
            var z=Y["containerNode"];
            z["height"]=q*x,z["width"]=W*y;
            var B={
            }
            ;
            B["containerNode"]=z;
            B["numberOfColumn"]=y;
            B["maskMargin"]=Y["maskMargin"];
            B["dontGenerateMask"]=Y["dontGenerateMask"];
            B["slotView"]=Z["default"];
            var j=this['US']=M["generateSlot"](B);
            this['US']["mask"]["node"]["height"]+=R["EXTENDED_HEIGHT_MASK"];
            var k=this['kc']=new S["default"](),T=new I["default"]();
            this['KS']=Y["reelData"],k["init"]({
              'slotItem':Q["default"],'slotItemPool':T,'numberOfColumn':y,'numberOfRow':x,'topBufferRow':Y["topExtraBufferRow"],'bottomBufferRow':Y["bottomExtraBufferRow"],'sortBottomItemToFront':!0x0,'getSymbolZOrder':this['JS']["bind"](this),'stopScroller':Y["stopScroller"],'startScrollerConfig':E,'stopScrollerConfig':U,'reelData':Y["reelData"],'symbolSize':J,'normalSymbolScale':Y["symbolNormalScale"],'blurSymbolScale':Y["symbolBlurScale"],'slotViews':j["slotViews"],'slotScrollerController':j["slotScrollerController"],'normalSymbolSpriteFrame':Y["normalSymbolSpriteFrame"],'blurSymbolSpriteFrame':Y["blurSymbolSpriteFrame"],'getRandomSymbol':Y["getRandomSymbol"],'calculateStopIndexOffset':Y["calculateStopIndexOffset"],'calculateStopDistanceIndexOffset':Y["calculateStopDistanceIndexOffset"],'runScroller':this['Qc']["bind"](this),'blurSpeedFactor':Y["blurSpeedFactor"],'unblurSpeedFactor':Y["unblurSpeedFactor"],'slotDataHandler':new H["default"](),'spinType':Y["spinType"]}
            ),k["setOnReelReachBottomCallback"](this['BS']["bind"](this)),k["setOnReelStopCallback"](function(P){
              var iT=ig;
              if("uhSpr"!=="DMkbr"){
                var L=Y["onReelStopCallbackWrapper"];
                L&&L(P),N['zf'](P),N["isReelStopped"][P]=!0x0;
              }
              else{
                q["mainUIFrameAnimArr"][V]["play"]();
              }
            }
            ),k["setOnSlotStopCallback"](function(){
              var iu=ig;
              if("xqBhv"==="xqBhv"){
                var P=Y["onSpinStopCallbackWrapper"];
                P&&P(),N['rd']();
              }
              else{
                var L=this;
                void 0x0===A&&(Q=0x2);
                var v0=this['Op'];
                this['Op']=void 0x0,v0&&v0(),this["featureBuyToast"]["active"]=!0x0,cc["Tween"]["stopAllByTarget"](this["featureBuyToast"]),cc["Tween"]["stopAllByTarget"](this["featureBuyTurboSprite"]["node"]),this["featureBuyTurboSprite"]["node"]["active"]=!0x1,this["featureBuyTurboSprite"]["node"]["opacity"]=0x0,v0||(this["featureBuyToast"]["opacity"]=0x1),this["featureBuyToastLabel"]["string"]=M,this['Op']=L["delayCallback"](0x0)(function(){
                  var ir=iu;
                  var v1={
                  }
                  ;
                  v1["scale"]=1.2;
                  var v2={
                  }
                  ;
                  v2["scale"]=0x1;
                  var v3={
                  }
                  ;
                  v3["opacity"]=0x0;
                  L["featureBuyToastBg"]["width"]=L["featureBuyToastLabel"]["node"]["width"]-0x32,L["featureBuyToastBg"]["height"]=L["featureBuyToastLabel"]["node"]["height"]+0x28,L["featureBuyToast"]["opacity"]=0xff,cc["tween"](L["featureBuyToast"])['to'](0.1,v1)['to'](0.1,v2)["delay"](L)['to'](0.3,v3)["call"](function(){
                    L['Op']=void 0x0;
                  }
                  )["start"]();
                }
                );
              }
            }
            ),this['QS']();
          }
        }
        ,C["prototype"]['QS']=function(){
        }
        ,C["prototype"]['ZS']=function(){
        }
        ,Object["defineProperty"](C["prototype"],"onReelStart",{
          'set':function(Y){
            this['PS']=Y;
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](C["prototype"],"onSpinStop",{
          'set':function(Y){
            var ia=ik;
            if("xBSed"==="xBSed"){
              this['hd']=Y;
            }
            else{
              try{
                Z&&!H["done"]&&(G=O["return"])&&C["call"](Y);
              }
              finally{
                if(p)throw N["error"];
              }
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](C["prototype"],"onFastScrollEffectStart",{
          'set':function(Y){
            this['fd']=Y;
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](C["prototype"],"onFastScrollEffectStop",{
          'set':function(Y){
            var iP=ik;
            if("jLUJI"!=="Fbswj"){
              this['dd']=Y;
            }
            else{
              this['Tt']();
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](C["prototype"],"allSymbolIndexList",{
          'set':function(Y){
            this['YS']=Y;
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),C["prototype"]["getSlotItemByReels"]=function(Y){
          var ii=ik;
          return this['kc']["getSlotItemByReel"](Y);
        }
        ,C["prototype"]['zf']=function(){
        }
        ,C["prototype"]['rd']=function(){
          var iL=ik;
          if("jjeLb"==="jjeLb"){
            this['sd']=void 0x0,this['hd']&&this['hd']();
          }
          else{
            return this['US']["mask"];
          }
        }
        ,C["prototype"]['BS']=function(Y){
          var L0=ik;
          this['xc']||this["onReelReachBottomCallback"]&&this["onReelReachBottomCallback"](Y,this["getSlotItemByReels"](Y));
        }
        ,C["prototype"]["reloadData"]=function(Y){
          var L1=ik;
          var p=this['kc'];
          this['ed'](Y),p["reloadSlot"]();
        }
        ,C["prototype"]["spin"]=function(Y,p){
          var L2=ik;
          if("LrQMv"==="LrQMv"){
            void 0x0===Y&&(Y=!0x1),this['ZS'](),this['$f']=p;
            var N=this['kc'];
            if(this['RS']!==Y){
              if("JXirQ"==="djEqc"){
                A["stopBigWinBgm"](),this["currentPrizeState"],x["BIG_WIN_PRIZE_STATE"]["BIG_WIN"],M["cameraEffect"]["shakeOnce"](),this['ue'](),N&&w();
              }
              else{
                this['RS']=Y;
                for(var y=this['xS']*(Y?this['FS']:0x1),d=Y?this['VS']:this['WS'],x=0x0;
                x<this['Le'];
                x++)N["setStartScrollerConfig"](x,__assign({
                  'maxSpeed':y}
                ,d)),N["setStopScrollerConfig"](x,{
                  'maxSpeed':y}
                );
              }
            }
            N["startScroll"](p),this['DS']=!0x1,this['xc']=!0x1,this['sd']=void 0x0,this['od'](),Y&&this["setFastStop"](!0x1);
          }
          else{
            this["node"]["opacity"]=0xff,this["secondRing"]["stopAllActions"](),this["secondRing"]["angle"]=0x0,this["secondRing"]["opacity"]=0x0,this["ringEffect"]["stopAllActions"](),this["ringEffect"]["angle"]=0x0,this["ringEffect"]["opacity"]=0x0,this["circleGlow"]["stopAllActions"](),this["circleGlow"]["opacity"]=0x0,this["stayEffectAnim"]["stop"](),this["stayEffectAnim"]["setCurrentTime"](0x0),this["stayEffectAnim"]["node"]["stopAllActions"](),this["stayEffectAnim"]["node"]["opacity"]=0x0,this["enterEffectAnim"]["stop"](),this["enterEffectAnim"]["setCurrentTime"](0x0),this["symbolSprite"]["node"]["stopAllActions"](),this["symbolSprite"]["node"]["scale"]=0x1,this["stayParticleAnim"]["stop"](),this["stayParticleAnim"]["setCurrentTime"](0x0),this["stayParticleAnim"]["node"]["stopAllActions"](),this["stayParticleAnim"]["node"]["opacity"]=0x0,this["enterParticleAnim"]["stop"](),this["enterParticleAnim"]["setCurrentTime"](0x0),this['Ov'](),this["node"]["opacity"]=0xff,this["symbolSpine"]["clearTracks"](),this["symbolSpine"]["setToSetupPose"](),this["symbolSpine"]["skeletonData"]=void 0x0,this["symbolSpine"]["node"]["stopAllActions"](),this["symbolSpine"]["node"]["opacity"]=0xff;
          }
        }
        ,C["prototype"]["stopSpin"]=function(){
          var L3=ik;
          if("OBNLY"!=="DFcjO"){
            this['kc']["stopScroll"](this['$f']);
          }
          else{
            var Y;
            (Y=this['ka'](Y,p))&&this['Oi'](Y),(N=this['pi']["getItem"](this,y))&&(d["lv_type"],x['x']=0x0,q['y']=W-R["height"]*F["anchorY"],b["listViewIndex"]=J,S+=M["height"],this["content"]["addChild"](E),U["push"](z),B=j(k),g++);
          }
        }
        ,C["prototype"]["setReelData"]=function(Y,p,N,y){
          this['ed'](Y,p,N,y);
        }
        ,C["prototype"]["setFastStop"]=function(Y){
          var L4=ik;
          if("pnmFU"!=="BWBFZ"){
            void 0x0===Y&&(Y=!0x1),this['DS']=Y,this['xc']=!0x0;
          }
          else{
            this["node"]["active"]=!0x0,this["isBigWinPlaying"]=!0x0,this["winAmount"]=R,this["winThreshold"]=Z,this["onBigWinCompleted"]=H,this["onTransitionComplete"]=void 0x0;
            var p=this["timedNumberRollController"];
            var N={
            }
            ;
            N["bigWinThreshold"]=Y["bigWinThreshold"];
            N["megaWinThreshold"]=p["megaWinThreshold"];
            N["superMegaWinThreshold"]=N["superMegaWinThreshold"];
            N["bigWinDuration"]=this["config"]["BIG_WIN_ROLL_DURATION"];
            N["megaWinDuration"]=this["config"]["MEGA_WIN_ROLL_DURATION"];
            N["superMegaWinDuration"]=this["config"]["SUPER_MEGA_WIN_ROLL_DURATION"];
            N["totalWin"]=y;
            p&&(p["setNumbersCallback"]([G["bigWinThreshold"],O["megaWinThreshold"],C["superMegaWinThreshold"]]),p["init"](N)),this["scheduleOnce"](function(){
              var L5=L4;
              p["scheduleOnce"](function(){
                var L6=L5;
                E["skipButtonActive"](),U['ft']();
              }
              ,S["config"]["SKIP_ROLL_DELAY"]),M['vt']();
            }
            ,this["config"]["SHOW_BIG_WIN_DELAY"]);
          }
        }
        ,C["prototype"]["unsetFastStop"]=function(){
          this['DS']=!0x1,this['xc']=!0x1;
        }
        ,C["prototype"]["fastStop"]=function(){
          this['xc']=!0x0,this['XS'](),this['Zf']();
        }
        ,C["prototype"]['XS']=function(){
        }
        ,C["prototype"]["getFastStop"]=function(){
          return this['xc'];
        }
        ,C["prototype"]["getRespinColumn"]=function(){
          var L7=ik;
          if("NHqfs"==="orTpG"){
            A?Q(function(){
              var L8=L7;
              Q["isStateRunning"]&&S['B']();
            }
            ):w['B']();
          }
          else{
            return this['$f'];
          }
        }
        ,C["prototype"]["changeSymbol"]=function(Y,p){
          var L9=ik;
          this['kc']["changeSymbol"](Y,p);
        }
        ,C["prototype"]["getSlotItemsWorldPosition"]=function(Y){
          var Lv=ik;
          var p;
          return(p=this['kc'])["getItemsWorldPositionAR"]["apply"](p,__spread(Y));
        }
        ,C["prototype"]["setSlotItemsVisible"]=function(Y,p){
          var LK=ik;
          if("IANfq"==="sXImr"){
            this["changeButtonPressedColor"](K);
          }
          else{
            var N;
            (N=this['kc'])["setItemsVisible"]["apply"](N,__spread([Y],p));
          }
        }
        ,C["prototype"]["getSlotItemByIndices"]=function(Y){
          var LD=ik;
          var p;
          return(p=this['kc']["slotItemHandler"])["getSlotItems"]["apply"](p,__spread(Y));
        }
        ,Object["defineProperty"](C["prototype"],"mask",{
          'get':function(){
            var Lm=ik;
            return this['US']["mask"];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](C["prototype"],"slotViewNode",{
          'get':function(){
            var Ll=ik;
            return this['US']["slotScrollerController"]["node"];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](C["prototype"],"scrollInterval",{
          'get':function(){
            return this['zS'];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),C["prototype"]['JS']=function(Y){
          var LV=ik;
          switch(Y){
            case R["SLOT_INDEX"]["WILD"]:return 0x2;
            case R["SLOT_INDEX"]["SCATTER"]:return 0x3;
            default:return 0x1;
          }
        }
        ,C["prototype"]['Qc']=function(Y,p){
          var LX=ik;
          return Y===w["SlotState"]["START"]?this['Zc'](p):Y===w["SlotState"]["STOP"]?this['Xc'](p):void 0x0;
        }
        ,C["prototype"]['Zc']=function(Y){
          var LA=ik;
          var p=this,N=this['PS'];
          if(!this['RS']&&0x0!==this['zS']&&void 0x0===this['$f']){
            if("GaSKl"==="ixbXn"){
              var q;
              return(q=V["call"](this,X)||this)[A['xh']]=null,q['qh']=[],q['Kh']=0x0,q;
            }
            else{
              var y=0x0,d=this['Xf'](function(q,W){
                var Lo=LA;
                if("AAqby"==="ZBuDZ"){
                  this["getMaterial"](0x0)["define"]("isReversed",K);
                }
                else{
                  Y(q),N&&N(q),y++,p["isReelStopped"][q]=!0x1,W();
                }
              }
              ,this['zS'],this['Le']);
              return function(){
                d();
                for(var q=y;
                q<p['Le'];
                q++)N&&N(q);
              }
              ;
            }
          }
          for(var x=0x0;
          x<this['Le'];
          x++)Y(x),N&&N(x);
        }
        ,C["prototype"]['Xc']=function(Y){
          var LM=ik;
          if("UYaNC"==="zOLlN"){
            A["fadeOffMultiplierFireEffect"](),Q["delayCallback"](0.2)(function(){
              var Ls=LM;
              Q["cleanUpAllEffects"](),S&&O();
            }
            );
          }
          else{
            var p=this;
            if(this['xc'])this['Zf']();
            else{
              var N;
              N=function(d,x){
                p['xc']?p['Zf']():(Y(d),x&&x());
              }
              ;
              var y=this['Xf'](N,this['qf'],this['Le']);
              this['sd']=y;
            }
          }
        }
        ,C["prototype"]['Zf']=function(){
          var Lw=ik;
          if(void 0x0===this['$f'])for(var Y=0x0;
          Y<this['Le'];
          Y++)this['kc']["scrollerAtIndex"](Y)["updateRunTimeConfig"](this['qS']);
          else this['kc']["scrollerAtIndex"](this['$f'])["updateRunTimeConfig"](this['qS']);
          this['kc']["instantStopScroll"](this['$f']),this['vd']&&this['vd']();
          var p=this['sd'];
          p&&p(),this['kc']["reloadSlot"](),this["isFastSpinning"]=!0x1,this["onInterruptCallback"]&&this["onInterruptCallback"](this['kc']["slotItemHandler"]["getSlotItems"]());
        }
        ,C["prototype"]['ed']=function(Y){
          var LQ=ik;
          this['KS']=Y,this['kc']["setReelData"](Y);
        }
        ,C["prototype"]['od']=function(){
        }
        ,C["prototype"]['Xf']=function(Y,p,N,y){
          var Ln=ik;
          var d=0x0,x=0x0,q=function(){
            var LS=m;
            if("ozqfw"!=="ozqfw"){
              var F=this["content"]["children"][0x0]["children"][0x0]["cellIndex"]-0x1;
              if(0x2===this["currIndex"])return this["currIndex"]-=0x1,this['Mi'](this["currIndex"]),void(this["nextAppearTarget"]&&this["nextAppearTarget"](this["constChildList"][this["content"]["children"][this["currIndex"]]["slotID"]]["cellIndex"]));
              if(F<0x0)0x0===this["currIndex"]?(this["closeFromLeft"]&&this["closeFromLeft"](),this['Mi'](this["currIndex"])):(this["currIndex"]=0x0,this['Mi'](this["currIndex"]),this["cancelCloseBook"]&&this["cancelCloseBook"](),this["nextAppearTarget"]&&this["nextAppearTarget"](this["constChildList"][this["content"]["children"][this["currIndex"]]["slotID"]]["cellIndex"]));
              else{
                for(var b=0x0;
                b<this["content"]["children"]["length"];
                b++)if(b===this["content"]["children"]["length"]-0x1){
                  F<0x0&&(F=this['Ci']-0x1),this['Oi'](this["content"]["children"][b]["children"][0x0]);
                  var J=this['pi']["getItem"](this,F,this['Si']);
                  this["constChildList"][this["content"]["children"][b]["slotID"]]=J,this["constChildList"][this["content"]["children"][b]["slotID"]]["cellIndex"]=F,this["content"]["children"][b]["zIndex"]=0x0,J["parent"]=this["content"]["children"][b];
                }
                else this["content"]["children"][b]["zIndex"]+=0x1;
                this["resetLayout"]=!0x0,this["changeIndexTo"]=0x0,this["currIndex"]-=0x1,this["nextAppearTarget"]&&this["nextAppearTarget"](this["constChildList"][this["content"]["children"][this["currIndex"]]["slotID"]]["cellIndex"]),this["contentLayout"]["updateLayout"](),this["content"]['x']=this["content"]['x']+this["itemOffSet"],this["snapDone"]=!0x1,this["currIndex"]=this["middleIndex"];
              }
            }
            else{
              ++x===N&&y&&y();
            }
          }
          ,W=function(){
            var Lf=m;
            if("oYobk"==="oYobk"){
              Y(d,q),d++;
            }
            else{
              return G["setFunctionalRow"](V);
            }
          }
          ;
          return W(),N>=0x2&&G["getSharedScheduler"]()["schedule"](W,p,N-0x2),function(){
            var LI=Ln;
            N>=0x2&&G["getSharedScheduler"]()["unschedule"](W),y=void 0x0;
          }
          ;
        }
        ,C;
      }
      ());
      X["SlotHandler"]=O,cc["_RF"]["pop"]();
    }
    else{
      this['w_']=K;
    }
  }

window.__FD_MODULES["SlotHandler"]=module.exports;
}).call(this);
