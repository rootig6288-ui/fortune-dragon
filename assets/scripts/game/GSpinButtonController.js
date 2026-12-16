// Restored from the original Cocos module factory: GSpinButtonController
(function(){
var V=require;
var X=module;
var A=exports;

  'use strict';
  var Ht=lf;
  if(!cc["_RF"]["push"](X,"e0cd5BiryFOj57hhuC50wcs","GSpinButtonController")){
    if("DlNQE"==="qVZBN"){
      if(this['In']){
        this['qn']=!0x0,this['Fn']=this['Wn']=S["touch"]["getLocation"]();
        var N=this['Yn'](M);
        this['Vn']=!N,this['Jn'](N);
      }
      else A["stopPropagation"]();
    }
    else{
      var M={
      }
      ;
      M["value"]=!0x0;
      Object["defineProperty"](A,"__esModule",M);
      var w=require("./SpinButtonController"),Q=require("./GConstants"),S=require("./AutomationDecorator"),I=require("./SpinButtonController.spec"),R=require("./AudioManager"),Z=require("./GeneralAudio"),H=require("./SlotAnalyticsEnum"),G=require("./ButtonHitTest"),O=cc["_decorator"],C=O["ccclass"],Y=O["property"],p=function(N){
        var Hq=Ht;
        function y(){
          var Hx=m;
          var W=null!==N&&N["apply"](this,arguments)||this;
          return W["spinArrow"]=void 0x0,W["spinHolder"]=void 0x0,W["autoSpinHolder"]=void 0x0,W["autoSpinNumberDisplayNode"]=void 0x0,W["arrowSprite"]=void 0x0,W["arrowSF"]=void 0x0,W["arrowBlurSF"]=void 0x0,W["arrowGreySF"]=void 0x0,W["arrowGreyBlurSF"]=void 0x0,W["hoverAnim"]=void 0x0,W["autoHoverAnim"]=void 0x0,W["purpleBlurArrow"]=void 0x0,W["orangeExplosionSprite"]=void 0x0,W["orangeExplosionAnim"]=void 0x0,W["circleSprite"]=void 0x0,W["circleAnim"]=void 0x0,W["blueCircle"]=void 0x0,W['fu']=void 0x0,W["autoSpinTouchAreaNode"]=void 0x0,W['yn']=void 0x0,W['Cn']=void 0x0,W['Mn']=!0x1,W['In']=!0x1,W;
        }
        var x={
        }
        ;
        x["func"]=I["initSpinButtonNode"];
        var q={
        }
        ;
        q["func"]=I["setSpinButtonInteractivity"];
        return __extends(y,N),y["prototype"]["setIsSureWin"]=function(W){
          this['Mn']=W;
        }
        ,y["prototype"]["clickSpinButton"]=function(W){
          var HW=Hq;
          if("SWfeW"!=="SWfeW"){
            var J=x["touch"]?q["touch"]["getLocation"]():A["getLocation"]();
            return this["autoSpinTouchAreaNode"]["getBoundingBoxToWorld"]()["contains"](J);
          }
          else{
            if(void 0x0===W&&(W=H["SpinTrigger"]["CLICK"]),!0x0===this["node"]["active"]&&this["mode"]!==w["SpinButtonMode"]["DISABLED"]&&G["buttonHitTest"](this["node"])){
              var F=this["clickCallback"],b=W;
              this['Mn']&&(b=H["SpinTrigger"]["FEATURE_BUY"]),F&&F(b);
            }
          }
        }
        ,y["prototype"]["onDestroy"]=function(){
          var Hh=Hq;
          if("FvBMT"!=="RfznX"){
            this["onStopAllAnimations"](),this["node"]["destroy"]();
          }
          else{
            if("number"==typeof A)(F=this['N'][S])&&(F["loop"]=M);
            else{
              if(this['W']=Q,0x0===this['L'])return;
              for(var W in this['N']){
                var F;
                (F=this['N'][W])["loop"]=C;
              }
            }
          }
        }
        ,y["prototype"]["cleanupAllEffects"]=function(){
          var HF=Hq;
          this["spinHolder"]["stopAllActions"](),this["spinHolder"]["scale"]=0x1,this["spinArrow"]["opacity"]=0xff,this["purpleBlurArrow"]["opacity"]=0x0,this["blueCircle"]["stopAllActions"](),this["blueCircle"]["opacity"]=0x0,this["orangeExplosionAnim"]["node"]["opacity"]=0x0,this["orangeExplosionSprite"]=void 0x0,this["orangeExplosionAnim"]["stop"](),this["orangeExplosionAnim"]["setCurrentTime"](0x0),this["circleAnim"]["node"]["opacity"]=0x0,this["circleAnim"]["node"]["stopAllActions"](),this["circleSprite"]=void 0x0,this["circleAnim"]["stop"](),this["circleAnim"]["setCurrentTime"](0x0),this["purpleBlurArrow"]["stopAllActions"](),this['fu']["stopAllActions"](),this['fu']["opacity"]=0x0;
        }
        ,y["prototype"]["fadeOffSpinButton"]=function(W){
          var Hb=Hq;
          if("jGuSx"==="jGuSx"){
            var F={
            }
            ;
            F["opacity"]=0x0;
            void 0x0===W&&(W=0.3),cc["tween"](this["node"])['to'](W,F)["start"]();
          }
          else{
            return this['Vc']?Q%0x2?S["SLOT_INDEX"]["NONE"]:C["randomInt"](Q["SLOT_INDEX"]["MULTIPLIER_TWO"],I["SLOT_INDEX"]["MULTIPLIER_TEN"]):R%0x2?Z["randomInt"](H["SLOT_INDEX"]["MULTIPLIER_TWO"],G["SLOT_INDEX"]["MULTIPLIER_TEN"]):O["SLOT_INDEX"]["NONE"];
          }
        }
        ,y["prototype"]["setSpinButtonVisible"]=function(){
          var HJ=Hq;
          this["node"]["opacity"]=0xff;
        }
        ,y["prototype"]["onStopAllAnimations"]=function(){
          var Hc=Hq;
          this["cleanupAllEffects"](),this["node"]["stopAllActions"](),this["spinArrow"]["stopAllActions"](),this["onHideMouseOverEffect"]();
        }
        ,y["prototype"]["onShowIdleAnimation"]=function(){
          var He=Hq;
          if("pZJaA"!=="xJScp"){
            this['On'](!0x1),this["spinArrow"]["stopAllActions"](),this["arrowSprite"]["node"]["stopAllActions"](),this["arrowSprite"]["spriteFrame"]=this["arrowSF"];
            var W=cc["repeatForever"](cc["rotateBy"](Q["SPIN_BUTTON_TIMING"]["SECONDS_PER_ROUND_IDLE"],0x168));
            this["spinArrow"]["runAction"](W);
          }
          else{
            return this['P'];
          }
        }
        ,y["prototype"]["onShowSpinAnimation"]=function(W){
          var HE=Hq;
          void 0x0===W&&(W=!0x0),this["onHideMouseOverEffect"](),W&&(R["playSfx"](Z["GENERAL_AUDIO"]["spinBtn"]),this["cleanupAllEffects"](),this["spinHolder"]["runAction"](cc["sequence"](cc["scaleTo"](0.06,0.9),cc["scaleTo"](0.06,0x1)))),this['On'](!0x1),this["spinArrow"]["stopAllActions"]();
          var F=cc["repeatForever"](cc["rotateBy"](Q["SPIN_BUTTON_TIMING"]["SECONDS_PER_ROUND_SPINNING"],0x168));
          this["spinArrow"]["runAction"](F),this['An']();
        }
        ,y["prototype"]["onReplaceSpinClearSpriteFrame"]=function(){
          var HU=Hq;
          this["mode"]===w["SpinButtonMode"]["ENABLED"]?this["arrowSprite"]["spriteFrame"]=this["arrowSF"]:this["arrowSprite"]["spriteFrame"]=this["arrowGreySF"];
        }
        ,y["prototype"]["onReplaceSpinBlurredSpriteFrame"]=function(){
          var HB=Hq;
          if("kSikC"==="kSikC"){
            this["mode"]===w["SpinButtonMode"]["ENABLED"]?this["arrowSprite"]["spriteFrame"]=this["arrowBlurSF"]:this["arrowSprite"]["spriteFrame"]=this["arrowGreyBlurSF"];
          }
          else{
            if(!this["content"]["children"]["length"])return this["content"]["setPosition"](cc['v2'](0x0,0x0)),void this["setSnapDone"](!0x0);
            if(!(this["suddenStopIndex"]&&this["content"]["children"][this["content"]["children"]["length"]-0x1]["zIndex"]>=this["suddenStopIndex"]))return this["stopAutoScroll"](),void(this["vertical"]?this["content"]['y']=this['Hi'](this["content"]['y'],this["target"],O,this["lerpSpeed"]):this["content"]['x']=-0x1*this['Hi'](-0x1*this["content"]['x'],this["target"],x,this["lerpSpeed"]));
            this["setMasterControl"](!0x0),this["scrollTo"](this["suddenStopIndex"]),this["suddenStopIndex"]=null;
          }
        }
        ,y["prototype"]["onShowStopSpinningAnimation"]=function(){
          var Hj=Hq;
          this['On'](!0x1),this["spinArrow"]["stopAllActions"]();
        }
        ,y["prototype"]["onEnableButton"]=function(){
          var Hk=Hq;
          this["animationState"]===w["SpinButtonAnimationState"]["SPINNING"]?this["onReplaceSpinBlurredSpriteFrame"]():this["onReplaceSpinClearSpriteFrame"](),this['In']=!0x0;
        }
        ,y["prototype"]["onDisableButton"]=function(){
          var Hg=Hq;
          this["animationState"]===w["SpinButtonAnimationState"]["SPINNING"]?this["onReplaceSpinBlurredSpriteFrame"]():this["onReplaceSpinClearSpriteFrame"](),this['In']=!0x1;
        }
        ,y["prototype"]["showAutoSpinLook"]=function(W){
          var HT=Hq;
          if("pobPX"!=="NRxIt"){
            this['On'](!0x0),this['yn']["displayNumber"](W),this['In']=!0x0,N["prototype"]["showAutoSpinLook"]["call"](this,W);
          }
          else{
            this["dragElastic"]=!0x1;
            var F=M["touch"],b=cc['v2'](F["getLocation"]()['x'],F["getLocation"]()['y']);
            this["currentPos"]=b,this["startPos"]&&(this['Li'](this["startPos"]['x'],this["currentPos"]['x'])&&this["selected"]?this["dir"]!=F["RIGHT"]&&this["startPos"]['x']>this["currentPos"]['x']?(this["dir"]=w["RIGHT"],this["itemOffSet"]=this["cellSize"],this['wi'](),this["cancelCloseBook"]&&this["cancelCloseBook"]()):this["dir"]!=Q["LEFT"]&&this["startPos"]['x']<this["currentPos"]['x']?(this["dir"]=S["LEFT"],this["itemOffSet"]=-this["cellSize"],this['wi']()):(this['Mi'](this["currIndex"]),this["cancelCloseBook"]&&this["cancelCloseBook"]()):(this['Mi'](this["currIndex"]),this["cancelCloseBook"]&&this["cancelCloseBook"]()),this["snapPause"]=!0x1,this['Di'](C,Q));
          }
        }
        ,y["prototype"]["onUpdateAutoSpinCount"]=function(W){
          var Hu=Hq;
          if("ZpHqU"!=="awcJL"){
            this["mode"]===w["SpinButtonMode"]["AUTOSPIN"]&&(this['yn']["clear"](),this['yn']["displayNumber"](W),this['Cn']||(this['Cn']=this['yn']["node"]["getComponent"](cc["Layout"])),this['Cn']["updateLayout"]());
          }
          else{
            this['Hr']=void 0x0,this['Hr']=O,this['Tr']=x["slice"]();
          }
        }
        ,y["prototype"]["onExitAutoSpinMode"]=function(){
        }
        ,y["prototype"]["onResumeIdle"]=function(){
          var Hr=Hq;
          this["mode"]!==w["SpinButtonMode"]["DISABLED"]&&this["onShowIdleAnimation"]();
        }
        ,y["prototype"]["onResumeSpin"]=function(){
          var Ha=Hq;
          this["onHideMouseOverEffect"](),this["onReplaceSpinBlurredSpriteFrame"](),this["onShowSpinAnimation"](!0x1);
        }
        ,y["prototype"]["onResumeStop"]=function(){
          var HP=Hq;
          this["onHideMouseOverEffect"](),this["onShowStopSpinningAnimation"](),this["onReplaceSpinClearSpriteFrame"]();
        }
        ,y["prototype"]["onPlayMouseOverEffect"]=function(){
          var Hi=Hq;
          this["mode"]!==w["SpinButtonMode"]["AUTOSPIN"]?this['wn']():this['Bn']();
        }
        ,y["prototype"]["onHideMouseOverEffect"]=function(){
          var HL=Hq;
          R["stopSfx"](Z["GENERAL_AUDIO"]["spinBtnHover"]),this["hoverAnim"]["node"]["opacity"]=0x0,this["hoverAnim"]["setCurrentTime"](0x0),this["hoverAnim"]["stop"](),this["hoverAnim"]["off"]("finished",void 0x0,this),this["autoHoverAnim"]["node"]["opacity"]=0x0,this["autoHoverAnim"]["setCurrentTime"](0x0),this["autoHoverAnim"]["stop"](),this["autoHoverAnim"]["off"]("finished",void 0x0,this);
        }
        ,y["prototype"]["onInit"]=function(){
          var G0=Hq;
          this['Hn']({
            'spinButtonNode':this["node"]}
          ),this['yn']=this["autoSpinNumberDisplayNode"]["getComponent"]("NumberDisplayController"),this["cleanupAllEffects"](),this["onDisableButton"](),this["enableMouseClick"]();
        }
        ,y["prototype"]['On']=function(W){
          var G1=Hq;
          this["spinArrow"]["active"]=!W,this["spinHolder"]["active"]=!W,this["autoSpinHolder"]["active"]=W,W&&(this["spinHolder"]["stopAllActions"](),this["spinHolder"]["scale"]=0x1);
        }
        ,y["prototype"]['wn']=function(){
          var G2=Hq;
          this["hoverAnim"]["node"]["opacity"]=0xff,this["hoverAnim"]["stop"](),this["hoverAnim"]["setCurrentTime"](),this["hoverAnim"]["play"](),R["playAudioIfNotPlaying"](Z["GENERAL_AUDIO"]["spinBtnHover"]["key"]),this["hoverAnim"]["off"]("finished",void 0x0,this),this["hoverAnim"]['on']("finished",this['wn']["bind"](this),this);
        }
        ,y["prototype"]['Bn']=function(){
          var G3=Hq;
          this["autoHoverAnim"]["node"]["opacity"]=0xff,this["autoHoverAnim"]["stop"](),this["autoHoverAnim"]["setCurrentTime"](),this["autoHoverAnim"]["play"](),R["playAudioIfNotPlaying"](Z["GENERAL_AUDIO"]["spinBtnHover"]["key"]),this["autoHoverAnim"]["off"]("finished",void 0x0,this),this["autoHoverAnim"]['on']("finished",this['Bn']["bind"](this),this);
        }
        ,y["prototype"]['Hn']=function(){
        }
        ,y["prototype"]["setInteractable"]=function(W){
          this['In']=W;
        }
        ,y["prototype"]['An']=function(){
          var G4=Hq;
          var W=this;
          var F={
          }
          ;
          F["opacity"]=0x0;
          var b={
          }
          ;
          b["opacity"]=0xff;
          var J={
          }
          ;
          J["opacity"]=0x0;
          var E={
          }
          ;
          E["scale"]=0.9;
          var U={
          }
          ;
          U["scale"]=0x1;
          var z={
          }
          ;
          z["opacity"]=0xff;
          var B={
          }
          ;
          B["opacity"]=0x0;
          var j={
          }
          ;
          j["opacity"]=0xff;
          var k={
          }
          ;
          k["opacity"]=0x0;
          var g={
          }
          ;
          g["opacity"]=0xff;
          var T={
          }
          ;
          T["opacity"]=0x0;
          this["cleanupAllEffects"](),this["orangeExplosionAnim"]["node"]["opacity"]=0xff,this["orangeExplosionAnim"]["play"](),cc["tween"](this["orangeExplosionAnim"]["node"])["delay"](0.15)['to'](0x0,F)["start"](),cc["tween"](this["blueCircle"])['to'](0.1,b)['to'](0.8,J)["start"](),cc["tween"](this["spinHolder"])['to'](0.1,E)['to'](0.1,U)["start"](),cc["tween"](this["circleAnim"]["node"])['to'](0x0,z)["delay"](0x1)['to'](0x0,B)["start"](),this["circleAnim"]["play"](),this["onReplaceSpinBlurredSpriteFrame"](),cc["tween"](this["purpleBlurArrow"])['to'](0.1,j)["delay"](0.8)['to'](0.2,k)["start"](),cc["tween"](this['fu'])['to'](0.4,g)['to'](0.8,T)["start"](),cc["tween"](this["arrowSprite"]["node"])["delay"](1.2)["call"](function(){
            var G5=G4;
            if("xVLer"!=="PuFcD"){
              W["arrowSprite"]["spriteFrame"]=W["arrowGreyBlurSF"],W["cleanupAllEffects"]();
            }
            else{
              return this['Be'];
            }
          }
          )["start"]();
        }
        ,y["prototype"]["enableMouseClick"]=function(){
          var G6=Hq;
          this["node"]['on'](cc["Node"]["EventType"]["TOUCH_END"],this['Gn'],this);
        }
        ,y["prototype"]["disableMouseClick"]=function(){
          var G7=Hq;
          this["node"]["off"](cc["Node"]["EventType"]["TOUCH_END"],this['Gn'],this);
        }
        ,y["prototype"]["enableMouseHover"]=function(){
          var G8=Hq;
          if("Inepk"==="gaiOe"){
            var W=null!==A&&S["apply"](this,arguments)||this;
            return W['vi']=M["create"](null),W['Gf']=A["create"](null),W['Tf']=w["create"](null),W;
          }
          else{
            N["prototype"]["enableMouseHover"]["call"](this),this["node"]['on'](cc["Node"]["EventType"]["MOUSE_MOVE"],this['Tn'],this);
          }
        }
        ,y["prototype"]["disableMouseHover"]=function(){
          var G9=Hq;
          if("NCJaV"==="NCJaV"){
            N["prototype"]["disableMouseHover"]["call"](this),this["node"]["off"](cc["Node"]["EventType"]["MOUSE_MOVE"],this['Tn'],this);
          }
          else{
            'use strict';
            var W={
            }
            ;
            W["value"]=!0x0;
            var F={
            }
            ;
            F["constant"]="constant";
            F["linear"]="linear";
            F["quadraticIn"]="quadIn";
            F["quadraticOut"]="quadOut";
            F["quadInOut"]="quadInOut";
            F["cubicIn"]="cubicIn";
            F["cubicOut"]="cubicOut";
            F["cubicInOut"]="cubicInOut";
            F["quarticIn"]="quartIn";
            F["quarticOut"]="quartOut";
            F["quarticInOut"]="quartInOut";
            F["quinticIn"]="quintIn";
            F["quinticOut"]="quintOut";
            F["quintInOut"]="quintInOut";
            F["sineIn"]="sineIn";
            F["sineOut"]="sineOut";
            F["sineInOut"]="sineInOut";
            F["exponentialIn"]="expoIn";
            F["exponentialOut"]="expoOut";
            F["exponentialInOut"]="expoInOut";
            F["circularIn"]="circIn";
            F["circularOut"]="circOut";
            F["circularInOut"]="circInOut";
            F["elasticIn"]="elasticIn";
            F["elasticOut"]="elasticOut";
            F["elasticInOut"]="elasticInOut";
            F["backIn"]="backIn";
            F["backOut"]="backOut";
            F["backInOut"]="backInOut";
            F["bounceIn"]="bounceIn";
            F["bounceOut"]="bounceOut";
            F["bounceInOut"]="bounceInOut";
            F["smooth"]="smooth";
            F["fade"]="fade";
            cc["_RF"]["push"](A,"c8663qdL0lBMZc3JIGGFgan","Easing")||(S["defineProperty"](M,"__esModule",W),A["TweenEasingTypes"]=void 0x0,w["TweenEasingTypes"]=F,cc["_RF"]["pop"]());
          }
        }
        ,y["prototype"]["mouseHovered"]=function(W){
          var Gv=Hq;
          this['In']&&this["mode"]!==w["SpinButtonMode"]["DISABLED"]&&(this["isHovered"]||this['Nn'](W)&&N["prototype"]["mouseHovered"]["call"](this,W));
        }
        ,y["prototype"]["mouseLeave"]=function(W){
          var GK=Hq;
          this["isHovered"]&&(this['Nn'](W)||N["prototype"]["mouseLeave"]["call"](this,W));
        }
        ,y["prototype"]['Tn']=function(W){
          var GD=Hq;
          this['In']&&(this['Nn'](W)?!this["isHovered"]&&N["prototype"]["mouseHovered"]["call"](this,W):this["isHovered"]&&N["prototype"]["mouseLeave"]["call"](this,W));
        }
        ,y["prototype"]['Nn']=function(W){
          var Gm=Hq;
          if("zaeOm"==="zaeOm"){
            return this["mode"]===w["SpinButtonMode"]["AUTOSPIN"]?this['En'](W):this['Ln'](W);
          }
          else{
            var F=this;
            this['ty']||(this['ty']=!0x0,this['Sy'](),this['ny']=M["delayCallback"](this["SHOW_INFO_INTERVAL"])(function(){
              var Gl=Gm;
              var b={
              }
              ;
              b["opacity"]=0xff;
              var J={
              }
              ;
              J["opacity"]=0x0;
              F["windowPopoutHolder"]["stopAllActions"](),cc["tween"](F["windowPopoutHolder"])['to'](F["FADE_DURATION"],b)["delay"](F["STAY_DURATION"])['to'](F["FADE_DURATION"],J)["call"](function(){
                var GV=Gl;
                F["playShowInfo"]();
              }
              )["start"]();
            }
            ));
          }
        }
        ,y["prototype"]['Ln']=function(W){
          var GX=Hq;
          var F=W["touch"]?W["touch"]["getLocation"]():W["getLocation"](),b=this["node"]["convertToNodeSpaceAR"](F),J=this["node"]["width"]/0x2;
          return b['x']*b['x']+b['y']*b['y']<=J*J;
        }
        ,y["prototype"]['En']=function(W){
          var GA=Hq;
          var F=W["touch"]?W["touch"]["getLocation"]():W["getLocation"]();
          return this["autoSpinTouchAreaNode"]["getBoundingBoxToWorld"]()["contains"](F);
        }
        ,y["prototype"]['Gn']=function(W){
          var Go=Hq;
          if("ApulP"==="ApulP"){
            this['In']&&this['Nn'](W)&&this["clickSpinButton"]();
          }
          else{
            O[x["CUSTOM"]=-0x1]="CUSTOM";
          }
        }
        ,__decorate([Y(cc["Node"])],y["prototype"],"spinArrow",void 0x0),__decorate([Y(cc["Node"])],y["prototype"],"spinHolder",void 0x0),__decorate([Y(cc["Node"])],y["prototype"],"autoSpinHolder",void 0x0),__decorate([Y(cc["Node"])],y["prototype"],"autoSpinNumberDisplayNode",void 0x0),__decorate([Y(cc["Sprite"])],y["prototype"],"arrowSprite",void 0x0),__decorate([Y(cc["SpriteFrame"])],y["prototype"],"arrowSF",void 0x0),__decorate([Y(cc["SpriteFrame"])],y["prototype"],"arrowBlurSF",void 0x0),__decorate([Y(cc["SpriteFrame"])],y["prototype"],"arrowGreySF",void 0x0),__decorate([Y(cc["SpriteFrame"])],y["prototype"],"arrowGreyBlurSF",void 0x0),__decorate([Y(cc["Animation"])],y["prototype"],"hoverAnim",void 0x0),__decorate([Y(cc["Animation"])],y["prototype"],"autoHoverAnim",void 0x0),__decorate([Y(cc["Node"])],y["prototype"],"purpleBlurArrow",void 0x0),__decorate([Y(cc["Sprite"])],y["prototype"],"orangeExplosionSprite",void 0x0),__decorate([Y(cc["Animation"])],y["prototype"],"orangeExplosionAnim",void 0x0),__decorate([Y(cc["Sprite"])],y["prototype"],"circleSprite",void 0x0),__decorate([Y(cc["Animation"])],y["prototype"],"circleAnim",void 0x0),__decorate([Y(cc["Node"])],y["prototype"],"blueCircle",void 0x0),__decorate([Y(cc["Node"])],y["prototype"],'fu',void 0x0),__decorate([Y(cc["Node"])],y["prototype"],"autoSpinTouchAreaNode",void 0x0),__decorate([S["automationDec"](x)],y["prototype"],"_initSpinButtonNodes",null),__decorate([S["automationDec"](q)],y["prototype"],"setInteractable",null),__decorate([C],y);
      }
      (w["default"]);
      A["default"]=p,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["GSpinButtonController"]=module.exports;
}).call(this);
