// Restored from the original Cocos module factory: SymbolSpineController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v5q=lf;
  if(!cc["_RF"]["push"](l,"138c9s5kTZHcLGKWq/mWQF1","SymbolSpineController")){
    if("yiisg"==="aRmaX"){
      try{
        Z&&!H["done"]&&(G=O["return"])&&C["call"](Y);
      }
      finally{
        if(p)throw N["error"];
      }
    }
    else{
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=require("./Utils"),M=cc["_decorator"],w=M["ccclass"],Q=M["property"],S=function(f){
        var v5W=v5q;
        if("DGCYQ"==="DGCYQ"){
          function I(){
            var v5h=v5W;
            var R=null!==f&&f["apply"](this,arguments)||this;
            return R["symbolSpine"]=void 0x0,R;
          }
          return __extends(I,f),I["prototype"]["init"]=function(R){
            var v5F=v5W;
            this['lt'](),this["node"]["active"]=!0x0,this["symbolSpine"]["skeletonData"]=R;
          }
          ,I["prototype"]["deactivate"]=function(){
            var v5b=v5W;
            this['lt'](),this["node"]["active"]=!0x1;
          }
          ,I["prototype"]["destroy"]=function(){
            var v5J=v5W;
            if("eyewh"!=="eyewh"){
              this["cleanupAllEffects"](),this["node"]["stopAllActions"](),this["spinArrow"]["stopAllActions"](),this["onHideMouseOverEffect"]();
            }
            else{
              return this['lt'](),this["node"]["destroy"](),f.prototype.destroy.call(this);
            }
          }
          ,I["prototype"]["playSpine"]=function(R,Z,H,G){
            var v5c=v5W;
            var O=this;
            void 0x0===Z&&(Z=!0x1),void 0x0===G&&(G=0x0),this['Qy']=H;
            var C=this["symbolSpine"],Y=this['V_'];
            if(this['V_']=void 0x0,Y&&Y(),C&&C["findAnimation"](R)){
              if("IIkcO"==="IIkcO"){
                var p=function(){
                  var v5e=v5c;
                  C["clearTracks"](),C["setToSetupPose"]();
                  var N=C["setAnimation"](0x0,R,Z)["animation"]["duration"];
                  O['V_']=A["delayCallback"](N)(O['xd']["bind"](O));
                }
                ;
                G>0x0?A["delayCallback"](G)(p):p();
              }
              else{
                V["collectButtonShown"](),X&&A();
              }
            }
            else this['xd']();
          }
          ,I["prototype"]['xd']=function(){
            var R=this['Qy'];
            this['V_']=void 0x0,this['Qy']=void 0x0,R&&R();
          }
          ,I["prototype"]['lt']=function(){
            var v5E=v5W;
            var R=this['V_'];
            this['V_']=void 0x0,R&&R();
            var Z=this["symbolSpine"];
            Z["clearTracks"](),Z["setToSetupPose"](),Z["skeletonData"]=void 0x0,this['Qy']=void 0x0;
          }
          ,__decorate([Q(sp["Skeleton"])],I["prototype"],"symbolSpine",void 0x0),__decorate([w],I);
        }
        else{
          this["setDefaultFirstSliderNum"](this['wm']);
        }
      }
      (cc["Component"]);
      V["default"]=S,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["SymbolSpineController"]=module.exports;
}).call(this);
