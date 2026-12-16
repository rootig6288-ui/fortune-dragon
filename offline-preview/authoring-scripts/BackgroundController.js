// Restored from the original Cocos module factory: BackgroundController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var o0=lf;
  if(!cc["_RF"]["push"](l,"2d5ffoWvhhEsZEF83euKoDg","BackgroundController")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./Utils"),M=require("./Easing"),w=require("./MainSceneHolderHandler"),Q=cc["_decorator"],S=Q["ccclass"],f=Q["property"],I=function(R){
      var o1=o0;
      if("QddwJ"==="rZTYr"){
        return this["settingInfoFooterBottomHolder"];
      }
      else{
        function Z(){
          var o2=o1;
          var H=null!==R&&R["apply"](this,arguments)||this;
          return H["mainUI"]=void 0x0,H["bonusUI"]=void 0x0,H["background"]=void 0x0,H["bnsBackground"]=void 0x0,H["mainGateHolder"]=void 0x0,H["bonusGateHolder"]=void 0x0,H["discoBallAnim"]=void 0x0,H["gateSpriteNode"]=void 0x0,H["normalAmbientHolder"]=void 0x0,H["normalDiscoFlashHolder"]=void 0x0,H["normalDiscoBgAnim"]=void 0x0,H["normalDiscoBallAnim"]=void 0x0,H["normalNeonHolder"]=void 0x0,H["normalNeonTop"]=void 0x0,H["normalNeonSideArc"]=void 0x0,H["normalNeonCloud"]=void 0x0,H["normalNeonBtmPink"]=void 0x0,H["normalNeonBtmBlue"]=void 0x0,H["bonusAmbientHolder"]=void 0x0,H["bonusDiscoBallFlashHolder"]=void 0x0,H["bonusDiscoBallFlashAnimations"]=[],H["bonusNeonHolder"]=void 0x0,H["bonusNeonTop"]=void 0x0,H["bonusNeonSideArc"]=void 0x0,H["bonusNeonCloud"]=void 0x0,H["discoballIntroParticleAnim"]=void 0x0,H["spotLightAnim"]=void 0x0,H['Z']=void 0x0,H['X']=void 0x0,H;
        }
        return __extends(Z,R),Z["prototype"]["init"]=function(){
          var o3=o1;
          this['$']=this["discoBallAnim"]["node"]["position"],this['tt']();
        }
        ,Z["prototype"]["destroy"]=function(){
          var o4=o1;
          if("Jngic"!=="Jngic"){
            A=0x1-w["cos"](M*V['PI']*0.5);
            var H=cc["misc"]["lerp"](this['Nd'],this['jd'],w);
            this["displayController"]["displayNumber"](H,!0x1);
          }
          else{
            return this["node"]["destroy"](),R.prototype.destroy.call(this);
          }
        }
        ,Z["prototype"]["setBackgroundUI"]=function(H){
          var o5=o1;
          this["mainUI"]["active"]=!H,this["bonusUI"]["active"]=H,this["bnsBackground"]["active"]=H,this["resetDiscoBall"](),H?(this['Z']&&this['Z'](),this['st']()):(this['X']&&this['X'](),this['et']());
        }
        ,Z["prototype"]["zoomOutEffect"]=function(){
          var o6=o1;
          if("eeBps"==="xWROO"){
            O["horizontalMultiplierHandler"]["stopSpin"](C['mS']["stopSpin"]["bind"](Y['mS']));
          }
          else{
            var H={
            }
            ;
            H["scale"]=0.98;
            var G={
            }
            ;
            G["easing"]=M["TweenEasingTypes"]["cubicOut"];
            var O={
            }
            ;
            O["scale"]=0.98;
            var C={
            }
            ;
            C["easing"]=M["TweenEasingTypes"]["cubicOut"];
            var Y={
            }
            ;
            Y["scale"]=0.95;
            var p={
            }
            ;
            p["easing"]=M["TweenEasingTypes"]["cubicOut"];
            var N={
            }
            ;
            N["scale"]=0.95;
            var y={
            }
            ;
            y["easing"]=M["TweenEasingTypes"]["cubicOut"];
            this["background"]["stopAllActions"](),cc["tween"](this["background"])['to'](w["ZOOM_OUT_DURATION"],H,G)["start"](),this["bnsBackground"]["stopAllActions"](),cc["tween"](this["bnsBackground"])['to'](w["ZOOM_OUT_DURATION"],O,C)["start"](),this["mainGateHolder"]["stopAllActions"](),cc["tween"](this["mainGateHolder"])['to'](w["ZOOM_OUT_DURATION"],Y,p)["start"](),this["bonusGateHolder"]["stopAllActions"](),cc["tween"](this["bonusGateHolder"])['to'](w["ZOOM_OUT_DURATION"],N,y)["start"]();
          }
        }
        ,Z["prototype"]["zoomInEffect"]=function(){
          var o7=o1;
          var H={
          }
          ;
          H["scale"]=0x1;
          var G={
          }
          ;
          G["easing"]=M["TweenEasingTypes"]["cubicOut"];
          var O={
          }
          ;
          O["scale"]=0x1;
          var C={
          }
          ;
          C["easing"]=M["TweenEasingTypes"]["cubicOut"];
          var Y={
          }
          ;
          Y["scale"]=0x1;
          var p={
          }
          ;
          p["easing"]=M["TweenEasingTypes"]["cubicOut"];
          var N={
          }
          ;
          N["scale"]=0x1;
          var y={
          }
          ;
          y["easing"]=M["TweenEasingTypes"]["cubicOut"];
          this["background"]["stopAllActions"](),cc["tween"](this["background"])['to'](w["ZOOM_IN_DURATION"],H,G)["start"](),this["bnsBackground"]["stopAllActions"](),cc["tween"](this["bnsBackground"])['to'](w["ZOOM_IN_DURATION"],O,C)["start"](),this["mainGateHolder"]["stopAllActions"](),cc["tween"](this["mainGateHolder"])['to'](w["ZOOM_IN_DURATION"],Y,p)["start"](),this["bonusGateHolder"]["stopAllActions"](),cc["tween"](this["bonusGateHolder"])['to'](w["ZOOM_IN_DURATION"],N,y)["start"]();
        }
        ,Z["prototype"]["instantSetScaleEffect"]=function(){
          var o8=o1;
          this["background"]["stopAllActions"](),this["background"]["scale"]=0.98,this["bnsBackground"]["stopAllActions"](),this["bnsBackground"]["scale"]=0.98,this["mainGateHolder"]["stopAllActions"](),this["mainGateHolder"]["scale"]=0.95,this["bonusGateHolder"]["stopAllActions"](),this["bonusGateHolder"]["scale"]=0.95;
        }
        ,Z["prototype"]["clearScaleEffect"]=function(){
          var o9=o1;
          this["background"]["stopAllActions"](),this["background"]["scale"]=0x1,this["bnsBackground"]["stopAllActions"](),this["bnsBackground"]["scale"]=0x1,this["mainGateHolder"]["stopAllActions"](),this["mainGateHolder"]["scale"]=0x1,this["bonusGateHolder"]["stopAllActions"](),this["bonusGateHolder"]["scale"]=0x1;
        }
        ,Z["prototype"]["playOnGateAnim"]=function(H){
          var ov=o1;
          var G={
          }
          ;
          G["opacity"]=0xff;
          cc["tween"](this["gateSpriteNode"])['to'](0.3,G)["call"](function(){
            H&&H();
          }
          )["start"]();
        }
        ,Z["prototype"]["cleanOnGateAnim"]=function(H){
          var oK=o1;
          var G={
          }
          ;
          G["opacity"]=0x0;
          cc["tween"](this["gateSpriteNode"])['to'](0.3,G)["call"](function(){
            var oD=oK;
            if("HuNJp"==="piwde"){
              var O=null!==l&&V["apply"](this,arguments)||this;
              return O['un']=!0x1,O;
            }
            else{
              H&&H();
            }
          }
          )["start"]();
        }
        ,Z["prototype"]['tt']=function(){
          var om=o1;
          this["gateSpriteNode"]["opacity"]=0x0,this["gateSpriteNode"]["stopAllActions"](),this['nt']();
        }
        ,Z["prototype"]['nt']=function(){
          var ol=o1;
          this["normalAmbientHolder"]["opacity"]=0x0,this["normalDiscoBallAnim"]["stop"](),this["normalDiscoBallAnim"]["setCurrentTime"](0x0),this["normalDiscoBallAnim"]["node"]["opacity"]=0x0,this["normalDiscoBallAnim"]["node"]["stopAllActions"](),this["normalDiscoBgAnim"]["stop"](),this["normalDiscoBgAnim"]["setCurrentTime"](0x0),this["normalDiscoBgAnim"]["node"]["opacity"]=0x0,this["normalDiscoBgAnim"]["node"]["stopAllActions"](),this['ot'](),this["bonusAmbientHolder"]["opacity"]=0x0,this["bonusDiscoBallFlashHolder"]["opacity"]=0x0,this["bonusDiscoBallFlashAnimations"]["forEach"](function(H){
            var oV=ol;
            if("qTmfF"==="qTmfF"){
              H["node"]["opacity"]=0x0,H["stop"](),H["setCurrentTime"](0x0);
            }
            else{
              l["prototype"]["run"]["call"](this),this["enableSpinAction"](),V["sequenceCallback"](this["resultDidStartRender"]["bind"](this),this["renderSlotRegion"]["bind"](this),this["defineFeature"]["bind"](this),this["slotDidCompleteStop"]["bind"](this))(this["exit"]["bind"](this));
            }
          }
          ),this['ct']();
        }
        ,Z["prototype"]['ot']=function(){
          var oX=o1;
          this["normalNeonHolder"]["stopAllActions"](),this["normalNeonHolder"]["opacity"]=0x0,this["normalNeonBtmBlue"]["stopAllActions"](),this["normalNeonBtmBlue"]["opacity"]=0x0,this["normalNeonBtmPink"]["stopAllActions"](),this["normalNeonBtmPink"]["opacity"]=0x0,this["normalNeonCloud"]["stopAllActions"](),this["normalNeonCloud"]["opacity"]=0x0,this["normalNeonSideArc"]["stopAllActions"](),this["normalNeonSideArc"]["opacity"]=0x0,this["normalNeonTop"]["stopAllActions"](),this["normalNeonTop"]["opacity"]=0x0,this['Z']&&this['Z']();
        }
        ,Z["prototype"]['ct']=function(){
          var oA=o1;
          this["bonusNeonHolder"]["stopAllActions"](),this["bonusNeonHolder"]["opacity"]=0x0,this["bonusNeonTop"]["stopAllActions"](),this["bonusNeonTop"]["opacity"]=0x0,this["bonusNeonSideArc"]["stopAllActions"](),this["bonusNeonSideArc"]["opacity"]=0x0,this["bonusNeonCloud"]["stopAllActions"](),this["bonusNeonCloud"]["opacity"]=0x0,this["spotLightAnim"]["node"]["stopAllActions"](),this["spotLightAnim"]["node"]["opacity"]=0x0,this['Z']&&this['Z']();
        }
        ,Z["prototype"]["liftDiscoBall"]=function(H){
          var oo=o1;
          this["discoballIntroParticleAnim"]["play"]();
          var G=this["discoBallAnim"]["node"];
          var O={
          }
          ;
          O['y']=0x29e;
          var C={
          }
          ;
          C["opacity"]=0xff;
          var Y={
          }
          ;
          Y["opacity"]=0xff;
          G["opacity"]=0xff,this["discoBallAnim"]["play"](),G["stopAllActions"](),cc["tween"](G)['to'](0.2,O)["call"](function(){
            var oM=oo;
            if("HWnRy"==="MawWW"){
              var p=this['cf'];
              if(!(Z>=p["length"])){
                var N=this['Xy'],y=p[J];
                if(void 0x0!==N&&void 0x0!==y)if(this['hC'](Q),this['rf']=!0x0,this["tabBar"]["selectItemAtIndex"](N),this['$y']=E,this['Xy']=y,y["setSelect"]&&y["setSelect"](),y["enabled"]=!0x0,N["viewWillDisappear"]&&N["viewWillDisappear"](U),y["viewWillAppear"]&&y["viewWillAppear"](z),B)if(this["tabBarControllerDelegate"]&&(this["tabBarControllerDelegate"]["transitionAnimationForTabBarToRight"]||this["tabBarControllerDelegate"]["transitionAnimationForTabBarToLeft"])){
                  var d;
                  (d=G>this['$y']?this["tabBarControllerDelegate"]["transitionAnimationForTabBarToRight"]():this["tabBarControllerDelegate"]["transitionAnimationForTabBarToLeft"]())?this['aC'](d,N,y,L):(this['cC'](v0),this['uC'](N,y,v1));
                }
                else this['cC'](u),this['uC'](N,y,S);
                else this['cC'](I),this['lC'](N,y,P,!0x1);
              }
            }
            else{
              H&&H();
            }
          }
          )["start"](),cc["tween"](this["bonusAmbientHolder"])['to'](0.3,C)["start"](),cc["tween"](this["spotLightAnim"]["node"])['to'](0.3,Y)["start"](),this["spotLightAnim"]["play"]();
        }
        ,Z["prototype"]["resetDiscoBall"]=function(){
          var os=o1;
          var H=this["discoBallAnim"]["node"];
          H["opacity"]=0x0,H["position"]=this['$'],H["stopAllActions"](),this["discoballIntroParticleAnim"]["setCurrentTime"](0x0),this["discoballIntroParticleAnim"]["stop"](),this["discoBallAnim"]["setCurrentTime"](0x0),this["discoBallAnim"]["stop"]();
        }
        ,Z["prototype"]['et']=function(){
          var ow=o1;
          var H=this;
          this['rt'](),this["normalAmbientHolder"]["opacity"]=0xff,this["normalDiscoBallAnim"]["node"]["opacity"]=0xff,this["normalDiscoBallAnim"]["play"](),this["normalDiscoBgAnim"]["node"]["opacity"]=0xff,this["normalDiscoBgAnim"]["play"]();
          var G=function(){
            var oQ=ow;
            var O=H['Z'];
            O&&O(),H['Z']=void 0x0,H['Z']=A["sequenceCallback"](H['ht']["bind"](H),A["delayCallback"](6.3))(G);
          }
          ;
          G();
        }
        ,Z["prototype"]['ht']=function(){
          var oS=o1;
          var H=this;
          this['ot'](),this["normalNeonHolder"]["opacity"]=0xff;
          var G=function(){
            var of=oS;
            if("tqRMZ"!=="tqRMZ"){
              var q=this;
              return function(W){
                var on=of;
                q["releaseResource"](W);
              }
              ;
            }
            else{
              var d={
              }
              ;
              d["opacity"]=0xff;
              var x={
              }
              ;
              x["opacity"]=0x0;
              cc["tween"](H["normalNeonCloud"])['to'](0.69,d)['to'](1.42,x)["start"]();
            }
          }
          ;
          var O={
          }
          ;
          O["opacity"]=0xff;
          var C={
          }
          ;
          C["opacity"]=0x0;
          var Y={
          }
          ;
          Y["opacity"]=0xff;
          var p={
          }
          ;
          p["opacity"]=0x0;
          var N={
          }
          ;
          N["opacity"]=0xff;
          var y={
          }
          ;
          y["opacity"]=0x0;
          cc["tween"](this["normalNeonTop"])['to'](0.5,O)["delay"](0.16)["call"](function(){
            var oI=oS;
            var d={
            }
            ;
            d["opacity"]=0xff;
            var x={
            }
            ;
            x["opacity"]=0x0;
            cc["tween"](H["normalNeonSideArc"])['to'](0.52,d)["delay"](0.27)["call"](G)['to'](0.77,x)["start"]();
          }
          )['to'](0.7,C)["start"](),cc["tween"](this["normalNeonBtmPink"])["delay"](2.7)['to'](0.3,Y)['to'](1.28,p)["start"](),cc["tween"](this["normalNeonBtmBlue"])["delay"](3.75)['to'](0.42,N)['to'](1.22,y)["start"]();
        }
        ,Z["prototype"]['at']=function(){
          var oR=o1;
          var H={
          }
          ;
          H["opacity"]=0x0;
          cc["tween"](this["normalAmbientHolder"])['to'](0.1,H)["start"](),this['ot']();
        }
        ,Z["prototype"]['st']=function(){
          var oZ=o1;
          var H=this;
          this['at'](),this["bonusDiscoBallFlashHolder"]["opacity"]=0xff,this["bonusDiscoBallFlashAnimations"]["forEach"](function(O,C){
            var oH=oZ;
            O["node"]["opacity"]=0x0===C||0x3===C?0xaa:0xff,O["play"]();
          }
          );
          var G=function(){
            var oG=oZ;
            var O=H['X'];
            O&&O(),H['X']=void 0x0,H['X']=A["sequenceCallback"](H['ut']["bind"](H),A["delayCallback"](6.3))(G);
          }
          ;
          G();
        }
        ,Z["prototype"]['ut']=function(H){
          var oO=o1;
          var G=this;
          var O={
          }
          ;
          O["opacity"]=0xff;
          var C={
          }
          ;
          C["opacity"]=0x0;
          var Y={
          }
          ;
          Y["opacity"]=0xff;
          var p={
          }
          ;
          p["opacity"]=0x0;
          this['ct'](),this["bonusNeonHolder"]["opacity"]=0xff,cc["tween"](this["bonusNeonTop"])['to'](0.62,O)['to'](0.84,C)["start"](),cc["tween"](this["bonusNeonSideArc"])["delay"](0.92)['to'](0.5,Y)["delay"](0.47)["call"](function(){
            var oC=oO;
            var N={
            }
            ;
            N["opacity"]=0xff;
            var y={
            }
            ;
            y["opacity"]=0x0;
            H&&H(),cc["tween"](G["bonusNeonCloud"])['to'](0x1,N)["delay"](0.33)['to'](0.62,y)["start"]();
          }
          )['to'](0.57,p)["start"]();
        }
        ,Z["prototype"]['rt']=function(){
          var oY=o1;
          if("KedZn"!=="ougoH"){
            var H=this;
            var G={
            }
            ;
            G["opacity"]=0x0;
            var O={
            }
            ;
            O["opacity"]=0x0;
            cc["tween"](this["bonusAmbientHolder"])['to'](0.1,G)["start"](),this['ct'](),cc["tween"](this["spotLightAnim"]["node"])['to'](0.2,O)["call"](function(){
              var op=oY;
              H["spotLightAnim"]["stop"](),H["spotLightAnim"]["setCurrentTime"](0x0);
            }
            );
          }
          else{
            f[M["NONE"]=0x0]="NONE",I[R["MAIN_LOOP"]=0x1]="MAIN_LOOP",Z[H["MAIN_INTRO"]=0x2]="MAIN_INTRO",G[O["FREE_SPIN_LOOP"]=0x3]="FREE_SPIN_LOOP",C[Y["BIG_WIN"]=0x4]="BIG_WIN",p[N["TOTAL_WIN"]=0x5]="TOTAL_WIN";
          }
        }
        ,__decorate([f(cc["Node"])],Z["prototype"],"mainUI",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"bonusUI",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"background",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"bnsBackground",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"mainGateHolder",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"bonusGateHolder",void 0x0),__decorate([f(cc["Animation"])],Z["prototype"],"discoBallAnim",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"gateSpriteNode",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"normalAmbientHolder",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"normalDiscoFlashHolder",void 0x0),__decorate([f(cc["Animation"])],Z["prototype"],"normalDiscoBgAnim",void 0x0),__decorate([f(cc["Animation"])],Z["prototype"],"normalDiscoBallAnim",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"normalNeonHolder",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"normalNeonTop",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"normalNeonSideArc",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"normalNeonCloud",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"normalNeonBtmPink",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"normalNeonBtmBlue",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"bonusAmbientHolder",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"bonusDiscoBallFlashHolder",void 0x0),__decorate([f([cc["Animation"]])],Z["prototype"],"bonusDiscoBallFlashAnimations",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"bonusNeonHolder",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"bonusNeonTop",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"bonusNeonSideArc",void 0x0),__decorate([f(cc["Node"])],Z["prototype"],"bonusNeonCloud",void 0x0),__decorate([f(cc["Animation"])],Z["prototype"],"discoballIntroParticleAnim",void 0x0),__decorate([f(cc["Animation"])],Z["prototype"],"spotLightAnim",void 0x0),__decorate([S],Z);
      }
    }
    (cc["Component"]);
    V["default"]=I,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["BackgroundController"]=module.exports;
}).call(this);
