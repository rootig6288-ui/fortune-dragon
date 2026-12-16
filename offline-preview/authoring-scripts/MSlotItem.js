// Restored from the original Cocos module factory: MSlotItem
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var q5=lf;
  if(!cc["_RF"]["push"](l,"7374cEovKdLHJ+Z4xjA2QDF","MSlotItem")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./Easing"),M=require("./SlotItem"),w=require("./SlotProperties"),Q=cc["_decorator"],S=Q["ccclass"],f=Q["property"],I=function(R){
      var q7=q5;
      function Z(){
        var q6=m;
        var H=null!==R&&R["apply"](this,arguments)||this;
        return H["multiplierContentNode"]=void 0x0,H["multiplierSprite"]=void 0x0,H["multiplierNumber"]=[],H["multiplier"]=void 0x0,H['Ze']=void 0x0,H;
      }
      return __extends(Z,R),Z["prototype"]["onLoad"]=function(){
        var q8=q7;
        if("vosbu"!=="XkYIJ"){
          this['Tu']&&(this['Nu']=!0x0);
        }
        else{
          return 0x1===K;
        }
      }
      ,Z["prototype"]["multiplierSetup"]=function(H,G){
        var q9=q7;
        if("qSljt"==="qSljt"){
          switch(G){
            case w["SLOT_INDEX"]["MULTIPLIER_TWO"]:this["multiplierSprite"]["spriteFrame"]=this["multiplierNumber"][0x0];
            break;
            case w["SLOT_INDEX"]["MULTIPLIER_FIVE"]:this["multiplierSprite"]["spriteFrame"]=this["multiplierNumber"][0x1];
            break;
            case w["SLOT_INDEX"]["MULTIPLIER_TEN"]:this["multiplierSprite"]["spriteFrame"]=this["multiplierNumber"][0x2];
          }
          this["multiplier"]=H,this["symbolIndex"]=G;
        }
        else{
          var O={
          }
          ;
          O["generalControllers"]=this["generalControllers"];
          O["uiHelper"]=this["freeSpinUiHelper"];
          var C=O;
          return new O["default"](this["dataSource"],C);
        }
      }
      ,Z["prototype"]["getMultiplier"]=function(){
        var qv=q7;
        return void 0x0===this["multiplier"]?0x0:this["multiplier"];
      }
      ,Z["prototype"]["displayMultiplierItem"]=function(){
        var qK=q7;
        this["multiplierContentNode"]["active"]=!0x0;
      }
      ,Z["prototype"]["getMultiplierContentNode"]=function(){
        var qD=q7;
        return this["multiplierContentNode"];
      }
      ,Z["prototype"]["setMultiplierLowOpacity"]=function(){
        var qm=q7;
        this["multiplierContentNode"]["opacity"]=0x82;
      }
      ,Z["prototype"]["moveAndScaleMultiplier"]=function(H){
        var ql=q7;
        var G={
        }
        ;
        G["scale"]=1.2;
        var O={
        }
        ;
        O["easing"]=A["TweenEasingTypes"]["backOut"];
        cc["tween"](this["multiplierContentNode"])["parallel"](cc["tween"]()['to'](0.2,{
          'y':this["multiplierContentNode"]['y']+0x1e}
        ),cc["tween"]()['to'](0.4,G,O))["call"](function(){
          H&&H();
        }
        )["start"]();
      }
      ,Z["prototype"]["scaleDownMultiplier"]=function(H,G){
        var qV=q7;
        var O={
        }
        ;
        O["scale"]=0x1;
        var C={
        }
        ;
        C["easing"]=A["TweenEasingTypes"]["backOut"];
        void 0x0===H&&(H=0x0),cc["tween"](this["multiplierContentNode"])["delay"](H)["parallel"](cc["tween"]()['to'](0.2,{
          'y':this["multiplierContentNode"]['y']-0x1e}
        ),cc["tween"]()['to'](0.4,O,C))["call"](function(){
          G&&G();
        }
        )["start"]();
      }
      ,Z["prototype"]["setHorizontal"]=function(H){
        var qX=q7;
        if("lHUKj"!=="lHUKj"){
          if(!this["freeCells"]["length"]){
            this["snapPause"]=!0x0,this["setSnapDone"](!0x0);
            for(var G=0x0;
            G<this["content"]["children"]["length"];
            G++){
              var O=this["content"]["children"][G]["children"][0x0];
              if(O){
                this['n_'](O);
                var C=O["parent"]["convertToWorldSpaceAR"](O["getPosition"]()),Y=O["convertToNodeSpaceAR"](C);
                this["freeCells"][G]={
                  'cellNode':O,'position':Y,'index':G}
                ,this["freeCells"][G]["cellNode"]["setPosition"](Y),this["freeCells"][G]["cellNode"]["parent"]=w;
              }
            }
            return this["freeCells"];
          }
        }
        else{
          void 0x0===H&&(H=!0x1),this["node"]["angle"]=H?-0x10e:0x0;
        }
      }
      ,Z["prototype"]["unuse"]=function(){
        var qA=q7;
        this["multiplier"]=void 0x0,this["multiplierSprite"]["spriteFrame"]=void 0x0,this["visible"]=!0x0,this['Ze']=void 0x0,this["multiplierContentNode"]["scale"]=0x1,this["multiplierContentNode"]["opacity"]=0xff,this["multiplierContentNode"]['y']=0x0,this["node"]["scale"]=0x1,R["prototype"]["unuse"]["call"](this);
      }
      ,Z["prototype"]["reuse"]=function(){
        var qo=q7;
        this["multiplier"]=void 0x0,this["multiplierSprite"]["spriteFrame"]=void 0x0,this["visible"]=!0x0,this["multiplierContentNode"]["scale"]=0x1,this["multiplierContentNode"]["opacity"]=0xff,this["multiplierContentNode"]['y']=0x0,this["node"]["scale"]=0x1;
      }
      ,Object["defineProperty"](Z["prototype"],"setEnqueuePaySelectCallback",{
        'set':function(H){
          var qM=q7;
          if("PxgdV"==="PxgdV"){
            this['Ze']=H;
          }
          else{
            var G=V['No']();
            X["currentIndex"]=A["outerCellsMatrix"][G][0x0]["zIndex"];
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Z["prototype"]["callEnqueuePaySelectCallback"]=function(){
        var qs=q7;
        if("sEJvJ"==="sEJvJ"){
          this['Ze']&&this['Ze'](),this['Ze']=void 0x0;
        }
        else{
          (V=new w["Error"](Q["ServerError"]["Domain"],0x1965,void 0x0,0x1))["cause"]=S,f&&M(I,R);
        }
      }
      ,__decorate([f(cc["Node"])],Z["prototype"],"multiplierContentNode",void 0x0),__decorate([f(cc["Sprite"])],Z["prototype"],"multiplierSprite",void 0x0),__decorate([f([cc["SpriteFrame"]])],Z["prototype"],"multiplierNumber",void 0x0),__decorate([S],Z);
    }
    (M["default"]);
    V["default"]=I,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["MSlotItem"]=module.exports;
}).call(this);
