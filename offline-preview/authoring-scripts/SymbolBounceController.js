// Restored from the original Cocos module factory: SymbolBounceController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v4h=lf;
  if(!cc["_RF"]["push"](l,"d5c91PZo3RCUJdbsUqRjQ5o","SymbolBounceController")){
    if("QIPcI"!=="XjIMu"){
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=require("./SlotProperties"),M=cc["_decorator"],w=M["ccclass"],Q=M["property"],S=function(f){
        var v4b=v4h;
        function I(){
          var v4F=m;
          var R=null!==f&&f["apply"](this,arguments)||this;
          return R["paySelectItemPrefab"]=void 0x0,R["paySelectItemHolderNode"]=void 0x0,R['$d']=new cc["NodePool"]("PaySelectItem"),R['tv']=[],R['ev']=void 0x0,R;
        }
        return __extends(I,f),I["prototype"]["init"]=function(R){
          var v4J=v4b;
          this['ev']=R,this['lv'](A["SLOT_SIZE"]["column"]*A["SLOT_SIZE"]["row"]);
        }
        ,I["prototype"]["destroy"]=function(){
          var v4c=v4b;
          if("yopzF"==="yopzF"){
            return this['ev']=void 0x0,this['tv']=void 0x0,this['$d']["clear"](),f.prototype.destroy.call(this);
          }
          else{
            return K["environment"]["hasNotch"]();
          }
        }
        ,I["prototype"]["playBounce"]=function(R,Z){
          var v4e=v4b;
          var H=this,G=0x4*R,O=[0x0+G,0x1+G,0x2+G,0x3+G],C=this['ev']["getSlotItem"](O),Y=0x0;
          C["forEach"](function(p,N){
            var v4E=v4e;
            var y,x,q=p["symbolIndex"],W=O[N],F=p["worldPosition"],b=p["node"]["zIndex"],J=H["paySelectItemHolderNode"]["convertToNodeSpaceAR"](F);
            J['x']-=0x1,q!==A["SLOT_INDEX"]["SCATTER"]?(x=(y=H['_v']())["getComponent"]("PaySelectItem"),y["setPosition"](J),y["zIndex"]=b,H["paySelectItemHolderNode"]["addChild"](y),y["active"]=!0x1,x["setup"](p,q,!0x0),x["positionIndex"]=W,H['tv']["push"](x)):Y===C["length"]-0x1?Z&&Z():Y++;
          }
          );
        }
        ,I["prototype"]["clear"]=function(){
          var v4U=v4b;
          var R=this;
          this['tv']["forEach"](function(Z){
            var v4z=v4U;
            Z["clear"](),R['bv'](Z["node"]);
          }
          );
        }
        ,I["prototype"]['lv']=function(R){
          var v4B=v4b;
          for(var Z=0x0;
          Z<R;
          Z++)this['$d']["put"](cc["instantiate"](this["paySelectItemPrefab"]));
        }
        ,I["prototype"]['_v']=function(){
          var v4j=v4b;
          if("VmbbX"==="VmbbX"){
            return this['$d']["size"]()>0x0?this['$d']["get"]():cc["instantiate"](this["paySelectItemPrefab"]);
          }
          else{
            X["loadAudio"](A["generalGameAudio"],function(R){
              R&&R(R),w(void 0x0);
            }
            );
          }
        }
        ,I["prototype"]['bv']=function(R){
          var v4k=v4b;
          this['$d']["put"](R);
        }
        ,__decorate([Q(cc["Prefab"])],I["prototype"],"paySelectItemPrefab",void 0x0),__decorate([Q(cc["Node"])],I["prototype"],"paySelectItemHolderNode",void 0x0),__decorate([w],I);
      }
      (cc["Component"]);
      V["default"]=S,cc["_RF"]["pop"]();
    }
    else{
      return l-V;
    }
  }

window.__FD_MODULES["SymbolBounceController"]=module.exports;
}).call(this);
