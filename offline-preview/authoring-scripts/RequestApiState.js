// Restored from the original Cocos module factory: RequestApiState
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var zs=lf;
  if(!cc["_RF"]["push"](l,"c7edad6KmVKX7bJ07ILRJKN","RequestApiState")){
    if("EaNgj"!=="RNVgP"){
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=require("./SlotAnalyticsEnum"),M=require("./SlotAnalyticsHelper"),w=require("./SlotStateMachine"),Q=require("./AutoSpinHandler"),S=require("./UIState"),f=require("./SettingMenuHelper"),I=require("./SpinConfigHandler"),R=function(Z){
        var zw=zs;
        if("cbCbG"==="yQEKi"){
          V['q'](X["AUDIO_ADAPTER_EVENT"]["SEEK"],+A);
        }
        else{
          function H(G,O,C){
            var zQ=zw;
            var Y=Z["call"](this,G,O,C)||this;
            return Y["name"]="Request Api State",Y;
          }
          return __extends(H,Z),H["prototype"]["setSlotController"]=function(G){
            var zS=zw;
            this["slotController"]=G;
          }
          ,H["prototype"]["setSpinButtonController"]=function(G){
            var zf=zw;
            this["spinButtonController"]=G;
          }
          ,H["prototype"]["run"]=function(){
            var zn=zw;
            if("fhSfX"==="aiSOK"){
              if(void 0x0===d&&(x=0.5),void 0x0===q&&(W=0x0),f["state"]===F["FREE_SPIN_LOOP"]&&b["bonus"]){
                v1&&v2(),v3&&v4();
                var G=v5["adapter"];
                if(G&&v6['id'])if(v7>0x0){
                  var O=G["getInstantVolume"](vM['id']);
                  O>0x0?(0x0===vs&&G["once"]("fade",function(){
                    var zI=zn;
                    G["stop"](G['id']);
                  }
                  ,vQ['id']),G["fade"](O,vS,O/0x1*vf)):G["stop"]();
                }
                else G["stop"]();
                vl["state"]=void 0x0,vV["adapter"]=void 0x0,vX["bonus"]=!0x1,vA["key"]=void 0x0,vo['id']=void 0x0;
              }
            }
            else{
              Z["prototype"]["run"]["call"](this),this["spin"](),this["callApi"](this["exit"]["bind"](this));
            }
          }
          ,H["prototype"]["exit"]=function(){
            var zR=zw;
            this["slotController"]["setOnClickCallback"](void 0x0),this["disableSpinAction"](),Z["prototype"]["exit"]["call"](this);
          }
          ,H["prototype"]["destroy"]=function(){
            var zZ=zw;
            Z.prototype.destroy.call(this),this["spinButtonController"]=void 0x0,this["slotController"]=void 0x0;
          }
          ,H["prototype"]["onReady"]=function(){
          }
          ,H["prototype"]["onRun"]=function(){
          }
          ,H["prototype"]["onExit"]=function(G){
            var zH=zw;
            if("FjlET"==="FjlET"){
              G();
            }
            else{
              A["playMultiplierFlyingEffect"](w,M,V),w["fadeOffMultiplierEffect"]();
            }
          }
          ,H["prototype"]["onForceExit"]=function(G){
            G();
          }
          ,H["prototype"]["onDestroy"]=function(G){
            var zG=zw;
            if("Jkqlq"!=="Jkqlq"){
              if(this['vo'])if(this["isPreCalculateSize"]&&!C)this['Xo'](),this['oc'](Y,b,N);
              else{
                this["lastContentX"]=-0x1*this["content"]['x'];
                for(var O=this["layoutSetting"],C=O["spacingX"],Y=O["spacingY"],p=O["spacingTop"]+O["spacingBottom"],N=0x0,y=k,d=void 0x0,x=void 0x0,q=void 0x0,W=this['vo'],F=0x0;
                g<W;
                ){
                  if(x=(d=this['pi']["getItem"](this,v5,this['Si']))["width"],q=d["height"]+Y,!(v6>0x0))return this['$o'](),this['Oi'](d),void this["setMasterControl"](!0x1);
                  if(this["outerCellsMatrix"][y]||(this["outerCellsMatrix"][y]={
                  }
                  ,this["outerCellsMatrix"][y][N]={
                  }
                  ,this["outerCellsMatrix"][y]["itemCount"]=0x0,this["outerCellsMatrix"][y]["width"]=0x0,this["outerCellsMatrix"][y]["freeHeight"]=this["viewSize"]["height"]-p),this["outerCellsMatrix"][y]["freeHeight"]-q>=0x0)this["outerCellsMatrix"][y]["width"]=v7["max"](x,this["outerCellsMatrix"][y]["width"]),this['ic'](d,N,y,v8),this["outerCellsMatrix"][y]["freeHeight"]-=q,N+=0x1,this["outerCellsMatrix"][y]["itemCount"]=N,v9++,this['$o']();
                  else if(this["outerCellsMatrix"][y]["freeHeight"]+Y-q>=0x0)this["outerCellsMatrix"][y]["width"]=vv["max"](x,this["outerCellsMatrix"][y]["width"]),this['ic'](d,N,y,vK),this["outerCellsMatrix"][y]["freeHeight"]-=q,N+=0x1,this["outerCellsMatrix"][y]["itemCount"]=N,vD++,this['$o']();
                  else{
                    var b=(vA-=F)-(this["outerCellsMatrix"][y]["width"]+C);
                    b>0x0?vo=b:b+C>0x0?(vM=b+C,F=C):vs=b,this['$o'](),this['Oi'](d),y+=0x1,N=0x0;
                  }
                }
                this["setMasterControl"](!0x1);
              }
              else B&&j();
            }
            else{
              G();
            }
          }
          ,H["prototype"]["startSlotController"]=function(){
            var zO=zw;
            this["spinButtonController"]["spin"](),this["slotController"]["spin"](f["settingMenuHelper"]["turboSpinOn"]);
          }
          ,H["prototype"]["slotFastStopTriggered"]=function(){
          }
          ,H["prototype"]["callApi"]=function(G){
            G();
          }
          ,H["prototype"]["spin"]=function(){
            var zC=zw;
            var G=this["spinButtonController"];
            G["isAutoSpin"]()||I["featureConfig"]["fastStopFeature"]&&!f["settingMenuHelper"]["turboSpinOn"]?this["enableSpinAction"]():G["disableButton"](),this["startSlotController"]();
          }
          ,H["prototype"]["triggerFastStop"]=function(G){
            var zY=zw;
            if("Tbocb"==="Tbocb"){
              var O=this["slotController"],C=this["spinButtonController"];
              O["getStopStyle"]()!==w["StopStyle"]["FAST"]&&(O["markFastStop"](),O["setOnClickCallback"](void 0x0),C["disableButton"](),this["disableSpinAction"](),M["sendFastStopGA"](G,C["isAutoSpin"]()),this["slotFastStopTriggered"]());
            }
            else{
              var Y={
              }
              ;
              Y["error"]=V;
              l=Y;
            }
          }
          ,H["prototype"]["onClickSpinButton"]=function(G){
            var zp=zw;
            var O=this["spinButtonController"],C=this["slotController"]["getStopStyle"]()===w["StopStyle"]["FAST"];
            O["isAutoSpin"]()?(I["featureConfig"]["fastStopFeature"]&&!C||O["disableButton"](),Q["exitAutoSpin"](O)):!I["featureConfig"]["fastStopFeature"]&&C||this["triggerFastStop"](G);
          }
          ,H["prototype"]["enableSpinAction"]=function(){
            var zN=zw;
            if("tXSZE"!=="YbwCb"){
              I["featureConfig"]["fastStopFeature"]&&this["slotController"]["setOnClickCallback"](this["triggerFastStop"]["bind"](this)),this["spinButtonController"]["setOnClickCallback"](this["onClickSpinButton"]["bind"](this,A["SpinTrigger"]["CLICK"]));
            }
            else{
              if(this['k']=l,0x0===this['L'])return;
              for(var G in this['N']){
                var O;
                (O=this['N'][G])["rate"]=X;
              }
            }
          }
          ,H["prototype"]["disableSpinAction"]=function(){
            var zy=zw;
            this["spinButtonController"]["clearOnClickCallback"]();
          }
          ,H;
        }
      }
      (S["default"]);
      V["default"]=R,cc["_RF"]["pop"]();
    }
    else{
      return this['kc']["getSlotItemByReel"](K);
    }
  }

window.__FD_MODULES["RequestApiState"]=module.exports;
}).call(this);
