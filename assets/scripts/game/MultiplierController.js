// Restored from the original Cocos module factory: MultiplierController
(function(){
var V=require;
var X=module;
var A=exports;

  'use strict';
  var WZ=lf;
  if(!cc["_RF"]["push"](X,"3e044kua25C4pj4D4Di9MXq","MultiplierController")){
    var M={
    }
    ;
    M["value"]=!0x0;
    Object["defineProperty"](A,"__esModule",M);
    var w=require("./GeneralAudio"),Q=require("./GConstants"),S=require("./AudioManager"),I=require("./GUtils"),R=require("./MultiplierNumberController"),Z=require("./Easing"),H=require("./DiscoBallController"),G=require("./MainSceneHolderHandler"),O=require("./VoxHandler"),C=cc["_decorator"],Y=C["ccclass"],N=C["property"],y=cc['v2'](-0xc8,-0xc8),x=cc['v2'](0x0,0x230),q=function(W){
      var WH=WZ;
      if("aOMJT"!=="kVeXF"){
        function F(){
          var WG=WH;
          var J=null!==W&&W["apply"](this,arguments)||this;
          return J["SCALING"]=1.573,J["multiplierMask"]=void 0x0,J["multiplierHolder"]=void 0x0,J["bonusGameBg"]=void 0x0,J["leftBonusMask"]=void 0x0,J["rightBonusMask"]=void 0x0,J["infobarEffectAnim"]=void 0x0,J["stayParticleAnim"]=[],J["bonusIntroLayerHolder"]=void 0x0,J["stayEffectLayerHolder"]=void 0x0,J["stayEffectHolder"]=void 0x0,J["stayEffectAnim"]=[],J["discoBallMaskSprite"]=void 0x0,J["discoBallMaskAnim"]=void 0x0,J["discoBallMaskHolder"]=void 0x0,J["multiplierGlowNode"]=void 0x0,J["multiplierSpinVfxAnimation"]=void 0x0,J['Sl']=void 0x0,J['gl']=void 0x0,J['yl']=void 0x0,J['Cl']=0x1,J;
        }
        return __extends(F,W),F["prototype"]["init"]=function(){
          var WO=WH;
          if("SWfAp"==="pESlC"){
            this["tipsLabelOutlineColor"]=M;
          }
          else{
            this["cleanupEffect"](),this['Ml']=0x0,this['Sl']=0x0;
          }
        }
        ,F["prototype"]["setInfobarEffectHolder"]=function(J){
          var WC=WH;
          this["infobarEffectAnim"]["node"]["removeFromParent"](!0x1),J["addChild"](this["infobarEffectAnim"]["node"]);
        }
        ,F["prototype"]["cleanup"]=function(){
          var WY=WH;
          this["node"]["stopAllActions"](),this["node"]["opacity"]=0xff,this["cleanupEffect"]();
        }
        ,F["prototype"]["cleanupEffect"]=function(){
          var Wp=WH;
          this["infobarEffectAnim"]["stop"](),this["infobarEffectAnim"]["setCurrentTime"](0x0);
          for(var J=0x0;
          J<this["stayParticleAnim"]["length"];
          J++)this["stayParticleAnim"][J]["node"]["stopAllActions"](),this["stayParticleAnim"][J]["stop"](),this["stayParticleAnim"][J]["setCurrentTime"](0x0),this["stayParticleAnim"][J]["node"]["opacity"]=0x0;
          this["multiplierGlowNode"]["opacity"]=0x0,this["cleanupStayEffect"](),this['Ml']=0x0,this["multiplierMask"]["node"]["opacity"]=0xff;
        }
        ,F["prototype"]["cleanupStayEffect"]=function(){
          var WN=WH;
          this["stayEffectHolder"]["removeFromParent"](!0x1),this["stayEffectLayerHolder"]["addChild"](this["stayEffectHolder"]);
          for(var J=0x0;
          J<this["stayEffectAnim"]["length"];
          J++)this["stayEffectAnim"][J]["node"]["stopAllActions"](),this["stayEffectAnim"][J]["stop"](),this["stayEffectAnim"][J]["setCurrentTime"](0x0),this["stayEffectAnim"][J]["node"]["opacity"]=0x0,this["stayEffectAnim"][J]["node"]["scale"]=1.43;
        }
        ,F["prototype"]["resetUpdateMaskCount"]=function(){
          var Wy=WH;
          this['Sl']=0x0,this["discoBallMaskAnim"]["node"]["scale"]=0x1;
        }
        ,F["prototype"]["resetToMainGameMultiplier"]=function(){
          var Wd=WH;
          if("LDHHv"!=="LDHHv"){
            this['Ly']["getButtonControllerList"]()["forEach"](function(J){
              var Wt=Wd;
              J["clearClickCallback"]();
            }
            );
          }
          else{
            this["bonusGameBg"]["opacity"]=0x0,this["leftBonusMask"]["opacity"]=0x0,this["rightBonusMask"]["opacity"]=0x0,this["multiplierMask"]["node"]["width"]=0x12c;
          }
        }
        ,F["prototype"]["updateMultiplierMaskSize"]=function(){
          var Wx=WH;
          S["playSfx"](w["GENERAL_AUDIO"]["luckReach"]),this['Sl']<H["DISCO_BALL_MAX_HITTED"]&&(this["scaleupDiscoballMask"](),this['Sl']++);
        }
        ,F["prototype"]["scaleupDiscoballMask"]=function(){
          var Wq=WH;
          var J=this,E=this["discoBallMaskAnim"]["node"]["scale"];
          var U={
          }
          ;
          U["scale"]=1.08*E;
          var z={
          }
          ;
          z["easing"]=Z["TweenEasingTypes"]["cubicOut"];
          var B={
          }
          ;
          B["scale"]=E*H["DISCO_BALL_SCALE_FACTOR"];
          var j={
          }
          ;
          j["easing"]=Z["TweenEasingTypes"]["cubicIn"];
          cc["tween"](this["discoBallMaskAnim"]["node"])["delay"](0.2)['to'](0.2,U,z)['to'](0.2,B,j)["call"](function(){
            var WW=Wq;
            J["multiplierMask"]["node"]["width"]*=H["DISCO_BALL_SCALE_FACTOR"],J["multiplierMask"]["node"]["height"]*=H["DISCO_BALL_SCALE_FACTOR"];
          }
          )["start"]();
        }
        ,F["prototype"]["setMaskType"]=function(J){
          var Wh=WH;
          var E=this;
          if(J)this["multiplierMask"]["type"]=cc["Mask"]["Type"]["RECT"],this["multiplierMask"]["node"]["width"]=0x26c,this["discoBallMaskHolder"]["opacity"]=0x0;
          else{
            this["multiplierMask"]["type"]=cc["Mask"]["Type"]["IMAGE_STENCIL"];
            var U=this["discoBallMaskSprite"]["getOriginalSize"]();
            this["multiplierMask"]["node"]["width"]=1.287*U["width"],this["multiplierMask"]["node"]["height"]=1.287*U["height"],this["multiplierMask"]["alphaThreshold"]=0.1,this["multiplierMask"]["spriteFrame"]=this["discoBallMaskSprite"],this["discoBallMaskHolder"]["opacity"]=0xff,this["discoBallMaskAnim"]["node"]["opacity"]=0xff,this["discoBallMaskAnim"]["play"]();
          }
          this["multiplierMask"]["node"]['on'](cc["Node"]["EventType"]["POSITION_CHANGED"],function(){
            var WF=Wh;
            E["discoBallMaskHolder"]["position"]=E["multiplierMask"]["node"]["position"];
          }
          );
        }
        ,F["prototype"]["setMaskWidth"]=function(J){
          var Wb=WH;
          if("ENvHY"!=="ENvHY"){
            var E=this['ns'];
            this['ns']=void 0x0,E&&E();
          }
          else{
            this["leftBonusMask"]['x']=J?-0x101:-0x80,this["rightBonusMask"]['x']=J?0x101:0x80,J?(this["bonusGameBg"]["opacity"]=0xff,this["leftBonusMask"]["opacity"]=0xff,this["rightBonusMask"]["opacity"]=0xff,this["multiplierMask"]["node"]["scale"]=0x1,this["multiplierHolder"]["scale"]=0x1,this["setMaskType"](!0x0),this["multiplierMask"]["node"]["setPosition"](x)):(this["bonusGameBg"]["opacity"]=0x0,this["leftBonusMask"]["opacity"]=0x0,this["rightBonusMask"]["opacity"]=0x0,this["setMaskType"](!0x1),this["multiplierMask"]["node"]["setPosition"](y));
          }
        }
        ,F["prototype"]["fadeInMultiplierMask"]=function(J){
          var WJ=WH;
          var E={
          }
          ;
          E["opacity"]=0xff;
          cc["tween"](this["multiplierMask"]["node"])['to'](0.2,E)["call"](function(){
            var Wc=WJ;
            if("zGUpt"==="zGUpt"){
              J&&J();
            }
            else{
              var U=C["toFixed"](Q[I]*R[Z]*H,0x2);
              G[U]||(O[U]={
                'betSize':C[Y],'betLevel':U[N]}
              );
            }
          }
          )["start"]();
        }
        ,F["prototype"]["setMultiplierVisible"]=function(J){
          var We=WH;
          if("CCETA"!=="CCETA"){
            V['XM'](X['jd']),A['GC']=null;
          }
          else{
            this["multiplierMask"]["node"]["opacity"]=0xff,J&&J();
          }
        }
        ,F["prototype"]["discoBallMoveHalfWay"]=function(J){
          var WE=WH;
          switch(S["playSfx"](w["GENERAL_AUDIO"]["teaseStart"]),this['Cl']){
            case 0x1:O["voxHandler"]["playVox"]("voxTeaseStartA");
            break;
            case 0x2:O["voxHandler"]["playVox"]("voxTeaseStartB");
          }
          var E={
          }
          ;
          E["opacity"]=0x0;
          var U={
          }
          ;
          U["easing"]=Z["TweenEasingTypes"]["circularOut"];
          var z={
          }
          ;
          z["opacity"]=0x0;
          this['Cl']>=0x2?this['Cl']=0x1:this['Cl']++,cc["tween"](this["multiplierMask"]["node"])["parallel"](cc["tween"]()["bezierTo"](G["ZOOM_OUT_DURATION"],Q["DISCOBALL_HALFWAY_PATH"][0x0],Q["DISCOBALL_HALFWAY_PATH"][0x1],Q["DISCOBALL_HALFWAY_PATH"][0x2]),cc["tween"]()['to'](G["ZOOM_OUT_DURATION"]/0x2,E,U))["call"](function(){
            J&&J();
          }
          )["start"](),cc["tween"](this["discoBallMaskHolder"])['to'](0.1,z)["start"]();
        }
        ,F["prototype"]["discoBallTeaseFailed"]=function(J){
          var WU=WH;
          var E={
          }
          ;
          E["opacity"]=0xff;
          var U={
          }
          ;
          U["opacity"]=0xff;
          var z={
          }
          ;
          z["easing"]=Z["TweenEasingTypes"]["circularOut"];
          var B={
          }
          ;
          B["easing"]=Z["TweenEasingTypes"]["cubicOut"];
          cc["tween"](this["discoBallMaskHolder"])['to'](H["GOLD_DISCOBALL_FADE_OUT_DURATION"],E)["start"](),S["playSfx"](w["GENERAL_AUDIO"]["teaseFail"]),cc["tween"](this["multiplierMask"]["node"])["parallel"](cc["tween"]()["delay"](G["ZOOM_IN_DURATION"]+0.1)['to'](G["ZOOM_IN_DURATION"]+0.1,U,z),cc["tween"]()['to'](G["ZOOM_IN_DURATION"]+0.2,{
            'position':cc['v3'](Q["DISCOBALL_FAILED_PATH"][0x2])}
          ,B))["call"](function(){
            var Wz=WU;
            if("lBpeW"!=="lBpeW"){
              var j=C["call"](this,Q,I["generalControllers"],void 0x0)||this;
              return j["name"]="Free Spin Game State",j['Js']=void 0x0,j["generalControllers"]=R["generalControllers"],j["bonusControllers"]=Z["bonusControllers"],j["freeSpinUiHelper"]=new H["default"](G,O["generalControllers"],C["bonusControllers"],Y["loadingController"]),j["isFirstTime"]=x,j["currentSubState"]=N["SPIN_STATE_MACHINE"]["IDLE"],j;
            }
            else{
              J&&J();
            }
          }
          )["start"]();
        }
        ,F["prototype"]["discoBallTeaseSuccuess"]=function(J){
          var WB=WH;
          this["discoBallMaskHolder"]["opacity"]=0x0,cc["tween"](this["multiplierMask"]["node"])["bezierTo"](Q["MOVE_TO_MTP_DURATION"],Q["DISCOBALL_SUCCUESS_PATH"][0x0],Q["DISCOBALL_SUCCUESS_PATH"][0x1],Q["DISCOBALL_SUCCUESS_PATH"][0x2])["call"](function(){
            J&&J();
          }
          )["start"]();
        }
        ,F["prototype"]["extendMultiplierEffect"]=function(J){
          var Wj=WH;
          var E=this;
          var U={
          }
          ;
          U["opacity"]=0xff;
          var z={
          }
          ;
          z["easing"]=Z["TweenEasingTypes"]["quadraticOut"];
          var B={
          }
          ;
          B["opacity"]=0x0;
          this["multiplierGlowNode"]["scaleY"]=this["SCALING"],this["multiplierGlowNode"]["scaleX"]=0.5,cc["tween"](this["multiplierGlowNode"])['to'](0.2,U)['to'](0.2,{
            'scaleX':this["SCALING"]}
          ,z)["call"](function(){
            var Wk=Wj;
            E["bonusGameBg"]["opacity"]=0xff,E["leftBonusMask"]["opacity"]=0xff,E["rightBonusMask"]["opacity"]=0xff,E["leftBonusMask"]['x']=-0x101,E["rightBonusMask"]['x']=0x101,E["setMaskType"](!0x0),E["multiplierMask"]["node"]["setPosition"](x),E["setMultiplierVisible"]();
          }
          )['to'](0.2,B)["call"](function(){
            J&&J();
          }
          )["start"]();
        }
        ,F["prototype"]["playMultiplierFireEffect"]=function(J){
          var Wg=WH;
          this["stayEffectHolder"]["removeFromParent"](!0x1),this["bonusIntroLayerHolder"]["addChild"](this["stayEffectHolder"]);
          var E={
          }
          ;
          E["opacity"]=0xff;
          for(var U=I["asyncSpawnCallback"](this["stayEffectAnim"]["length"],function(){
            J&&J();
          }
          ),z=0x0;
          z<this["stayEffectAnim"]["length"];
          z++)this["stayEffectAnim"][z]["node"]['x']=0x154*z-0x154,this["stayEffectAnim"][z]["node"]['y']=0x78,this["stayEffectAnim"][z]["node"]["opacity"]=0x0,this["stayEffectAnim"][z]["node"]["scale"]=1.8,this["stayEffectAnim"][z]["play"](),cc["tween"](this["stayEffectAnim"][z]["node"])['to'](0.4,E)["call"](U)["start"]();
        }
        ,F["prototype"]["fadeOffMultiplierFireEffect"]=function(J){
          var WT=WH;
          if("PYcWc"!=="PYcWc"){
            this['HC']=M;
          }
          else{
            var E={
            }
            ;
            E["opacity"]=0x0;
            for(var U=this,z=I["asyncSpawnCallback"](this["stayEffectAnim"]["length"],function(){
              var Wu=WT;
              U["stayEffectHolder"]["removeFromParent"](!0x1),U["stayEffectLayerHolder"]["addChild"](U["stayEffectHolder"]),J&&J();
            }
            ),B=0x0;
            B<this["stayEffectAnim"]["length"];
            B++)cc["tween"](this["stayEffectAnim"][B]["node"])['to'](0x1,E)["call"](z)["start"]();
          }
        }
        ,F["prototype"]["playMultiplierEffect"]=function(J,E){
          var Wr=WH;
          var U=this,z=I["asyncSpawnCallback"](J["length"],function(){
            E&&E();
          }
          ),B=[];
          J["forEach"](function(g){
            var Wa=Wr;
            if("rEdhf"==="JwNXy"){
              O['m'](j);
            }
            else{
              var T=g["node"]["convertToWorldSpaceAR"](cc['v2']()),P=U["node"]["convertToNodeSpaceAR"](T);
              B["push"](P);
            }
          }
          );
          var j={
          }
          ;
          j["opacity"]=0xff;
          var k=cc["tween"]()['to'](0.3,j);
          B["forEach"](function(g,T){
            var WP=Wr;
            U["stayParticleAnim"][T]["node"]["setPosition"](cc['v2'](g['x'],g['y']+0x3c)),U["stayParticleAnim"][T]["play"](),k["clone"](U["stayParticleAnim"][T]["node"])["start"](),U["stayEffectAnim"][T]["node"]["setPosition"](cc['v2'](g['x'],g['y']+0x50)),U["stayEffectAnim"][T]["play"](),k["clone"](U["stayEffectAnim"][T]["node"])["call"](z)["start"]();
          }
          );
        }
        ,F["prototype"]["fadeOffMultiplierEffect"]=function(){
          var Wi=WH;
          if("dbjSK"!=="dbjSK"){
            var z={
            }
            ;
            z["color"]=M["WHITE"];
            this['yl']||(this['yl']=!0x0,this["multiplierSpinVfxAnimation"]["node"]["active"]=!0x0,this["multiplierSpinVfxAnimation"]["node"]["stopAllActions"](),cc["tween"](this["multiplierSpinVfxAnimation"]["node"])['to'](0.2,z)["start"](),this["multiplierSpinVfxAnimation"]["play"]());
          }
          else{
            var J={
            }
            ;
            J["opacity"]=0x0;
            for(var E=0x0;
            E<this["stayParticleAnim"]["length"];
            E++)this["stayParticleAnim"][E]["node"]["stopAllActions"](),cc["tween"](this["stayParticleAnim"][E]["node"])["delay"](R["DELAY_INTERVAL"]*E)['to'](0.3,J)["start"]();
            var U={
            }
            ;
            U["opacity"]=0x0;
            for(E=0x0;
            E<this["stayEffectAnim"]["length"];
            E++)this["stayEffectAnim"][E]["node"]["stopAllActions"](),cc["tween"](this["stayEffectAnim"][E]["node"])["delay"](R["DELAY_INTERVAL"]*E)['to'](0.3,U)["start"]();
            this["discoBallMaskAnim"]["node"]["opacity"]=0x0,this["discoBallMaskAnim"]["setCurrentTime"](0x0),this["discoBallMaskAnim"]["stop"](),this["discoBallMaskHolder"]["stopAllActions"]();
          }
        }
        ,F["prototype"]["onDiscoBallMaskAnim"]=function(){
          var WL=WH;
          if("iGLeS"==="hQmfl"){
            this["mode"]===O["SpinButtonMode"]["AUTOSPIN"]&&(this['yn']["clear"](),this['yn']["displayNumber"](V),this['Cn']||(this['Cn']=this['yn']["node"]["getComponent"](cc["Layout"])),this['Cn']["updateLayout"]());
          }
          else{
            this["discoBallMaskAnim"]["node"]["opacity"]=0xff,this["discoBallMaskAnim"]["play"]();
          }
        }
        ,F["prototype"]["getMultiplierHolder"]=function(){
          var h0=WH;
          return this["multiplierHolder"];
        }
        ,F["prototype"]["playInfobarEffect"]=function(){
          var h1=WH;
          this["infobarEffectAnim"]["play"]();
        }
        ,F["prototype"]["hide"]=function(){
          var h2=WH;
          this["node"]["stopAllActions"](),this["cleanup"]();
        }
        ,F["prototype"]["destroy"]=function(){
          var h3=WH;
          if("mDNEu"==="mDNEu"){
            return this["cleanup"](),this["node"]["destroy"](),W.prototype.destroy.call(this);
          }
          else{
            this["controllerPool"]=M;
          }
        }
        ,F["prototype"]["playSpinAnimationVfx"]=function(){
          var h4=WH;
          var J={
          }
          ;
          J["color"]=Q["WHITE"];
          this['yl']||(this['yl']=!0x0,this["multiplierSpinVfxAnimation"]["node"]["active"]=!0x0,this["multiplierSpinVfxAnimation"]["node"]["stopAllActions"](),cc["tween"](this["multiplierSpinVfxAnimation"]["node"])['to'](0.2,J)["start"](),this["multiplierSpinVfxAnimation"]["play"]());
        }
        ,F["prototype"]["stopSpinAnimationVfx"]=function(){
          var h5=WH;
          if("MzSCt"!=="KYXRU"){
            var J=this;
            var E={
            }
            ;
            E["color"]=Q["BLACK"];
            cc["tween"](this["multiplierSpinVfxAnimation"]["node"])['to'](0.2,E)["call"](function(){
              var h6=h5;
              J["multiplierSpinVfxAnimation"]["stop"](),J["multiplierSpinVfxAnimation"]["setCurrentTime"](0x0),J["multiplierSpinVfxAnimation"]["node"]["active"]=!0x1,J["multiplierSpinVfxAnimation"]["node"]["stopAllActions"](),J['yl']=!0x1;
            }
            )["start"]();
          }
          else{
            this['Be']["slotTintController"]["fadeIn"](0.2,E),X&&A();
          }
        }
        ,__decorate([N(cc["Mask"])],F["prototype"],"multiplierMask",void 0x0),__decorate([N(cc["Node"])],F["prototype"],"multiplierHolder",void 0x0),__decorate([N(cc["Node"])],F["prototype"],"bonusGameBg",void 0x0),__decorate([N(cc["Node"])],F["prototype"],"leftBonusMask",void 0x0),__decorate([N(cc["Node"])],F["prototype"],"rightBonusMask",void 0x0),__decorate([N(cc["Animation"])],F["prototype"],"infobarEffectAnim",void 0x0),__decorate([N([cc["Animation"]])],F["prototype"],"stayParticleAnim",void 0x0),__decorate([N(cc["Node"])],F["prototype"],"bonusIntroLayerHolder",void 0x0),__decorate([N(cc["Node"])],F["prototype"],"stayEffectLayerHolder",void 0x0),__decorate([N(cc["Node"])],F["prototype"],"stayEffectHolder",void 0x0),__decorate([N([cc["Animation"]])],F["prototype"],"stayEffectAnim",void 0x0),__decorate([N(cc["SpriteFrame"])],F["prototype"],"discoBallMaskSprite",void 0x0),__decorate([N(cc["Animation"])],F["prototype"],"discoBallMaskAnim",void 0x0),__decorate([N(cc["Node"])],F["prototype"],"discoBallMaskHolder",void 0x0),__decorate([N(cc["Node"])],F["prototype"],"multiplierGlowNode",void 0x0),__decorate([N(cc["Animation"])],F["prototype"],"multiplierSpinVfxAnimation",void 0x0),__decorate([Y],F);
      }
      else{
        M["interactable"]=!0x1;
      }
    }
    (cc["Component"]);
    A["default"]=q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["MultiplierController"]=module.exports;
}).call(this);
