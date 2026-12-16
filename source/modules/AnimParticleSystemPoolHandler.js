// Extracted Cocos factory: AnimParticleSystemPoolHandler
// Factory parameters preserved; requires its original loader context.
(function(v,K,l){
  'use strict';
  var lc=lf;
  if(!cc["_RF"]["push"](K,"90167wb5w5JpKAkqWQq6cj8","AnimParticleSystemPoolHandler")){
    l["__esModule"]=!0x0,l["default"]=void 0x0;
    var V=cc["Class"]({
      'extends':cc["Component"],'unuse':function(){
        var le=lc;
        if("oFvGO"!=="oFvGO"){
          var A;
          A=function(S,f){
            A['xc']?w['Zf']():(S(S),f&&f());
          }
          ;
          var w=this['Xf'](A,this['qf'],this['Le']);
          this['sd']=w;
        }
        else{
          var X=this["node"]["getComponent"](cc["Animation"]);
          X&&X["stop"]();
        }
      }
    }
    );
    l["default"]=V,K["exports"]=l["default"],cc["_RF"]["pop"]();
  }
}
);
