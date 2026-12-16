// Restored from the original Cocos module factory: BonusIntroController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var wz=lf;
  if(!cc["_RF"]["push"](l,"251564bZSpMZqRCISUOA8RI","BonusIntroController")){
    if("HSJem"!=="HSJem"){
      var f=cc["instantiate"](this['X_'][X])["getComponent"]("GenericSettingButton");
      return f["onClick"]=A,this['ip'][w]=!0x1,this['sp'][M]=f,f;
    }
    else{
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=require("./Easing"),M=cc["_decorator"],w=M["ccclass"],Q=M["property"],S=function(f){
        var wB=wz;
        if("kGkFo"==="sTZNm"){
          var I={
          }
          ;
          I["opacity"]=0xff;
          !0x1!==this['In']&&(this['Zg']||this['Xg']||(this['py'](),this['Mn']||this['Zg']||this['Xg']||this['$g']||(this["windowPopoutHolder"]["stopAllActions"](),cc["tween"](this["windowPopoutHolder"])['to'](this["FADE_DURATION"],I)["start"](),this['Sy']())));
        }
        else{
          function I(){
            var wj=wB;
            var R=null!==f&&f["apply"](this,arguments)||this;
            return R["blueGlowNode"]=void 0x0,R["orangeGlowNode"]=void 0x0,R["rainbowGlowNode"]=void 0x0,R["yellowRediusParticle"]=void 0x0,R["spotLightAnim"]=void 0x0,R["arcAnim"]=void 0x0,R["yellowCircleSpriteNode"]=void 0x0,R["bonusFeatureHolder"]=void 0x0,R["mountainAndCloudsHolder"]=void 0x0,R["bonusFeatureTitle"]=void 0x0,R["cloudLeftHolder"]=void 0x0,R["cloudRightHolder"]=void 0x0,R["moon"]=void 0x0,R["shineVfx"]=void 0x0,R["moonCloudLeft"]=void 0x0,R["moonCloudRight"]=void 0x0,R["tint"]=void 0x0,R["discoBallHolder"]=void 0x0,R["fireworkParticle"]=void 0x0,R["titleSpriteFrameList"]=[],R["bonusFeatureTitleText"]=void 0x0,R['ri']=void 0x0,R['hi']=void 0x0,R['ai']=void 0x0,R['ui']=void 0x0,R['li']=void 0x0,R['fi']=void 0x0,R;
          }
          return __extends(I,f),I["prototype"]["init"]=function(){
            var wk=wB;
            if("yixNs"!=="saOMr"){
              this['fi']=this["fireworkParticle"]["getComponent"]("AnimParticleSystem"),this["cloudLeftHolder"]&&this["cloudRightHolder"]&&(this['ri']=this["cloudLeftHolder"]["position"],this['hi']=this["cloudRightHolder"]["position"]),this['ui']=this["moonCloudLeft"]["position"],this['ai']=this["moonCloudRight"]["position"],this["arcAnim"]["node"]["parent"]=this['li'],this["cleanUpAllEffects"]();
            }
            else{
              this["discoBallHolderNode"]["opacity"]=0x0;
            }
          }
          ,Object["defineProperty"](I["prototype"],"getDiscoBallHolder",{
            'get':function(){
              var wg=wB;
              if("ddeVA"==="LHsQs"){
                l["mbCoinDropAnimation"]["node"]["opacity"]=0xff,V["mbCoinDropAnimation"]["play"]();
              }
              else{
                return this["discoBallHolder"];
              }
            }
            ,'enumerable':!0x1,'configurable':!0x0}
          ),I["prototype"]["setLocalizedSpriteFrame"]=function(R){
            var wT=wB;
            this["bonusFeatureTitleText"]["spriteFrame"]=R["getSpriteFrame"]('fs');
          }
          ,I["prototype"]["setBonusIntroArcAnimationHolder"]=function(R){
            this['li']=R;
          }
          ,I["prototype"]["stopMultiColorGlow"]=function(R){
            var wu=wB;
            var Z=this;
            var H={
            }
            ;
            H["opacity"]=0x0;
            var G={
            }
            ;
            G["opacity"]=0x0;
            var O={
            }
            ;
            O["opacity"]=0x0;
            var C={
            }
            ;
            C["opacity"]=0x0;
            this["blueGlowNode"]&&this["orangeGlowNode"]&&this["rainbowGlowNode"]&&(cc["tween"](this["blueGlowNode"])['to'](0.2,H)["start"](),cc["tween"](this["orangeGlowNode"])['to'](0.2,G)["start"](),cc["tween"](this["rainbowGlowNode"])['to'](0.2,O)["start"]()),cc["tween"](this["spotLightAnim"]["node"])['to'](0.2,C)["call"](function(){
              var wr=wu;
              if("JfJAD"!=="ZpjGq"){
                Z["spotLightAnim"]["stop"](),Z["spotLightAnim"]["setCurrentTime"](0x0),R&&R();
              }
              else{
                return this["getMaterial"](0x0)["getDefine"]("useSmoothing");
              }
            }
            )["start"](),this["yellowRediusParticle"]["stopSystem"]();
          }
          ,I["prototype"]["playMultiColorGlow"]=function(R){
            var wa=wB;
            var Z=function(){
              R&&R();
            }
            ;
            var H={
            }
            ;
            H["scale"]=2.1;
            var G={
            }
            ;
            G["easing"]="easeOutCirc";
            var O={
            }
            ;
            O["scale"]=0x2;
            var C={
            }
            ;
            C["scale"]=2.1;
            var Y={
            }
            ;
            Y["easing"]="easeOutCirc";
            var p={
            }
            ;
            p["scale"]=0x2;
            var N={
            }
            ;
            N["scale"]=0x2;
            var y={
            }
            ;
            y["easing"]="easeOutCirc";
            this["blueGlowNode"]&&this["orangeGlowNode"]&&this["rainbowGlowNode"]?(this["blueGlowNode"]["scale"]=0x3,this["blueGlowNode"]["opacity"]=0xff,this["orangeGlowNode"]["scale"]=0x3,this["orangeGlowNode"]["opacity"]=0xff,this["rainbowGlowNode"]["scale"]=0x3,this["rainbowGlowNode"]["opacity"]=0xff,cc["tween"](this["blueGlowNode"])['to'](1.5,H,G)['to'](1.5,O)["start"](),cc["tween"](this["orangeGlowNode"])['to'](0x2,C,Y)['to'](0x1,p)["start"](),cc["tween"](this["rainbowGlowNode"])['to'](0x3,N,y)["call"](Z)["start"]()):Z(),this["spotLightAnim"]["node"]["opacity"]=0xff,this["spotLightAnim"]["play"](),this["yellowRediusParticle"]["resetSystem"]();
          }
          ,I["prototype"]["playFadeOffGlow"]=function(R){
            var wP=wB;
            if("wIlri"!=="hsJpC"){
              var Z={
              }
              ;
              Z["opacity"]=0x0;
              cc["tween"](this["spotLightAnim"]["node"])['to'](0.3,Z)["delay"](4.5)["call"](function(){
                R&&R();
              }
              )["start"]();
            }
            else{
              var H=this['pi']["getItem"](this,A),G=(H["lv_type"],w(M));
              H['x']=0x0,H['y']=G-H["height"]*H["anchorY"]+H["height"],H["listViewIndex"]=V,this["content"]["addChild"](H),w["unshift"](H);
            }
          }
          ,I["prototype"]["playBonusFeature"]=function(p){
            var wi=wB;
            var N={
            }
            ;
            N["opacity"]=0xff;
            N["scale"]=0x1;
            var y={
            }
            ;
            y["easing"]=A["TweenEasingTypes"]["cubicOut"];
            var d={
            }
            ;
            d["opacity"]=0xff;
            var x={
            }
            ;
            x["opacity"]=0x0;
            var q={
            }
            ;
            q["opacity"]=0x0;
            var W={
            }
            ;
            W["opacity"]=0x0;
            var h={
            }
            ;
            h["scale"]=6.5;
            var F={
            }
            ;
            F["easing"]=A["TweenEasingTypes"]["cubicOut"];
            var b={
            }
            ;
            b["opacity"]=0x0;
            var J={
            }
            ;
            J["easing"]=A["TweenEasingTypes"]["cubicOut"];
            var E={
            }
            ;
            E["easing"]=A["TweenEasingTypes"]["cubicOut"];
            var U={
            }
            ;
            U["opacity"]=0xff;
            var z={
            }
            ;
            z["opacity"]=0xff;
            var B={
            }
            ;
            B["scale"]=0x2;
            var j={
            }
            ;
            j["easing"]=A["TweenEasingTypes"]["cubicOut"];
            var k={
            }
            ;
            k["opacity"]=0xff;
            var g={
            }
            ;
            g["scale"]=2.8;
            var T={
            }
            ;
            T["easing"]=A["TweenEasingTypes"]["exponentialOut"];
            cc["tween"](this["bonusFeatureHolder"])['to'](0.2,N,y)["start"](),cc["tween"](this["mountainAndCloudsHolder"])['to'](0.1,d)["start"](),this["yellowCircleSpriteNode"]["opacity"]=0xff,this["blueGlowNode"]&&this["orangeGlowNode"]&&this["rainbowGlowNode"]&&(cc["tween"](this["blueGlowNode"])['to'](0.2,x)["start"](),cc["tween"](this["orangeGlowNode"])['to'](0.2,q)["start"](),cc["tween"](this["rainbowGlowNode"])['to'](0.2,W)["start"]()),this["yellowRediusParticle"]["stopSystem"](),cc["tween"](this["yellowCircleSpriteNode"])["parallel"](cc["tween"]()['to'](1.5,h,F),cc["tween"]()['to'](0x1,b))["start"](),this["cloudLeftHolder"]&&this["cloudRightHolder"]&&(cc["tween"](this["cloudLeftHolder"])['to'](0.3,{
              'x':this["cloudLeftHolder"]['x']+0x32}
            )['to'](2.5,{
              'x':this["cloudLeftHolder"]['x']+0x32+0x64}
            )["start"](),cc["tween"](this["cloudRightHolder"])['to'](0.3,{
              'x':this["cloudRightHolder"]['x']-0x32}
            )['to'](2.5,{
              'x':this["cloudRightHolder"]['x']-0x32-0x64}
            )["start"]()),cc["tween"](this["moonCloudLeft"])['to'](0.3,{
              'x':this["moonCloudLeft"]['x']+0x8c}
            )['to'](2.5,{
              'x':this["moonCloudLeft"]['x']+0x8c+0x46}
            ,J)["start"](),cc["tween"](this["moonCloudRight"])['to'](0.3,{
              'x':this["moonCloudRight"]['x']-0x8c}
            )['to'](2.5,{
              'x':this["moonCloudRight"]['x']-0x8c-0x46}
            ,E)["start"](),cc["tween"](this["tint"])['to'](0.2,U)["start"](),cc["tween"](this["moon"])["parallel"](cc["tween"]()['to'](0.2,z),cc["tween"]()['to'](0.3,B,j))["start"](),cc["tween"](this["shineVfx"])["parallel"](cc["tween"]()['to'](0.3,k),cc["tween"]()['to'](0x5,g,T))["start"](),this["fireworkParticle"]["opacity"]=0xff,this['fi']["resetSystem"](),p&&p();
          }
          ,I["prototype"]["playFadeOffBonusFeature"]=function(R){
            var wL=wB;
            var Z={
            }
            ;
            Z["opacity"]=0x0;
            var H=cc["tween"]()['to'](0.3,Z);
            var G={
            }
            ;
            G["opacity"]=0x0;
            H["clone"](this["mountainAndCloudsHolder"])["start"](),H["clone"](this["moon"])["start"](),H["clone"](this["shineVfx"])["start"](),H["clone"](this["tint"])["start"](),cc["tween"](this["bonusFeatureHolder"])['to'](0.3,G)["call"](function(){
              R&&R();
            }
            )["start"](),H["clone"](this["fireworkParticle"])["start"](),this['fi']["stopSystem"]();
          }
          ,I["prototype"]["playArcAnim"]=function(R){
            var Q0=wB;
            var Z=this;
            this["arcAnim"]["node"]["opacity"]=0xff,this["arcAnim"]["play"](),cc["tween"](this["arcAnim"]["node"])["delay"](this["arcAnim"]["defaultClip"]["duration"])["call"](function(){
              var Q1=Q0;
              if("qXZgW"!=="qXZgW"){
                l["emitSocialBigWinEnd"](),V();
              }
              else{
                R&&R(),Z["arcAnim"]["node"]["stopAllActions"]();
              }
            }
            )["start"]();
          }
          ,I["prototype"]['di']=function(R){
            var Q2=wB;
            R["node"]["opacity"]=0x0,R["setCurrentTime"](0x0),R["stop"]();
          }
          ,I["prototype"]["cleanUpAllEffects"]=function(){
            var Q3=wB;
            this["blueGlowNode"]&&this["orangeGlowNode"]&&this["rainbowGlowNode"]&&(this["blueGlowNode"]["opacity"]=0x0,this["blueGlowNode"]["stopAllActions"](),this["orangeGlowNode"]["opacity"]=0x0,this["orangeGlowNode"]["stopAllActions"](),this["rainbowGlowNode"]["opacity"]=0x0,this["rainbowGlowNode"]["stopAllActions"]()),this["yellowRediusParticle"]["stopSystem"](),this['di'](this["spotLightAnim"]),this["arcAnim"]["node"]["stopAllActions"](),this['di'](this["arcAnim"]),this["yellowCircleSpriteNode"]["opacity"]=0x0,this["yellowCircleSpriteNode"]["scale"]=0.6,this["yellowCircleSpriteNode"]["stopAllActions"](),this["bonusFeatureHolder"]["scale"]=0x0,this["bonusFeatureHolder"]["opacity"]=0x0,this["bonusFeatureHolder"]["stopAllActions"](),this["mountainAndCloudsHolder"]["scale"]=0x1,this["mountainAndCloudsHolder"]["opacity"]=0x0,this["mountainAndCloudsHolder"]["stopAllActions"](),this["cloudLeftHolder"]&&this["cloudRightHolder"]&&(this["cloudLeftHolder"]["setPosition"](this['ri']),this["cloudLeftHolder"]["stopAllActions"](),this["cloudRightHolder"]["setPosition"](this['hi']),this["cloudRightHolder"]["stopAllActions"]()),this["tint"]["stopAllActions"](),this["tint"]["opacity"]=0x0,this["moonCloudLeft"]["stopAllActions"](),this["moonCloudLeft"]["setPosition"](this['ui']),this["moonCloudRight"]["stopAllActions"](),this["moonCloudRight"]["setPosition"](this['ai']),this["moon"]["stopAllActions"](),this["moon"]["opacity"]=0x0,this["moon"]["scale"]=0x1,this["shineVfx"]["stopAllActions"](),this["shineVfx"]["opacity"]=0x0,this["shineVfx"]["scale"]=1.43,this["fireworkParticle"]["opacity"]=0x0,this['fi']["stopSystem"]();
          }
          ,__decorate([Q(cc["Node"])],I["prototype"],"blueGlowNode",void 0x0),__decorate([Q(cc["Node"])],I["prototype"],"orangeGlowNode",void 0x0),__decorate([Q(cc["Node"])],I["prototype"],"rainbowGlowNode",void 0x0),__decorate([Q(cc["ParticleSystem"])],I["prototype"],"yellowRediusParticle",void 0x0),__decorate([Q(cc["Animation"])],I["prototype"],"spotLightAnim",void 0x0),__decorate([Q(cc["Animation"])],I["prototype"],"arcAnim",void 0x0),__decorate([Q(cc["Node"])],I["prototype"],"yellowCircleSpriteNode",void 0x0),__decorate([Q(cc["Node"])],I["prototype"],"bonusFeatureHolder",void 0x0),__decorate([Q(cc["Node"])],I["prototype"],"mountainAndCloudsHolder",void 0x0),__decorate([Q(cc["Node"])],I["prototype"],"bonusFeatureTitle",void 0x0),__decorate([Q(cc["Node"])],I["prototype"],"cloudLeftHolder",void 0x0),__decorate([Q(cc["Node"])],I["prototype"],"cloudRightHolder",void 0x0),__decorate([Q(cc["Node"])],I["prototype"],"moon",void 0x0),__decorate([Q(cc["Node"])],I["prototype"],"shineVfx",void 0x0),__decorate([Q(cc["Node"])],I["prototype"],"moonCloudLeft",void 0x0),__decorate([Q(cc["Node"])],I["prototype"],"moonCloudRight",void 0x0),__decorate([Q(cc["Node"])],I["prototype"],"tint",void 0x0),__decorate([Q(cc["Node"])],I["prototype"],"discoBallHolder",void 0x0),__decorate([Q(cc["Node"])],I["prototype"],"fireworkParticle",void 0x0),__decorate([Q(cc["Sprite"])],I["prototype"],"bonusFeatureTitleText",void 0x0),__decorate([w],I);
        }
      }
      (cc["Component"]);
      V["default"]=S,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["BonusIntroController"]=module.exports;
}).call(this);
