// Restored from the original Cocos module factory: LineGraphicsAssemblerImpl
(function(){
var l=require;
var V=module;
var X=exports;

  'use strict';
  var dV=lf;
  if(!cc["_RF"]["push"](V,"61302YMMRBAVqE1GbbRR5Eq","LineGraphicsAssemblerImpl")){
    if("qzzKY"!=="DvJsE"){
      var A;
      X["__esModule"]=!0x0,X["default"]=Z;
      var M=cc["GraphicsPoint"],w=cc["Graphics"]["Helper"],Q=cc["Graphics"]["PointFlags"];
      var S={
      }
      ;
      S["reset"]=function(){
        var dX=dV;
        if("pSUFA"!=="pSUFA"){
          return this['k'];
        }
        else{
          this["closed"]=!0x1,this["nbevel"]=0x0,this["complex"]=!0x0,this["points"]?this["points"]["length"]=0x0:this["points"]=[];
        }
      }
      ;
      cc['js']["mixin"](R["prototype"],S);
      var f={
      }
      ;
      f['_h']="_tessTol";
      f['ph']="_paths";
      f['bh']="_pathOffset";
      f['mh']="_pathLength";
      f['Sh']="_pathBufferDatas";
      f['gh']="_updatePathOffset";
      f['yh']="_points";
      f['Ch']="_pointsOffset";
      f['Mh']="_commandx";
      f['Ih']="_commandy";
      f['Oh']="_curPath";
      f['Ah']="_distTol";
      f['wh']="_addPoint";
      var I=cc["Enum"](f);
      cc['js']["mixin"](Z["prototype"],((A={
        'moveTo':function(H,G){
          var dA=dV;
          if("MnuIA"!=="xiItn"){
            this[I['gh']]&&(this[I['bh']]=this[I['mh']],this[I['gh']]=!0x1),this['Bh'](),this[I['wh']](H,G,Q["PT_CORNER"]),this[I['Mh']]=H,this[I['Ih']]=G;
          }
          else{
            this["centerLightNode"]["stopAllActions"](),this["centerLightNode"]["color"]=f["BLACK"],this["centerLightNode"]["scale"]=0x0;
            for(var O=0x0;
            O<this["enterParticleAnim"]["length"];
            O++)this["enterParticleAnim"][O]["node"]["stopAllActions"](),this["enterParticleAnim"][O]["stop"](),this["enterParticleAnim"][O]["setCurrentTime"](0x0),this["enterParticleAnim"][O]["node"]["angle"]=0x0,this["enterParticleAnim"][O]["node"]["scale"]=0x1;
            for(O=0x0;
            O<this['Al']["length"];
            O++)this['Pl'](this['Al'][O]["node"]);
            for(O=0x0;
            O<this['wl']["length"];
            O++)this['Rl'](this['wl'][O]["node"]);
            this['Al']=[],this['wl']=[],this['dn']=[],this['Bl']=void 0x0,this['Hl']=void 0x0;
          }
        }
        ,'lineTo':function(H,G){
          var dM=dV;
          if("mqpZr"==="mqpZr"){
            this[I['wh']](H,G,Q["PT_CORNER"]),this[I['Mh']]=H,this[I['Ih']]=G;
          }
          else{
            this["getMaterial"](0x0)["define"]("useSmoothing",f);
          }
        }
        ,'bezierCurveTo':function(H,G,O,C,Y,p){
          var ds=dV;
          if("hxLIc"!=="hxLIc"){
            f();
          }
          else{
            var N=this[I['Oh']],y=N["points"][N["points"]["length"]-0x1];
            y['x']!==H||y['y']!==G||O!==Y||C!==p?(w["tesselateBezier"](this,y['x'],y['y'],H,G,O,C,Y,p,0x0,Q["PT_CORNER"]),this[I['Mh']]=Y,this[I['Ih']]=p):this["lineTo"](Y,p);
          }
        }
        ,'quadraticCurveTo':function(H,G,O,C){
          var dw=dV;
          var Y=this[I['Mh']],p=this[I['Ih']];
          this["bezierCurveTo"](Y+0x2/0x3*(H-Y),p+0x2/0x3*(G-p),O+0x2/0x3*(H-O),C+0x2/0x3*(G-C),O,C);
        }
        ,'arc':function(H,G,O,C,Y,p){
          var dQ=dV;
          w["arc"](this,H,G,O,C,Y,p);
        }
        ,'ellipse':function(H,G,O,C){
          var dS=dV;
          w["ellipse"](this,H,G,O,C),this[I['Oh']]["complex"]=!0x1;
        }
        ,'circle':function(H,G,O){
          var df=dV;
          if("MIEHK"!=="ByogV"){
            w["ellipse"](this,H,G,O,O),this[I['Oh']]["complex"]=!0x1;
          }
          else{
            return this["formattedDataPositions"][f]+this["bottomBufferRow"];
          }
        }
        ,'rect':function(H,G,O,C){
          var dn=dV;
          this["moveTo"](H,G),this["lineTo"](H,G+C),this["lineTo"](H+O,G+C),this["lineTo"](H+O,G),this["close"](),this[I['Oh']]["complex"]=!0x1;
        }
        ,'roundRect':function(H,G,O,C,Y){
          var dI=dV;
          w["roundRect"](this,H,G,O,C,Y),this[I['Oh']]["complex"]=!0x1;
        }
        ,'clear':function(H){
          var dR=dV;
          this[I['mh']]=0x0,this[I['bh']]=0x0,this[I['Ch']]=0x0,this[I['Sh']]["length"]=0x0,this[I['Oh']]=null,H&&(this[I['ph']]["length"]=0x0,this[I['yh']]["length"]=0x0);
        }
        ,'close':function(){
          var dZ=dV;
          this[I['Oh']]["closed"]=!0x0;
        }
        ,'Bh':function(){
          var dH=dV;
          var H=this[I['mh']],G=this[I['ph']][H];
          return G?G["reset"]():(G=new R(),this[I['ph']]["push"](G)),this[I['mh']]++,this[I['Oh']]=G,G;
        }
      }
      )[I['wh']]=function(H,G,O){
        var dG=dV;
        var C=this[I['Oh']];
        if(C){
          var Y,p=this[I['yh']],N=C["points"];
          (Y=p[this[I['Ch']]++])?(Y['x']=H,Y['y']=G):(Y=new M(H,G),p["push"](Y)),Y["flags"]=O,N["push"](Y);
        }
      }
      ,A)),V["exports"]=X["default"],cc["_RF"]["pop"]();
    }
    else{
      for(var H=[];
      R>0x0;
      ){
        var G=F['qf']+b["LONG_SPIN_REEL_STOP_DELAY"];
        H["push"](J["delayCallback"](G)),H["push"](Q(A["SLOT_SIZE"]["column"]-E)),U['vd']=z["sequenceCallback"](B["delayCallback"](0.25))(j),k--;
      }
      q['vd']=W["sequenceCallback"]["apply"](void 0x0,__spread(H))(R);
    }
  }
  function R(){
    var dO=dV;
    this["reset"]();
  }
  function Z(){
    var dC=dV;
    if("Szfkj"!=="Szfkj"){
      V["node"]["opacity"]=0x0,X["setCurrentTime"](0x0),A["stop"]();
    }
    else{
      this[I['_h']]=0.25,this[I['Ah']]=0.01,this[I['gh']]=!0x1,this[I['ph']]=null,this[I['mh']]=0x0,this[I['bh']]=0x0,this[I['yh']]=null,this[I['Ch']]=0x0,this[I['Mh']]=0x0,this[I['Ih']]=0x0,this[I['ph']]=[],this[I['yh']]=[],this[I['Sh']]=[];
    }
  }

window.__FD_MODULES["LineGraphicsAssemblerImpl"]=module.exports;
}).call(this);
