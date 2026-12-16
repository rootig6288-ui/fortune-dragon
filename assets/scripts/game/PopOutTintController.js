// Restored from the original Cocos module factory: PopOutTintController
(function(){
var l=require;
var V=module;
var X=exports;

  'use strict';
  var UK=lf;
  if(!cc["_RF"]["push"](V,"58b31+llD1BAb9tUvY4+l2s","PopOutTintController")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A);
    var M={
    }
    ;
    M["positionX"]=0x0;
    M["positionY"]=0x0;
    M["width"]=0x438;
    M["height"]=0x924;
    M["color"]=cc["Color"]["BLACK"];
    M["opacityFadeTo"]=0x96;
    M["defaultOpacity"]=0x0;
    M["fadeInDuration"]=0.2;
    M["fadeOutDuration"]=0.2;
    var w=M,Q=cc["_decorator"]["ccclass"],S=function(f){
      var UD=UK;
      if("PbPrb"!=="PbPrb"){
        this['Vn']||this["changeButtonPressedColor"](M);
      }
      else{
        function I(){
          var Um=UD;
          if("RNhaN"!=="IFrnU"){
            var R=null!==f&&f["apply"](this,arguments)||this;
            return R['Tv']=0x0,R['Nv']=0.2,R['Ev']=0.2,R;
          }
          else{
            var Z=this['Be']["spinButtonController"];
            M["exitAutoSpin"](Z),Z["idle"]();
          }
        }
        return __extends(I,f),I["prototype"]["unuse"]=function(){
          var Ul=UD;
          this["node"]["opacity"]=0x0;
        }
        ,I["prototype"]["reuse"]=function(){
          var UV=UD;
          this["node"]["opacity"]=0x0;
        }
        ,I["prototype"]["setup"]=function(R){
          var UX=UD;
          if("pwnjR"!=="pwnjR"){
            var H=this["topController"];
            H&&(H["enabled"]=!0x1,this["navigationBar"]["popItem"](!0x1),this["contentNode"]["removeChild"](H["view"]),this['cf']["pop"](),H["node"]["destroy"]()),M-=0x1;
          }
          else{
            var Z=__assign(__assign({
            }
            ,w),R);
            this["node"]["setPosition"](Z["positionX"],Z["positionY"]),this["node"]["setContentSize"](Z["width"],Z["height"]),this["node"]["color"]=Z["color"],this["node"]["opacity"]=this['Lv']=Z["defaultOpacity"],this['Tv']=Z["opacityFadeTo"],this['Nv']=Z["fadeInDuration"],this['Ev']=Z["fadeOutDuration"];
          }
        }
        ,I["prototype"]["show"]=function(R){
          var UA=UD;
          var Z=this;
          this['Pv']?R&&R():(this["node"]["stopAllActions"](),this["node"]["runAction"](cc["sequence"](cc["fadeTo"](this['Nv'],this['Tv']),cc["callFunc"](function(){
            var Uo=UA;
            if("yZInO"!=="yZInO"){
              'use strict';
              if(!cc["_RF"]["push"](S,"03755Dj0/VFQbz7rFuRrlJG","Utils")){
                var C={
                }
                ;
                C['u0']="convertToNodeSpace";
                C['u1']="convertToNodeSpaceAR";
                C['u2']="getAbsolutePosition";
                C['u3']="getAbsoluteX";
                C['u4']="getAbsoluteY";
                C['u5']="setAbsolutePosition";
                C['u6']="setAbsoluteX";
                C['u7']="setAbsoluteY";
                C['u8']="transferToParent";
                C['u9']="getSharedScheduler";
                C["u10"]="delayCallback";
                C["u11"]="timeoutCallback";
                C["u12"]="selectorCallback";
                C["u13"]="sequenceCallback";
                C["u14"]="spawnCallback";
                C["u15"]="waterfCallback";
                C["u16"]="condCallback";
                C["u17"]="deferCallback";
                C["u18"]="tickCallback";
                C["u19"]="observeCallback";
                C["u20"]="formatTwoDigit";
                C["u21"]="formatDate";
                C["u22"]="isRTL";
                C["u23"]="getProtocol";
                C["u24"]="getOrigin";
                var Y=f["get"]("common")["Utils"],p=function(y,d){
                  var UM=Uo;
                  var x={
                  }
                  ;
                  for(var q in d)y["hasOwnProperty"](q)?x[y[q]]=d[q]:x[q]=d[q];
                  return Y,x;
                }
                (C,Y);
                for(var N in p)p["hasOwnProperty"](N)&&(I["exports"][N]=p[N]);
                R["exports"]["__esModule"]=!0x0,null==Y["sharedScheduler"]&&(Z["exports"]["sharedScheduler"]=p["getSharedScheduler"]()),cc["_RF"]["pop"]();
              }
            }
            else{
              Z['Pv']=!0x0,R&&R();
            }
          }
          ))));
        }
        ,I["prototype"]["hide"]=function(R){
          var Us=UD;
          this['Pv']=!0x1,this["node"]["stopAllActions"](),this["node"]["runAction"](cc["sequence"](cc["fadeTo"](this['Ev'],this['Lv']),cc["callFunc"](function(){
            R&&R();
          }
          )));
        }
        ,I["prototype"]["destroy"]=function(){
          var Uw=UD;
          if("lIdKx"==="lIdKx"){
            this["node"]["destroy"](),f.prototype.destroy.call(this);
          }
          else{
            this['ks']&&this['ks'](),this['ks']=void 0x0;
          }
        }
        ,__decorate([Q],I);
      }
    }
    (cc["Component"]);
    X["default"]=S,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["PopOutTintController"]=module.exports;
}).call(this);
