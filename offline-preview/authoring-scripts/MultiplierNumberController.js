// Restored from the original Cocos module factory: MultiplierNumberController
(function(){
var V=require;
var X=module;
var A=exports;

  'use strict';
  var hX=lf;
  if(!cc["_RF"]["push"](X,"73fa4PsE+VCwYehXVm3KhwD","MultiplierNumberController")){
    var M={
    }
    ;
    M["value"]=!0x0;
    Object["defineProperty"](A,"__esModule",M),A["DELAY_INTERVAL"]=void 0x0;
    var w=require("./Utils"),Q=require("./Easing"),S=require("./MultiplierNumberItemController"),I=require("./GUtils"),R=require("./SlotProperties"),Z=require("./CameraEffect"),H=require("./GConstants"),G=require("./AudioManager"),O=require("./GeneralAudio"),C=cc["_decorator"],Y=C["ccclass"],N=C["property"];
    A["DELAY_INTERVAL"]=0.2;
    var y=cc['v2'](0x0,-0x55),x=cc['v2'](0x0,0x2f8),q=function(W){
      var ho=hX;
      function F(){
        var hA=m;
        var J=null!==W&&W["apply"](this,arguments)||this;
        return J["multiplierPrefab"]=void 0x0,J["finalMultiplierPrefab"]=void 0x0,J["multiplierHolder"]=void 0x0,J["finalMultiplierHolder"]=void 0x0,J["multiplierSpriteFrame"]=[],J["centerLightNode"]=void 0x0,J["enterParticleAnim"]=[],J['Il']=void 0x0,J['Ol']=void 0x0,J['Al']=[],J['wl']=[],J['Bl']=void 0x0,J['Hl']=void 0x0,J['Gl']=void 0x0,J['Tl']=void 0x0,J['dn']=[],J['Nl']=void 0x0,J["accumulatedMultiplier"]=0x0,J;
      }
      return __extends(F,W),F["prototype"]["init"]=function(){
        var hM=ho;
        this['Il']=new cc["NodePool"](S["default"]),this['Ol']=new cc["NodePool"](S["default"]),this['El'](0x3),this['Ll'](0x3);
      }
      ,Object["defineProperty"](F["prototype"],"setIsFreeSpin",{
        'set':function(J){
          var hs=ho;
          if("sHMUt"!=="oLgff"){
            this['Nl']=J;
          }
          else{
            this["missonBarNode"]["active"]=X,this["rightSpecialInfoHolderNode"]["active"]=A,this["rightSpecialInfoTextHolder"]["active"]=S,this["bonusWalletPrizeNode"]["active"]=M;
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),F["prototype"]["setInfobarHolder"]=function(J){
        var hw=ho;
        this['Gl']=J;
        var E=J["convertToWorldSpaceAR"](cc['v2']());
        this['Tl']=this["node"]["convertToNodeSpaceAR"](E);
      }
      ,F["prototype"]["cleanup"]=function(){
        var hQ=ho;
        if("zmcpx"!=="zmcpx"){
          var E=this;
          if(this['nt'](),this["ambientFrameFlash"]["length"]>0x0){
            var U=O?this["ambientFrameFlash"][0x1]:this["ambientFrameFlash"][0x0],z=function(){
              var hS=hQ;
              U["node"]["opacity"]=0xff,U["play"](),U['on']("finished",function(){
                var hf=hS;
                U["off"]("finished"),U["setCurrentTime"](0x0),U["node"]["opacity"]=0x0,E['nS']=E["scheduleOnce"](z,2.59);
              }
              );
            }
            ;
            z();
          }
        }
        else{
          this["centerLightNode"]["stopAllActions"](),this["centerLightNode"]["color"]=H["BLACK"],this["centerLightNode"]["scale"]=0x0;
          for(var J=0x0;
          J<this["enterParticleAnim"]["length"];
          J++)this["enterParticleAnim"][J]["node"]["stopAllActions"](),this["enterParticleAnim"][J]["stop"](),this["enterParticleAnim"][J]["setCurrentTime"](0x0),this["enterParticleAnim"][J]["node"]["angle"]=0x0,this["enterParticleAnim"][J]["node"]["scale"]=0x1;
          for(J=0x0;
          J<this['Al']["length"];
          J++)this['Pl'](this['Al'][J]["node"]);
          for(J=0x0;
          J<this['wl']["length"];
          J++)this['Rl'](this['wl'][J]["node"]);
          this['Al']=[],this['wl']=[],this['dn']=[],this['Bl']=void 0x0,this['Hl']=void 0x0;
        }
      }
      ,F["prototype"]["playMultiplierFlyingEffect"]=function(J,E,U){
        var hn=ho;
        if("zVpvH"==="qTyMU"){
          this["spinButtonController"]["clearOnClickCallback"]();
        }
        else{
          var z=this;
          J["forEach"](function(v3,v4){
            var hI=hn;
            var v5=v3["getMultiplierContentNode"]()["convertToWorldSpaceAR"](cc['v2']()),v6=z["node"]["convertToNodeSpaceAR"](v5),v7=z['Dl'](),v8=0x0;
            switch(v3["symbolIndex"]){
              case R["SLOT_INDEX"]["MULTIPLIER_TWO"]:v8=0x0;
              break;
              case R["SLOT_INDEX"]["MULTIPLIER_FIVE"]:v8=0x1;
              break;
              case R["SLOT_INDEX"]["MULTIPLIER_TEN"]:v8=0x2;
            }
            v7["setupNormalNumber"](z["multiplierSpriteFrame"][v8]),v3["setMultiplierLowOpacity"](),v3["scaleDownMultiplier"](v4*A["DELAY_INTERVAL"]),E?v7["node"]["scale"]=1.2:(v7["node"]["scaleX"]=1.2,v7["node"]["scaleY"]=1.44),z["multiplierHolder"]["addChild"](v7["node"]),v7["node"]["setPosition"](v6),z['Al']["push"](v7),z['dn']["push"](v3["getMultiplier"]());
          }
          ),this["accumulatedMultiplier"]=0x0;
          var B=this['Nl']?x:y;
          this["centerLightNode"]["setPosition"](B);
          for(var j=0x0;
          j<this["enterParticleAnim"]["length"];
          j++)this["enterParticleAnim"][j]["node"]["setPosition"](B);
          var k=I["asyncSpawnCallback"](this['Al']["length"],function(){
            var hR=hn;
            if("DvIPI"==="TYmga"){
              var v3=this["slotViews"],v4=this["callbacks"];
              v4["willChangeSlotState"]&&v4["willChangeSlotState"](z,v4);
              var v5=this["abortRunScroller"];
              if(v5&&(this["abortRunScroller"]=void 0x0,v5()),void 0x0===I)for(var v6=0x0,v7=v3["length"];
              v6<v7;
              v6++)this['$e'](R,Z,v6);
              else this['$e'](H,G,O);
              this["slotState"]=C,v4["didChangeSlotState"]&&v4["didChangeSlotState"](Y,x),this["abortRunScroller"]=v4["runScroller"](N,this["bindedRunScrollerAtIndex"]);
            }
            else{
              U&&U();
            }
          }
          ),g=function(v3){
            var hZ=hn;
            var v4={
            }
            ;
            v4["scale"]=0x1+0.2*v3;
            var v5={
            }
            ;
            v5["easing"]=Q["TweenEasingTypes"]["cubicOut"];
            var v6=cc["tween"]()['to'](0.3,v4,v5)["call"](k);
            if(z['Nl'])G["playSfx"](O["GENERAL_AUDIO"]["multiCombine"+(v3+0x1)]);
            else switch(z['dn'][v3]){
              case 0x2:G["playSfx"](O["GENERAL_AUDIO"]["multi1"]);
              break;
              case 0x5:G["playSfx"](O["GENERAL_AUDIO"]["multi2"]);
              break;
              case 0xa:G["playSfx"](O["GENERAL_AUDIO"]["multi3"]);
            }
            z["accumulatedMultiplier"]+=z['dn'][v3],Z["cameraEffect"]["shakeOnce"]();
            var v7=w["randomInt"](0x1,0x168),v8=z["enterParticleAnim"][v3];
            var v9={
            }
            ;
            v9["opacity"]=0x0;
            v8["node"]["angle"]=v7,v8["node"]["scale"]=1.43+0.4*v3,v8["play"](),void 0x0===z['Bl']?(z['Bl']=z['Ul'](),z['wl']["push"](z['Bl']),z["finalMultiplierHolder"]["addChild"](z['Bl']["node"]),z['Bl']["node"]["setPosition"](B),z['Bl']["setupFinalNumber"](z["accumulatedMultiplier"]),v6["clone"](z['Bl']["node"])["start"]()):(z['Hl']=z['Bl'],z['Bl']=z['Ul'](),z['wl']["push"](z['Bl']),z["finalMultiplierHolder"]["addChild"](z['Bl']["node"]),z['Bl']["node"]["setPosition"](B),z['Bl']["setupFinalNumber"](z["accumulatedMultiplier"]),cc["tween"](z['Hl']["node"])['to'](0.2,v9)["start"](),v6["clone"](z['Bl']["node"])["start"]());
          }
          ;
          var T={
          }
          ;
          T["scale"]=0x1;
          var P={
          }
          ;
          P["easing"]=Q["TweenEasingTypes"]["cubicOut"];
          var L={
          }
          ;
          L["color"]=H["WHITE"];
          var v0={
          }
          ;
          v0["position"]=B;
          var v1={
          }
          ;
          v1["easing"]=Q["TweenEasingTypes"]["cubicIn"];
          var v2={
          }
          ;
          v2["scale"]=0x0;
          for(cc["tween"](this["centerLightNode"])["parallel"](cc["tween"]()['to'](0.5,T,P),cc["tween"]()['to'](0.3,L))["start"](),j=0x0;
          j<this['Al']["length"];
          j++)cc["tween"](this['Al'][j]["node"])["delay"](A["DELAY_INTERVAL"]*j)["parallel"](cc["tween"]()['to'](0.3,v0,v1),cc["tween"]()["delay"](0.2)['to'](0.1,v2))["call"](g["bind"](this,j))["start"]();
        }
      }
      ,F["prototype"]["playFinalMultiplierFlyToInfobar"]=function(J,E,U){
        var hH=ho;
        var z=this,B=this['Nl']?0.5:0.35,j=B/0x3;
        var k={
        }
        ;
        k["easing"]=Q["TweenEasingTypes"]["cubicIn"];
        var g={
        }
        ;
        g["scale"]=0.8;
        var T={
        }
        ;
        T["scale"]=2.5;
        var P={
        }
        ;
        P["easing"]=Q["TweenEasingTypes"]["cubicOut"];
        var L={
        }
        ;
        L["opacity"]=0x0;
        cc["tween"](this['Bl']["node"])["delay"](0.5)["call"](function(){
          var hG=hH;
          if("pkvVv"==="pkvVv"){
            var v0={
            }
            ;
            v0["color"]=H["BLACK"];
            z["centerLightNode"]["stopAllActions"](),cc["tween"](z["centerLightNode"])['to'](0.3,v0)["start"]();
          }
          else{
            v0["dataSource"]=void 0x0,g["finalCallback"]=void 0x0,T["controllerPool"]=void 0x0;
          }
        }
        )["parallel"](cc["tween"]()['to'](B,{
          'position':cc['v3'](this['Tl']['x'],this['Tl']['y'],0x0)}
        ,k),cc["tween"]()["delay"](0x2*j)['to'](j,g))["call"](function(){
          var hO=hH;
          Z["cameraEffect"]["shakeOnce"](),J(),z['Bl']["node"]["removeFromParent"](!0x1),z['Gl']["addChild"](z['Bl']["node"]),z['Bl']["node"]["setPosition"](cc['v2']());
        }
        )["call"](function(){
          var hC=hH;
          if("bSJsl"!=="bSJsl"){
            return this['Mn'];
          }
          else{
            if(E)G["playSfx"](O["GENERAL_AUDIO"]["winHighlightBigwin"]);
            else if(z['Nl'])G["playSfx"](O["GENERAL_AUDIO"]["multiReach3"]);
            else switch(z["accumulatedMultiplier"]){
              case 0x2:G["playSfx"](O["GENERAL_AUDIO"]["multiReach1"]);
              break;
              case 0x5:G["playSfx"](O["GENERAL_AUDIO"]["multiReach2"]);
              break;
              case 0xa:G["playSfx"](O["GENERAL_AUDIO"]["multiReach3"]);
            }
            U&&U();
          }
        }
        )["parallel"](cc["tween"]()['to'](0.4,T,P),cc["tween"]()['to'](0.3,L))["start"]();
      }
      ,F["prototype"]['El']=function(J){
        var hY=ho;
        if("fFuMy"!=="fFuMy"){
          if("number"==typeof O){
            var z=this['N'][X];
            return void 0x0!==z&&z["playing"];
          }
          return this['L']>0x0&&!0x1===this['T'];
        }
        else{
          for(var E=0x0;
          E<J;
          E++){
            var U=cc["instantiate"](this["multiplierPrefab"])["getComponent"]("MultiplierNumberItemController");
            U["init"](),this['Il']["put"](U["node"]);
          }
        }
      }
      ,F["prototype"]['Dl']=function(){
        var hp=ho;
        if("Ibsbz"==="Ibsbz"){
          return this['Il']["size"]()>0x0?this['Il']["get"]()["getComponent"]("MultiplierNumberItemController"):cc["instantiate"](this["multiplierPrefab"])["getComponent"]("MultiplierNumberItemController");
        }
        else{
          var J=Q['BM']();
          S["wildForegroundMask"]["node"]["addChild"](J["node"]),C['GM']["push"](J),Q['TM']["push"](I),J["setup"](R,!0x1),J["spawnWild"]();
          var E=Z["getSymbolPosition"](H);
          J["node"]["setPosition"](E),G[O]["hideSymbol"]();
        }
      }
      ,F["prototype"]['Pl']=function(J){
        var hN=ho;
        if("hKMuH"!=="hKMuH"){
          this['da']=M;
        }
        else{
          this['Il']["put"](J);
        }
      }
      ,F["prototype"]['Ll']=function(J){
        var hy=ho;
        if("rcTAu"==="rcTAu"){
          for(var E=0x0;
          E<J;
          E++){
            var U=cc["instantiate"](this["finalMultiplierPrefab"])["getComponent"]("MultiplierNumberItemController");
            U["init"](),this['Ol']["put"](U["node"]);
          }
        }
        else{
          O&&V();
        }
      }
      ,F["prototype"]['Ul']=function(){
        var hd=ho;
        return this['Ol']["size"]()>0x0?this['Ol']["get"]()["getComponent"]("MultiplierNumberItemController"):cc["instantiate"](this["finalMultiplierPrefab"])["getComponent"]("MultiplierNumberItemController");
      }
      ,F["prototype"]['Rl']=function(J){
        var ht=ho;
        this['Ol']["put"](J);
      }
      ,__decorate([N(cc["Prefab"])],F["prototype"],"multiplierPrefab",void 0x0),__decorate([N(cc["Prefab"])],F["prototype"],"finalMultiplierPrefab",void 0x0),__decorate([N(cc["Node"])],F["prototype"],"multiplierHolder",void 0x0),__decorate([N(cc["Node"])],F["prototype"],"finalMultiplierHolder",void 0x0),__decorate([N([cc["SpriteFrame"]])],F["prototype"],"multiplierSpriteFrame",void 0x0),__decorate([N(cc["Node"])],F["prototype"],"centerLightNode",void 0x0),__decorate([N([cc["Animation"]])],F["prototype"],"enterParticleAnim",void 0x0),__decorate([Y],F);
    }
    (cc["Component"]);
    A["default"]=q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["MultiplierNumberController"]=module.exports;
}).call(this);
