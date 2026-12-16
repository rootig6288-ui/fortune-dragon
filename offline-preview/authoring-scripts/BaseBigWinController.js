// Restored from the original Cocos module factory: BaseBigWinController
(function(){
var l=require;
var V=module;
var X=exports;

  'use strict';
  var oN=lf;
  if(!cc["_RF"]["push"](V,"4c151Q+8D5HTYRTtTbRHfwU","BaseBigWinController")){
    if("gFebt"!=="gFebt"){
      this["spinButtonController"]["setOnClickCallback"](this["onClickSpinButton"]["bind"](this,S["SpinTrigger"]["CLICK"]));
    }
    else{
      var A={
      }
      ;
      A["value"]=!0x0;
      Object["defineProperty"](X,"__esModule",A),X["BIG_WIN_PRIZE_STATE"]=void 0x0;
      var M,w=require("./AnalyticsHelper"),Q=require("./GameEventHandler");
      (function(G){
        var oy=oN;
        G[G["BIG_WIN"]=0x0]="BIG_WIN",G[G["MEGA_WIN"]=0x1]="MEGA_WIN",G[G["SUPER_MEGA_WIN"]=0x2]="SUPER_MEGA_WIN",G[G["NONE"]=0x3]="NONE";
      }
      (M=X["BIG_WIN_PRIZE_STATE"]||(X["BIG_WIN_PRIZE_STATE"]={
      }
      )));
      var S={
      }
      ;
      S["SHOW_BIG_WIN_DELAY"]=0x1;
      S["SKIP_ROLL_DELAY"]=0.7;
      S["DISMISS_BIG_WIN_DELAY"]=0x0;
      S["AUTO_DISMISS_BIG_WIN_DELAY"]=0x6;
      S["BIG_WIN_ROLL_DURATION"]=[3.806,3.582];
      S["MEGA_WIN_ROLL_DURATION"]=[3.582,3.582];
      S["SUPER_MEGA_WIN_ROLL_DURATION"]=[7.164,5.37];
      var f=S,I=cc["_decorator"],R=I["ccclass"],Z=I["property"],H=function(G){
        var ot=oN;
        function O(){
          var od=m;
          var C=null!==G&&G["apply"](this,arguments)||this;
          return C["screenTintNode"]=void 0x0,C["titleHolder"]=void 0x0,C["titleSpriteNode"]=void 0x0,C["numberHolder"]=void 0x0,C["numberDisplayNode"]=void 0x0,C["timedNumberRollNode"]=void 0x0,C["numberDisplayController"]=void 0x0,C["timedNumberRollController"]=void 0x0,C["spaceBarInterrupter"]=void 0x0,C["skipHandler"]=void 0x0,C["isBigWinPlaying"]=!0x1,C["isCounting"]=!0x1,C["currentTransitionState"]=void 0x0,C["titleSpriteFrameList"]=[],C["titleSprite"]=void 0x0,C["lastValue"]=0x0,C["winAmount"]=0x0,C["currentPrizeState"]=void 0x0,C["previousPrizeState"]=void 0x0,C["winThreshold"]=void 0x0,C["unsubscribeSkip"]=void 0x0,C["onTransitionComplete"]=void 0x0,C["onBigWinCompleted"]=void 0x0,C["config"]=f,C;
        }
        return __extends(O,G),O["prototype"]["init"]=function(){
          var ox=ot;
          var C,Y,p;
          this["node"]["active"]=!0x1,this["numberDisplayController"]=null===(C=this["numberDisplayNode"])||void 0x0===C?void 0x0:C["getComponent"]("NumberDisplayController"),this["timedNumberRollController"]=null===(Y=this["timedNumberRollNode"])||void 0x0===Y?void 0x0:Y["getComponent"]("TimedWinRollController"),this["titleSprite"]=null===(p=this["titleSpriteNode"])||void 0x0===p?void 0x0:p["getComponent"]("cc.Sprite"),this["initBigWinControllerNodes"]({
            'skipButtonNode':this["node"]}
          ),this["extraInitialization"](),this['lt'](),this["node"]["active"]=!0x1;
        }
        ,O["prototype"]["destroy"]=function(){
          var oq=ot;
          return this['lt'](),this["node"]["destroy"](),G.prototype.destroy.call(this);
        }
        ,O["prototype"]["setBigWinConfig"]=function(C){
          var oW=ot;
          this["config"]=C?__assign(__assign({
          }
          ,f),C):f;
        }
        ,O["prototype"]["setSkipPlayHandler"]=function(C,Y){
          var oh=ot;
          this["spaceBarInterrupter"]=C,this["skipHandler"]=Y;
        }
        ,O["prototype"]["play"]=function(C,Y,p){
          var oF=ot;
          var N=this;
          if(!0x0!==this["isBigWinPlaying"]){
            this["node"]["active"]=!0x0,this["isBigWinPlaying"]=!0x0,this["winAmount"]=C,this["winThreshold"]=Y,this["onBigWinCompleted"]=p,this["onTransitionComplete"]=void 0x0;
            var y=this["timedNumberRollController"];
            y&&(y["setNumbersCallback"]([Y["bigWinThreshold"],Y["megaWinThreshold"],Y["superMegaWinThreshold"]]),y["init"]({
              'bigWinThreshold':Y["bigWinThreshold"],'megaWinThreshold':Y["megaWinThreshold"],'superMegaWinThreshold':Y["superMegaWinThreshold"],'bigWinDuration':this["config"]["BIG_WIN_ROLL_DURATION"],'megaWinDuration':this["config"]["MEGA_WIN_ROLL_DURATION"],'superMegaWinDuration':this["config"]["SUPER_MEGA_WIN_ROLL_DURATION"],'totalWin':C}
            )),this["scheduleOnce"](function(){
              var ob=oF;
              if("QRzwd"==="QRzwd"){
                N["scheduleOnce"](function(){
                  var oJ=ob;
                  N["skipButtonActive"](),N['ft']();
                }
                ,N["config"]["SKIP_ROLL_DELAY"]),N['vt']();
              }
              else{
                var d=V["get"]("bvframework")["GamePluginModel"];
                X["exports"]["default"]=d,A["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
              }
            }
            ,this["config"]["SHOW_BIG_WIN_DELAY"]);
          }
        }
        ,O["prototype"]['vt']=function(){
          var oc=ot;
          var C;
          this["isCounting"]=!0x0,null===(C=this["timedNumberRollController"])||void 0x0===C||C["play"](this["onValueReached"]["bind"](this)),this["currentPrizeState"]=M["BIG_WIN"],this["currentTransitionState"]=void 0x0,this["node"]["opacity"]=0xff,this['_t'](!0x0);
        }
        ,O["prototype"]["onValueReached"]=function(C){
          var oe=ot;
          var Y=this["winThreshold"];
          C!==this["lastValue"]&&(this["lastValue"]=C,C===Y["megaWinThreshold"]?(this["currentPrizeState"]=M["MEGA_WIN"],this['_t']()):C===Y["superMegaWinThreshold"]&&(this["currentPrizeState"]=M["SUPER_MEGA_WIN"],this['_t']()),C===this["winAmount"]&&(this["isCounting"]=!0x1,this["onValueReachedFx"](),this["scheduleOnce"](this['pt'],this["getAutoDismissDelay"]())));
        }
        ,O["prototype"]['pt']=function(){
          var oE=ot;
          if("dpKsD"==="dpKsD"){
            var C=this;
            var Y={
            }
            ;
            Y["displayState"]="WillEnd";
            Y["effectType"]="BigWin";
            this["fadeOutEffect"](function(){
              var oU=oE;
              C['lt'](),C["skipHandler"]&&C["skipHandler"]["removeEvent"](C["node"]),C["node"]["active"]=!0x1;
              var p=C["onBigWinCompleted"];
              C["onBigWinCompleted"]=void 0x0,p&&p();
            }
            ),Q["emitGameEffectStateChangedEvent"](Y);
          }
          else{
            this['ES']=S;
          }
        }
        ,O["prototype"]['lt']=function(){
          var oz=ot;
          this["isBigWinPlaying"]=!0x1,this["isCounting"]=!0x1,this["titleSprite"]&&(this["titleSprite"]["spriteFrame"]=void 0x0),this["lastValue"]=void 0x0,this["currentPrizeState"]=this["previousPrizeState"]=void 0x0,this["numberDisplayController"]&&this["numberDisplayController"]["clear"](),this["unschedule"](this['ft']),this["unschedule"](this['pt']),this['bt'](),this["clearEffect"]();
        }
        ,O["prototype"]['_t']=function(C){
          var oB=ot;
          var Y=this;
          void 0x0===C&&(C=!0x1),C?(this["currentTransitionState"]=this["previousPrizeState"]=M["BIG_WIN"],this["playFirstTimeEffect"](function(){
            var oj=oB;
            Y["currentTransitionState"]=void 0x0;
          }
          )):this['St']();
        }
        ,O["prototype"]['St']=function(){
          var ok=ot;
          var C=this,Y=this["previousPrizeState"],p=this["currentPrizeState"];
          this["currentTransitionState"]&&p===this["currentTransitionState"]?this["skipToSameStateWhenTransitioning"](p):(this["currentTransitionState"]=this["previousPrizeState"]=p,this["playTransitionEffect"](Y,p,!this["isCounting"],this["lastValue"]===this["winAmount"],function(){
            var og=ok;
            C["changeTitleSpriteFrame"](p);
          }
          ,function(){
            var oT=ok;
            if("dDwyo"!=="cslgR"){
              C["currentTransitionState"]=void 0x0;
              var N=C["onTransitionComplete"];
              C["onTransitionComplete"]=void 0x0,N&&N();
            }
            else{
              var y=y['X'];
              y&&y(),w['X']=void 0x0,Q['X']=S["sequenceCallback"](f['ut']["bind"](w),I["delayCallback"](6.3))(R);
            }
          }
          ));
        }
        ,O["prototype"]["changeTitleSpriteFrame"]=function(C){
          var ou=ot;
          var Y=this["titleSpriteFrameList"][C];
          this["titleSprite"]&&(this["titleSprite"]["spriteFrame"]=Y);
        }
        ,O["prototype"]["onValueReachedFx"]=function(){
          var or=ot;
          var C=this;
          this['bt'](),this["currentTransitionState"]?this["onTransitionComplete"]=function(){
            var oa=or;
            var Y={
            }
            ;
            Y["displayState"]="DidUpdate";
            Y["effectType"]="BigWin";
            Q["emitGameEffectStateChangedEvent"](Y),C["skipAnimationActive"](),C["scheduleOnce"](C['ft'],C["config"]["DISMISS_BIG_WIN_DELAY"]);
          }
          :this["playValueReachedEffect"](this["currentPrizeState"],function(){
            var oP=or;
            var Y={
            }
            ;
            Y["displayState"]="DidUpdate";
            Y["effectType"]="BigWin";
            Q["emitGameEffectStateChangedEvent"](Y),C["skipAnimationActive"](),C["scheduleOnce"](C['ft'],C["config"]["DISMISS_BIG_WIN_DELAY"]);
          }
          );
        }
        ,O["prototype"]['ft']=function(){
          var oi=ot;
          var C,Y;
          this["unsubscribeSkip"]&&this["unsubscribeSkip"](),this["unsubscribeSkip"]=null===(C=this["skipHandler"])||void 0x0===C?void 0x0:C["subscribeOnce"](this["skipPlay"]["bind"](this)),this["enableCustomSkipEvent"](),null===(Y=this["spaceBarInterrupter"])||void 0x0===Y||Y["subscribeEventInterrupter"]("big_win",this["node"],this["skipPlay"]["bind"](this));
        }
        ,O["prototype"]["enableCustomSkipEvent"]=function(){
        }
        ,O["prototype"]['bt']=function(){
          var oL=ot;
          var C;
          this["unsubscribeSkip"]&&this["unsubscribeSkip"](),this["unsubscribeSkip"]=void 0x0,this["disableCustomSkipEvent"](),null===(C=this["spaceBarInterrupter"])||void 0x0===C||C["unsubscribeEventInterrupter"]("big_win");
        }
        ,O["prototype"]["disableCustomSkipEvent"]=function(){
        }
        ,O["prototype"]["skipPlay"]=function(){
          var M0=ot;
          if("DnUnT"==="XCLJu"){
            l["length"]>0x0&&(this['qd']["showLines"](V),this['qd']["reset"]());
          }
          else{
            var C,Y,p,N=this;
            if(this['bt'](),this["commonSkipAction"](),this["isBigWinPlaying"]&&this["isCounting"]){
              var y=this["winAmount"],d=this["winThreshold"];
              this["isCounting"]=!0x1,y>=d["superMegaWinThreshold"]?this["currentPrizeState"]=M["SUPER_MEGA_WIN"]:y>=d["megaWinThreshold"]&&(this["currentPrizeState"]=M["MEGA_WIN"]),null===(C=this["numberDisplayNode"])||void 0x0===C||C["stopAllActions"](),this["onTransitionComplete"]=function(){
                var M1=M0;
                if("oyXBv"!=="NAsiW"){
                  var x={
                  }
                  ;
                  x["displayState"]="DidUpdate";
                  x["effectType"]="BigWin";
                  N["skipAnimationActive"](),N["scheduleOnce"](N['ft'],N["config"]["DISMISS_BIG_WIN_DELAY"]),Q["emitGameEffectStateChangedEvent"](x);
                }
                else{
                  return this['pM']&&this['pM']["unregisterInterpreter"](S);
                }
              }
              ,this['_t'](),null===(Y=this["timedNumberRollController"])||void 0x0===Y||Y["stop"](),null===(p=this["numberDisplayController"])||void 0x0===p||p["displayNumber"](this["winAmount"],!0x0),this["scheduleOnce"](this['pt'],this["getAutoDismissDelay"]()),this['gt']();
            }
            else this["unschedule"](this['pt']),this['pt']();
          }
        }
        ,O["prototype"]["commonSkipAction"]=function(){
        }
        ,O["prototype"]['gt']=function(){
          var M2=ot;
          var C=shell['ga'];
          var Y={
          }
          ;
          Y["type"]="Big Prize";
          w["sendEvent"](C["CATEGORY_GAME"],C["EVENT_SLOT_SKIP_EFFECT"],Y);
        }
        ,O["prototype"]["setLocalizedSpriteFrame"]=function(){
        }
        ,O["prototype"]["extraInitialization"]=function(){
        }
        ,O["prototype"]["playFirstTimeEffect"]=function(){
        }
        ,O["prototype"]["playTransitionEffect"]=function(C,Y,p,N,y,d){
          var M3=ot;
          if("ZDDxi"==="ZDDxi"){
            y&&y(),d&&d();
          }
          else{
            var x=this;
            this['SS']["stop"](function(){
              var M4=M3;
              x["horizontalMultiplierHandler"]["stopSpin"](x['mS']["stopSpin"]["bind"](x['mS']));
            }
            );
          }
        }
        ,O["prototype"]["playValueReachedEffect"]=function(){
        }
        ,O["prototype"]["fadeOutEffect"]=function(C){
          C&&C();
        }
        ,O["prototype"]["skipToSameStateWhenTransitioning"]=function(){
        }
        ,O["prototype"]["clearEffect"]=function(){
        }
        ,O["prototype"]["getAutoDismissDelay"]=function(){
          var M5=ot;
          return this["config"]["AUTO_DISMISS_BIG_WIN_DELAY"];
        }
        ,__decorate([Z(cc["Node"])],O["prototype"],"screenTintNode",void 0x0),__decorate([Z(cc["Node"])],O["prototype"],"titleHolder",void 0x0),__decorate([Z(cc["Node"])],O["prototype"],"titleSpriteNode",void 0x0),__decorate([Z(cc["Node"])],O["prototype"],"numberHolder",void 0x0),__decorate([Z(cc["Node"])],O["prototype"],"numberDisplayNode",void 0x0),__decorate([Z(cc["Node"])],O["prototype"],"timedNumberRollNode",void 0x0),__decorate([R],O);
      }
      (cc["Component"]);
      X["default"]=H,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["BaseBigWinController"]=module.exports;
}).call(this);
