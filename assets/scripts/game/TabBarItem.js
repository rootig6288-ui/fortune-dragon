// Restored from the original Cocos module factory: TabBarItem
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v6Q=lf;
  if(!cc["_RF"]["push"](l,"cd0fbm4LQBEVL5LzWleSsGj","TabBarItem")){
    if("LtqFI"!=="LtqFI"){
      var S={
      }
      ;
      S["opacity"]=0x0;
      void 0x0===V&&(X=0.3),cc["tween"](this["node"])['to'](A,S)["start"]();
    }
    else{
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=cc["_decorator"],M=A["ccclass"],w=A["property"],Q=function(S){
        var v6f=v6Q;
        function f(){
          var v6S=m;
          var I=null!==S&&S["apply"](this,arguments)||this;
          return I["icon"]=void 0x0,I["titleLabel"]=void 0x0,I["tintColor"]=void 0x0,I["selectedTintColor"]=void 0x0,I['fC']=void 0x0,I['dC']=void 0x0,I['vC']=void 0x0,I['_C']=void 0x0,I['pC']=void 0x0,I;
        }
        return __extends(f,S),Object["defineProperty"](f["prototype"],"tag",{
          'get':function(){
            return this['_C'];
          }
          ,'set':function(I){
            this['_C']=I;
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](f["prototype"],"selectAction",{
          'set':function(I){
            this['pC']=I;
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),f["prototype"]["init"]=function(I,R,Z,H){
          var v6n=v6f;
          I&&(this["titleLabel"]["string"]=I),R&&(this["icon"]["spriteFrame"]=R,this['fC']=R),this['vC']=Z,this['_C']=H,this['dC']=!0x1;
        }
        ,f["prototype"]["setupTouchAction"]=function(){
          var v6I=v6f;
          this["node"]['on'](cc["Node"]["EventType"]["TOUCH_START"],this['Et'],this),this["node"]['on'](cc["Node"]["EventType"]["TOUCH_END"],this['Pt'],this);
        }
        ,f["prototype"]["setTintColor"]=function(I){
          var v6R=v6f;
          this['dC']||(this["icon"]["node"]["color"]=I,this["titleLabel"]["node"]["color"]=I),this["tintColor"]=I;
        }
        ,f["prototype"]["setSelectedTintColor"]=function(I){
          var v6Z=v6f;
          if("rqHRp"==="zHUkw"){
            var R=w["onReelStopCallbackWrapper"];
            R&&R(M),V['zf'](w),Q["isReelStopped"][S]=!0x0;
          }
          else{
            this['dC']&&(this["icon"]["node"]["color"]=I,this["titleLabel"]["node"]["color"]=I),this["selectedTintColor"]=I;
          }
        }
        ,f["prototype"]["setTitleAttributes"]=function(I){
          var v6H=v6f;
          var R=I["getFontSize"](),Z=I["getNormalFontColor"](),H=I["getFontName"](),G=I["getLineHeight"]();
          this["titleLabel"]["fontSize"]=R,this["titleLabel"]["font"]=H,this["titleLabel"]["node"]["color"]=Z,this["titleLabel"]["lineHeight"]=G;
        }
        ,f["prototype"]["setSelect"]=function(){
          var v6G=v6f;
          if("hnoWM"==="hnoWM"){
            var I=this["selectedTintColor"];
            this["icon"]["node"]["color"]=I,this["titleLabel"]["node"]["color"]=I,this["icon"]["spriteFrame"]=this['vC'],this['dC']=!0x0;
          }
          else{
            return null!==l&&V["apply"](this,arguments)||this;
          }
        }
        ,f["prototype"]["setUnselected"]=function(){
          var v6O=v6f;
          var I=this["tintColor"];
          this["icon"]["node"]["color"]=I,this["titleLabel"]["node"]["color"]=I,this["icon"]["spriteFrame"]=this['fC'],this['dC']=!0x1;
        }
        ,f["prototype"]["animFinish"]=function(){
        }
        ,f["prototype"]['Et']=function(){
        }
        ,f["prototype"]['Pt']=function(I){
          var v6C=v6f;
          if("WZmmk"!=="xJHjl"){
            I["stopPropagation"](),this['pC']&&this['pC']();
          }
          else{
            this["mask"]["enabled"]=!0x0;
          }
        }
        ,__decorate([w(cc["Sprite"])],f["prototype"],"icon",void 0x0),__decorate([w(cc["Label"])],f["prototype"],"titleLabel",void 0x0),__decorate([w(cc["Color"])],f["prototype"],"tintColor",void 0x0),__decorate([w(cc["Color"])],f["prototype"],"selectedTintColor",void 0x0),__decorate([M],f);
      }
      (cc["Component"]);
      V["default"]=Q,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["TabBarItem"]=module.exports;
}).call(this);
