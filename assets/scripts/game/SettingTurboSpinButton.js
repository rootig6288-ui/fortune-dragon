// Restored from the original Cocos module factory: SettingTurboSpinButton
(function(){
var K=require;
var V=module;
var X=exports;

  'use strict';
  var rg=lf;
  if(!cc["_RF"]["push"](V,"eaed475bBBLf69c2AHexgPy","SettingTurboSpinButton")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A);
    var M=require("./GenericSettingButton"),w=require("./UIAppearanceHelper"),Q=require("./Utils"),S=require("./TurboButtonEffect"),f=cc["_decorator"],I=f["ccclass"],R=f["property"],Z=function(G,O){
      var rT=rg;
      return Math["floor"](Math["random"]()*(O-G+0x1))+G;
    }
    ,H=function(G){
      var ru=rg;
      if("YQJtX"!=="YQJtX"){
        'use strict';
        var O={
        }
        ;
        O["value"]=!0x0;
        cc["_RF"]["push"](M,"7a33cKMrTZBrpGSC2cgOLwQ","WinHighlight.spec")||(X["defineProperty"](w,"__esModule",O),Q["showWinHighlight"]=void 0x0,S["showWinHighlight"]=function(){
          var rr=ru;
          var C=I["get"]("automation")&&R["get"]("automation")["GameData"];
          C&&C["emit"]("WinHighlightShown");
        }
        ,cc["_RF"]["pop"]());
      }
      else{
        function O(){
          var ra=ru;
          var C=null!==G&&G["apply"](this,arguments)||this;
          return C["sprite"]=void 0x0,C["spriteEffect"]=void 0x0,C["titleLabel"]=void 0x0,C["turboSpinOn"]=void 0x0,C["turboSpinOff"]=void 0x0,C["turboSpinEffectOn"]=void 0x0,C["turboSpinEffectOff"]=void 0x0,C["turboSpinEffectAnim"]=void 0x0,C["lightingEffectAnim"]=void 0x0,C["spriteLightEffectNode"]=void 0x0,C["spriteLightShadowEffectNode"]=void 0x0,C["turboButtonEffect"]=void 0x0,C['Uu']=!0x0,C['Hm']=void 0x0,C['Gm']=void 0x0,C['Tm']=[{
            'animName':"turbo_lighting_style_1",'positionOffsetXLeft':0x0,'positionOffsetXRight':Z(0x1,0x3),'positionOffsetYLeft':Z(0x0,0x3),'positionOffsetYRight':Z(0x0,0x6),'scaleX':0x2,'scaleY':0x2,'rotation':0x0}
          ,{
            'animName':"turbo_lighting_style_2",'positionOffsetXLeft':Z(0x0,0x4),'positionOffsetXRight':Z(0x0,0xa),'positionOffsetYLeft':Z(0x0,0x16),'positionOffsetYRight':Z(0x0,0x8),'scaleX':2.3,'scaleY':0x2,'rotation':0x0}
          ,{
            'animName':"turbo_lighting_style_3",'positionOffsetXLeft':Z(0x0,0xb),'positionOffsetXRight':Z(0x0,0x16),'positionOffsetYLeft':Z(0x0,0x5),'positionOffsetYRight':Z(0x0,0x14),'scaleX':0x2,'scaleY':0x2,'rotation':Z(-0xa,0xa)}
          ],C;
        }
        return __extends(O,G),O["prototype"]["onLoad"]=function(){
          var rP=ru;
          if("YRsHp"==="YRsHp"){
            G["prototype"]["onLoad"]["call"](this),this["turboButtonEffect"]["getComponent"](S["default"])["setUpdateTurboMiddleIconCallback"](this["changeTurboSprite"]["bind"](this)),this["spriteEffect"]["spriteFrame"]=this["turboSpinOff"];
          }
          else{
            var C=null!==H&&V["apply"](this,arguments)||this;
            return C["lineHolder"]=void 0x0,C["effectAsset"]=void 0x0,C['qd']=void 0x0,C;
          }
        }
        ,O["prototype"]["setTurboSprites"]=function(C,Y){
          var ri=ru;
          if("xLALT"==="BMpeg"){
            var p=Q["zIndex"],x=S-f;
            if(0x0<x&&this['Vo'](w+0x1,0x0,p+0x1,x),I<this["outerCellsMatrix"]["length"]-0x1&&this["outerCellsMatrix"][R+0x1]&&this["outerCellsMatrix"][Z+0x1][0x0]){
              var q=C-this["contentLayout"]["paddingTop"]-this["outerCellsMatrix"][Y]["height"];
              0x0<q&&this['zo'](p,q);
            }
          }
          else{
            this["turboSpinOn"]=C,this["turboSpinOff"]=Y;
          }
        }
        ,O["prototype"]["playTurboLighting"]=function(){
          var rL=ru;
          if("jnaNI"==="jnaNI"){
            this["spriteEffect"]["spriteFrame"]=void 0x0,this["turboSpinEffectAnim"]["once"]("finished",this['Nm'],this),this['Uu']?(this["turboSpinEffectAnim"]["play"]("turbo_icon_1st_up"),this['Uu']=void 0x0):this["turboSpinEffectAnim"]["play"]("turbo_icon_up");
          }
          else{
            this['xp']["setButtonInteractable"](K);
          }
        }
        ,O["prototype"]["stopTurboLighting"]=function(){
          var a0=ru;
          var C=this['Hm'];
          this['Hm']=void 0x0,C&&C();
          var Y=this['Gm'];
          this['Gm']=void 0x0,Y&&Y(),this["turboSpinEffectAnim"]["stop"](),this["lightingEffectAnim"]["stop"](),this["spriteLightShadowEffectNode"]["opacity"]=0x0,this["spriteLightEffectNode"]["getComponent"](cc["Sprite"])["spriteFrame"]=void 0x0,this["spriteLightEffectNode"]['x']=0x0,this["spriteLightEffectNode"]['y']=0x0,this["spriteEffect"]["node"]["opacity"]=0xff;
        }
        ,O["prototype"]["changeTurboSprite"]=function(){
          var a1=ru;
          var C=this["getTurboSpinCallback"]&&this["getTurboSpinCallback"]();
          this["sprite"]["spriteFrame"]=C?this["turboSpinOn"]:this["turboSpinOff"];
        }
        ,O["prototype"]['Nm']=function(){
          this['Em'](),this['Lm']();
        }
        ,O["prototype"]['Em']=function(){
          var a2=ru;
          var C=this;
          this['Gm']=Q["delayCallback"](0x1)(function(){
            var a3=a2;
            if("LqKHV"!=="OyIpH"){
              var Y=C['Tm'][Z(0x0,0x2)],p=Z(0x0,0x1),N=Z(0x0,0x1);
              C["spriteLightEffectNode"]['x']=p?Y["positionOffsetXRight"]:-Y["positionOffsetXLeft"],C["spriteLightEffectNode"]['y']=N?Y["positionOffsetYRight"]:-Y["positionOffsetYLeft"],C["spriteLightEffectNode"]["scaleX"]=Y["scaleX"],C["spriteLightEffectNode"]["scaleY"]=Y["scaleY"],C["spriteLightEffectNode"]["angle"]=-Y["rotation"],C["lightingEffectAnim"]["once"]("finished",C['Em'],C),C["lightingEffectAnim"]["play"](Y["animName"]);
            }
            else{
              var y=this["controllers"];
              if(y&&y["length"]>0x0)return y[y["length"]-0x1];
            }
          }
          );
        }
        ,O["prototype"]['Lm']=function(){
          var a4=ru;
          var C=this;
          this['Hm']=Q["delayCallback"](0x3)(function(){
            var a5=a4;
            C["turboSpinEffectAnim"]["once"]("finished",C['Lm'],C),C["turboSpinEffectAnim"]["play"]("turbo_icon_loop");
          }
          );
        }
        ,O["prototype"]["setSpriteScaleSize"]=function(C){
          var a6=ru;
          this["sprite"]["node"]["setScale"](cc['v2'](C,C));
        }
        ,O["prototype"]["setTitle"]=function(C){
          var a7=ru;
          this["titleLabel"]["string"]=C;
        }
        ,O["prototype"]["setButtonOnColor"]=function(C,Y){
          this['Pm']=C,this['Rm']=Y;
        }
        ,O["prototype"]["setButtonOffColor"]=function(C,Y){
          var a8=ru;
          if("ZhDbZ"!=="ZhDbZ"){
            V["settingMenuHelper"]["autoSpinCallback"]=void 0x0,X["setSettingMenuButtonsInteractable"](A["settingMenuHelper"],this["dataSource"],!0x1);
          }
          else{
            this['Dm']=C,this['Um']=Y;
          }
        }
        ,O["prototype"]["changeButtonColor"]=function(C){
          var a9=ru;
          if("NqVdU"==="NqVdU"){
            this["buttonTheme"]["domainKey"]=C?this['Pm']:this['Dm'],this["buttonTheme"]["colorKey"]=C?this['Rm']:this['Um'],G["prototype"]["changeButtonColor"]["call"](this,!0x1);
          }
          else{
            var Y=this;
            if(!this['cp']){
              this['cp']=!0x0;
              var p=this["subControllerHolder"]["height"]+this['yp']();
              cc["tween"](this["subControllerHolder"])['to'](this['dp'],{
                'position':cc['v3'](0x0,-p,0x0)}
              )["call"](function(){
                var av=a9;
                Y['cp']=!0x1,Y['lp']=!0x1,Y["subControllerBG"]["opacity"]=0x0;
              }
              )["start"]();
            }
          }
        }
        ,O["prototype"]["changeButtonPressedColor"]=function(C){
          var aK=ru;
          var Y={
          }
          ;
          Y["scale"]=0.9;
          var p={
          }
          ;
          p["scale"]=1.1;
          var N={
          }
          ;
          N["scale"]=1.05;
          var y={
          }
          ;
          y["scale"]=0x1;
          C?cc["tween"](this["node"])['to'](0.05,Y)["start"]():cc["tween"](this["node"])['to'](0.05,p)['to'](0.05,N)['to'](0.05,y)["start"]();
        }
        ,O["prototype"]["interactableButtonColor"]=function(C){
          var aD=ru;
          if("nUdSi"!=="nUdSi"){
            var y=this['ha'](d["flags"]&x["PT_INNERBEVEL"],q,W,I);
            F=y[0x0],y=y[0x1],J=y[0x2],S=y[0x3],this['na'](N,E,0x1),this['na'](U['x']-z*B,j['y']-k*g,-0x1),this['na'](T,Z,0x1),this['na'](f['x']-R*P,Y['y']-L*v0,-0x1);
          }
          else{
            if(this["buttonTheme"]){
              var Y=w["uiAppearanceHelper"]['v'](this["buttonTheme"]["domainKey"]+'.'+this["buttonTheme"]["colorKey"]+(".normal")),p=w["uiAppearanceHelper"]['v'](this["buttonTheme"]["domainKey"]+'.'+this["buttonTheme"]["colorKey"]+(".disabled")),N=C?Y:p;
              this["turboSpinEffectAnim"]["node"]["opacity"]=N['a'],Q["setNodeColorWithOpacity"](this["iconSprite"],N),Q["setNodeColorWithOpacity"](this["spriteEffect"]["node"],N),Q["setNodeColorWithOpacity"](this["spriteLightEffectNode"],N),Q["setNodeColorWithOpacity"](this["spriteLightShadowEffectNode"],N),Q["setNodeColorWithOpacity"](this["sprite"]["node"],N);
            }
          }
        }
        ,O["prototype"]["changeSpriteEffectColor"]=function(){
          var am=ru;
          if("qVYNo"==="qjtCh"){
            this['Tu']&&(this['Nu']=!0x0);
          }
          else{
            if(this["buttonTheme"]){
              var C=w["uiAppearanceHelper"]['v'](this["buttonTheme"]["domainKey"]+'.'+this["buttonTheme"]["colorKey"]+(".normal"));
              Q["setNodeColorWithOpacity"](this["spriteEffect"]["node"],C),Q["setNodeColorWithOpacity"](this["spriteLightEffectNode"],C),Q["setNodeColorWithOpacity"](this["iconSprite"],C),Q["setNodeColorWithOpacity"](this["spriteLightShadowEffectNode"],C);
            }
          }
        }
        ,O["prototype"]["destroy"]=function(){
          var al=ru;
          return this["stopTurboLighting"](),G.prototype.destroy.call(this);
        }
        ,__decorate([R(cc["Sprite"])],O["prototype"],"sprite",void 0x0),__decorate([R(cc["Sprite"])],O["prototype"],"spriteEffect",void 0x0),__decorate([R(cc["Label"])],O["prototype"],"titleLabel",void 0x0),__decorate([R(cc["SpriteFrame"])],O["prototype"],"turboSpinOn",void 0x0),__decorate([R(cc["SpriteFrame"])],O["prototype"],"turboSpinOff",void 0x0),__decorate([R(cc["SpriteFrame"])],O["prototype"],"turboSpinEffectOn",void 0x0),__decorate([R(cc["SpriteFrame"])],O["prototype"],"turboSpinEffectOff",void 0x0),__decorate([R(cc["Animation"])],O["prototype"],"turboSpinEffectAnim",void 0x0),__decorate([R(cc["Animation"])],O["prototype"],"lightingEffectAnim",void 0x0),__decorate([R(cc["Node"])],O["prototype"],"spriteLightEffectNode",void 0x0),__decorate([R(cc["Node"])],O["prototype"],"spriteLightShadowEffectNode",void 0x0),__decorate([R(S["default"])],O["prototype"],"turboButtonEffect",void 0x0),__decorate([I],O);
      }
    }
    (M["default"]);
    X["default"]=H,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SettingTurboSpinButton"]=module.exports;
}).call(this);
