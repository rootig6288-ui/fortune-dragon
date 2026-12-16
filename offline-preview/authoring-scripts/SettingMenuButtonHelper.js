// Restored from the original Cocos module factory: SettingMenuButtonHelper
(function(){
var l=require;
var V=module;
var X=exports;

  'use strict';
  var kV=lf;
  if(!cc["_RF"]["push"](V,"1ddf5VqGQ9OiqajxiLxeBVw","SettingMenuButtonHelper")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A);
    var M={
    }
    ;
    M['2']="spinOptions";
    M['3']="betOptions";
    M['4']="minusBet";
    M['5']="plusBet";
    M['6']="win";
    M['7']="turbo";
    M['8']="wallet";
    M['9']="moreMenu";
    M['10']="sound";
    var w=cc["_decorator"]["ccclass"],Q=M,S=(function(){
      var kA=kV;
      function f(){
        var kX=m;
        this['Z_']=[],this['X_']=Object["create"](null),this['tp']=Object["create"](null),this['ip']=Object["create"](null),this['sp']=Object["create"](null),this['ep']=Object["create"](null),this['np']=Object["create"](null),this['op']={
        }
        ;
      }
      return f["prototype"]["setButtonPrefab"]=function(I,R,Z){
        this['X_'][I]=R,this['np'][I]=Z,this['op'][Q[I]]=!0x1;
      }
      ,f["prototype"]["totalButtonsOccupied"]=function(){
        var ko=kA;
        return this['Z_']["length"];
      }
      ,f["prototype"]["getButtonInList"]=function(I){
        var kM=kA;
        return cc["instantiate"](this['X_'][I])["getComponent"]("GenericSettingButton");
      }
      ,f["prototype"]["setupSettingMenuButtonInList"]=function(I,R,Z){
        var ks=kA;
        void 0x0===Z&&(Z=!0x1);
        var H=cc["instantiate"](this['X_'][I])["getComponent"]("GenericSettingButton");
        return this['Z_']["push"](H["button"]),H["onClick"]=R,H["willHideOnceClick"]=Z,this['ip'][I]=!0x1,this['sp'][I]=H,this['op'][Q[I]]=!0x0,H;
      }
      ,f["prototype"]["setupIndependentSettingMenuButton"]=function(I,R){
        var kw=kA;
        if("XHhhR"==="XHhhR"){
          if(this['X_'][I]){
            var Z=cc["instantiate"](this['X_'][I])["getComponent"]("GenericSettingButton");
            return Z["onClick"]=R,this['ip'][I]=!0x1,this['sp'][I]=Z,Z;
          }
        }
        else{
          var H=cc["instantiate"](this["wildSymbolPrefab"]);
          this['NM']["put"](H);
        }
      }
      ,f["prototype"]["setupOtherButtonInList"]=function(I,R){
        var kQ=kA;
        var Z={
        }
        ;
        Z["isInteractable"]=R;
        this['ip'][I]=!0x1,this['ep'][I]=Z,this['np'][I]=!0x1;
      }
      ,f["prototype"]["setButtonInteractableFlag"]=function(I,R){
        var kS=kA;
        if("Ourmo"==="LbgWT"){
          var Z=this['$i']();
          this['$a']&&this['$a'](Z['y']);
        }
        else{
          void 0x0===R&&(R=!0x1),this['tp'][I]=R;
        }
      }
      ,f["prototype"]["setButtonInteractable"]=function(I){
        var kf=kA;
        this['np'][I]||!0x1!==this['ip'][I]||(this['ep'][I]?this['ep'][I]["isInteractable"](this['tp'][I]):this['sp'][I]["isInteractable"]=this['tp'][I]);
      }
      ,f["prototype"]["setButtonLock"]=function(I,R){
        var kn=kA;
        if("TlueU"==="TlueU"){
          void 0x0===R&&(R=!0x1),this['ip'][I]=R;
        }
        else{
          var Z=this['Jr'];
          Z&&(Z["string"]=M["I18n"]['t'](this["key"]));
        }
      }
      ,f["prototype"]["isButtonLocked"]=function(I){
        return this['ip'][I];
      }
      ,f["prototype"]["setAllButtonsInteractable"]=function(I){
        var kI=kA;
        for(var R=Object["keys"](this['sp']),Z=0x0,H=R["length"];
        Z<H;
        Z++)this["setButtonInteractableFlag"](parseInt(R[Z]),I),this["setButtonInteractable"](parseInt(R[Z]));
        var G=Object["keys"](this['ep']);
        for(Z=0x0,H=G["length"];
        Z<H;
        Z++)this["setButtonInteractableFlag"](parseInt(G[Z]),I),this["setButtonInteractable"](parseInt(G[Z]));
      }
      ,f["prototype"]["setButtonsLock"]=function(I){
        var kR=kA;
        for(var R=0x0,Z=Object["keys"](this['sp'])["length"];
        R<Z;
        R++)this["setButtonLock"](R+0x1,I);
        for(R=0x0,Z=Object["keys"](this['ep'])["length"];
        R<Z;
        R++)this["setButtonLock"](R+0x1,I);
      }
      ,f["prototype"]["setLockAccess"]=function(I,R){
        var kZ=kA;
        this["setButtonLock"](I,R),R?this['ep'][I]?this['ep'][I]["isInteractable"](!R):this['sp'][I]["isInteractable"]=!R:this["setButtonInteractable"](I);
      }
      ,f["prototype"]["getButtonNode"]=function(I){
        var kH=kA;
        if("dppSH"==="fwhwC"){
          this['ns']=M;
        }
        else{
          var R=this['sp'][I];
          return R?R["node"]:void 0x0;
        }
      }
      ,Object["defineProperty"](f["prototype"],"buttonSetUpConfig",{
        'get':function(){
          var kG=kA;
          if("TFxdW"==="TFxdW"){
            return this['op'];
          }
          else{
            if(!this["isStateEnd"]){
              this['I']=l["End"];
              var I=this['gM'];
              this['gM']=void 0x0,I&&I();
            }
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),__decorate([w("SettingMenuButtonHelper")],f);
    }
    ());
    X["default"]=S,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SettingMenuButtonHelper"]=module.exports;
}).call(this);
