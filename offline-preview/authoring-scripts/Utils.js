// Restored from the original Cocos module factory: Utils
(function(){
var K=require;
var l=module;

  'use strict';
  var v9w=lf;
  if(!cc["_RF"]["push"](l,"03755Dj0/VFQbz7rFuRrlJG","Utils")){
    if("vLPer"==="sWCFv"){
      this['kc']["setSpinType"](K);
    }
    else{
      var V={
      }
      ;
      V['u0']="convertToNodeSpace";
      V['u1']="convertToNodeSpaceAR";
      V['u2']="getAbsolutePosition";
      V['u3']="getAbsoluteX";
      V['u4']="getAbsoluteY";
      V['u5']="setAbsolutePosition";
      V['u6']="setAbsoluteX";
      V['u7']="setAbsoluteY";
      V['u8']="transferToParent";
      V['u9']="getSharedScheduler";
      V["u10"]="delayCallback";
      V["u11"]="timeoutCallback";
      V["u12"]="selectorCallback";
      V["u13"]="sequenceCallback";
      V["u14"]="spawnCallback";
      V["u15"]="waterfCallback";
      V["u16"]="condCallback";
      V["u17"]="deferCallback";
      V["u18"]="tickCallback";
      V["u19"]="observeCallback";
      V["u20"]="formatTwoDigit";
      V["u21"]="formatDate";
      V["u22"]="isRTL";
      V["u23"]="getProtocol";
      V["u24"]="getOrigin";
      var X=System["get"]("common")["Utils"],A=function(M,w){
        var v9Q=v9w;
        var Q={
        }
        ;
        for(var S in w)M["hasOwnProperty"](S)?Q[M[S]]=w[S]:Q[S]=w[S];
        return DEBUG,Q;
      }
      (V,X);
      for(var o in A)A["hasOwnProperty"](o)&&(l["exports"][o]=A[o]);
      l["exports"]["__esModule"]=!0x0,null==X["sharedScheduler"]&&(l["exports"]["sharedScheduler"]=A["getSharedScheduler"]()),cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["Utils"]=module.exports;
}).call(this);
