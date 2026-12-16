// Restored from the original Cocos module factory: BaseTotalWinController
(function(){
var l=require;
var V=module;
var X=exports;

  'use strict';
  var Mr=lf;
  if(!cc["_RF"]["push"](V,"d438biLTZFN0Yu6k9TNxJC0","BaseTotalWinController")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A);
    var M={
    }
    ;
    M["DISMISS_TOTAL_WIN_DELAY"]=0x6;
    M["TOTAL_WIN_ROLL_DURATION"]=0x3;
    var w=require("./Utils"),Q=require("./GameEventHandler"),S=M,f=cc["_decorator"],I=f["ccclass"],R=f["property"],Z=function(H){
      var MP=Mr;
      function G(){
        var Ma=m;
        var O=null!==H&&H["apply"](this,arguments)||this;
        return O["totalWinTitleNode"]=void 0x0,O["totalWinNumberDisplayNode"]=void 0x0,O["totalWinNumberDisplayHolder"]=void 0x0,O["collectButtonNode"]=void 0x0,O["collectButton"]=void 0x0,O["totalWinAmount"]=0x0,O['kt']=void 0x0,O['jt']=void 0x0,O["spaceBarInterrupter"]=void 0x0,O["skipHandler"]=void 0x0,O["config"]=S,O['xt']=void 0x0,O['Wt']=void 0x0,O['Ft']=void 0x0,O['Vt']=void 0x0,O['zt']=void 0x0,O['qt']=void 0x0,O["isSkip"]=!0x1,O;
      }
      return __extends(G,H),G["prototype"]["init"]=function(){
        var Mi=MP;
        if("sigHO"==="sigHO"){
          this['kt']=this["totalWinNumberDisplayNode"]["getComponent"]("NumberDisplayController"),this['jt']=this["totalWinNumberDisplayNode"]["getComponent"]("NumberRollController"),this["initTotalWinNodes"]({
            'collectButtonNode':this["collectButton"]["node"],'skipButtonNode':this["node"]}
          ),this["extraInitialization"](),this['lt']();
        }
        else{
          var O=this['N'][M];
          return!!O&&O["muted"];
        }
      }
      ,G["prototype"]["setTotalWinConfig"]=function(O){
        var ML=MP;
        this["config"]=O?__assign(__assign({
        }
        ,S),O):S;
      }
      ,G["prototype"]["setSkipPlayHandler"]=function(O,C){
        var s0=MP;
        this["spaceBarInterrupter"]=O,this["skipHandler"]=C;
      }
      ,G["prototype"]["setExtraFadeOutAction"]=function(O){
        this['qt']=O;
      }
      ,G["prototype"]["show"]=function(O,C,Y){
        var s1=MP;
        if("RDvtn"==="fpaXB"){
          var y=this,d=new w["TransitionContext"](Q,S,f["view"],y["view"],this["content"]);
          I["animateTransition"](d,function(){
            y['lC'](y,d,C,!0x0);
          }
          );
        }
        else{
          var p=this;
          var N={
          }
          ;
          N["displayState"]="Start";
          N["effectType"]="TotalWin";
          this['lt'](),this["totalWinAmount"]=O,this["setupBeforeTotalWinRoll"](C),this['zt']=Y,this['jt']["rollDuration"]=this["config"]["TOTAL_WIN_ROLL_DURATION"],this['jt']["play"](0x0,this["totalWinAmount"],this['Kt']["bind"](this)),this["isSkip"]=!0x1,Q["emitGameEffectStateChangedEvent"](N),this["playTotalWinRollStartEffect"](function(){
            var s2=s1;
            p['Ft']=void 0x0,p["skipButtonActive"](),p['ft']();
          }
          );
        }
      }
      ,G["prototype"]['ft']=function(){
        var s3=MP;
        var O;
        this['xt']&&this['xt'](),this['xt']=null===(O=this["skipHandler"])||void 0x0===O?void 0x0:O["subscribeOnce"](this["skipPlay"]["bind"](this)),this["enableCustomSkipEvent"](),this["spaceBarInterrupter"]&&this["spaceBarInterrupter"]["subscribeEventInterrupter"]("total_win",this["node"],this["skipPlay"]["bind"](this));
      }
      ,G["prototype"]["enableCustomSkipEvent"]=function(){
      }
      ,G["prototype"]['bt']=function(){
        var s4=MP;
        this['xt']&&this['xt'](),this['xt']=void 0x0,this["disableCustomSkipEvent"](),this["spaceBarInterrupter"]&&this["spaceBarInterrupter"]["unsubscribeEventInterrupter"]("total_win");
      }
      ,G["prototype"]["disableCustomSkipEvent"]=function(){
      }
      ,G["prototype"]["skipPlay"]=function(){
        var s5=MP;
        this['bt'](),this["unschedule"](this['ft']),this["isSkip"]=!0x0,this['jt']["skip"]();
      }
      ,G["prototype"]['Kt']=function(){
        var s6=MP;
        var O=this;
        this['bt'](),this['Vt']=w["sequenceCallback"](this["playTotalWinRollCompleteEffect"]["bind"](this),function(C){
          var s7=s6;
          O["buttonShowEffect"](function(){
            var s8=s7;
            if("Vzuin"==="Vzuin"){
              O["collectButtonShown"](),O["spaceBarInterrupter"]&&O["spaceBarInterrupter"]["subscribeEventInterrupter"]("total_win_collect",O["node"],O["onClickCollect"]["bind"](O)),C&&C();
            }
            else{
              for(var Y=0x0;
              Y<X["TOTAL_SYMBOL"]+0x1;
              Y++){
                var p=Z,x=H;
                Y<=G["SLOT_INDEX"]["SCATTER"]&&(p=O,x=C),this['Ay'](Y,p,Y[Y]),this['wy'](Y,x,p[Y]);
              }
            }
          }
          );
        }
        ,function(C){
          var s9=s6;
          if("koNsB"==="nKIQa"){
            this['qe']["updateReelData"](Y,V);
          }
          else{
            var Y={
            }
            ;
            Y["displayState"]="DidUpdate";
            Y["effectType"]="TotalWin";
            Q["emitGameEffectStateChangedEvent"](Y),C&&C();
          }
        }
        )(function(){
          var sv=s6;
          O["collectButton"]["node"]['on']("mouseenter",O['Ht'],O),O["collectButton"]["node"]['on']("mouseleave",O['Gt'],O),O["collectButton"]["interactable"]=!0x0;
          var C=O["getAutoDismissDelay"]();
          O['Wt']=w["delayCallback"](C)(O["onClickCollect"]["bind"](O));
        }
        );
      }
      ,G["prototype"]["onClickCollect"]=function(){
        var sK=MP;
        if("XPVtJ"==="jzEPc"){
          this['kc']["stopScroll"](this['$f']);
        }
        else{
          var O=this;
          this["collectButton"]["node"]["off"]("mouseenter"),this["collectButton"]["node"]["off"]("mouseleave"),this["collectButton"]["interactable"]=!0x1;
          var C=this['Wt'];
          this['Wt']=void 0x0,C&&C(),this["spaceBarInterrupter"]&&this["spaceBarInterrupter"]["unsubscribeEventInterrupter"]("total_win_collect"),this["hideHoverEffect"](),this["buttonClickEffect"](function(){
            var Y=O['zt'];
            O['zt']=void 0x0,Y&&Y();
          }
          );
        }
      }
      ,G["prototype"]["hide"]=function(O){
        var sD=MP;
        var C=this;
        w["spawnCallback"](function(Y){
          var p=function(){
            var sm=m;
            if("QPHcO"!=="QPHcO"){
              var N=this;
              return function(E){
                var sl=sm;
                var U=N['pi'],z=U["systemModel"],B=U["transactionModel"],j=U["playerModel"],k=z["betSizeList"],g=z["betLevelList"],T=z["featureBuy"],u=B["betLevelValue"],P=B["betSizeValue"],L=j["minimumBetAmount"];
                N["settingMenuHelper"]["betSizeList"]=k,H["settingMenuHelper"]["betSizeValue"]=P,G["settingMenuHelper"]["betLevelList"]=g,O["settingMenuHelper"]["betLevelValue"]=u,C["settingMenuHelper"]["minimumBetAmount"]=L,T&&T["isSupported"]?Y["settingMenuHelper"]["featureBuyThreshold"]=T["threshold"]:p["settingMenuHelper"]["featureBuyThreshold"]=void 0x0,N["settingMenuHelper"]["updateBetValues"](),E&&E();
              }
              ;
            }
            else{
              Y&&Y();
            }
          }
          ;
          C['qt']?C['qt'](p):p();
        }
        ,this["playTotalWinFadeOutEffect"]["bind"](this),function(Y){
          var sV=sD;
          var p={
          }
          ;
          p["displayState"]="WillEnd";
          p["effectType"]="TotalWin";
          Q["emitGameEffectStateChangedEvent"](p),Y&&Y();
        }
        )(function(){
          var sX=sD;
          var Y={
          }
          ;
          Y["displayState"]="End";
          Y["effectType"]="TotalWin";
          C['lt'](),Q["emitGameEffectStateChangedEvent"](Y),O&&O();
        }
        );
      }
      ,G["prototype"]['Ht']=function(){
        var sA=MP;
        this["playHoverEffect"]();
      }
      ,G["prototype"]['Gt']=function(){
        var so=MP;
        if("GMepQ"==="GMepQ"){
          this["hideHoverEffect"]();
        }
        else{
          this["setupFeatureProperties"](),M();
        }
      }
      ,G["prototype"]['lt']=function(){
        var sM=MP;
        this["extraCleanup"](),this['Wt']&&this['Wt'](),this['Ft']&&this['Ft'](),this['Vt']&&this['Vt'](),this['bt'](),this["collectButton"]&&(this["collectButton"]["node"]["off"]("mouseenter"),this["collectButton"]["node"]["off"]("mouseleave"),this["hideHoverEffect"]());
      }
      ,G["prototype"]["destroy"]=function(){
        var ss=MP;
        return this['lt'](),this["node"]["destroy"](),H.prototype.destroy.call(this);
      }
      ,G["prototype"]["extraInitialization"]=function(){
      }
      ,G["prototype"]["setupBeforeTotalWinRoll"]=function(){
      }
      ,G["prototype"]["playTotalWinRollStartEffect"]=function(O){
        O&&O();
      }
      ,G["prototype"]["playTotalWinRollCompleteEffect"]=function(O){
        O&&O();
      }
      ,G["prototype"]["playTotalWinFadeOutEffect"]=function(O){
        O&&O();
      }
      ,G["prototype"]["playHoverEffect"]=function(){
      }
      ,G["prototype"]["hideHoverEffect"]=function(){
      }
      ,G["prototype"]["extraCleanup"]=function(){
      }
      ,G["prototype"]["buttonClickEffect"]=function(O){
        O&&O();
      }
      ,G["prototype"]["buttonShowEffect"]=function(O){
        var sw=MP;
        if("AhaRk"!=="BGoza"){
          O&&O();
        }
        else{
          if(this["outerCellsMatrix"][S]["freeWidth"]=this["viewSize"]["width"]-f,(Q-=0x1)<=0x0||!this["outerCellsMatrix"][I][0x0])return;
          R=this["outerCellsMatrix"][Z]["itemCount"]-0x1,H=this['Ao'](G)-this["viewSize"]["height"],O=this["content"]['y']-C+this["layoutSetting"]["spacingY"]+this["outerCellsMatrix"][Y]["height"];
        }
      }
      ,G["prototype"]["initTotalWinNodes"]=function(){
      }
      ,G["prototype"]["collectButtonShown"]=function(){
      }
      ,G["prototype"]["skipButtonActive"]=function(){
      }
      ,G["prototype"]["getAutoDismissDelay"]=function(){
        var sQ=MP;
        if("ymCaP"!=="bBlfz"){
          return this["config"]["DISMISS_TOTAL_WIN_DELAY"];
        }
        else{
          this["node"]["destroy"](),M.prototype.destroy.call(this);
        }
      }
      ,__decorate([R(cc["Node"])],G["prototype"],"totalWinTitleNode",void 0x0),__decorate([R(cc["Node"])],G["prototype"],"totalWinNumberDisplayNode",void 0x0),__decorate([R(cc["Node"])],G["prototype"],"totalWinNumberDisplayHolder",void 0x0),__decorate([R(cc["Node"])],G["prototype"],"collectButtonNode",void 0x0),__decorate([R(cc["Button"])],G["prototype"],"collectButton",void 0x0),__decorate([I],G);
    }
    (cc["Component"]);
    X["default"]=Z,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["BaseTotalWinController"]=module.exports;
}).call(this);
