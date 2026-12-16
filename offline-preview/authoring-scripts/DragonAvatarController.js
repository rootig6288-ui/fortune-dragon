// Restored from the original Cocos module factory: DragonAvatarController
(function(){
var K=require;
var V=module;
var X=exports;

  'use strict';
  var fw=lf;
  if(!cc["_RF"]["push"](V,"f56f8I998RDKYZp9xS6u0g8","DragonAvatarController")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A),X["AVATAR_STATE"]=void 0x0;
    var M,w=require("./Utils"),Q=require("./InfoboardController"),S=require("./AudioManager"),f=require("./GeneralAudio");
    (function(G){
      var fQ=fw;
      if("AuoQf"==="erTLy"){
        var O=(w-=I)-(this["outerCellsMatrix"][R]["width"]+Z);
        O>0x0?H=O:O+G>0x0?(O=O+C,Y=p):N=O,y+=0x1,d=0x0;
      }
      else{
        G[G["MAIN_GAME"]=0x0]="MAIN_GAME",G[G["BONUS_GAME"]=0x1]="BONUS_GAME",G[G["BONUG_GAME_HYPE"]=0x2]="BONUG_GAME_HYPE";
      }
    }
    (M=X["AVATAR_STATE"]||(X["AVATAR_STATE"]={
    }
    )));
    var I=cc["_decorator"],R=I["ccclass"],Z=I["property"],H=function(G){
      var ff=fw;
      function O(){
        var fS=m;
        var C=null!==G&&G["apply"](this,arguments)||this;
        var Y={
        }
        ;
        Y["IDLE"]="idle";
        Y["IDLE2"]="idle2";
        Y["IDLE3"]="idle3";
        Y["IDLE4"]="idle4";
        Y["IDLE5"]="idle5";
        Y["IDLE6"]="idle6";
        Y["TEASE_FAIL"]="tease_exit";
        Y["TEASE_SUCCESS"]="tease_start";
        Y["TEASE_SUCCESS_LOOP"]="tease_win_idle";
        Y["WILD_COLLECT"]="wild_collect";
        Y["WIN"]="win";
        Y["WIN2"]="win2";
        Y["WIN3"]="win3";
        Y["MEDIUM_WIN"]="win_med";
        Y["BIG_WIN"]="win_big";
        var p={
        }
        ;
        p["MIX_SCARF"]="mix_scarf";
        p["SEQ"]="_seq";
        p["IDLE"]="idle";
        p["IDLE2"]="idle2";
        p["IDLE3"]="idle3";
        p["WIN"]="win";
        p["WIN2"]="win2";
        p["WIN3"]="win3";
        var N={
        }
        ;
        N["HYPE_EXIT"]="hype_exit";
        N["HYPE_IDLE"]="hype_idle";
        N["HYPE_IDLE2"]="hype_idle2";
        N["HYPE_WIN"]="hype_win";
        N["HYPE_WIN2"]="hype_win2";
        return C["MAIN_SPINE_ANIM"]=Y,C["BONUS_SPINE_ANIM"]=p,C["BONUS_HYPE_SPINE_ANIM"]=N,C["mainAvatarSpine"]=void 0x0,C["bonusBgAvatarSpine"]=void 0x0,C["bonusFgAvatarSpine"]=void 0x0,C["dragonIntroVfxAnim"]=void 0x0,C["dragonIntroParticleAnim"]=void 0x0,C["definition"]='sd',C['Rs']=void 0x0,C['Ds']=void 0x0,C['Us']=void 0x0,C['ks']=void 0x0,C;
      }
      return __extends(O,G),O["prototype"]["init"]=function(C,Y,p,N){
        var fn=ff;
        if("HVzQO"!=="nHeeA"){
          this["bonusBgAvatarSpine"]["skeletonData"]=C,this["bonusFgAvatarSpine"]["skeletonData"]=Y,this["mainAvatarSpine"]["skeletonData"]=p,this['js'](),this['xs'](),this['Rs']=!0x1,this["bonusBgAvatarSpine"]["node"]["removeFromParent"](!0x1),N["addChild"](this["bonusBgAvatarSpine"]["node"]),this['Ds']=M["MAIN_GAME"],this['Ws']();
        }
        else{
          return(H["random"]()-0.5)*V;
        }
      }
      ,O["prototype"]["instantSetMainGameAvatar"]=function(){
        var fI=ff;
        this["mainAvatarSpine"]["node"]["opacity"]=0xff,this["bonusBgAvatarSpine"]["node"]["opacity"]=0x0,this["bonusFgAvatarSpine"]["node"]["opacity"]=0x0,this['Rs']=!0x1,this['Fs'](),this['Ds']=M["MAIN_GAME"],this['js'](),this['Ws']();
      }
      ,O["prototype"]["instantSetBonusGameAvatar"]=function(){
        var fR=ff;
        this["mainAvatarSpine"]["node"]["opacity"]=0x0,this["bonusBgAvatarSpine"]["node"]["opacity"]=0xff,this["bonusFgAvatarSpine"]["node"]["opacity"]=0xff,this['Fs'](),this['Ds']=M["BONUS_GAME"],this['xs'](),this['Ws']();
      }
      ,O["prototype"]["show"]=function(){
        var fZ=ff;
        this["node"]["opacity"]=0xff;
      }
      ,O["prototype"]["hide"]=function(){
        var fH=ff;
        this["node"]["opacity"]=0x0;
      }
      ,O["prototype"]["playWildCollect"]=function(C){
        var fG=ff;
        var Y=this;
        this['Vs'](),this['zs'](),this["mainAvatarSpine"]["setAnimation"](0x0,this["MAIN_SPINE_ANIM"]["WILD_COLLECT"],!0x1),this["mainAvatarSpine"]["setCompleteListener"](function(){
          var fO=fG;
          if("tkglt"!=="tkglt"){
            this['qM']=V,this['KM']=X,this['YM']=A,this['xM']=!0x0;
          }
          else{
            Y["mainAvatarSpine"]["setCompleteListener"](w["emptyFunc"]),Y['Ws'](),C&&C();
          }
        }
        );
      }
      ,O["prototype"]["playTeaseFail"]=function(C){
        var fC=ff;
        var Y=this;
        this['Vs'](),this['zs'](),this["mainAvatarSpine"]["setAnimation"](0x0,this["MAIN_SPINE_ANIM"]["TEASE_FAIL"],!0x1),this["mainAvatarSpine"]["setCompleteListener"](function(){
          var fY=fC;
          Y["mainAvatarSpine"]["setCompleteListener"](w["emptyFunc"]),Y['Ws'](),C&&C();
        }
        );
      }
      ,O["prototype"]["playTeaseSuccess"]=function(C){
        var fp=ff;
        if("AydmV"!=="ZWYnI"){
          var Y=this;
          this['Vs'](),this['zs'](),this["mainAvatarSpine"]["setAnimation"](0x0,this["MAIN_SPINE_ANIM"]["TEASE_SUCCESS"],!0x1),this["mainAvatarSpine"]["setCompleteListener"](function(){
            var fN=fp;
            Y["mainAvatarSpine"]["setCompleteListener"](w["emptyFunc"]),Y["mainAvatarSpine"]["setAnimation"](0x0,Y["MAIN_SPINE_ANIM"]["TEASE_SUCCESS_LOOP"],!0x0),C&&C();
          }
          );
        }
        else{
          return this["startSpin"]!==this["endSpin"]||this["startSpinVar"]!==this["endSpinVar"];
        }
      }
      ,O["prototype"]["playFlyToMultiplierAnim"]=function(C){
        var fy=ff;
        var Y=this;
        this['Vs'](),this['zs'](),this['js'](),this['xs'](),this['Ds']=M["BONUS_GAME"],'hd'===this["definition"]&&(this['Fs'](),S["playSfx"](f["GENERAL_AUDIO"]["dragonFly"]),this["dragonIntroParticleAnim"]&&this["dragonIntroVfxAnim"]&&(this["dragonIntroParticleAnim"]["play"](),this["dragonIntroVfxAnim"]["play"]()),this["mainAvatarSpine"]["node"]["opacity"]=0x0,this["bonusFgAvatarSpine"]["node"]["opacity"]=0xff,this["bonusBgAvatarSpine"]["node"]["opacity"]=0xff,this['qs'](this["BONUS_SPINE_ANIM"]["SEQ"],!0x1),this["bonusFgAvatarSpine"]["setCompleteListener"](function(){
          var fd=fy;
          Y["bonusFgAvatarSpine"]["node"]["opacity"]=0xff,Y["bonusBgAvatarSpine"]["node"]["opacity"]=0xff,Y['Ws'](),Y["bonusFgAvatarSpine"]["setCompleteListener"](w["emptyFunc"]),C&&C();
        }
        ));
      }
      ,O["prototype"]["playFadeOutMainDragon"]=function(C){
        var ft=ff;
        var Y=function(){
          C&&C();
        }
        ;
        var p={
        }
        ;
        p["opacity"]=0x0;
        'sd'===this["definition"]?cc["tween"](this["mainAvatarSpine"]["node"])['to'](0.2,p)["call"](Y)["start"]():Y();
      }
      ,O["prototype"]["playFadeInBonusDragon"]=function(C){
        var fx=ff;
        if("sReNp"==="sReNp"){
          var Y=this,p=function(){
            var fq=fx;
            Y["mainAvatarSpine"]["setCompleteListener"](w["emptyFunc"]),C&&C();
          }
          ;
          var N={
          }
          ;
          N["opacity"]=0xff;
          var y={
          }
          ;
          y["opacity"]=0xff;
          'sd'===this["definition"]?(this['Ds']=M["BONUS_GAME"],this['Ws'](),cc["tween"](this["bonusBgAvatarSpine"]["node"])['to'](0.2,N)["start"](),cc["tween"](this["bonusFgAvatarSpine"]["node"])['to'](0.2,y)["call"](p)["start"]()):p();
        }
        else{
          var d=this,x=this["spinButtonController"];
          if(this["setupGamePauseEvent"](),x["isAutoSpin"]()){
            var q=this["dataSource"],W=q["playerModel"]["balance"],F=q["transactionModel"]["accumulatedWinAmount"],b=F["settingMenuHelper"]["isBalanceHitTargetInAutoSpinMode"](F,W);
            !M["shouldAutoSpin"]()||b?(this["exitAutoSpin"](),this["idle"]()):this["setupGameResumeEvent"](function(){
              var fW=fx;
              d["enableSpinAction"]();
              var J=d["isGameStatePaused"]()?0x1:0x0;
              d["delayAndStartAutoSpin"](J);
            }
            );
          }
          else this["idle"]();
        }
      }
      ,O["prototype"]["playWin"]=function(C,Y,p){
        var fF=ff;
        var N=this,y=function(){
          var fh=m;
          N['Ds']===M["MAIN_GAME"]?N["mainAvatarSpine"]["setCompleteListener"](w["emptyFunc"]):N["bonusFgAvatarSpine"]["setCompleteListener"](w["emptyFunc"]),N['Ws'](),p&&p();
        }
        ;
        if(this['Vs'](),this['zs'](),this['Ds']===M["MAIN_GAME"]){
          var d=w["randomInt"](0x1,0x3),x='';
          switch(C){
            case Q["InfoBoardType"]["SMALL_WIN"]:switch(d){
              case 0x1:x=this["MAIN_SPINE_ANIM"]["WIN"];
              break;
              case 0x2:x=this["MAIN_SPINE_ANIM"]["WIN2"];
              break;
              case 0x3:x=this["MAIN_SPINE_ANIM"]["WIN3"];
            }
            this["mainAvatarSpine"]["setAnimation"](0x0,x,!0x1);
            break;
            case Q["InfoBoardType"]["MEDIUM_WIN"]:this["mainAvatarSpine"]["setAnimation"](0x0,this["MAIN_SPINE_ANIM"]["MEDIUM_WIN"],!0x1);
            break;
            case Q["InfoBoardType"]["BIG_WIN"]:this["mainAvatarSpine"]["setAnimation"](0x0,this["MAIN_SPINE_ANIM"]["BIG_WIN"],!0x1);
          }
          this["mainAvatarSpine"]["setCompleteListener"](y);
        }
        else if(this['Ds']===M["BONUS_GAME"]){
          switch(C){
            case Q["InfoBoardType"]["SMALL_WIN"]:this['qs'](this["BONUS_SPINE_ANIM"]["WIN"],!0x1);
            break;
            case Q["InfoBoardType"]["MEDIUM_WIN"]:this['qs'](this["BONUS_SPINE_ANIM"]["WIN2"],!0x1);
            break;
            case Q["InfoBoardType"]["BIG_WIN"]:Y?(this['Ds']=M["BONUG_GAME_HYPE"],this['qs'](this["BONUS_SPINE_ANIM"]["WIN3"],!0x1)):this['qs'](this["BONUS_SPINE_ANIM"]["WIN2"],!0x1);
          }
          this["bonusFgAvatarSpine"]["setCompleteListener"](y);
        }
        else{
          switch(C){
            case Q["InfoBoardType"]["SMALL_WIN"]:this['qs'](this["BONUS_HYPE_SPINE_ANIM"]["HYPE_WIN"],!0x1);
            break;
            case Q["InfoBoardType"]["MEDIUM_WIN"]:case Q["InfoBoardType"]["BIG_WIN"]:this['qs'](this["BONUS_HYPE_SPINE_ANIM"]["HYPE_WIN2"],!0x1);
          }
          this["bonusFgAvatarSpine"]["setCompleteListener"](y);
        }
      }
      ,O["prototype"]['Ws']=function(){
        var fb=ff;
        if("wrUiS"!=="Pxjlo"){
          var C=w["randomInt"](0x5,0x7);
          if(this['zs'](),this['Vs'](),this['Ds']===M["MAIN_GAME"])if('hd'===this["definition"]){
            var Y='';
            switch(w["randomInt"](0x2,0x6)){
              case 0x2:Y=this["MAIN_SPINE_ANIM"]["IDLE2"];
              break;
              case 0x3:Y=this["MAIN_SPINE_ANIM"]["IDLE3"];
              break;
              case 0x4:Y=this["MAIN_SPINE_ANIM"]["IDLE4"];
              break;
              case 0x5:Y=this["MAIN_SPINE_ANIM"]["IDLE5"];
              break;
              case 0x6:Y=this["MAIN_SPINE_ANIM"]["IDLE6"];
            }
            this['Ks'](this["MAIN_SPINE_ANIM"]["IDLE"],Y,!0x1,C);
          }
          else this['Ks'](this["MAIN_SPINE_ANIM"]["IDLE"],this["MAIN_SPINE_ANIM"]["IDLE"],!0x1,C);
          else if(this['Ds']===M["BONUS_GAME"]){
            switch(Y='',w["randomInt"](0x2,0x3)){
              case 0x2:Y=this["BONUS_SPINE_ANIM"]["IDLE2"];
              break;
              case 0x3:Y=this["BONUS_SPINE_ANIM"]["IDLE3"];
            }
            this['Ks'](this["BONUS_SPINE_ANIM"]["IDLE"],Y,!0x0,C);
          }
          else this['Ks'](this["BONUS_HYPE_SPINE_ANIM"]["HYPE_IDLE"],this["BONUS_HYPE_SPINE_ANIM"]["HYPE_IDLE2"],!0x0,C);
        }
        else{
          this['ds']=this["node"]["getComponent"](cc["Button"]),this['us'](),this['ls']();
        }
      }
      ,O["prototype"]['Ks']=function(C,Y,p,N){
        var fJ=ff;
        var y=this,d=function(){
          y['Us']=void 0x0,y['Ws']();
        }
        ,x=void 0x0;
        p?(!0x1===this['Rs']&&(this['Rs']=!0x0,this["bonusBgAvatarSpine"]["setAnimation"](0x1,this["BONUS_SPINE_ANIM"]["MIX_SCARF"],!0x0)),x=this["bonusBgAvatarSpine"]["setAnimation"](0x0,C,!0x0),this["bonusFgAvatarSpine"]["setAnimation"](0x0,C,!0x0)):x=this["mainAvatarSpine"]["setAnimation"](0x0,C,!0x0),this['Vs'](),this['ks']=w["delayCallback"](x["animation"]["duration"]*N)(function(){
          var fc=fJ;
          y['ks']=void 0x0;
          var q=void 0x0;
          p?(q=y["bonusBgAvatarSpine"]["setAnimation"](0x0,Y,!0x1),y["bonusFgAvatarSpine"]["setAnimation"](0x0,Y,!0x1)):q=y["mainAvatarSpine"]["setAnimation"](0x0,Y,!0x1),y['zs'](),y['Us']=w["delayCallback"](q["animation"]["duration"])(d);
        }
        );
      }
      ,O["prototype"]['qs']=function(C,Y){
        var fe=ff;
        this["bonusFgAvatarSpine"]["setAnimation"](0x0,C,Y),this["bonusBgAvatarSpine"]["setAnimation"](0x0,C,Y);
      }
      ,O["prototype"]['Vs']=function(){
        this['ks']&&this['ks'](),this['ks']=void 0x0;
      }
      ,O["prototype"]['zs']=function(){
        var fE=ff;
        if("zceEl"!=="zceEl"){
          X['TM']["includes"](A)&&Q["push"](M);
        }
        else{
          this['Us']&&this['Us'](),this['Us']=void 0x0;
        }
      }
      ,O["prototype"]['js']=function(){
        var fU=ff;
        this["mainAvatarSpine"]["clearTracks"](),this["mainAvatarSpine"]["setToSetupPose"]();
      }
      ,O["prototype"]['xs']=function(){
        var fz=ff;
        this["bonusBgAvatarSpine"]["clearTracks"](),this["bonusBgAvatarSpine"]["setToSetupPose"](),this["bonusFgAvatarSpine"]["clearTracks"](),this["bonusFgAvatarSpine"]["setToSetupPose"]();
      }
      ,O["prototype"]['Fs']=function(){
        var fB=ff;
        this["dragonIntroVfxAnim"]&&this["dragonIntroParticleAnim"]&&(this["dragonIntroVfxAnim"]["stop"](),this["dragonIntroVfxAnim"]["setCurrentTime"](0x0),this["dragonIntroParticleAnim"]["stop"](),this["dragonIntroParticleAnim"]["setCurrentTime"](0x0));
      }
      ,__decorate([Z(sp["Skeleton"])],O["prototype"],"mainAvatarSpine",void 0x0),__decorate([Z(sp["Skeleton"])],O["prototype"],"bonusBgAvatarSpine",void 0x0),__decorate([Z(sp["Skeleton"])],O["prototype"],"bonusFgAvatarSpine",void 0x0),__decorate([Z(cc["Animation"])],O["prototype"],"dragonIntroVfxAnim",void 0x0),__decorate([Z(cc["Animation"])],O["prototype"],"dragonIntroParticleAnim",void 0x0),__decorate([Z(cc["String"])],O["prototype"],"definition",void 0x0),__decorate([R],O);
    }
    (cc["Component"]);
    X["default"]=H,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["DragonAvatarController"]=module.exports;
}).call(this);
