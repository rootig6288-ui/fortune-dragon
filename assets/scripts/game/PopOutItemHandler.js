// Restored from the original Cocos module factory: PopOutItemHandler
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var Eu=lf;
  if(!cc["_RF"]["push"](l,"ed9375KsD1NcYjBhMUREze+","PopOutItemHandler")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=cc["_decorator"]["ccclass"],o=(function(){
      var Er=Eu;
      function M(){
        this['ns']=void 0x0,this['Av']=void 0x0,this['wv']=void 0x0,this['oh']=void 0x0,this['Bv']=void 0x0;
      }
      return M["prototype"]["init"]=function(w,Q){
        var Ea=Er;
        var S=cc["instantiate"](w);
        Q["addChild"](S),this['oh']=S,this['Bv']=S["getComponent"]("PopOutItem"),this['Av']=this['Bv']["show"]["bind"](this['Bv']),this['wv']=this['Bv']["hide"]["bind"](this['Bv']),S["active"]=!0x1;
      }
      ,M["prototype"]["getPopoutItem"]=function(){
        return this['oh'];
      }
      ,M["prototype"]["setCancelCallback"]=function(w){
        this['ns']=w;
      }
      ,M["prototype"]['Hv']=function(){
        var w=this['ns'];
        w&&w();
      }
      ,M["prototype"]["destroy"]=function(){
        var EP=Er;
        if("alfup"!=="GoGSU"){
          this["node"]["destroy"](),_super.prototype.destroy.call(this);
        }
        else{
          if(this["contentLayout"]["paddingTop"]+=this["outerCellsMatrix"][w]["height"]+this["layoutSetting"]["spacingY"],this["outerCellsMatrix"][Q]["freeWidth"]=this["viewSize"]["width"]-S,(f+=0x1)>=this["outerCellsMatrix"]["length"]-0x1||!this["outerCellsMatrix"][o][0x0])return;
          I=this["outerCellsMatrix"][R]["itemCount"]-0x1,Z=this["content"]['y']-this["contentLayout"]["paddingTop"]-this["outerCellsMatrix"][H]["height"];
        }
      }
      ,M["prototype"]["setPopoutItemShowCallback"]=function(w){
        this['Av']=w;
      }
      ,M["prototype"]["runPopoutItemShowCallback"]=function(w,Q,S,f,I,R,Z,H,G){
        var Ei=Er;
        if("DyTCL"==="DyTCL"){
          this['oh']["active"]=!0x0,this['oh']['on'](cc["Node"]["EventType"]["TOUCH_END"],this['Hv'],this),this['Bv']["setCancelCallback"](this['Hv']["bind"](this)),this['Av']&&this['Av'](w,Q,S,f,I,R,Z,H,G);
        }
        else{
          X["playMultiplierEffect"](A),R&&M();
        }
      }
      ,M["prototype"]["setPopoutItemHideCallback"]=function(w){
        this['wv']=w;
      }
      ,M["prototype"]["runPopoutItemHideCallback"]=function(){
        var w=this;
        this['wv']&&this['wv'](function(){
          var EL=m;
          if("UkrTL"!=="UkrTL"){
            var Q=this;
            this['Hm']=K["delayCallback"](0x3)(function(){
              var U0=EL;
              Q["turboSpinEffectAnim"]["once"]("finished",Q['Lm'],Q),Q["turboSpinEffectAnim"]["play"]("turbo_icon_loop");
            }
            );
          }
          else{
            w['oh']["off"](cc["Node"]["EventType"]["TOUCH_END"],w['Hv'],w),w['oh']["active"]=!0x1;
          }
        }
        );
      }
      ,__decorate([A],M);
    }
    ());
    V["default"]=o,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["PopOutItemHandler"]=module.exports;
}).call(this);
