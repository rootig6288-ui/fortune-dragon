// Restored from the original Cocos module factory: NodePoolHandler
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var J5=lf;
  if(!cc["_RF"]["push"](l,"6a54aUm4KxNR4onTdoveOr1","NodePoolHandler")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["nodePoolHandler"]=V["NodePoolHandler"]=void 0x0;
    var A=cc["_decorator"]["ccclass"],M=function(Q){
      var J6=J5;
      if("Lpvhs"==="CLhin"){
        for(var S in this['t'])this['t'][S]=this['t'][S]["filter"](function(f){
          return S(f,M,f);
        }
        );
      }
      else{
        function S(){
          var J7=J6;
          var f=null!==Q&&Q["apply"](this,arguments)||this;
          return f['vi']=Object["create"](null),f['Gf']=Object["create"](null),f['Tf']=Object["create"](null),f;
        }
        return __extends(S,Q),S["prototype"]["registerReusableItem"]=function(f,I,R,Z){
          var J8=J6;
          if(f&&I){
            if("DXPeL"!=="Koove"){
              var H=this['Gf'];
              if(!H[f]){
                H[f]=I;
                var G=this['vi'];
                if(!G[f]){
                  G[f]=R?new cc["NodePool"](R):new cc["NodePool"]();
                  var O=this['Tf'];
                  if(!O[f]){
                    O[f]=Z;
                    for(var C=0x0;
                    C<Z;
                    C++){
                      if("bHLFV"!=="jBLEI"){
                        var Y=cc["instantiate"](I);
                        this["enqueueReusableItem"](Y,f);
                      }
                      else{
                        this["node"]["destroy"](),K.prototype.destroy.call(this);
                      }
                    }
                  }
                }
              }
            }
            else{
              var p={
              }
              ;
              p["config"]=Q;
              p["result"]=S;
              G?M(R):w(p);
            }
          }
        }
        ,S["prototype"]["dequeueReusableItem"]=function(f){
          var J9=J6;
          var I=this['vi'][f];
          if(I["size"]()>0x0)return I["get"]();
          var R=this['Gf'][f];
          return cc["instantiate"](R);
        }
        ,S["prototype"]["enqueueReusableItem"]=function(f,I){
          var Jv=J6;
          var R=this['vi'][I],Z=this['Tf'][I];
          R["size"]()<Z?R["put"](f):f["destroy"]();
        }
        ,S["prototype"]["destroy"]=function(){
          var JK=J6;
          var f=this;
          return Object["keys"](this['vi'])["forEach"](function(I){
            var JD=JK;
            f['vi'][I]["clear"]();
          }
          ),Q.prototype.destroy.call(this);
        }
        ,__decorate([A],S);
      }
    }
    (cc["Object"]);
    V["NodePoolHandler"]=M;
    var w=new M();
    V["nodePoolHandler"]=w,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["NodePoolHandler"]=module.exports;
}).call(this);
