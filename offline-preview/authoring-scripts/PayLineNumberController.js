// Restored from the original Cocos module factory: PayLineNumberController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var ez=lf;
  if(!cc["_RF"]["push"](l,"20700xXoARPn5NSsmxVgYK6","PayLineNumberController")){
    if("jkcXS"!=="KPKak"){
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=require("./PayLineNumberItemController"),M=cc["_decorator"],w=M["ccclass"],Q=M["property"],S=[cc['v2'](-0x1f9,0x0),cc['v2'](0x1f9,0x0),cc['v2'](-0x1f9,0x118),cc['v2'](0x1f9,0x118),cc['v2'](-0x1f9,-0x118),cc['v2'](0x1f9,-0x118),cc['v2'](-0x1f9,0x172),cc['v2'](0x1f9,-0x172),cc['v2'](-0x1f9,-0x172),cc['v2'](0x1f9,0x172)],f=[0x1,0x1,0x2,0x2,0x3,0x3,0x4,0x4,0x5,0x5],I=function(R){
        var eB=ez;
        if("lODmb"!=="lODmb"){
          var Z=this["content"]["children"]["length"]-0x1;
          this['Oi'](this["content"]["children"][Z]["children"][0x0]);
          var H=this['pi']["getItem"](this,l,this['Si']);
          this["constChildList"][this["content"]["children"][Z]["slotID"]]=H,this["constChildList"][this["content"]["children"][Z]["slotID"]]["cellIndex"]=V,H["parent"]=this["content"]["children"][Z],this["speed"]=0xa,this["currIndex"]=0x2,this["reloadCells"]=!0x0,this['Mi'](this["currIndex"]);
        }
        else{
          function Z(){
            var ej=eB;
            if("jrIev"!=="jrIev"){
              return this['mS']["isFastSpin"];
            }
            else{
              var H=null!==R&&R["apply"](this,arguments)||this;
              return H["payLineItemPrefab"]=void 0x0,H['Kd']=[],H['Yd']=[],H;
            }
          }
          return __extends(Z,R),Z["prototype"]["init"]=function(H){
            var ek=eB;
            var G=this;
            f["forEach"](function(O,C){
              var eg=ek;
              var Y=cc["instantiate"](G["payLineItemPrefab"]),p=Y["getComponent"](A["default"]);
              G["node"]["addChild"](Y),Y["setPosition"](S[C]),p["init"](O,H);
              var N={
              }
              ;
              N["payLineNumberItem"]=p;
              N["lineNumber"]=O;
              var y=N;
              G['Yd']["push"](y);
            }
            );
          }
          ,Z["prototype"]["setIsFreeSpin"]=function(H){
            var eT=eB;
            if("CofCH"==="CofCH"){
              this['Yd']["forEach"](function(G){
                var eu=eT;
                G["payLineNumberItem"]["hide"](H);
              }
              );
            }
            else{
              f=this["content"]["children"][M]["row"];
              var G=this['Ao'](I)-this["outerCellsMatrix"][R]["height"]-this["layoutSetting"]["spacingTop"];
              if((Z=H["abs"](G-this["content"]['y']))>=G)return O;
              C=Y,p=N;
            }
          }
          ,Z["prototype"]["show"]=function(H,G){
            var er=eB;
            var O=this;
            H["forEach"](function(C){
              var ea=er;
              O['Kd']["push"](C);
            }
            ),this['Yd']["forEach"](function(C){
              var eP=er;
              O['Kd']["includes"](C["lineNumber"])?C["payLineNumberItem"]["show"]():C["payLineNumberItem"]["hide"](G);
            }
            );
          }
          ,Z["prototype"]["hide"]=function(H){
            var ei=eB;
            this['Kd']=[],this['Yd']["forEach"](function(G){
              var eL=ei;
              G["payLineNumberItem"]["hide"](H);
            }
            );
          }
          ,__decorate([Q(cc["Prefab"])],Z["prototype"],"payLineItemPrefab",void 0x0),__decorate([w],Z);
        }
      }
      (cc["Component"]);
      V["default"]=I,cc["_RF"]["pop"]();
    }
    else{
      this['Qa']=K;
    }
  }

window.__FD_MODULES["PayLineNumberController"]=module.exports;
}).call(this);
