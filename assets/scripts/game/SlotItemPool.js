// Restored from the original Cocos module factory: SlotItemPool
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v0Z=lf;
  if(!cc["_RF"]["push"](l,"4cb49tzG5ZEy6QJghScmBDK","SlotItemPool")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=(function(){
      var v0H=v0Z;
      if("ribbH"!=="bEjYB"){
        function o(){
          var v0G=v0H;
          this["slotItemConstructor"]=void 0x0,this["slotItemPool"]=void 0x0,this["normalSpriteFrames"]=void 0x0,this["blurSpriteFrames"]=void 0x0,this["normalScale"]=void 0x0,this["blurScale"]=void 0x0,this["getSymbolZOrder"]=void 0x0;
        }
        return o["prototype"]["init"]=function(M){
          var v0O=v0H;
          if("ahbrt"!=="ahbrt"){
            K["rightSpecialInfoTickAnimation"]["play"]();
          }
          else{
            this["slotItemConstructor"]=M["slotItem"];
            var w=M["normalSpriteFrame"];
            this["normalSpriteFrames"]=w[0x0]instanceof Array?w[0x0]:w;
            var Q=M["blurSpriteFrame"];
            this["blurSpriteFrames"]=Q?Q[0x0]instanceof Array?Q[0x0]:Q:this["normalSpriteFrames"],this["normalScale"]=void 0x0===M["normalScale"]?0x1:M["normalScale"],this["blurScale"]=void 0x0===M["blurScale"]?0x1:M["blurScale"],this["getSymbolZOrder"]=M["getSymbolZOrder"],this["slotItemPool"]=new cc["NodePool"](M["slotItem"]);
          }
        }
        ,o["prototype"]["getSlotItem"]=function(M,w){
          var v0C=v0H;
          if(void 0x0===w&&(w=!0x1),M<0x0){
            if("RPBQl"==="RPBQl"){
              var Q=new cc["Node"]()["addComponent"](this["slotItemConstructor"]);
              return Q["symbolIndex"]=M,Q;
            }
            else{
              var I=l['is'],R=V['bm'];
              this['yy']=I,this['Cy']=R;
            }
          }
          var S,f=this["slotItemPool"];
          return(S=f["size"]()?f["get"]()["getComponent"](this["slotItemConstructor"]):this["createNewSlotItem"]())["setup"](M,this["normalSpriteFrames"][M],this["blurSpriteFrames"][M],w),S;
        }
        ,o["prototype"]["releaseSlotItem"]=function(M){
          var v0Y=v0H;
          M["symbolIndex"]<0x0?M["node"]["destroy"]():this["slotItemPool"]["put"](M["node"]);
        }
        ,o["prototype"]["updateSlotItemSymbolIndex"]=function(M,w){
          var v0p=v0H;
          if("shSPt"!=="EHVEk"){
            M["setup"](w,this["normalSpriteFrames"][w],this["blurSpriteFrames"][w]);
          }
          else{
            for(this["contentChildsLayout"]=[];
            this["content"]["children"]["length"]<0x3;
            ){
              var Q=this["node"]["width"],S=this["node"]["height"],f=new cc["Node"](),n=f["addComponent"](cc["Layout"]);
              n["type"]=cc["Layout"]["Type"]["VERTICAL"],f["setContentSize"](Q,S),this["content"]["addChild"](f),this["contentChildsLayout"]["push"](n);
            }
          }
        }
        ,o["prototype"]["createNewSlotItem"]=function(){
          var v0N=v0H;
          if("kMfSo"!=="BxjWQ"){
            var M=new cc["Node"]("slot_item"),w=new cc["Node"]("sprite");
            w["parent"]=M;
            var Q=w["addComponent"](cc["Sprite"]);
            Q["sizeMode"]=cc["Sprite"]["SizeMode"]["RAW"],Q["trim"]=!0x1;
            var S=M["addComponent"](this["slotItemConstructor"]);
            var f={
            }
            ;
            f["sprite"]=Q;
            f["normalScale"]=this["normalScale"];
            f["blurScale"]=this["blurScale"];
            f["getSymbolZOrder"]=this["getSymbolZOrder"];
            return S["init"](f),S;
          }
          else{
            return l["setSlotAnchor"](V);
          }
        }
        ,o;
      }
      else{
        this["numberOfRow"]=void 0x0,this["functionalSlotItems"]=void 0x0;
      }
    }
    ());
    V["default"]=A,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SlotItemPool"]=module.exports;
}).call(this);
