// Restored from the original Cocos module factory: PageControl
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var ep=lf;
  if(!cc["_RF"]["push"](l,"db0df9/6UZNW6sskb9QIFSg","PageControl")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./PageControlButton"),M=cc["_decorator"],w=M["ccclass"],Q=M["property"],S=function(f){
      var ey=ep;
      function I(){
        var eN=m;
        var R=null!==f&&f["apply"](this,arguments)||this;
        return R["buttonPrefab"]=void 0x0,R["delegate"]=void 0x0,R['Fd']=0x0,R['Vd']=0x0,R['zd']=[],R;
      }
      return __extends(I,f),I["prototype"]["init"]=function(R,Z,H){
        var ed=ey;
        if("sHzPT"!=="sHzPT"){
          var p=this,N=this['Ip'];
          var y={
          }
          ;
          y["opacity"]=0x0;
          this['Ip']=void 0x0,N&&N(),cc["Tween"]["stopAllByTarget"](this["settingToast"]),cc["tween"](this["settingToast"])['to'](0.3,y)["call"](function(){
            p['Ip']=void 0x0;
          }
          )["start"]();
        }
        else{
          if(!(R>=Z||R<0x0)){
            if("ZMEOU"!=="WlFMA"){
              this["node"]["removeAllChildren"](),this['Vd']=Z,this["delegate"]=H;
              for(var G=[],O=0x0;
              O<Z;
              O++){
                var C=cc["instantiate"](this["buttonPrefab"]);
                C["parent"]=this["node"];
                var Y=C["getComponent"](A["default"]);
                Y["index"]=O,Y["delegate"]=this,Y["init"](),G["push"](Y);
              }
              G[R]["setSelect"](),this['Fd']=R,this['zd']=G;
            }
            else{
              X>=0x2&&A["unschedule"](O),M=void 0x0;
            }
          }
        }
      }
      ,I["prototype"]["layoutContainer"]=function(R){
        var et=ey;
        this["getComponent"](cc["Layout"])["spacingX"]=R;
      }
      ,I["prototype"]["changeCurrentPage"]=function(R){
        var ex=ey;
        var Z=this['Vd'];
        if(!(R<0x0||R>=Z)){
          var H=this['zd'];
          H[this['Fd']]["setUnselect"](),H[R]["setSelect"](),this['Fd']=R;
        }
      }
      ,I["prototype"]["getCurrentPage"]=function(){
        return this['Fd'];
      }
      ,I["prototype"]["didSelectDotAtIndex"]=function(R){
        var eq=ey;
        this['zd'][this['Fd']]["setUnselect"](),this['Fd']=R,this["delegate"]&&this["delegate"]["changePage"]&&this["delegate"]["changePage"](R);
      }
      ,I["prototype"]["canChangePage"]=function(){
        var eW=ey;
        if("CMCUv"==="fTShA"){
          'use strict';
          if(!cc["_RF"]["push"](S,"213874uZn5HSqZznN5luzQQ","SlotGenerator")){
            var Z={
            }
            ;
            Z["value"]=!0x0;
            p["defineProperty"](N,"__esModule",Z),y["generateSlot"]=void 0x0;
            var H={
            }
            ;
            H['up']=0x0;
            H["down"]=0x0;
            H["left"]=0x0;
            H["right"]=0x0;
            var G=d("SlotView"),O=x("SlotScrollerController"),C=H,Y={
              'containerNode':void 0x0,'numberOfColumn':void 0x0,'slotView':G["default"],'slotScrollerController':O["default"]}
            ;
            q["generateSlot"]=function(v3){
              var eh=eW;
              var v4,v5=(v3=G(Y({
              }
              ,Y),v3))["containerNode"],v6=v3["slotSize"]?v3["slotSize"]:v5["getContentSize"](),v7=v6["width"],v8=v6["height"],v9=new cc["Node"]("slot_scroller");
              if(v3["dontGenerateMask"])v9["parent"]=v5,v9["width"]=v7,v9["height"]=v8;
              else{
                var vv=U(z({
                }
                ,C),v3["maskMargin"]),vK=new cc["Node"]("slot_mask");
                vK["parent"]=v5,vK["width"]=v7+vv["left"]+vv["right"],vK["height"]=v8+vv['up']+vv["down"],vK['x']=(vv["right"]-vv["left"])/0x2,vK['y']=(vv['up']-vv["down"])/0x2,(v4=vK["addComponent"](cc["Mask"]))["type"]=cc["Mask"]["Type"]["RECT"],v4["inverted"]=!0x1,v9["parent"]=vK,v9["width"]=v7,v9["height"]=v8,v9['x']=-vK['x'],v9['y']=-vK['y'];
              }
              for(var vD=v3["numberOfColumn"],vm=v7/vD,vl=(vm-v7)/0x2,vV=[],vX=0x0;
              vX<vD;
              vX++)vV[vX]=new v3["slotView"](v9,vl+vm*vX);
              return{
                'mask':v4,'slotScrollerController':v9["addComponent"](v3["slotScrollerController"]),'slotViews':vV}
              ;
            }
            ,cc["_RF"]["pop"]();
          }
        }
        else{
          var R=this["delegate"];
          return!(R&&R["enableChangePage"]&&!R["enableChangePage"]());
        }
      }
      ,__decorate([Q(cc["Prefab"])],I["prototype"],"buttonPrefab",void 0x0),__decorate([w],I);
    }
    (cc["Component"]);
    V["default"]=S,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["PageControl"]=module.exports;
}).call(this);
