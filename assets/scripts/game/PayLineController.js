// Restored from the original Cocos module factory: PayLineController
(function(){
var u=require;
var a=module;
var P=exports;

  'use strict';
  var eF=lf;
  if(!cc["_RF"]["push"](a,"34635j2VClPxJz7bftazCTL","PayLineController")){
    var L={
    }
    ;
    L["value"]=!0x0;
    Object["defineProperty"](P,"__esModule",L);
    var v0={
    }
    ;
    v0['x']=-0x20d;
    v0['y']=0x19a;
    var v1={
    }
    ;
    v1["type"]="moveTo";
    v1["props"]=v0;
    var v2={
    }
    ;
    v2['x']=0x20d;
    v2['y']=0x19a;
    var v3={
    }
    ;
    v3["type"]="lineTo";
    v3["props"]=v2;
    var v4={
    }
    ;
    v4['x']=-0x20d;
    v4['y']=0x2ab;
    var v5={
    }
    ;
    v5["type"]="moveTo";
    v5["props"]=v4;
    var v6={
    }
    ;
    v6['x']=0x20d;
    v6['y']=0x2ab;
    var v7={
    }
    ;
    v7["type"]="lineTo";
    v7["props"]=v6;
    var v8={
    }
    ;
    v8['x']=-0x20d;
    v8['y']=0x89;
    var v9={
    }
    ;
    v9["type"]="moveTo";
    v9["props"]=v8;
    var vv={
    }
    ;
    vv['x']=0x20d;
    vv['y']=0x89;
    var vK={
    }
    ;
    vK["type"]="lineTo";
    vK["props"]=vv;
    var vD={
    }
    ;
    vD['x']=-0x20d;
    vD['y']=0x306;
    var vm={
    }
    ;
    vm["type"]="moveTo";
    vm["props"]=vD;
    var vl={
    }
    ;
    vl['x']=-0x18b;
    vl['y']=0x306;
    var vV={
    }
    ;
    vV["type"]="lineTo";
    vV["props"]=vl;
    var vX={
    }
    ;
    vX['x']=-0x149;
    vX['y']=0x2ec;
    vX['x1']=-0x172;
    vX['y1']=0x306;
    vX['x2']=-0x158;
    vX['y2']=0x2fd;
    var vA={
    }
    ;
    vA["type"]="bezierCurveTo";
    vA["props"]=vX;
    var vo={
    }
    ;
    vo['x']=0x145;
    vo['y']=0x48;
    var vM={
    }
    ;
    vM["type"]="lineTo";
    vM["props"]=vo;
    var vs={
    }
    ;
    vs['x']=0x187;
    vs['y']=0x2e;
    vs['x1']=0x154;
    vs['y1']=0x38;
    vs['x2']=0x16d;
    vs['y2']=0x2e;
    var vw={
    }
    ;
    vw["type"]="bezierCurveTo";
    vw["props"]=vs;
    var vQ={
    }
    ;
    vQ['x']=0x20d;
    vQ['y']=0x2e;
    var vS={
    }
    ;
    vS["type"]="lineTo";
    vS["props"]=vQ;
    var vf={
    }
    ;
    vf['x']=-0x20d;
    vf['y']=0x2e;
    var vn={
    }
    ;
    vn["type"]="moveTo";
    vn["props"]=vf;
    var vI={
    }
    ;
    vI['x']=-0x189;
    vI['y']=0x2e;
    var vR={
    }
    ;
    vR["type"]="lineTo";
    vR["props"]=vI;
    var vZ={
    }
    ;
    vZ['x']=-0x148;
    vZ['y']=0x48;
    vZ['x1']=-0x170;
    vZ['y1']=0x2e;
    vZ['x2']=-0x157;
    vZ['y2']=0x37;
    var vH={
    }
    ;
    vH["type"]="bezierCurveTo";
    vH["props"]=vZ;
    var vG={
    }
    ;
    vG['x']=0x143;
    vG['y']=0x2ec;
    var vO={
    }
    ;
    vO["type"]="lineTo";
    vO["props"]=vG;
    var vC={
    }
    ;
    vC['x']=0x185;
    vC['y']=0x306;
    vC['x1']=0x154;
    vC['y1']=0x2fd;
    vC['x2']=0x16c;
    vC['y2']=0x306;
    var vY={
    }
    ;
    vY["type"]="bezierCurveTo";
    vY["props"]=vC;
    var vp={
    }
    ;
    vp['x']=0x20d;
    vp['y']=0x306;
    var vN={
    }
    ;
    vN["type"]="lineTo";
    vN["props"]=vp;
    var vy=require("./LineController"),vd=cc["_decorator"],vt=vd["ccclass"],vx=vd["property"],vq=[[v1,v3],[v5,v7],[v9,vK],[vm,vV,vA,vM,vw,vS],[vn,vR,vH,vO,vY,vN]],vW=function(vh){
      var eJ=eF;
      function vF(){
        var eb=m;
        if("FpbKC"==="JKtSb"){
          return!!(v2["mediumWinThreshold"]&&v3>=v4["mediumWinThreshold"]);
        }
        else{
          var vb=null!==vh&&vh["apply"](this,arguments)||this;
          return vb["lineHolder"]=void 0x0,vb["effectAsset"]=void 0x0,vb['qd']=void 0x0,vb;
        }
      }
      return __extends(vF,vh),vF["prototype"]["init"]=function(){
        var ec=eJ;
        if("sxKNn"!=="YxnVk"){
          var vb={
            'holder':this["lineHolder"],'data':vq,'cycleDuration':0.5,'thickness':0x14,'smoothness':0x1,'color':new cc["Color"](0xf5,0x30,0x7f,0xff),'srcBlendFactor':cc["macro"]["BlendFactor"]["SRC_ALPHA"],'dstBlendFactor':cc["macro"]["BlendFactor"]["ONE"],'shader':this["effectAsset"]}
          ;
          this['qd']=new vy["LineController"](vb);
        }
        else{
          void 0x0===v7&&(v8=0x0);
          var vJ=this[v9['xh']],vc=vJ["meshbuffer"],ve=vJ["vertexStart"]*this["getVfmtFloatCount"](),vE=vc[vc['Lh']],vU=vc[vv['Rh']];
          vE[ve]=vK,vE[ve+0x1]=vD,vE[ve+0x2]=vm,vE[ve+0x3]=vl,vU[ve+0x4]=this['Yh'],vJ["vertexStart"]++,vc[vV['Dh']]=!0x0;
        }
      }
      ,vF["prototype"]["showLine"]=function(vb){
        var ee=eJ;
        vb["length"]>0x0&&(this['qd']["showLines"](vb),this['qd']["reset"]());
      }
      ,vF["prototype"]["hideLine"]=function(){
        var eE=eJ;
        this['qd']["hideAllLines"]();
      }
      ,vF["prototype"]["update"]=function(vb){
        var eU=eJ;
        this['qd']["step"](vb);
      }
      ,__decorate([vx(cc["Node"])],vF["prototype"],"lineHolder",void 0x0),__decorate([vx(cc["EffectAsset"])],vF["prototype"],"effectAsset",void 0x0),__decorate([vt],vF);
    }
    (cc["Component"]);
    P["default"]=vW,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["PayLineController"]=module.exports;
}).call(this);
