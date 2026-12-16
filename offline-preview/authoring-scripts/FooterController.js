// Restored from the original Cocos module factory: FooterController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var fL=lf;
  if(!cc["_RF"]["push"](l,"18d6divFBJESItoKxx3+i6y","FooterController")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=cc["_decorator"],M=A["ccclass"],w=A["property"],Q=function(S){
      var n0=fL;
      if("sIgLS"==="sIgLS"){
        function f(){
          var n1=n0;
          var I=null!==S&&S["apply"](this,arguments)||this;
          return I["mainUI"]=void 0x0,I["bonusUI"]=void 0x0,I["footerSpriteNode"]=void 0x0,I;
        }
        return __extends(f,S),f["prototype"]["init"]=function(){
          var n2=n0;
          this["cleanup"]();
        }
        ,f["prototype"]["destroy"]=function(){
          var n3=n0;
          return this["node"]["destroy"](),S.prototype.destroy.call(this);
        }
        ,f["prototype"]["setBackgroundUI"]=function(I){
          var n4=n0;
          this["mainUI"]["active"]=!I,this["bonusUI"]["active"]=I;
        }
        ,f["prototype"]["playFadeInFooter"]=function(I,R){
          var n5=n0;
          var Z={
          }
          ;
          Z["opacity"]=0xff;
          void 0x0===I&&(I=0.3),cc["tween"](this["footerSpriteNode"])['to'](I,Z)["call"](function(){
            R&&R();
          }
          )["start"]();
        }
        ,f["prototype"]["playFadeOutFooter"]=function(I,R){
          var n6=n0;
          var Z={
          }
          ;
          Z["opacity"]=0x0;
          void 0x0===I&&(I=0.3),cc["tween"](this["footerSpriteNode"])['to'](I,Z)["call"](function(){
            var n7=n6;
            if("Mqcax"!=="CrcZp"){
              R&&R();
            }
            else{
              var H=cc["bezierTo"](A,H);
              return M?H["easing"](V(w)):H;
            }
          }
          )["start"]();
        }
        ,f["prototype"]["cleanup"]=function(){
          var n8=n0;
          this["footerSpriteNode"]["opacity"]=0x0,this["footerSpriteNode"]["stopAllActions"]();
        }
        ,__decorate([w(cc["Node"])],f["prototype"],"mainUI",void 0x0),__decorate([w(cc["Node"])],f["prototype"],"bonusUI",void 0x0),__decorate([w(cc["Node"])],f["prototype"],"footerSpriteNode",void 0x0),__decorate([M],f);
      }
      else{
        this["node"]["active"]=!0x0;
      }
    }
    (cc["Component"]);
    V["default"]=Q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["FooterController"]=module.exports;
}).call(this);
