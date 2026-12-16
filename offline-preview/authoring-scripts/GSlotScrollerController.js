// Restored from the original Cocos module factory: GSlotScrollerController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var H3=lf;
  if(!cc["_RF"]["push"](l,"def46k1n0JC6aCfO9xFEdL1","GSlotScrollerController")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=function(o){
      var H4=H3;
      if("cHBsY"==="AUSqc"){
        this["outerCellsMatrix"][I]["width"]=R["max"](Z,this["outerCellsMatrix"][H]["width"]);
        var M=this['pi']["getItem"](this,G,this['Si']);
        this['ic'](M,O,C,Y),this["outerCellsMatrix"][p]["freeHeight"]-=N,y+=0x1,this["outerCellsMatrix"][d]["itemCount"]=x,q++;
      }
      else{
        function M(){
          var H5=H4;
          if("dmLfw"==="dmLfw"){
            return null!==o&&o["apply"](this,arguments)||this;
          }
          else{
            var w=this['pi']["getCellSize"](X);
            A=w["width"],o=w["height"]+M;
          }
        }
        return __extends(M,o),M["prototype"]["setSlotState"]=function(w,Q){
          var H6=H4;
          if(this["enabledInHierarchy"]){
            this["pendingSlotState"]=void 0x0;
            var S=this["slotState"];
            S!==w&&this["onStateChange"](w,S,Q);
          }
          else this["pendingSlotState"]=w;
        }
        ,M["prototype"]["onStateChange"]=function(w,Q,S){
          var H7=H4;
          var f=this["slotViews"],I=this["callbacks"];
          I["willChangeSlotState"]&&I["willChangeSlotState"](w,Q);
          var R=this["abortRunScroller"];
          if(R&&(this["abortRunScroller"]=void 0x0,R()),void 0x0===S)for(var Z=0x0,H=f["length"];
          Z<H;
          Z++)this['$e'](w,Q,Z);
          else this['$e'](w,Q,S);
          this["slotState"]=w,I["didChangeSlotState"]&&I["didChangeSlotState"](w,Q),this["abortRunScroller"]=I["runScroller"](w,this["bindedRunScrollerAtIndex"]);
        }
        ,M["prototype"]['$e']=function(w,Q,S){
          var H8=H4;
          if("YoCvI"!=="YoCvI"){
            var G=this['_a'];
            return!(G["length"]>0x0)||G[G["length"]-0x1]["listViewIndex"]===this['Sa']-0x1;
          }
          else{
            var f=this["callbacks"],I=this["scrollers"],R=this["slotViews"],Z=I[S],H=f["getScroller"](S,R[S],w,Q,Z);
            I[S]=H,Z&&(Z["isEnded"]||Z["end"](),f["releaseScroller"]&&f["releaseScroller"](0x0,Z)),H&&(H["reset"](),this["isEnded"]=!0x1);
          }
        }
        ,M;
      }
    }
    (require("./SlotScrollerController")["default"]);
    V["default"]=A,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GSlotScrollerController"]=module.exports;
}).call(this);
