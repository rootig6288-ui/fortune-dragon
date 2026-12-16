// Restored from the original Cocos module factory: SureWinModel
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v4d=lf;
  if(!cc["_RF"]["push"](l,"0be59FjG/ZBcpimmSUzcvjf","SureWinModel")){
    if("HNhYS"!=="eRHrg"){
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X),V["generateSureWinModel"]=V["SureWinModel"]=void 0x0;
      var A,M=require("./BVFramework"),w=(function(){
        var v4t=v4d;
        function Q(S){
          var f=S['is'],I=S['bm'];
          this['yy']=f,this['Cy']=I;
        }
        return Object["defineProperty"](Q["prototype"],"isSupported",{
          'get':function(){
            var v4x=v4t;
            if("xEGIf"!=="ozjJt"){
              return this['yy'];
            }
            else{
              var S={
              }
              ;
              S["opacity"]=0xff;
              var f={
              }
              ;
              f["opacity"]=0xff;
              var I={
              }
              ;
              I["opacity"]=0x0;
              cc["tween"](f["mwIngotStageNode"])['to'](0x0,S)['to'](0.5,f)['to'](0x0,I)["union"]()["call"](function(){
                X();
              }
              )["start"]();
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](Q["prototype"],"betMultiplier",{
          'get':function(){
            return this['Cy'];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Q;
      }
      ());
      V["SureWinModel"]=w,V["generateSureWinModel"]=function(Q){
        var v4q=v4d;
        if("IZBPm"==="JFahJ"){
          var I=this['ha'](z["flags"]&d["PT_INNERBEVEL"],j,k,g),R=I[0x0],Z=I[0x1],H=I[0x2],G=I[0x3],O=T(-u,-r),C=a(-P,-S);
          C>O&&(C-=0x2*L),this['na'](R,Z,0x1),this['na'](v0-v1*v2,v3['y']-v4*v5,-0x1);
          for(var Y=v6(v7((O-C)/v8)*v9,0x2,vv),p=0x0;
          p<Y;
          p++){
            var N=O+p/(Y-0x1)*(C-O),y=vn+vI(N)*vR,d=vZ+vH(N)*vG;
            this['na'](vO,vC,0x0),this['na'](y,d,-0x1);
          }
          this['na'](H,G,0x1),this['na'](vM-vs*vw,vQ-vS*vf,-0x1);
        }
        else{
          var S,f=null===(S=Q["gcs"])||void 0x0===S?void 0x0:S["swf"];
          if(void 0x0===A&&M["getGameContext"]()["emit"]("Game.RequestSession",void 0x0,function(I){
            var v4W=v4q;
            var R=I["response"]["operatorJurisdictionConfig"]["sureWinFeature"];
            A=0x0===R||!f;
          }
          ),!A&&f)return new w(f);
        }
      }
      ,cc["_RF"]["pop"]();
    }
    else{
      K?this['Sp']['on']("Game.HideOptions",this['lm'],this):this['Sp']["off"]("Game.HideOptions",this['lm'],this);
    }
  }

window.__FD_MODULES["SureWinModel"]=module.exports;
}).call(this);
