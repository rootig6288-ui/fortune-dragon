// Restored from the original Cocos module factory: TimedWinRollBaseController
(function(){
var l=require;
var V=module;
var X=exports;

  'use strict';
  var v6F=lf;
  if(!cc["_RF"]["push"](V,"12aa3hO3pdL6oUvYmprts/7","TimedWinRollBaseController")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A);
    var M={
    }
    ;
    M["big"]=0x0;
    M["mega"]=0x1;
    M["superMega"]=0x2;
    M["overflow"]=0x3;
    var w=require("./NumberDisplayInterface"),Q=M,S=cc["_decorator"],f=S["ccclass"],I=S["property"],R=function(H){
      var v6J=v6F;
      function G(){
        var v6b=m;
        var O=null!==H&&H["apply"](this,arguments)||this;
        return O["displayController"]=void 0x0,O['AC']=0x0,O['wC']=0x0,O['jd']=-0x1,O['BC']=0x0,O['HC']=[],O['GC']=void 0x0,O['TC']=void 0x0,O['NC']=void 0x0,O['EC']=[],O['LC']=!0x1,O['PC']=-0x1,O['RC']=-0x1,O['DC']=[],O['UC']=[],O['kC']=[],O['jC']=[],O['xC']=[],O;
      }
      return __extends(G,H),G["prototype"]["update"]=function(){
      }
      ,G["prototype"]["setNumbersCallback"]=function(O){
        this['HC']=O;
      }
      ,G["prototype"]["setTimeCallback"]=function(O,C){
        this['EC']=O,this['TC']=C;
      }
      ,G["prototype"]["init"]=function(O){
        var v6c=v6J;
        this['kC']=[O["bigWinThreshold"],O["megaWinThreshold"],O["superMegaWinThreshold"]],this['jC']=[O["bigWinDuration"],O["megaWinDuration"],O["superMegaWinDuration"]],this['jd']=O["totalWin"],this['xC']=[];
        for(var C=0x0;
        C<0x3;
        C++)this['xC'][C]=this['jC'][C]["reduce"](function(Y,p){
          var v6e=v6c;
          if("SlWct"==="SlWct"){
            return Y+p;
          }
          else{
            var N=null!==l&&V["apply"](this,arguments)||this;
            return N["slotViews"]=void 0x0,N["isEnded"]=!0x0,N["slotState"]=void 0x0,N["pendingSlotState"]=void 0x0,N["scrollers"]=[],N["abortRunScroller"]=void 0x0,N["bindedRunScrollerAtIndex"]=void 0x0,N;
          }
        }
        );
        this['WC']();
      }
      ,G["prototype"]["getWinType"]=function(){
        var v6E=v6J;
        var O={
        }
        ;
        O["winStyle"]=this['PC'];
        O["winStep"]=this['RC'];
        return O;
      }
      ,G["prototype"]["play"]=function(O){
        var v6U=v6J;
        if("OcDEp"==="OcDEp"){
          this['FC']()&&(this['AC']=0x0,this['BC']=0x0,this['wC']=0x0,this['GC']=O,this["displayController"]["clear"](),this["update"]=this['VC'],this['LC']=!0x0);
        }
        else{
          var C=this['ns'];
          C&&C();
        }
      }
      ,G["prototype"]["skip"]=function(){
        var v6z=v6J;
        var O=this;
        this['LC']&&(this["stop"](!0x1),this["displayController"]["displayNumber"](this['jd'],!0x0,function(){
          var v6B=v6z;
          if("TrTMU"!=="TrTMU"){
            this["numberDisplayNode"]&&(this['Qs']=this["numberDisplayNode"]["getComponent"]("NumberDisplayController"));
          }
          else{
            O['GC']&&O['GC'](O['jd']);
          }
        }
        ));
      }
      ,G["prototype"]["stop"]=function(O){
        var v6j=v6J;
        void 0x0===O&&(O=!0x0),O&&(this["displayController"]["clear"](),this['GC']=void 0x0,this['TC']=void 0x0),this['AC']=0x0,this['LC']=!0x1,this["update"]=function(){
        }
        ;
      }
      ,G["prototype"]['FC']=function(){
        var v6k=v6J;
        return!this['HC']||this['HC']["length"],!(!this['jC']||!this['kC']||this['jd']<0x0);
      }
      ,G["prototype"]['WC']=function(){
        var v6g=v6J;
        var O=this['jd'],C=this['kC'],Y=this['xC'],p=Q,N=C[p["superMega"]]+(C[p["superMega"]]-C[p["mega"]])*Y[p["superMega"]]/Y[p["mega"]],y=[],d=[];
        O<C[p["mega"]]?(this['PC']=p["big"],d[p["big"]]=O,y[p["big"]]=this['zC'](O,0x0,C[p["mega"]],p["big"],0x0)):O<C[p["superMega"]]?(this['PC']=p["mega"],d[p["big"]]=C[p["mega"]],y[p["big"]]=Y[p["big"]],d[p["mega"]]=O,y[p["mega"]]=this['zC'](O,C[p["mega"]],C[p["superMega"]],p["mega"],C[p["mega"]]/Y[p["big"]])):O<N?(this['PC']=p["superMega"],d[p["big"]]=C[p["mega"]],y[p["big"]]=Y[p["big"]],d[p["mega"]]=C[p["superMega"]],y[p["mega"]]=Y[p["mega"]],d[p["superMega"]]=O,y[p["superMega"]]=this['zC'](O,C[p["superMega"]],N,p["superMega"],(C[p["superMega"]]-C[p["mega"]])/Y[p["mega"]])):(this['PC']=p["overflow"],this['RC']=0x0,d[p["big"]]=C[p["mega"]],d[p["mega"]]=C[p["superMega"]],d[p["superMega"]]=O,y=Y),this['DC']=y,this['UC']=d,this['NC']=Z(0x0,this['UC'][0x0]);
      }
      ,G["prototype"]['zC']=function(O,C,Y,p,N){
        var v6T=v6J;
        for(var y=this['xC'][p],d=this['jC'][p],x=(O-C)/(Y-C),q=0x0,W=0x0;
        W<d["length"];
        W++){
          var F=q+d[W];
          if(x<F/y)return N?(O-C)/F>=N?(this['RC']=W+0x1,F):(this['RC']=W,q):q&&x<(F+q)/0x2/y?(this['RC']=W,q):(this['RC']=W+0x1,F);
          q=F;
        }
        return q;
      }
      ,G["prototype"]['VC']=function(O){
        var v6u=v6J;
        if("dJmOJ"!=="dJmOJ"){
          var b=M["round"](Y/0xb7),J=0xb7*b,E=w['Am']+J;
          Q['x']=E,S["setLight"](-((F['mm']+Q['Am'])/0xb7+b));
        }
        else{
          var C,Y,p,N,y,d=(this['AC']+=O)-this['wC'],x=this['DC'][0x0];
          if(d<x)d+=O*(0.2*Math["random"]()-0.1),C=this['NC']["evaluate"](d/x);
          else{
            var q=void 0x0,W=void 0x0;
            do{
              q=this['DC']["shift"](),x=this['DC'][0x0],W=this['UC']["shift"](),this['wC']+=q,d-=q;
            }
            while(void 0x0!==x&&d>=x);
            if(void 0x0===x)this['NC']=void 0x0,this['LC']=!0x1,this["update"]=function(){
            }
            ,C=this['jd'];
            else{
              if(this['PC']===Q["overflow"]&&0x1===this['DC']["length"]){
                var F=this['NC']["getDistance"]()/q;
                this['NC']=(Y=W,p=this['UC'][0x0],y=p-Y-(N=F*x),{
                  'evaluate':function(b){
                    var v6r=v6u;
                    return Y+N*b+y*Math["pow"](0x2,0x14*(b-0x1));
                  }
                }
                );
              }
              else this['NC']=Z(W,this['UC'][0x0]);
              d+=O*(0.2*Math["random"]()-0.1),C=this['NC']["evaluate"](d/x);
            }
          }
          this['qC'](C),this['TC']&&this['KC'](this['AC']);
        }
      }
      ,G["prototype"]['qC']=function(O){
        var v6a=v6J;
        if("zXOsF"!=="zXOsF"){
          var q=this,W=this['Le']=Z["column"],F=this['Pe']=P["row"],b=q["slotItemSize"]["height"],J=L["slotItemSize"]["width"],E=this['xS']=v0["maxSpeed"],U=cc["size"](J,b),z=this['WS']=v1(v2({
          }
          ,v3["startScrollerConfig"]),{
            'maxSpeed':E}
          ),B=v4(v5({
          }
          ,v6["stopScrollerConfig"]),{
            'maxSpeed':E}
          );
          this['FS']=v7["turboSpeedFactor"],this['VS']=v8["turboStartScrollerConfig"],this['zS']=v9["scrollInterval"],this['qf']=vv["stopScrollInterval"],this['qS']=vK["interruptScrollStopScrollerConfig"],this["onInterruptCallback"]=vD["onInterruptCallbackWrapper"],this["onReelReachBottomCallback"]=vm["onReelReachBottomCallbackWrapper"];
          var j=vl["containerNode"];
          j["height"]=b*F,j["width"]=J*W;
          var k={
          }
          ;
          k["containerNode"]=j;
          k["numberOfColumn"]=W;
          k["maskMargin"]=vX["maskMargin"];
          k["dontGenerateMask"]=vA["dontGenerateMask"];
          k["slotView"]=vo["default"];
          var g=this['US']=vV["generateSlot"](k);
          this['US']["mask"]["node"]["height"]+=vM["EXTENDED_HEIGHT_MASK"];
          var T=this['kc']=new vs["default"](),u=new vw["default"]();
          this['KS']=vQ["reelData"],T["init"]({
            'slotItem':vS["default"],'slotItemPool':u,'numberOfColumn':W,'numberOfRow':F,'topBufferRow':vf["topExtraBufferRow"],'bottomBufferRow':vn["bottomExtraBufferRow"],'sortBottomItemToFront':!0x0,'getSymbolZOrder':this['JS']["bind"](this),'stopScroller':vI["stopScroller"],'startScrollerConfig':z,'stopScrollerConfig':B,'reelData':vR["reelData"],'symbolSize':U,'normalSymbolScale':vZ["symbolNormalScale"],'blurSymbolScale':vH["symbolBlurScale"],'slotViews':g["slotViews"],'slotScrollerController':g["slotScrollerController"],'normalSymbolSpriteFrame':vG["normalSymbolSpriteFrame"],'blurSymbolSpriteFrame':vO["blurSymbolSpriteFrame"],'getRandomSymbol':vC["getRandomSymbol"],'calculateStopIndexOffset':vY["calculateStopIndexOffset"],'calculateStopDistanceIndexOffset':vp["calculateStopDistanceIndexOffset"],'runScroller':this['Qc']["bind"](this),'blurSpeedFactor':vN["blurSpeedFactor"],'unblurSpeedFactor':vy["unblurSpeedFactor"],'slotDataHandler':new vd["default"](),'spinType':vt["spinType"]}
          ),T["setOnReelReachBottomCallback"](this['BS']["bind"](this)),T["setOnReelStopCallback"](function(vu){
            var v6P=v6a;
            var vr=q["onReelStopCallbackWrapper"];
            vr&&vr(vu),q['zf'](vu),q["isReelStopped"][vu]=!0x0;
          }
          ),T["setOnSlotStopCallback"](function(){
            var v6i=v6a;
            var vT=q["onSpinStopCallbackWrapper"];
            vT&&vT(),q['rd']();
          }
          ),this['QS']();
        }
        else{
          var C=this['HC'],Y=this['jd'],p=O,N=!0x1,y=[],d=this['GC'];
          if(void 0x0!==C)for(;
          C["length"]&&C[0x0]<=O;
          ){
            var x=C["shift"]();
            y["push"](x);
          }
          Y<=O&&(this["stop"](!0x1),p=Y,N=!0x0,y["push"](Y),this['GC']=void 0x0),this["displayController"]["displayNumber"](p,N,function(){
            var v6L=v6a;
            if("gvXxr"!=="gvXxr"){
              this["closingFromRight"]=M;
            }
            else{
              y["forEach"](function(q){
                d&&d(q);
              }
              );
            }
          }
          );
        }
      }
      ,G["prototype"]['KC']=function(O){
        var v70=v6J;
        var C=this['EC'];
        if(void 0x0!==C&&C["length"]&&C[0x0]<=O){
          if("WaOKh"==="SyMZB"){
            return this['Lp'];
          }
          else{
            var Y=C["shift"]();
            this['TC'](Y);
          }
        }
      }
      ,__decorate([I({
        'type':w["default"],'override':!0x0}
      )],G["prototype"],"displayController",void 0x0),__decorate([f],G);
    }
    (cc["Component"]);
    X["default"]=R,cc["_RF"]["pop"]();
  }
  function Z(H,G){
    var v71=v6F;
    var O=G-H;
    var C={
    }
    ;
    C["evaluate"]=function(Y){
      return H+O*Y;
    }
    ;
    C["getDistance"]=function(){
      return O;
    }
    ;
    return C;
  }

window.__FD_MODULES["TimedWinRollBaseController"]=module.exports;
}).call(this);
