// Restored from the original Cocos module factory: LineController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var yP=lf;
  if(!cc["_RF"]["push"](l,"8f7e4rA7CdL+o+FN1sIgrZS","LineController")){
    if("mEUfR"!=="BZFJD"){
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X),V["LineController"]=void 0x0;
      var A=require("./LineGraphics"),M=0x0,w=0x1,Q=0.5,S=0.1,f=(function(){
        var yL=yP;
        function I(R){
          var yi=m;
          if("REcLc"!=="upeny"){
            this['oh']=void 0x0,this['rh']=void 0x0,this['hh']=void 0x0,this["_id"]=void 0x0,this['P']=void 0x0,this['ah']=0x0,this['uh']=0x0,this['lh']=0x0,this['fh']=0x0,this['dh']=void 0x0,this['vh']=0x0,this["_id"]=[],this['P']=[],this['rh']=R["data"];
            var Z=this['oh']=new cc["Node"]("LineController");
            Z["setParent"](R["holder"]);
            var H=this['hh']=Z["addComponent"](A["LineGraphics"]);
            void 0x0!==R["srcBlendFactor"]&&(H["srcBlendFactor"]=R["srcBlendFactor"]),void 0x0!==R["dstBlendFactor"]&&(H["dstBlendFactor"]=R["dstBlendFactor"]),void 0x0!==R["shader"]&&(H["shader"]=R["shader"]),void 0x0!==R["thickness"]&&(H["lineWidth"]=R["thickness"]),void 0x0!==R["join"]&&(H["lineJoin"]=R["join"]),void 0x0!==R["cap"]&&(H["lineCap"]=R["cap"]),void 0x0!==R["miterLimit"]&&(H["miterLimit"]=R["miterLimit"]),this['lh']=void 0x0!==R["fillDuration"]?R["fillDuration"]:M,this['fh']=void 0x0!==R["cycleDuration"]?R["cycleDuration"]:w,void 0x0!==R["reversed"]&&(H["isReversed"]=R["reversed"]),void 0x0!==R["premultiplyAlpha"]&&(H["usePremultiplyAlpha"]=R["premultiplyAlpha"]),H["smoothness"]=void 0x0!==R["smoothness"]?R["smoothness"]:Q,H["taper"]=void 0x0!==R["taper"]?R["taper"]:S;
            var G=R["color"];
            if(void 0x0!==G)if(Array["isArray"](G))if(G["length"]>=0x2){
              if("hOixk"==="hOixk"){
                var O=this['dh']=new cc["Texture2D"](),C=I["generateTextureData"](G);
                O["initWithData"](C,cc["Texture2D"]["PixelFormat"]["RGBA8888"],G["length"],0x1),H["texture"]=O,H["useTexture"]=!0x0;
              }
              else{
                var Y=J[Y],p=Y["points"],N=p["length"],y=p[N-0x1],d=p[0x0];
                Y["nbevel"]=0x0;
                for(var x=0x0;
                x<N;
                x++){
                  var q,W,F=y['dy'],b=-y['dx'],J=d['dy'],E=-d['dx'];
                  if(d["dmx"]=0.5*(F+J),d["dmy"]=0.5*(b+E),(q=d["dmx"]*d["dmx"]+d["dmy"]*d["dmy"])>0.000001){
                    var U=0x1/q;
                    U>0x258&&(U=0x258),d["dmx"]*=U,d["dmy"]*=U;
                  }
                  d['dx']*y['dy']-y['dx']*d['dy']>0x0&&(d["flags"]|=k["PT_LEFT"]),q*(W=F(0xb,T(y["len"],d["len"])*Y))*W<0x1&&(d["flags"]|=S["PT_INNERBEVEL"]);
                  var z=d["dmx"]*G,B=d["dmy"]*P,j=z*z+B*B;
                  (j>d["len"]*d["len"]||j>y["len"]*y["len"])&&(d["flags"]|=R["PT_INNERBEVEL"]),d["flags"]&L["PT_CORNER"]&&(q*v0*v1<0x1||v2===v3["BEVEL"]||v4===v5["ROUND"])&&(d["flags"]|=v6["PT_BEVEL"]),0x0!=(d["flags"]&(v7["PT_BEVEL"]|v8["PT_INNERBEVEL"]))&&Y["nbevel"]++,y=d,d=p[x+0x1];
                }
              }
            }
            else H["strokeColor"]=G[0x0],H["useTexture"]=!0x1;
            else H["strokeColor"]=G,H["useTexture"]=!0x1;
            this["reset"]();
          }
          else{
            var Y=X["call"](this,A,w,M)||this;
            return Y["name"]="Request Api State",Y;
          }
        }
        return I["prototype"]["destroy"]=function(){
          var d0=yL;
          if("MqmQF"!=="UKQSy"){
            this["clear"](!0x0),this['rh']=void 0x0,this['hh']["destroy"](),this['hh']=void 0x0,this['dh']&&this['dh']["destroy"](),this['dh']=void 0x0,this['oh']["destroy"](),this['oh']=void 0x0;
          }
          else{
            var R='0'!==V["transactionModel"]["transactionId"];
            X["setVerifyInteractable"](R,A);
          }
        }
        ,Object["defineProperty"](I["prototype"],"data",{
          'set':function(R){
            var d1=yL;
            this["clear"](),this['rh']=R,this['vh']=0x0,this["_id"]["length"]=0x0,this['P']["length"]=0x0;
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),I["prototype"]["step"]=function(R){
          var d2=yL;
          var Z=this['hh'];
          this['lh']&&(Z["visibility"]=this['uh']+=R/this['lh']),this['fh']&&(Z["time"]=(this['ah']+=R/this['fh'])%0x1);
        }
        ,I["prototype"]["reset"]=function(){
          var d3=yL;
          var R=this['hh'];
          R["time"]=this['ah']=0x0,R["visibility"]=this['uh']=(this['lh']||0x1)-this['lh'];
        }
        ,I["prototype"]["showLine"]=function(R){
          var d4=yL;
          if("kPgSH"==="OymgU"){
            X["prototype"]["updateGameInfo"]["call"](this,A),this['tn']=w["generateSureWinModel"](M);
          }
          else{
            if(void 0x0!==R){
              if("FYzpx"!=="jYibn"){
                R--;
                var Z=this['P'],H=this['hh'];
                Z[R]||(void 0x0===Z[R]?(this['rh'][R]["forEach"](function(G){
                  var d5=d4;
                  var O=G["props"];
                  switch(G["type"]){
                    case "moveTo":H["moveTo"](O['x'],O['y']);
                    break;
                    case "lineTo":H["lineTo"](O['x'],O['y']);
                    break;
                    case "bezierCurveTo":H["bezierCurveTo"](O['x1'],O['y1'],O['x2'],O['y2'],O['x'],O['y']);
                  }
                }
                ),H["stroke"](),this["_id"][R]=this['vh']++):H["toggle"](this["_id"][R]),Z[R]=!0x0);
              }
              else{
                this['$g']=K;
              }
            }
          }
        }
        ,I["prototype"]["showLines"]=function(R){
          var d6=yL;
          var Z=this;
          void 0x0!==R&&R["forEach"](function(H){
            var d7=d6;
            Z["showLine"](H);
          }
          );
        }
        ,I["prototype"]["showAllLines"]=function(){
          var d8=yL;
          for(var R=0x1;
          R<=this['rh']["length"];
          ++R)this["showLine"](R);
        }
        ,I["prototype"]["hideLine"]=function(R){
          var d9=yL;
          void 0x0!==R&&(R--,this['P'][R]&&(this['hh']["toggle"](this["_id"][R]),this['P'][R]=!0x1));
        }
        ,I["prototype"]["hideLines"]=function(R){
          var dv=yL;
          var Z=this;
          void 0x0!==R&&R["forEach"](function(H){
            var dK=dv;
            Z["hideLine"](H);
          }
          );
        }
        ,I["prototype"]["hideAllLines"]=function(){
          var dD=yL;
          for(var R=0x1;
          R<=this['rh']["length"];
          ++R)this["hideLine"](R);
        }
        ,I["prototype"]["clear"]=function(R){
          var dm=yL;
          this['hh']["clear"](R);
        }
        ,I["generateTextureData"]=function(R){
          var dl=yL;
          for(var Z=R["length"],H=new Uint8Array(0x4*Z),G=0x0;
          G<Z;
          G++){
            var O=R[G],C=0x4*G;
            H[C]=O["getR"](),H[C+0x1]=O["getG"](),H[C+0x2]=O["getB"](),H[C+0x3]=O["getA"]();
          }
          return H;
        }
        ,I;
      }
      ());
      V["LineController"]=f,cc["_RF"]["pop"]();
    }
    else{
      throw void 0x0===V&&(X=!0x0),A("NumberDisplayInterface: method must be overriden");
    }
  }

window.__FD_MODULES["LineController"]=module.exports;
}).call(this);
