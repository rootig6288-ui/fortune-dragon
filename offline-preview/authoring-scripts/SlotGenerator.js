// Restored from the original Cocos module factory: SlotGenerator
(function(){
var l=require;
var V=module;
var X=exports;

  'use strict';
  var iU=lf;
  if(!cc["_RF"]["push"](V,"213874uZn5HSqZznN5luzQQ","SlotGenerator")){
    if("ARFHC"==="SZFHE"){
      return X(A,S,M);
    }
    else{
      var A={
      }
      ;
      A["value"]=!0x0;
      Object["defineProperty"](X,"__esModule",A),X["generateSlot"]=void 0x0;
      var M={
      }
      ;
      M['up']=0x0;
      M["down"]=0x0;
      M["left"]=0x0;
      M["right"]=0x0;
      var w=require("./SlotView"),Q=require("./SlotScrollerController"),S=M,f={
        'containerNode':void 0x0,'numberOfColumn':void 0x0,'slotView':w["default"],'slotScrollerController':Q["default"]}
      ;
      X["generateSlot"]=function(I){
        var iz=iU;
        var R,Z=(I=__assign(__assign({
        }
        ,f),I))["containerNode"],H=I["slotSize"]?I["slotSize"]:Z["getContentSize"](),G=H["width"],O=H["height"],C=new cc["Node"]("slot_scroller");
        if(I["dontGenerateMask"])C["parent"]=Z,C["width"]=G,C["height"]=O;
        else{
          if("mOUZf"!=="TZlpu"){
            var Y=__assign(__assign({
            }
            ,S),I["maskMargin"]),p=new cc["Node"]("slot_mask");
            p["parent"]=Z,p["width"]=G+Y["left"]+Y["right"],p["height"]=O+Y['up']+Y["down"],p['x']=(Y["right"]-Y["left"])/0x2,p['y']=(Y['up']-Y["down"])/0x2,(R=p["addComponent"](cc["Mask"]))["type"]=cc["Mask"]["Type"]["RECT"],R["inverted"]=!0x1,C["parent"]=p,C["width"]=G,C["height"]=O,C['x']=-p['x'],C['y']=-p['y'];
          }
          else{
            this["vertical"]?this["estimatedHeight"]=N['y']:this["estimatedWidth"]=V['x'];
          }
        }
        for(var N=I["numberOfColumn"],y=G/N,x=(y-G)/0x2,q=[],W=0x0;
        W<N;
        W++)q[W]=new I["slotView"](C,x+y*W);
        return{
          'mask':R,'slotScrollerController':C["addComponent"](I["slotScrollerController"]),'slotViews':q}
        ;
      }
      ,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["SlotGenerator"]=module.exports;
}).call(this);
