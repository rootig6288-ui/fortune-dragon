// Restored from the original Cocos module factory: SpinButtonController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v38=lf;
  if(!cc["_RF"]["push"](l,"43d12n8a1BInJvBu7QtjALE","SpinButtonController")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["SpinButtonMode"]=V["SpinButtonAnimationState"]=void 0x0;
    var A,M,w=require("./SettingMenuHelper"),Q=require("./ButtonHitTest"),S=require("./SlotAnalyticsEnum"),f=cc["_decorator"]["ccclass"];
    (function(R){
      var v39=v38;
      R[R["IDLE"]=0x1]="IDLE",R[R["SPINNING"]=0x2]="SPINNING",R[R["STOPPED"]=0x3]="STOPPED";
    }
    (A=V["SpinButtonAnimationState"]||(V["SpinButtonAnimationState"]={
    }
    )),function(R){
      var v3v=v38;
      R[R["ENABLED"]=0x0]="ENABLED",R[R["DISABLED"]=0x1]="DISABLED",R[R["AUTOSPIN"]=0x2]="AUTOSPIN";
    }
    (M=V["SpinButtonMode"]||(V["SpinButtonMode"]={
    }
    )));
    var I=function(R){
      var v3D=v38;
      function Z(){
        var v3K=m;
        var H=null!==R&&R["apply"](this,arguments)||this;
        return H['kg']=M["DISABLED"],H['jg']=M["DISABLED"],H['xg']=A["STOPPED"],H['Wg']=!0x1,H['Fg']=void 0x0,H['Vg']=void 0x0,H;
      }
      return __extends(Z,R),Z["prototype"]["showAutoSpinLook"]=function(){
        var v3m=v3D;
        if("NfnpX"==="NfnpX"){
          this['Vg']&&this['Vg']();
        }
        else{
          'use strict';
          if(!cc["_RF"]["push"](X,"9687e72GwxLXpeDvVqr6s0O","LaunchConfig")){
            var H=H["get"]("bvframework")["LaunchConfig"];
            for(var G in H)w["exports"][G]=H[G];
            Q["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
          }
        }
      }
      ,Object["defineProperty"](Z["prototype"],"clickCallback",{
        'get':function(){
          return this['Fg'];
        }
        ,'set':function(H){
          this['Fg']=H;
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](Z["prototype"],"mode",{
        'get':function(){
          var v3l=v3D;
          if("tCAKi"!=="uChgJ"){
            return this['kg'];
          }
          else{
            var H=this;
            void 0x0!==l&&V["forEach"](function(G){
              var v3V=v3l;
              H["hideLine"](G);
            }
            );
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](Z["prototype"],"isHovered",{
        'get':function(){
          var v3X=v3D;
          if("IyNzo"==="IyNzo"){
            return this['Wg'];
          }
          else{
            var H=[];
            this['By']["forEach"](function(G){
              var v3A=v3X;
              H["push"](G["show"]["bind"](G));
            }
            ),l["spawnCallback"](H)(V);
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](Z["prototype"],"animationState",{
        'get':function(){
          return this['xg'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Z["prototype"]["setOnClickCallback"]=function(H){
        this['Fg']=H;
      }
      ,Z["prototype"]["clearOnClickCallback"]=function(){
        var v3o=v3D;
        if("LpWFp"==="LpWFp"){
          this['Fg']=void 0x0;
        }
        else{
          void 0x0===A&&(w=0x0),this['Gb']||(this['Gb']=function(G,O,C){
            return G*O*C;
          }
          ,this['Sp']["emit"]("SlotMenu.UpdateAdditionalBetCalculation",this['Gb'])),this['Pb']=M["toFixed"](this["betLineValue"]*this["betLevelValue"]*this["betSizeValue"],0x2);
          var H=this['Gb'](this["betLineValue"],this["betLevelValue"],this["betSizeValue"]);
          this['Lb']&&this['Lb'](H,V),this['Rb']({
            'totalBet':w["toDecimalWithExp"](H,0x2)}
          );
        }
      }
      ,Z["prototype"]["destroy"]=function(){
        var v3M=v3D;
        if("SMaSB"!=="SMaSB"){
          return this["uiStateStatus"]===K["Running"];
        }
        else{
          return this['Fg']=void 0x0,this['Vg']=void 0x0,this['zg'](),this["node"]["destroy"](),R.prototype.destroy.call(this);
        }
      }
      ,Z["prototype"]['zg']=function(){
        var v3s=v3D;
        this["disableMouseHover"](),this["onHideMouseOverEffect"]&&this["onHideMouseOverEffect"](),this["onStopAllAnimations"]&&this["onStopAllAnimations"]();
      }
      ,Z["prototype"]["init"]=function(){
        var v3w=v3D;
        this["enableMouseHover"](),this["onInit"]&&this["onInit"]();
      }
      ,Z["prototype"]["idle"]=function(){
        var v3Q=v3D;
        if("KvmfM"!=="wlPHF"){
          this['xg']=A["IDLE"],this['kg']!==M["AUTOSPIN"]&&(this["onReplaceSpinClearSpriteFrame"]&&this["onReplaceSpinClearSpriteFrame"](),this["onShowIdleAnimation"]&&this["onShowIdleAnimation"](),this['Wg']&&this['qg']());
        }
        else{
          'use strict';
          var H={
          }
          ;
          H["value"]=!0x0;
          var G={
          }
          ;
          G['x']=0x0;
          G['y']=0x1f4;
          var O={
          }
          ;
          O["width"]=0x438;
          O["height"]=0x12c;
          var C={
          }
          ;
          C["position"]=G;
          C["size"]=O;
          var Y={
          }
          ;
          Y['x']=0x0;
          Y['y']=-0x208;
          var p={
          }
          ;
          p["width"]=0x438;
          p["height"]=0xf0;
          var N={
          }
          ;
          N['x']=0x0;
          N['y']=-0x2ee;
          var y={
          }
          ;
          y["width"]=0x438;
          y["height"]=0x12c;
          var d={
          }
          ;
          d['x']=0x0;
          d['y']=-0x2a8;
          var x={
          }
          ;
          x["width"]=0x438;
          x["height"]=0x12c;
          var q={
          }
          ;
          q["position"]=d;
          q["size"]=x;
          cc["_RF"]["push"](Y,"0c90f0+c7FKuqzRM+MPs0sJ","GameLayout")||(w["defineProperty"](p,"__esModule",H),V["gameLayout"]=void 0x0,N["gameLayout"]={
            'uiFreeSpace':C,'uiSettingMenu':{
              'position':Y,'size':p}
            ,'uiTotalWinFreeSpace':{
              'position':N,'size':y}
            ,'uiBigWinFreeSpace':q}
          ,cc["_RF"]["pop"]());
        }
      }
      ,Z["prototype"]["spin"]=function(){
        var v3S=v3D;
        this['xg']=A["SPINNING"],this['kg']!==M["AUTOSPIN"]&&(this["onReplaceSpinBlurredSpriteFrame"]&&this["onReplaceSpinBlurredSpriteFrame"](),this["onShowSpinAnimation"]&&this["onShowSpinAnimation"]());
      }
      ,Z["prototype"]["stopSpin"]=function(){
        var v3f=v3D;
        this['xg']=A["STOPPED"],this['kg']!==M["AUTOSPIN"]&&(this["onReplaceSpinClearSpriteFrame"]&&this["onReplaceSpinClearSpriteFrame"](),this["onShowStopSpinningAnimation"]&&this["onShowStopSpinningAnimation"]());
      }
      ,Z["prototype"]["enableButton"]=function(){
        var v3n=v3D;
        this['kg']===M["AUTOSPIN"]&&(this['jg']=M["ENABLED"]),this['kg']===M["DISABLED"]&&(this['kg']=M["ENABLED"],this['jg']=M["ENABLED"],this["onEnableButton"]&&this["onEnableButton"]());
      }
      ,Z["prototype"]["disableButton"]=function(){
        var v3I=v3D;
        this['kg']===M["AUTOSPIN"]&&(this['jg']=M["DISABLED"]),this['kg']===M["ENABLED"]&&(this['kg']=M["DISABLED"],this['jg']=M["DISABLED"],this["onDisableButton"]&&this["onDisableButton"]());
      }
      ,Z["prototype"]["show"]=function(){
        var v3R=v3D;
        this["node"]["active"]=!0x0;
      }
      ,Z["prototype"]["hide"]=function(){
        var v3Z=v3D;
        if("IZVWk"!=="IZVWk"){
          var H=/(?:\d+)(?:\.\d+)?/gm["exec"](H["toString"]());
          if(H){
            var G=Z(H[0x0]),O=this['Md'](G,H),C="number"==typeof G?O:O["replace"](H[0x0],O),x=C["from"](C);
            return this["enablePrefixNumber"]&&x["unshift"]('x'),x;
          }
          return I["from"](R["toString"]());
        }
        else{
          this["node"]["active"]=!0x1;
        }
      }
      ,Z["prototype"]["isAutoSpin"]=function(){
        var v3H=v3D;
        return this['kg']===M["AUTOSPIN"];
      }
      ,Z["prototype"]["enterAutoSpinMode"]=function(H,G){
        var v3G=v3D;
        if("tOcZO"==="tOcZO"){
          this['xg']===A["IDLE"]&&H>0x0&&(this['kg']=M["AUTOSPIN"],this['Vg']=G,this["showAutoSpinLook"](H));
        }
        else{
          this['xn']=K;
        }
      }
      ,Z["prototype"]["updateAutoSpinCount"]=function(H){
        var v3O=v3D;
        if("tbNmq"==="LRkMk"){
          void 0x0===w&&(M=!0x0),this['kd']=V;
          var G=this["getNumberList"](w,Q);
          if(this['Jr']["string"]=this['Ud']?this['Ud']+G:G,S){
            var O=this['kd'];
            this['kd']=null,O&&O();
          }
        }
        else{
          this['kg']===M["AUTOSPIN"]&&this["onUpdateAutoSpinCount"]&&this["onUpdateAutoSpinCount"](H);
        }
      }
      ,Z["prototype"]["exitAutoSpinMode"]=function(){
        var v3C=v3D;
        if(this['kg']===M["AUTOSPIN"]){
          if("BVoaT"==="OghGS"){
            return this['vi'];
          }
          else{
            switch(this['kg']=this['jg'],this["isHovered"]?this["onPlayMouseOverEffect"]&&this["onPlayMouseOverEffect"]():this["onHideMouseOverEffect"]&&this["onHideMouseOverEffect"](),this["onExitAutoSpinMode"]&&this["onExitAutoSpinMode"](),this['xg']){
              case A["IDLE"]:this["onResumeIdle"]&&this["onResumeIdle"]();
              break;
              case A["SPINNING"]:this["onResumeSpin"]&&this["onResumeSpin"]();
              break;
              case A["STOPPED"]:this["onResumeStop"]&&this["onResumeStop"]();
            }
            w["settingMenuHelper"]["stopSpinOptionButtonAnim"]();
          }
        }
      }
      ,Z["prototype"]["clickSpinButton"]=function(H){
        var v3Y=v3D;
        if("MlmlH"!=="MlmlH"){
          var O=null!==l&&V["apply"](this,arguments)||this;
          return O["view"]=void 0x0,O["contentWidget"]=void 0x0,O['vi']={
          }
          ,O['_i']={
          }
          ,O['_a']=[],O['pa']=0x0,O['ma']=0x0,O['Sa']=0x0,O['ga']=0x0,O['ya']=!0x1,O['Ca']=!0x1,O['Ma']=!0x1,O['pi']=void 0x0,O;
        }
        else{
          if(void 0x0===H&&(H=S["SpinTrigger"]["CLICK"]),!0x0===this["node"]["active"]&&this['kg']!==M["DISABLED"]&&Q["buttonHitTest"](this["node"])){
            if("YvSYV"==="sYBNp"){
              var O={
              }
              ;
              O["error"]=V;
              l=O;
            }
            else{
              var G=this['Fg'];
              G&&G(H);
            }
          }
        }
      }
      ,Z["prototype"]["enableMouseHover"]=function(){
        var v3p=v3D;
        this["node"]['on'](cc["Node"]["EventType"]["MOUSE_ENTER"],this["mouseHovered"],this),this["node"]['on'](cc["Node"]["EventType"]["MOUSE_LEAVE"],this["mouseLeave"],this);
      }
      ,Z["prototype"]["disableMouseHover"]=function(){
        var v3N=v3D;
        this["node"]["off"](cc["Node"]["EventType"]["MOUSE_ENTER"],this["mouseHovered"],this),this["node"]["off"](cc["Node"]["EventType"]["MOUSE_LEAVE"],this["mouseLeave"],this);
      }
      ,Z["prototype"]["mouseHovered"]=function(){
        var v3y=v3D;
        if("piBJg"==="iKohd"){
          return this['Mg'];
        }
        else{
          this['Wg']=!0x0,this['qg']();
        }
      }
      ,Z["prototype"]["mouseLeave"]=function(){
        var v3d=v3D;
        if("uBjkO"==="NjKzu"){
          this['Hg']=!0x0;
        }
        else{
          this['Wg']=!0x1,this["onHideMouseOverEffect"]&&this["onHideMouseOverEffect"]();
        }
      }
      ,Z["prototype"]['qg']=function(){
        var v3t=v3D;
        var H=this['kg'],G=this['xg'];
        (H===M["AUTOSPIN"]||H!==M["DISABLED"]&&G!==A["STOPPED"])&&this["onPlayMouseOverEffect"]&&this["onPlayMouseOverEffect"]();
      }
      ,__decorate([f],Z);
    }
    (cc["Component"]);
    V["default"]=I,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SpinButtonController"]=module.exports;
}).call(this);
