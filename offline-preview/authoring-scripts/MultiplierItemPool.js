// Restored from the original Cocos module factory: MultiplierItemPool
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var h7=lf;
  if(!cc["_RF"]["push"](l,"7b4461xUi1MdKFBfD99/7tN","MultiplierItemPool")){
    if("oIcKw"!=="oIcKw"){
      if(!this["isStateEnd"]){
        this['I']=l["End"];
        var o=this['A'];
        this['A']=void 0x0,o&&o();
      }
    }
    else{
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=(function(){
        var h8=h7;
        if("PKHYz"==="nlyXy"){
          this["node"]["opacity"]=0x0;
        }
        else{
          function o(){
            var h9=h8;
            if("iPWgY"!=="iPWgY"){
              var M=this["dequeueNumberContainer"](R),w=Z/0x2,Q=(0x64/H["abs"](this["curveness"])+w)/this["numberContainer"]["scale"],S=void 0x0,f=void 0x0;
              this["curveness"]>0x0?(S=G["sqrt"](O["pow"](Q,0x2)-C["pow"](M['x'],0x2)),f=0xb4*Y["atan2"](p["abs"](S),M['x'])/N['PI'],M["angle"]=-(0x5a-f)):this["curveness"]<0x0?(S=y["sqrt"](d["pow"](Q,0x2)+x["pow"](M['x'],0x2)),f=0xb4*q["atan2"](W["abs"](S),M['x'])/Q['PI'],M["angle"]=0x5a-f):M["angle"]=0x0,M['y']=S-Q;
            }
            else{
              this["multiplierItemConstructor"]=void 0x0,this["multiplierItemPool"]=void 0x0;
            }
          }
          return o["prototype"]["init"]=function(M){
            var hv=h8;
            this["multiplierItemConstructor"]=M,this["multiplierItemPool"]=new cc["NodePool"](M);
          }
          ,o["prototype"]["getMultiplierItem"]=function(M){
            var hK=h8;
            var w,Q=this["multiplierItemPool"];
            return(w=Q["size"]()?Q["get"]()["getComponent"](this["multiplierItemConstructor"]):this["createNewMultiplierItem"]())["setup"](M),w;
          }
          ,o["prototype"]["releaseSlotItem"]=function(M){
            var hD=h8;
            if("OitrB"!=="AqDEt"){
              this["multiplierItemPool"]["put"](M["node"]);
            }
            else{
              var w=V["get"]("bvframework")["Notify"];
              for(var Q in w)X["exports"][Q]=w[Q];
              A["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
            }
          }
          ,o["prototype"]["updateMultiplierIndex"]=function(M,w){
            var hm=h8;
            if("TJCRz"!=="TJCRz"){
              for(var Q=[],S=0x0;
              S<o["NUMBER_OF_TRAIN_COLUMN"]*M["NUMBER_OF_TRAIN_ROW"];
              S++)Q["push"](S);
              var f=[];
              if(S&&0x0!==w["length"]){
                var H=__spread(f);
                f=Q["filter"](function(O){
                  var hl=hm;
                  var C=H["indexOf"](O);
                  return!(C>=0x0&&(H["splice"](C,0x1),0x1));
                }
                );
              }
              return S["horizontalMultiplierHandler"]["getSlotItemByIndices"](f);
            }
            else{
              M["setup"](w);
            }
          }
          ,o["prototype"]["createNewMultiplierItem"]=function(){
            var hV=h8;
            var M=new cc["Node"]("multiplier_item")["addComponent"](this["multiplierItemConstructor"]);
            return M["init"](),M;
          }
          ,o;
        }
      }
      ());
      V["default"]=A,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["MultiplierItemPool"]=module.exports;
}).call(this);
