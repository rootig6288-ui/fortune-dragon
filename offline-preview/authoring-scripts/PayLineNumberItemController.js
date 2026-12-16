// Restored from the original Cocos module factory: PayLineNumberItemController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var E0=lf;
  if(!cc["_RF"]["push"](l,"00a2bJ5bOlBYanzJ6AcEI2E","PayLineNumberItemController")){
    if("SUAwu"!=="SUAwu"){
      l&&V();
    }
    else{
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=cc["_decorator"],M=A["ccclass"],w=A["property"],Q=function(S){
        var E2=E0;
        function f(){
          var E1=m;
          var I=null!==S&&S["apply"](this,arguments)||this;
          return I["activeNumberDisplayNode"]=void 0x0,I["inactiveNumberDisplayNode"]=void 0x0,I["inactiveFSNumberDisplayNode"]=void 0x0,I['Jd']=void 0x0,I['Qd']=void 0x0,I['Zd']=void 0x0,I;
        }
        return __extends(f,S),f["prototype"]["init"]=function(I,R){
          var E3=E2;
          if("MUvta"==="kfqKg"){
            l&&V();
          }
          else{
            void 0x0===R&&(R=!0x1),this['Qd']=this["activeNumberDisplayNode"]["getComponent"]("NumberDisplayController"),this['Jd']=this["inactiveNumberDisplayNode"]["getComponent"]("NumberDisplayController"),this['Zd']=this["inactiveFSNumberDisplayNode"]["getComponent"]("NumberDisplayController"),this["activeNumberDisplayNode"]["active"]=!0x1,this["inactiveNumberDisplayNode"]["active"]=!R,this["inactiveFSNumberDisplayNode"]["active"]=!!R,this['Qd']["displayNumber"](I),this['Jd']["displayNumber"](I),this['Zd']["displayNumber"](I);
          }
        }
        ,f["prototype"]["show"]=function(){
          var E4=E2;
          this["activeNumberDisplayNode"]["active"]=!0x0,this["inactiveNumberDisplayNode"]["active"]=!0x1,this["inactiveFSNumberDisplayNode"]["active"]=!0x1;
        }
        ,f["prototype"]["hide"]=function(I){
          var E5=E2;
          if("kawHw"!=="uwMBr"){
            void 0x0===I&&(I=!0x1),this["activeNumberDisplayNode"]["active"]=!0x1,this["inactiveNumberDisplayNode"]["active"]=!I,this["inactiveFSNumberDisplayNode"]["active"]=!!I;
          }
          else{
            K.prototype.destroy.call(this),this["spinButtonController"]=void 0x0,this["slotController"]=void 0x0;
          }
        }
        ,__decorate([w(cc["Node"])],f["prototype"],"activeNumberDisplayNode",void 0x0),__decorate([w(cc["Node"])],f["prototype"],"inactiveNumberDisplayNode",void 0x0),__decorate([w(cc["Node"])],f["prototype"],"inactiveFSNumberDisplayNode",void 0x0),__decorate([M],f);
      }
      (cc["Component"]);
      V["default"]=Q,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["PayLineNumberItemController"]=module.exports;
}).call(this);
