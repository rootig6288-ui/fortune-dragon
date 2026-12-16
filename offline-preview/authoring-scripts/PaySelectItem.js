// Restored from the original Cocos module factory: PaySelectItem
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var Eq=lf;
  if(!cc["_RF"]["push"](l,"440b86AZ9ND17hRqyprmw3M","PaySelectItem")){
    if("JzdiS"==="Gsujy"){
      w[M["IDLE"]=0x0]="IDLE",V[w["RUNNING"]=0x1]="RUNNING",Q[S["ENDED"]=0x2]="ENDED";
    }
    else{
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=require("./Utils"),M=require("./SpineConfigHandler"),w=require("./SlotProperties"),Q=cc["_decorator"],S=Q["ccclass"],f=Q["property"],I=function(R){
        var Eh=Eq;
        function Z(){
          var EW=m;
          var H=null!==R&&R["apply"](this,arguments)||this;
          return H["secondRing"]=void 0x0,H["ringEffect"]=void 0x0,H["circleGlow"]=void 0x0,H["stayEffectAnim"]=void 0x0,H["enterEffectAnim"]=void 0x0,H["stayParticleAnim"]=void 0x0,H["symbolSpine"]=void 0x0,H["symbolSprite"]=void 0x0,H["enterParticleAnim"]=void 0x0,H['mv']=void 0x0,H['Sv']=void 0x0,H['gv']=void 0x0,H['yv']=void 0x0,H['Cv']=void 0x0,H['Mv']=void 0x0,H['Iv']=void 0x0,H;
        }
        return __extends(Z,R),Z["prototype"]["unuse"]=function(){
          var EF=Eh;
          if("bUQLI"==="bUQLI"){
            this['gv']&&this['Cv']&&(this['gv']["node"]["opacity"]=0xff),this['gv']=void 0x0,this['yv']&&this['yv'](),this["node"]["active"]=!0x1,this['Mv']=void 0x0,this["cleanup"]();
          }
          else{
            var H=V["get"]("bvframework")["RegionUtils"];
            for(var G in H)X["exports"][G]=H[G];
            A["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
          }
        }
        ,Z["prototype"]["setup"]=function(H,G,O){
          var Eb=Eh;
          void 0x0===O&&(O=!0x0),this['gv']=H,this['Cv']=O,this['Mv']=G,this["symbolSpine"]["node"]["scale"]=0x1,G!==w["SLOT_INDEX"]["WILD"]&&(this["symbolSpine"]["skeletonData"]=M["spineConfigHandler"]["getSymbolSpine"](G));
        }
        ,Object["defineProperty"](Z["prototype"],"positionIndex",{
          'get':function(){
            return this['Iv'];
          }
          ,'set':function(H){
            var EJ=Eh;
            if("pMomZ"==="pMomZ"){
              this['Iv']=H;
            }
            else{
              cc["tween"](V["mainUIFrameAnimArr"][w]["node"])["delay"](0.1*Q)["call"](function(){
                var Ec=EJ;
                Z["mainUIFrameAnimArr"][H]["play"]();
              }
              )["delay"](M["mainUIFrameAnimArr"][I]["defaultClip"]["duration"])["call"](R)["start"]();
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](Z["prototype"],"symbolIndex",{
          'get':function(){
            return this['Mv'];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Z["prototype"]["play"]=function(H,G,O){
          var EB=Eh;
          var C=this,Y=function(){
            var Ee=m;
            if("KJEFg"==="KJEFg"){
              O&&O();
            }
            else{
              K.prototype.destroy.call(this),this["spinButtonController"]=void 0x0,this["slotController"]=void 0x0;
            }
          }
          ,p=function(){
            var EE=m;
            C['gv']&&(C['gv']["node"]["opacity"]=0x0),C["node"]["active"]=!0x0,C["stayEffectAnim"]["play"](),C["stayParticleAnim"]["play"](),C["enterEffectAnim"]["play"](),C["enterParticleAnim"]["play"]();
            var N={
            }
            ;
            N["opacity"]=0xff;
            var y=cc["tween"]()['to'](0.2,N);
            if(y["clone"](C["secondRing"])["start"](),y["clone"](C["ringEffect"])["start"](),y["clone"](C["circleGlow"])["start"](),y["clone"](C["stayEffectAnim"]["node"])["start"](),y["clone"](C["stayParticleAnim"]["node"])["start"](),C['Mv']!==w["SLOT_INDEX"]["WILD"]){
              C["symbolSpine"]["clearTracks"](),C["symbolSpine"]["setToSetupPose"](),C['Ov']();
              var d=function(){
                var EU=EE;
                C['mv']&&C['mv'](),C['mv']=void 0x0;
                var J=C["symbolSpine"]["setAnimation"](0x0,"win_idle",!0x0);
                C['Sv']=A["delayCallback"](0x3*J["animation"]["duration"])(x);
              }
              ,x=function(){
                var Ez=EE;
                C['Sv']&&C['Sv'](),C['Sv']=void 0x0;
                var J=C["symbolSpine"]["setAnimation"](0x0,"win",!0x1);
                C['mv']=A["delayCallback"](J["animation"]["duration"])(d);
              }
              ;
              x();
            }
            var q={
            }
            ;
            q["angle"]=0x0;
            var W={
            }
            ;
            W["angle"]=0x168;
            var F={
            }
            ;
            F["angle"]=0x0;
            var b={
            }
            ;
            b["angle"]=-0x168;
            cc["tween"](C["secondRing"])["set"](q)['to'](0xb,W)["union"]()["repeatForever"]()["start"](),cc["tween"](C["ringEffect"])["set"](F)['to'](0xb,b)["union"]()["repeatForever"]()["start"](),A["delayCallback"](0.4)(Y);
          }
          ;
          H>0x0?this['yv']=A["delayCallback"](H)(p):p();
        }
        ,Z["prototype"]["stop"]=function(){
        }
        ,Z["prototype"]["cleanup"]=function(){
          var Ej=Eh;
          if("HYrXo"!=="HYrXo"){
            l&&V();
          }
          else{
            this["node"]["opacity"]=0xff,this["secondRing"]["stopAllActions"](),this["secondRing"]["angle"]=0x0,this["secondRing"]["opacity"]=0x0,this["ringEffect"]["stopAllActions"](),this["ringEffect"]["angle"]=0x0,this["ringEffect"]["opacity"]=0x0,this["circleGlow"]["stopAllActions"](),this["circleGlow"]["opacity"]=0x0,this["stayEffectAnim"]["stop"](),this["stayEffectAnim"]["setCurrentTime"](0x0),this["stayEffectAnim"]["node"]["stopAllActions"](),this["stayEffectAnim"]["node"]["opacity"]=0x0,this["enterEffectAnim"]["stop"](),this["enterEffectAnim"]["setCurrentTime"](0x0),this["symbolSprite"]["node"]["stopAllActions"](),this["symbolSprite"]["node"]["scale"]=0x1,this["stayParticleAnim"]["stop"](),this["stayParticleAnim"]["setCurrentTime"](0x0),this["stayParticleAnim"]["node"]["stopAllActions"](),this["stayParticleAnim"]["node"]["opacity"]=0x0,this["enterParticleAnim"]["stop"](),this["enterParticleAnim"]["setCurrentTime"](0x0),this['Ov'](),this["node"]["opacity"]=0xff,this["symbolSpine"]["clearTracks"](),this["symbolSpine"]["setToSetupPose"](),this["symbolSpine"]["skeletonData"]=void 0x0,this["symbolSpine"]["node"]["stopAllActions"](),this["symbolSpine"]["node"]["opacity"]=0xff;
          }
        }
        ,Z["prototype"]["destroy"]=function(){
          var Ek=Eh;
          this["node"]["destroy"](),R.prototype.destroy.call(this);
        }
        ,Z["prototype"]['Ov']=function(){
          var Eg=Eh;
          if("UAmgL"!=="anhvy"){
            this['mv']&&this['mv'](),this['mv']=void 0x0,this['Sv']&&this['Sv'](),this['Sv']=void 0x0;
          }
          else{
            M&&(this["titleLabel"]["string"]=V),w&&(this["icon"]["spriteFrame"]=Q,this['fC']=S),this['vC']=f,this['_C']=M,this['dC']=!0x1;
          }
        }
        ,__decorate([f(cc["Node"])],Z["prototype"],"secondRing",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"ringEffect",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"circleGlow",void 0x0),__decorate([f(cc["Animation"])],Z["prototype"],"stayEffectAnim",void 0x0),__decorate([f(cc["Animation"])],Z["prototype"],"enterEffectAnim",void 0x0),__decorate([f(cc["Animation"])],Z["prototype"],"stayParticleAnim",void 0x0),__decorate([f(sp["Skeleton"])],Z["prototype"],"symbolSpine",void 0x0),__decorate([f(cc["Sprite"])],Z["prototype"],"symbolSprite",void 0x0),__decorate([f(cc["Animation"])],Z["prototype"],"enterParticleAnim",void 0x0),__decorate([S],Z);
      }
      (cc["Component"]);
      V["default"]=I,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["PaySelectItem"]=module.exports;
}).call(this);
