// Restored from the original Cocos module factory: GTotalWinController
(function(){
var K=require;
var V=module;
var X=exports;

  'use strict';
  var GM=lf;
  if(!cc["_RF"]["push"](V,"bdf28vSIdxPA6Ni0zZZ9d2b","GTotalWinController")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A);
    var M=require("./Utils"),w=require("./GeneralAudio"),Q=require("./GConstants"),S=require("./BGMHandler"),I=require("./AudioManager"),R=require("./BaseTotalWinController"),Z=require("./Easing"),H=cc["_decorator"],G=H["ccclass"],O=H["property"],C=function(Y){
      var Gw=GM;
      function p(){
        var Gs=m;
        var N=null!==Y&&Y["apply"](this,arguments)||this;
        return N["totalWinTitle"]=void 0x0,N["collectButtonTitle"]=void 0x0,N["backgroundTint"]=void 0x0,N["twBgRaysAnim"]=void 0x0,N["twBgGlowA"]=void 0x0,N["yellowParticle"]=void 0x0,N["twFrameTop"]=void 0x0,N["twFrameBtm"]=void 0x0,N["twBgGlowB"]=void 0x0,N["circleGlow"]=void 0x0,N["buttomFrame"]=void 0x0,N["edgeCircleHolder"]=void 0x0,N["edgeDiamondHolder"]=void 0x0,N["btnFrameNode"]=void 0x0,N["btnEdgeCircleHolder"]=void 0x0,N["btnEdgeDiamondHolder"]=void 0x0,N['Pn']=void 0x0,N['Rn']=void 0x0,N;
      }
      return __extends(p,Y),p["prototype"]["extraInitialization"]=function(){
      }
      ,p["prototype"]["setLocalizedSprites"]=function(N){
        var GQ=Gw;
        this["totalWinTitle"]["spriteFrame"]=N["getSpriteFrame"]('tw'),this["collectButtonTitle"]["spriteFrame"]=N["getSpriteFrame"]("tw_collect");
      }
      ,p["prototype"]["extraCleanup"]=function(){
        var GS=Gw;
        if("wkwEC"==="cAuyC"){
          this["node"]['on'](cc["Node"]["EventType"]["TOUCH_START"],this['Gi'],this),this["node"]['on'](cc["Node"]["EventType"]["TOUCH_MOVE"],this['Lt'],this),this["node"]['on'](cc["Node"]["EventType"]["TOUCH_END"],this['Ei'],this),this["node"]['on'](cc["Node"]["EventType"]["TOUCH_CANCEL"],this['Ri'],this),this["handle"]&&this["handle"]["isValid"]&&(this["handle"]["node"]['on'](cc["Node"]["EventType"]["TOUCH_START"],this['Zm'],this),this["handle"]["node"]['on'](cc["Node"]["EventType"]["TOUCH_MOVE"],this['Lt'],this),this["handle"]["node"]['on'](cc["Node"]["EventType"]["TOUCH_END"],this['Ei'],this)),this['Xm']();
        }
        else{
          this["node"]["opacity"]=0x0,this["node"]["active"]=!0x1,this["node"]["stopAllActions"](),this["totalWinTitleNode"]["stopAllActions"](),this["totalWinTitleNode"]["opacity"]=0x0,this["totalWinNumberDisplayHolder"]["stopAllActions"](),this["totalWinNumberDisplayHolder"]["opacity"]=0x0,this["backgroundTint"]["stopAllActions"](),this["backgroundTint"]["opacity"]=0x0,this["collectButtonNode"]["opacity"]=0x0,this["collectButtonNode"]["stopAllActions"]();
        }
      }
      ,p["prototype"]["playTotalWinRollStartEffect"]=function(N){
        var Gf=Gw;
        if("cwQSu"==="cwQSu"){
          var y=this;
          var x={
          }
          ;
          x["opacity"]=0xff;
          var q={
          }
          ;
          q["opacity"]=0xaa;
          S["playTotalWinBgm"](),this["node"]["active"]=!0x0,cc["tween"](this["node"])['to'](0.2,x)["start"](),this["totalWinTitleNode"]["opacity"]=0xff,this["totalWinNumberDisplayHolder"]["opacity"]=0xff,this["backgroundTint"]["stopAllActions"](),cc["tween"](this["backgroundTint"])['to'](0.4,q)["start"](),this['Pn']=M["sequenceCallback"](function(F){
            var Gn=Gf;
            var b={
            }
            ;
            b["scale"]=1.8;
            b['y']=0x14a;
            var J={
            }
            ;
            J["easing"]=Z["TweenEasingTypes"]["cubicOut"];
            var E={
            }
            ;
            E["scale"]=1.6;
            var U={
            }
            ;
            U["easing"]=Z["TweenEasingTypes"]["backOut"];
            var z={
            }
            ;
            z["scale"]=0x1;
            var B={
            }
            ;
            B["easing"]=Z["TweenEasingTypes"]["cubicOut"];
            var j={
            }
            ;
            j["opacity"]=0xff;
            var k={
            }
            ;
            k['y']=0x258;
            var g={
            }
            ;
            g["easing"]=Z["TweenEasingTypes"]["quadraticOut"];
            var T={
            }
            ;
            T['y']=0x23f;
            var P={
            }
            ;
            P["easing"]=Z["TweenEasingTypes"]["quadraticOut"];
            var L={
            }
            ;
            L['y']=0x28a;
            var v0={
            }
            ;
            v0["easing"]=Z["TweenEasingTypes"]["quadraticOut"];
            var v1={
            }
            ;
            v1["opacity"]=0xff;
            var v2={
            }
            ;
            v2['y']=-0x2a3;
            var v3={
            }
            ;
            v3["easing"]=Z["TweenEasingTypes"]["quadraticOut"];
            var v4={
            }
            ;
            v4['y']=-0x28a;
            var v5={
            }
            ;
            v5["easing"]=Z["TweenEasingTypes"]["quadraticOut"];
            var v6={
            }
            ;
            v6['y']=-0x2d5;
            var v7={
            }
            ;
            v7["easing"]=Z["TweenEasingTypes"]["quadraticOut"];
            F&&F(),cc["tween"](y["totalWinTitle"]["node"])['to'](0.3,b,J)['to'](0.3,E,U)["start"](),cc["tween"](y["totalWinNumberDisplayHolder"])['to'](0.3,z,B)["start"](),cc["tween"](y["twFrameTop"])["parallel"](cc["tween"]()['to'](0.3,j),cc["tween"]()['to'](0.2,k,g)['to'](0.2,T,P)['to'](0x1,L,v0))["start"](),cc["tween"](y["twFrameBtm"])["parallel"](cc["tween"]()['to'](0.3,v1),cc["tween"]()['to'](0.2,v2,v3)['to'](0.2,v4,v5)['to'](0x1,v6,v7))["start"]();
          }
          ,function(W){
            var GI=Gf;
            if("HivJC"!=="VrTco"){
              var F={
              }
              ;
              F["scale"]=0x2;
              var b={
              }
              ;
              b["scale"]=0x2;
              W&&W(),cc["tween"](y["twBgGlowA"])['to'](0.3,F)["start"](),cc["tween"](y["twBgGlowB"])['to'](0.3,b)["start"](),y["twBgRaysAnim"]["play"](),y["twBgRaysAnim"]["node"]["children"]["forEach"](function(J){
                var GR=GI;
                if("Ufiea"!=="Ufiea"){
                  for(var U=0x0;
                  U<b;
                  U++){
                    var z=Q[U];
                    z["setupTouchAction"](),z["node"]["parent"]=this["itemsContainer"];
                  }
                  var B=E[X];
                  B["setSelect"](),this['bC']=B,this['Zy']=w;
                }
                else{
                  var E={
                  }
                  ;
                  E["color"]=Q["WHITE"];
                  J["stopAllActions"](),cc["tween"](J)['to'](0.3,E)["start"]();
                }
              }
              );
            }
            else{
              this['mS']["updateNormalSpinSlotConfig"]();
            }
          }
          ,function(W){
            var GZ=Gf;
            if("gtPMv"==="EhUFZ"){
              var E=x["uiAppearanceHelper"]['v'](this["domainKey"]+'.'+this["fontFamilyKey"]);
              this['ih'](E);
            }
            else{
              var F={
              }
              ;
              F["scale"]=0x3;
              F["opacity"]=0xff;
              var b={
              }
              ;
              b["scale"]=0x4;
              b["opacity"]=0xff;
              var J={
              }
              ;
              J["opacity"]=0x0;
              cc["tween"](y["circleGlow"])['to'](0.1,F)["parallel"](cc["tween"]()['to'](0x1,b),cc["tween"]()['to'](0x1,J),cc["tween"]()["call"](function(){
                var GH=GZ;
                if("UlQPo"!=="UlQPo"){
                  this["remainingNode"]["active"]=!0x0,this["lastNode"]["active"]=!0x1;
                }
                else{
                  y["yellowParticle"]["node"]["opacity"]=0xff,y["yellowParticle"]["resetSystem"]();
                }
              }
              ))["call"](function(){
                W&&W();
              }
              )["start"]();
            }
          }
          )(function(){
            var GG=Gf;
            if("MSqDa"==="MSqDa"){
              N&&N();
            }
            else{
              var b=this;
              void 0x0===w&&(Q=!0x0);
              var J=this["itemAtIndex"](S);
              if(J){
                var E=this['_a'],U=E["indexOf"](J),z=G(J),B=J["height"],j=this['pi']["getItem"](this,O);
                j&&(this['Oi'](J),j['x']=0x0,j['y']=z-j["height"]*j["anchorY"],j["listViewIndex"]=C,this["content"]["addChild"](j),E[U]=j,B!==j["height"])&&(z=Y(j),this['Ka'](U+0x1,z,p["cellUpdateAction"]["cellUpdateActionUpdate"],N,function(){
                  var GO=GG;
                  if(B<j["height"])for(;
                  b['Ra']();
                  )b['Da']();
                  else for(;
                  b['Ga']();
                  )b['Ta']();
                  b['Ya'](),b['Ja']=!0x1;
                }
                ));
              }
            }
          }
          );
        }
        else{
          return this["discoBallHolderNode"];
        }
      }
      ,p["prototype"]["cleanUpAllEffects"]=function(){
        var GC=Gw;
        this['Pn']&&this['Pn'](),this['Rn']&&this['Rn'](),this["totalWinTitle"]["node"]["scale"]=0x0,this["totalWinTitle"]["node"]['y']=0x0,this["totalWinNumberDisplayHolder"]["scale"]=0x0,this["twFrameTop"]['y']=0x15e,this["twFrameTop"]["opacity"]=0x0,this["twFrameBtm"]['y']=-0x20d,this["twFrameBtm"]["opacity"]=0x0,this["twBgGlowA"]["scale"]=0x0,this["twBgGlowB"]["scale"]=0x0,this["circleGlow"]["scale"]=0x0,this["circleGlow"]["opacity"]=0x0,this["yellowParticle"]["stopSystem"](),this["yellowParticle"]["node"]["opacity"]=0x0,this["twBgRaysAnim"]["setCurrentTime"](0x0),this["twBgRaysAnim"]["stop"](),this["twBgRaysAnim"]["node"]["children"]["forEach"](function(N){
          var GY=GC;
          N["stopAllActions"](),N["color"]=Q["BLACK"];
        }
        ),this["collectButtonNode"]["opacity"]=0x0,this["collectButtonNode"]["stopAllActions"](),this["btnFrameNode"]["opacity"]=0x0,this["btnFrameNode"]["stopAllActions"](),this["btnEdgeCircleHolder"]["opacity"]=0x0,this["btnEdgeCircleHolder"]["stopAllActions"](),this["btnEdgeDiamondHolder"]["opacity"]=0x0,this["btnEdgeDiamondHolder"]["stopAllActions"]();
      }
      ,p["prototype"]["playTotalWinRollCompleteEffect"]=function(N){
        var Gp=Gw;
        var y=this;
        this['Rn']=M["sequenceCallback"](function(x){
          var GN=Gp;
          var q={
          }
          ;
          q["scale"]=0x3;
          q["opacity"]=0xff;
          var W={
          }
          ;
          W["scale"]=0x4;
          W["opacity"]=0xff;
          var F={
          }
          ;
          F["opacity"]=0x0;
          y["circleGlow"]["scale"]=0x0,cc["tween"](y["circleGlow"])['to'](0.1,q)["call"](function(){
            x&&x();
          }
          )["parallel"](cc["tween"]()['to'](0x1,W),cc["tween"]()['to'](0x1,F))["start"]();
        }
        ,function(x){
          var Gy=Gp;
          if("oWZjD"!=="gxCTo"){
            var q={
            }
            ;
            q['y']=0x32;
            var W={
            }
            ;
            W["easing"]=Z["TweenEasingTypes"]["quadraticOut"];
            var F={
            }
            ;
            F['y']=-0x32;
            var b={
            }
            ;
            b["easing"]=Z["TweenEasingTypes"]["quadraticOut"];
            var J={
            }
            ;
            J['y']=-0x32;
            var E={
            }
            ;
            E["easing"]=Z["TweenEasingTypes"]["quadraticOut"];
            var U={
            }
            ;
            U['y']=0x32;
            var z={
            }
            ;
            z["easing"]=Z["TweenEasingTypes"]["quadraticOut"];
            var B={
            }
            ;
            B["scale"]=0x2;
            var j={
            }
            ;
            j["scale"]=1.6;
            x&&x(),cc["tween"](y["twFrameTop"])["delay"](0.1)['by'](0.2,q,W)['by'](0.1,F,b)["start"](),cc["tween"](y["twFrameBtm"])["delay"](0.1)['by'](0.2,J,E)['by'](0.1,U,z)["start"](),cc["tween"](y["totalWinTitle"]["node"])['to'](0.1,B)['to'](0.1,j)["start"]();
          }
          else{
            var k=w['ky']["bind"](B,j,Z['Ey']["reelData"][H],G['Ey']["payoutData"]);
            O["setClickCallback"](k);
            var g=C["getControllerAndHandlerName"](),T=g["ControllerName"],P=g["HandlerName"],L=new cc["Component"]["EventHandler"]();
            L["target"]=Y["node"],L["component"]=T,L["handler"]=P,p[N]["clickEvents"]=[],y[C]["clickEvents"]["push"](L);
          }
        }
        ,function(x){
          var Gd=Gp;
          y["collectButtonShown"](),x&&x();
        }
        )(function(){
          N&&N();
        }
        );
      }
      ,p["prototype"]["playTotalWinFadeOutEffect"]=function(N){
        var Gt=Gw;
        if("Cqumw"!=="Cqumw"){
          var x={
          }
          ;
          x["operationPageIndex"]=0x2;
          this['Sp']["emit"]("UserProfile.Show",x);
        }
        else{
          var y={
          }
          ;
          y["opacity"]=0x0;
          this["node"]["stopAllActions"](),cc["tween"](this["node"])['to'](0.4,y)["call"](function(){
            N&&N();
          }
          )["start"]();
        }
      }
      ,p["prototype"]["setupBeforeTotalWinRoll"]=function(){
        var Gx=Gw;
        if("hPDkz"!=="PtMcc"){
          this["node"]["active"]=!0x0;
        }
        else{
          this["disposeAutoSpin"]();
          var N=this["spinButtonController"];
          K["exitAutoSpin"](N),N["idle"](),this["enableAvailableActions"](),this["enableSettingMenu"](),this["setupGameResumeEvent"](this["enableSpinAction"]["bind"](this));
        }
      }
      ,p["prototype"]["buttonClickEffect"]=function(N){
        var Gq=Gw;
        if("iTZMa"!=="iTZMa"){
          var F=void 0x0,b=this["navigationDelegate"];
          F=b&&b["animationForOperation"]?b["animationForOperation"](Q["NavigationControllerOperation"]["Push"]):new S["DefaultNavigationPushTransition"]();
          var J=b?w["view"]:void 0x0,E=new I["TransitionContext"](R,Z,J,H["view"],G),U=this['lf']["bind"](this,O,!0x0);
          F["animateTransition"](E,U);
        }
        else{
          var y={
          }
          ;
          y["scale"]=1.2;
          var x={
          }
          ;
          x["scale"]=1.43;
          var q={
          }
          ;
          q["opacity"]=0xff;
          var W={
          }
          ;
          W["scale"]=0x0;
          cc["tween"](this["collectButtonNode"])['to'](0.2,y)['to'](0.1,x)["call"](function(){
            N&&N();
          }
          )["start"](),cc["tween"](this["buttomFrame"])['to'](0x0,q)["delay"](0.2)['to'](0x0,W)["start"](),I["playSfx"](w["GENERAL_AUDIO"]["uiCollect"]);
        }
      }
      ,p["prototype"]["buttonShowEffect"]=function(N){
        var GW=Gw;
        S["stopTotalWinBgm"](),N&&N();
      }
      ,p["prototype"]["playHoverEffect"]=function(){
        var Gh=Gw;
        var N={
        }
        ;
        N["opacity"]=0xaa;
        var y={
        }
        ;
        y["opacity"]=0x0;
        var x={
        }
        ;
        x["opacity"]=0xff;
        var q={
        }
        ;
        q["opacity"]=0x0;
        var W={
        }
        ;
        W["opacity"]=0x0;
        var F={
        }
        ;
        F["opacity"]=0x0;
        var b={
        }
        ;
        b["opacity"]=0x0;
        var J={
        }
        ;
        J["opacity"]=0x0;
        var E={
        }
        ;
        E["opacity"]=0xff;
        var U={
        }
        ;
        U["opacity"]=0x0;
        cc["tween"](this["btnFrameNode"])['to'](0.1,N)['to'](0.4,y)["delay"](0.3)["union"]()["repeatForever"]()["start"](),cc["tween"](this["edgeCircleHolder"])["set"](x)["delay"](0.3)["set"](q)["delay"](0.3)["set"](W)["delay"](0.3)["set"](F)["delay"](0.3)["union"]()["repeatForever"]()["start"](),cc["tween"](this["edgeDiamondHolder"])["set"](b)["delay"](0.3)["set"](J)["delay"](0.3)["set"](E)["delay"](0.3)["set"](U)["delay"](0.3)["union"]()["repeatForever"]()["start"]();
      }
      ,p["prototype"]["hideHoverEffect"]=function(){
        var GF=Gw;
        this["edgeCircleHolder"]["opacity"]=0x0,this["edgeCircleHolder"]["stopAllActions"](),this["edgeDiamondHolder"]["opacity"]=0x0,this["edgeDiamondHolder"]["stopAllActions"](),this["btnFrameNode"]["opacity"]=0x0,this["btnFrameNode"]["stopAllActions"]();
      }
      ,p["prototype"]["collectButtonShown"]=function(){
        var Gb=Gw;
        var N={
        }
        ;
        N["opacity"]=0xff;
        cc["tween"](this["collectButtonNode"])['to'](0.2,N)["start"]();
      }
      ,p["prototype"]["initTotalWinNodes"]=function(){
      }
      ,p["prototype"]["skipButtonActive"]=function(){
      }
      ,__decorate([O(cc["Sprite"])],p["prototype"],"totalWinTitle",void 0x0),__decorate([O(cc["Sprite"])],p["prototype"],"collectButtonTitle",void 0x0),__decorate([O(cc["Node"])],p["prototype"],"backgroundTint",void 0x0),__decorate([O(cc["Animation"])],p["prototype"],"twBgRaysAnim",void 0x0),__decorate([O(cc["Node"])],p["prototype"],"twBgGlowA",void 0x0),__decorate([O(cc["ParticleSystem"])],p["prototype"],"yellowParticle",void 0x0),__decorate([O(cc["Node"])],p["prototype"],"twFrameTop",void 0x0),__decorate([O(cc["Node"])],p["prototype"],"twFrameBtm",void 0x0),__decorate([O(cc["Node"])],p["prototype"],"twBgGlowB",void 0x0),__decorate([O(cc["Node"])],p["prototype"],"circleGlow",void 0x0),__decorate([O(cc["Node"])],p["prototype"],"buttomFrame",void 0x0),__decorate([O(cc["Node"])],p["prototype"],"edgeCircleHolder",void 0x0),__decorate([O(cc["Node"])],p["prototype"],"edgeDiamondHolder",void 0x0),__decorate([O(cc["Node"])],p["prototype"],"btnFrameNode",void 0x0),__decorate([O(cc["Node"])],p["prototype"],"btnEdgeCircleHolder",void 0x0),__decorate([O(cc["Node"])],p["prototype"],"btnEdgeDiamondHolder",void 0x0),__decorate([G],p);
    }
    (R["default"]);
    X["default"]=C,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GTotalWinController"]=module.exports;
}).call(this);
