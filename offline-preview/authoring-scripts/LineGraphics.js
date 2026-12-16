// Restored from the original Cocos module factory: LineGraphics
(function(){
var l=require;
var V=module;
var X=exports;

  'use strict';
  var t0=lf;
  if(!cc["_RF"]["push"](V,"65a1210b0tAKb3qqkP2ZmV6","LineGraphics")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A),X["LineGraphics"]=void 0x0;
    var M={
    }
    ;
    M['Gh']="_impl";
    M['Sh']="_pathBufferDatas";
    M['aa']="_assembler";
    M['Ph']="_iData";
    M['xh']="_buffer";
    M['Dh']="_dirty";
    var w=cc["_decorator"]["ccclass"],Q=require("./LineGraphicsAssemblerImpl"),S=cc["Enum"](M),f=function(I){
      var t2=t0;
      function R(){
        var t1=m;
        if("NgIsV"!=="NgIsV"){
          this["onHoverHolder"]["off"](cc["Node"]["EventType"]["MOUSE_ENTER"]),this["onHoverHolder"]["off"](cc["Node"]["EventType"]["MOUSE_LEAVE"]);
        }
        else{
          var Z=I["call"](this)||this;
          return Z['uh']=0x0,Z['ah']=0x0,Z['ua']=[],Z['la']=0x0,Z['fa']=0x0,Z['da']=cc["macro"]["BlendFactor"]["SRC_ALPHA"],Z['va']=cc["macro"]["BlendFactor"]["ONE_MINUS_SRC_ALPHA"],Z['dh']=void 0x0,Z[S['Gh']]=new Q(Z),Z['ua']=[],Z;
        }
      }
      return __extends(R,I),Object["defineProperty"](R["prototype"],"shader",{
        'set':function(Z){
          var t3=t2;
          var H=cc["Material"]["create"](Z,0x0);
          H["setBlend"](!0x0,cc["gfx"]["BLEND_FUNC_ADD"],this['da'],this['va'],cc["gfx"]["BLEND_FUNC_ADD"],this['da'],this['va']),this["setMaterial"](0x0,H);
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](R["prototype"],"srcBlendFactor",{
        'set':function(Z){
          this['da']=Z;
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](R["prototype"],"dstBlendFactor",{
        'set':function(Z){
          var t4=t2;
          if("oaIUK"!=="oaIUK"){
            var H=l['xd'];
            V['xd']=void 0x0,H&&H();
          }
          else{
            this['va']=Z;
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](R["prototype"],"useTexture",{
        'get':function(){
          var t5=t2;
          return this["getMaterial"](0x0)["getDefine"]("useTexture");
        }
        ,'set':function(Z){
          var t6=t2;
          if("JTfeh"!=="iVVbo"){
            this["getMaterial"](0x0)["define"]("useTexture",Z);
          }
          else{
            return this['YC'];
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](R["prototype"],"useSmoothing",{
        'get':function(){
          var t7=t2;
          return this["getMaterial"](0x0)["getDefine"]("useSmoothing");
        }
        ,'set':function(Z){
          var t8=t2;
          this["getMaterial"](0x0)["define"]("useSmoothing",Z);
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](R["prototype"],"useTaper",{
        'get':function(){
          var t9=t2;
          if("mqPZO"!=="Wsvnp"){
            return this["getMaterial"](0x0)["getDefine"]("useTaper");
          }
          else{
            var Z=f,H=Q;
            I<=R["SLOT_INDEX"]["SCATTER"]&&(Z=Z,H=H),this['Ay'](G,Z,O[C]),this['wy'](Y,H,p[N]);
          }
        }
        ,'set':function(Z){
          var tv=t2;
          this["getMaterial"](0x0)["define"]("useTaper",Z);
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](R["prototype"],"usePremultiplyAlpha",{
        'get':function(){
          var tK=t2;
          if("qooYq"==="YcGof"){
            if(!this['Pc']()&&this["inertia"]){
              var Z=this['Rc']();
              !l(Z,cc['v2'](0x0,0x0),0.0001)&&this["brake"]<0x1?this['Dc'](Z):this["autoSnap"]&&this['xo']();
            }
            this['es']();
          }
          else{
            return this["getMaterial"](0x0)["getDefine"]("usePremultiplyAlpha");
          }
        }
        ,'set':function(Z){
          var tD=t2;
          if("hmMut"==="uejea"){
            return this['nf']||(this['nf']=this["defaultNavigationBar"],this['nf']&&(this['nf']["navigator"]=this)),this['nf'];
          }
          else{
            this["getMaterial"](0x0)["define"]("usePremultiplyAlpha",Z);
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](R["prototype"],"isReversed",{
        'get':function(){
          var tm=t2;
          return this["getMaterial"](0x0)["getDefine"]("isReversed");
        }
        ,'set':function(Z){
          var tl=t2;
          this["getMaterial"](0x0)["define"]("isReversed",Z);
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](R["prototype"],"texture",{
        'get':function(){
          var tV=t2;
          if("YOgnQ"!=="xPUJc"){
            return this['dh'];
          }
          else{
            return this['Zv'];
          }
        }
        ,'set':function(Z){
          var tX=t2;
          this['dh']!==Z&&(this['dh']=Z,this["getMaterial"](0x0)["setProperty"]("texture",Z));
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](R["prototype"],"visibility",{
        'get':function(){
          var tA=t2;
          if("mbFFU"==="NLRKD"){
            var Z=this['wf'];
            Z&&Z(),this['wf']=null==V?void 0x0:X["delayCallback"](A)(this['Mf']);
          }
          else{
            return this['uh'];
          }
        }
        ,'set':function(Z){
          var to=t2;
          this['uh']=Z,this["getMaterial"](0x0)["setProperty"]("visibility",Z);
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](R["prototype"],"time",{
        'get':function(){
          return this['ah'];
        }
        ,'set':function(Z){
          var tM=t2;
          this['ah']=Z,this["getMaterial"](0x0)["setProperty"]("time",Z);
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](R["prototype"],"smoothness",{
        'get':function(){
          return this['la'];
        }
        ,'set':function(Z){
          var ts=t2;
          this['la']=Z,this["getMaterial"](0x0)["setProperty"]("smoothness",0x1-Z),this["useSmoothing"]=Z>0x0;
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](R["prototype"],"taper",{
        'get':function(){
          return this['fa'];
        }
        ,'set':function(Z){
          var tw=t2;
          this['fa']=Z,this["getMaterial"](0x0)["setProperty"]("taper",Z),this["useTaper"]=Z>0x0;
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),R["prototype"]["toggle"]=function(Z){
        var tQ=t2;
        var H=this[S['Gh']][S['Sh']],G=this[S['aa']][S['xh']],O=H[Z],C=G["meshbuffer"],Y=C[S['Ph']],p=O['i0'],N=O['i1'];
        if(void 0x0===this['ua'][Z]){
          if("RgrrA"==="RgrrA"){
            this['ua'][Z]=[];
            for(var y=p;
            y<N;
            y++)this['ua'][Z][y]=Y[y],Y[y]=0x0;
          }
          else{
            var d=M(G[0x0]),x=this['Md'](d,w),q="number"==typeof Q?x:S["replace"](f[0x0],x),W=x["from"](q);
            return this["enablePrefixNumber"]&&W["unshift"]('x'),W;
          }
        }
        else{
          for(y=p;
          y<N;
          y++)Y[y]=this['ua'][Z][y];
          this['ua'][Z]=void 0x0;
        }
        C[S['Dh']]=!0x0;
      }
      ,R["prototype"]["clear"]=function(){
        var tS=t2;
        I["prototype"]["clear"]["call"](this),this['ua']=[];
      }
      ,__decorate([w],R);
    }
    (cc["Graphics"]);
    X["LineGraphics"]=f,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["LineGraphics"]=module.exports;
}).call(this);
