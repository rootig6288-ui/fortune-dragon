// Restored from the original Cocos module factory: MultiplierSlotView
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var F2=lf;
  if(!cc["_RF"]["push"](l,"370f8SdZnZLl7ns5DUchN4y","MultiplierSlotView")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=function(o){
      var F4=F2;
      function M(){
        var F3=m;
        if("VhZMX"==="ePjCk"){
          this["multiplier"]=void 0x0,this["multiplierSprite"]["spriteFrame"]=void 0x0,this["visible"]=!0x0,this["multiplierContentNode"]["scale"]=0x1,this["multiplierContentNode"]["opacity"]=0xff,this["multiplierContentNode"]['y']=0x0,this["node"]["scale"]=0x1;
        }
        else{
          var w=null!==o&&o["apply"](this,arguments)||this;
          return w['un']=!0x1,w;
        }
      }
      return __extends(M,o),M["prototype"]["changePositionY"]=function(w){
        var F5=F4;
        this["accumulatedPositionY"]+=w;
        for(var Q=this["slotItems"],S=0x0,f=Q["length"];
        S<f;
        S++)Q[S]["node"]['y']+=w,this['kl'](Q[S]["node"],w);
        this["reviseVisibleItem"]();
      }
      ,M["prototype"]["reloadItemsToIndex"]=function(w){
        var F6=F4;
        var Q=this,S=this["slotItems"],f=this["symbolSize"];
        S["length"]&&(S["forEach"](function(H){
          var F7=F6;
          return Q["releaseItem"](Q,H);
        }
        ),S["length"]=0x0);
        var I=S[0x0]=this["getItem"](this,w),R=I["positionIndex"],Z=I["node"];
        Z["parent"]=this["holder"],Z['y']=((I["symbolRow"]-this["functionalRow"])/0x2+R)*f["height"],Z['x']=(I["symbolColumn"]-0x1)/0x2*f["width"]+this["offsetX"],this["bottomIndex"]=R,this["topIndex"]=R+I["symbolRow"]-0x1,this["accumulatedPositionY"]=-w*f["height"],this['kl'](Z),this["reviseVisibleItem"]();
      }
      ,M["prototype"]["addItemAtTop"]=function(){
        var F8=F4;
        var w=this["symbolSize"],Q=this["slotItems"],S=Q[0x0],f=this["topIndex"]+0x1,I=this["getItem"](this,f),R=I["node"];
        R["parent"]=this["holder"],R['y']=S["node"]['y']+(S["symbolRow"]+I["symbolRow"])/0x2*w["height"],R['x']=(I["symbolColumn"]-0x1)/0x2*w["width"]+this["offsetX"],Q["unshift"](I),I["positionIndex"]=f,this["topIndex"]+=I["symbolRow"],this['kl'](R),this["sortBottomItemToFront"]&&I["setZIndex"](this["getBottomSlotIndex"]()-I["positionIndex"]);
      }
      ,M["prototype"]["addItemAtBottom"]=function(){
        var F9=F4;
        if("pXzKM"==="pXzKM"){
          var w=this["symbolSize"],Q=this["slotItems"],S=Q[Q["length"]-0x1],f=this["bottomIndex"]-0x1,I=this["getItem"](this,f),R=I["node"];
          if(R["parent"]=this["holder"],R['y']=S["node"]['y']-(S["symbolRow"]+I["symbolRow"])/0x2*w["height"],R['x']=(I["symbolColumn"]-0x1)/0x2*w["width"]+this["offsetX"],this['kl'](R),Q["push"](I),I["positionIndex"]=this["bottomIndex"]-=I["symbolRow"],this["sortBottomItemToFront"])for(var Z=this["getBottomSlotIndex"](),H=0x0,G=Q["length"];
          H<G;
          H++)Q[H]["setZIndex"](Z-Q[H]["positionIndex"]);
        }
        else{
          this['Oe']=K;
        }
      }
      ,M["prototype"]['kl']=function(w){
        var Fv=F4;
        if("vefbU"==="xySCg"){
          var f=this["runtimeConfig"];
          Z=this["accumulatedTime"]+=H;
          var n=this["decelerateDuration"];
          if(G<n){
            !this['Ce']&&J>n*this['ge']&&(this['Ce']=!0x0,this['Ae']&&this['Ae'](this['Me'],this['Ie']));
            var I=f["maxSpeed"]*Z+this["halfDeceleration"]*I*E;
            return f["scrollCallback"](this,I-this["previousY"]),this["previousY"]=I,void this["emitEvent"](U["SCROLLER_EVENT"]["DECELERATE"],0x1-z/n);
          }
          if(this["notified"]||(this["notified"]=!0x0,this["emitEvent"](d["SCROLLER_EVENT"]["DECELERATE"],0x0),this['Oe']&&this['Oe'](this['Me'],this['Ie'])),(x-=n)<f["bounceDuration"]){
            var R=B["pow"](0x2,-0xc*j)*k["sin"](0x2*g['PI']*(0.1*T-0.075)/0.3)+0x1,Z=(I=this["decelerateDistance"]-f["bounceDistance"]*R)-this["previousY"];
            return f["scrollCallback"](this,Z),Z>0x0&&!this['ye']&&(this['ye']=!0x0),void(this["previousY"]=I);
          }
          this["end"]();
        }
        else{
          if(!this['un']){
            if("HMDPY"!=="lpSHw"){
              var Q=w['y'],S=0x1-Math["abs"](Q/0x64)/0x5;
              w["scaleX"]=S,w["scaleY"]=1.2*S;
            }
            else{
              if(this['P']===X["SPINNING"]){
                if(this['$S']===S["FAST"])return;
                this['P']=w["STOPPING"],this['ng']=Q,this['sg']&&this['hg']();
              }
            }
          }
        }
      }
      ,M["prototype"]["setIsFreeSpin"]=function(w){
        var FK=F4;
        if("bLGWY"==="bLGWY"){
          this['un']=w;
        }
        else{
          l&&V();
        }
      }
      ,M;
    }
    (require("./SlotView")["default"]);
    V["default"]=A,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["MultiplierSlotView"]=module.exports;
}).call(this);
