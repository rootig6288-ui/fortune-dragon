// Restored from the original Cocos module factory: SlotTintController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v1J=lf;
  if(!cc["_RF"]["push"](l,"0573fgXirlGi5Zeu5I9u/Z5","SlotTintController")){
    if("SBgMe"==="UmexY"){
      return this['Re'][K]["getVisibleItems"]();
    }
    else{
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X),V["OFFSET_X"]=V["EXTENDED_HEIGHT"]=V["OFFSET_Y_POS"]=void 0x0;
      var A=require("./GConstants"),M=require("./SlotProperties"),w=cc["_decorator"],Q=w["ccclass"],S=w["property"];
      V["OFFSET_Y_POS"]=-0x5,V["EXTENDED_HEIGHT"]=0x1e,V["OFFSET_X"]=0x18;
      var f=function(I){
        var v1e=v1J;
        function R(){
          var v1c=m;
          var Z=null!==I&&I["apply"](this,arguments)||this;
          return Z["fullScreenTint"]=void 0x0,Z;
        }
        return __extends(R,I),R["prototype"]["init"]=function(){
          var v1E=v1e;
          this["cleanup"](),this["fullScreenTint"]['y']=V["OFFSET_Y_POS"],this["fullScreenTint"]["width"]=M["SLOT_ITEM_SIZE"]["width"]*M["SLOT_SIZE"]["column"]+V["OFFSET_X"],this["fullScreenTint"]["height"]=M["SLOT_ITEM_SIZE"]["height"]*M["SLOT_SIZE"]["row"]+V["EXTENDED_HEIGHT"];
        }
        ,R["prototype"]["cleanup"]=function(){
          var v1U=v1e;
          if("AHHcM"!=="AHHcM"){
            var Z=this['De']["indexOfScroller"](K["scroller"]),H=this['Re'][Z],G=this['ze'];
            H["resetPositionIndex"](),H["getFunctionalItems"]()["forEach"](function(C){
              var v1z=v1U;
              -0x1!==C["symbolIndex"]&&G["setSlotItem"](Z,C);
            }
            );
            var O=this['Nf'];
            O&&O(Z);
          }
          else{
            this["node"]["stopAllActions"](),this["fullScreenTint"]["stopAllActions"](),this["fullScreenTint"]["opacity"]=0x0;
          }
        }
        ,R["prototype"]["fadeIn"]=function(Z,H,G){
          var v1B=v1e;
          if("KyrKR"==="KyrKR"){
            void 0x0===Z&&(Z=0x0),void 0x0===H&&(H=0x0),this["fullScreenTint"]["stopAllActions"]();
            var O=void 0x0!==Z?Z:A["SLOT_TINT_TIMING"]["FADE_IN_DURATION"];
            var C={
            }
            ;
            C["opacity"]=M["SLOT_TINT_OPACITY"];
            cc["tween"](this["fullScreenTint"])['to'](O,C)["call"](function(){
              var v1j=v1B;
              if("JYrSk"!=="JYrSk"){
                this['Is']&&this['Ms']["stop"]();
              }
              else{
                G&&G();
              }
            }
            )["start"]();
          }
          else{
            var Y=p["get"]("automation")&&V["get"]("automation")["GameData"];
            var p={
            }
            ;
            p["displayState"]="SkipAnimationEnabled";
            Y&&Y["emit"]("BigWin",p);
          }
        }
        ,R["prototype"]["fadeOut"]=function(Z,H){
          var v1k=v1e;
          var G=this;
          void 0x0===Z&&(Z=0x0),this["fullScreenTint"]["stopAllActions"]();
          var O=void 0x0!==Z?Z:A["SLOT_TINT_TIMING"]["FADE_OUT_DURATION"];
          var C={
          }
          ;
          C["opacity"]=0x0;
          cc["tween"](this["fullScreenTint"])['to'](O,C)["call"](function(){
            var v1g=v1k;
            G["cleanup"](),H&&H();
          }
          )["start"]();
        }
        ,__decorate([S(cc["Node"])],R["prototype"],"fullScreenTint",void 0x0),__decorate([Q],R);
      }
      (cc["Component"]);
      V["default"]=f,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["SlotTintController"]=module.exports;
}).call(this);
