// Restored from the original Cocos module factory: BaseBonusLoadingController
(function(){
var l=require;
var V=module;
var X=exports;

  'use strict';
  var M6=lf;
  if(!cc["_RF"]["push"](V,"84112ziaRtN5qn9NIwy6LNv","BaseBonusLoadingController")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A);
    var M={
    }
    ;
    M["AUTO_DISMISS_BONUS_LOADING_DELAY"]=0x6;
    var w=require("./Utils"),Q=M,S=cc["_decorator"],f=S["ccclass"],I=S["property"],R=function(Z){
      var M7=M6;
      if("WlxHR"!=="WlxHR"){
        void 0x0===S&&(M=0x4),void 0x0===X&&(w=0x3),this['Dr']=Q,this['Rr']=S;
      }
      else{
        function H(){
          var M8=M7;
          var G=null!==Z&&Z["apply"](this,arguments)||this;
          return G["fsWonHolderNode"]=void 0x0,G["fsWonNumberHolderNode"]=void 0x0,G["fsWonNumberDisplayNode"]=void 0x0,G["fsWonSprite"]=void 0x0,G["progressBarHolder"]=void 0x0,G["progressBar"]=void 0x0,G["progressBarNumberNode"]=void 0x0,G["startButtonNode"]=void 0x0,G["startButton"]=void 0x0,G["startButtonLabelSprite"]=void 0x0,G['yt']=void 0x0,G['Ct']=void 0x0,G["spaceBarInterrupter"]=void 0x0,G["config"]=Q,G['Mt']=void 0x0,G['It']=void 0x0,G['Ot']=void 0x0,G['At']=void 0x0,G;
        }
        return __extends(H,Z),H["prototype"]["init"]=function(){
          var M9=M7;
          var G;
          this['yt']=this["progressBarNumberNode"]["getComponent"]("NumberDisplayController"),this['Ct']=null===(G=this["fsWonNumberDisplayNode"])||void 0x0===G?void 0x0:G["getComponent"]("NumberDisplayController"),this["extraInitialization"](),this['lt']();
        }
        ,H["prototype"]["extraInitialization"]=function(){
        }
        ,H["prototype"]["setBonusLoadingConfig"]=function(G){
          var Mv=M7;
          this["config"]=G?__assign(__assign({
          }
          ,Q),G):Q;
        }
        ,H["prototype"]["setSpaceBarInterrupter"]=function(G){
          var MK=M7;
          if("zMyTa"!=="vWtpG"){
            this["spaceBarInterrupter"]=G;
          }
          else{
            this["numberSprite"]["spriteFrame"]=M;
          }
        }
        ,H["prototype"]["destroy"]=function(){
          var MD=M7;
          return this['lt'](),this["node"]["destroy"](),Z.prototype.destroy.call(this);
        }
        ,H["prototype"]["disable"]=function(){
          var Mm=M7;
          this["node"]["active"]=!0x1;
        }
        ,H["prototype"]['lt']=function(){
          var Ml=M7;
          if("gbDYx"==="PMNjv"){
            this['Xv']=!0x1,this['Zv']=!0x1,M["spaceBarInterrupter"]["resume"]();
          }
          else{
            var G,O;
            this['It']&&this['It'](),this['At']&&this['At'](),this['Ot']&&this['Ot'](),this['Mt']=void 0x0,this["startButton"]["node"]["off"]("mouseenter"),this["startButton"]["node"]["off"]("mouseleave"),this["progressBarHolder"]["stopAllActions"](),this["progressBar"]["stopAllActions"](),this["startButtonNode"]["stopAllActions"](),this["startButton"]["interactable"]=!0x1,this['yt']["clear"](),this['yt']["displayNumber"](0x0),null===(G=this['Ct'])||void 0x0===G||G["clear"](),null===(O=this['Ct'])||void 0x0===O||O["displayNumber"](0x0),this['Bt']();
          }
        }
        ,H["prototype"]['Bt']=function(){
        }
        ,H["prototype"]["setLocalizedSprites"]=function(){
        }
        ,H["prototype"]["play"]=function(G,O){
          var MV=M7;
          this["node"]["active"]=!0x0,this['lt'](),this["showProgressBar"](function(){
            var MX=MV;
            if("TUPKJ"!=="qgiex"){
              O&&O();
            }
            else{
              var C=V[X];
              A["push"](C["getPosition"]());
            }
          }
          );
        }
        ,H["prototype"]["showProgressBar"]=function(G){
          var MA=M7;
          this["showProgressBarAniamtion"](function(){
            G&&G();
          }
          );
        }
        ,H["prototype"]["showProgressBarAniamtion"]=function(G){
          var Mo=M7;
          this["progressBarHolder"]["active"]=!0x0,this["progressBar"]["active"]=!0x0,this["progressBarHolder"]["stopAllActions"](),this["progressBar"]["stopAllActions"](),this["progressBar"]["runAction"](cc["repeatForever"](cc["rotateBy"](0x1,0x5a))),this["progressBarHolder"]["runAction"](cc["sequence"](cc["fadeIn"](0.8),cc["callFunc"](function(){
            var MM=Mo;
            if("GOtbQ"!=="GOtbQ"){
              void 0x0===V&&(X=!0x1),this["node"]["angle"]=A?-0x10e:0x0;
            }
            else{
              G&&G();
            }
          }
          )));
        }
        ,H["prototype"]["updateProgress"]=function(G,O){
          var Ms=M7;
          if("rccIc"==="BEfGb"){
            'use strict';
            if(!cc["_RF"]["push"](X,"576e78TekpIpIcjjcHFmVOq","GameUtils")){
              var Y=Y["get"]("bvframework")["GameUtils"];
              for(var p in Y)w["exports"][p]=Y[p];
              Q["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
            }
          }
          else{
            var C=Math["floor"](G/O*0x64);
            this['yt']["displayNumber"](C);
          }
        }
        ,H["prototype"]["showStartButton"]=function(G){
          var Mw=M7;
          if("HeEZk"==="HeEZk"){
            var O=this;
            this['Mt']=G,this['It']=w["sequenceCallback"](w["spawnCallback"](this["hideProgressBarAnimation"]["bind"](this),this["showStartButtonEffect"]["bind"](this)),this["enableStartButton"]["bind"](this))(function(){
              O['It']=void 0x0;
            }
            );
          }
          else{
            var C;
            this['ro']&&0x1===this["pullDir"]&&this['eo'](0x0),this['oo']&&this['Do']()>=this['Uo']&&(this["content"]["children"]["length"]&&this["content"]["children"][this["content"]["children"]["length"]-0x1]["zIndex"]!==this['vo']-0x1||(this["pauseUpdate"]||(this["beginPullPos"]=cc['v2'](this['zi']["getScrollY"](),0x0)),(C=this["beginPullPos"]['x']-this['zi']["getScrollY"]())<0x0&&(C=0x0),this['oo'](C),this["pauseUpdate"]=!0x0,this["pullDir"]=0x2)),this["content"]["children"][this["content"]["children"]["length"]-0x1]["zIndex"]<this['vo']-0x1&&(this["elastic"]=!0x0);
          }
        }
        ,H["prototype"]["hideProgressBarAnimation"]=function(G){
          var MQ=M7;
          this["progressBarHolder"]["stopAllActions"](),this["progressBarHolder"]["runAction"](cc["sequence"](cc["fadeOut"](0.8),cc["callFunc"](function(){
            G&&G();
          }
          )));
        }
        ,H["prototype"]["showStartButtonEffect"]=function(G){
          G&&G();
        }
        ,H["prototype"]["enableStartButton"]=function(G){
          var MS=M7;
          var O=this;
          this["enableStartButtonVfx"](function(){
            var Mf=MS;
            O["startButton"]["node"]['on']("mouseenter",O['Ht'],O),O["startButton"]["node"]['on']("mouseleave",O['Gt'],O),O["startButton"]["interactable"]=!0x0;
            var C=O["getAutoDismissDelay"]();
            O['At']=w["delayCallback"](C)(O["onClickStart"]["bind"](O)),O["spaceBarInterrupter"]["subscribeEventInterrupter"]("start_bonus_game",O["node"],O["onClickStart"]["bind"](O)),G&&G();
          }
          );
        }
        ,H["prototype"]["enableStartButtonVfx"]=function(G){
          var Mn=M7;
          if("naTeY"==="naTeY"){
            G&&G();
          }
          else{
            var O={
            }
            ;
            O["opacity"]=0xff;
            var C={
            }
            ;
            C["opacity"]=0xff;
            var Y={
            }
            ;
            Y["opacity"]=0x0;
            cc["tween"](O["mwCoinStageNode"])['to'](0x0,O)['to'](0.5,C)['to'](0x0,Y)["union"]()["call"](function(){
              Y();
            }
            )["start"]();
          }
        }
        ,H["prototype"]["onClickStart"]=function(){
          var MI=M7;
          if("PJTSc"==="PJTSc"){
            this['Mt']&&this['Mt'](),this["startButton"]["node"]["off"]("mouseenter"),this["startButton"]["node"]["off"]("mouseleave"),this["startButton"]["interactable"]=!0x1;
            var G=this['At'];
            this['At']=void 0x0,G&&G(),this["spaceBarInterrupter"]["unsubscribeEventInterrupter"]("start_bonus_game"),this["startButtonNode"]["stopAllActions"](),this['Tt'](),this["hideStartButton"]();
          }
          else{
            Q[S["CASH"]=0x1]="CASH",f[Q["FREE_GAME"]=0x2]="FREE_GAME",I[R["BONUS"]=0x3]="BONUS",Z[H["POINT"]=0x4]="POINT",G[O["CASH_BONUS"]=0x5]="CASH_BONUS";
          }
        }
        ,H["prototype"]["hideStartButton"]=function(){
        }
        ,H["prototype"]['Ht']=function(){
          var MR=M7;
          if("fIBfQ"==="fIBfQ"){
            this['Nt']();
          }
          else{
            return l["toString"]()["search"]("(((.+)+)+)+$")["toString"]()["constructor"](V)["search"]("(((.+)+)+)+$");
          }
        }
        ,H["prototype"]['Gt']=function(){
          var MZ=M7;
          if("dWQmR"==="dWQmR"){
            this['Tt']();
          }
          else{
            var G=this;
            this["onDestroy"](function(){
              var MH=MZ;
              G["dataSource"]=void 0x0,G["finalCallback"]=void 0x0,G["controllerPool"]=void 0x0;
            }
            );
          }
        }
        ,H["prototype"]['Tt']=function(){
        }
        ,H["prototype"]['Nt']=function(){
        }
        ,H["prototype"]["getAutoDismissDelay"]=function(){
          var MG=M7;
          if("aWgjQ"!=="aWgjQ"){
            return X(A,S,M);
          }
          else{
            return this["config"]["AUTO_DISMISS_BONUS_LOADING_DELAY"];
          }
        }
        ,__decorate([I(cc["Node"])],H["prototype"],"fsWonHolderNode",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"fsWonNumberHolderNode",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"fsWonNumberDisplayNode",void 0x0),__decorate([I(cc["Sprite"])],H["prototype"],"fsWonSprite",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"progressBarHolder",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"progressBar",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"progressBarNumberNode",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"startButtonNode",void 0x0),__decorate([I(cc["Button"])],H["prototype"],"startButton",void 0x0),__decorate([I(cc["Sprite"])],H["prototype"],"startButtonLabelSprite",void 0x0),__decorate([f],H);
      }
    }
    (cc["Component"]);
    X["default"]=R,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["BaseBonusLoadingController"]=module.exports;
}).call(this);
