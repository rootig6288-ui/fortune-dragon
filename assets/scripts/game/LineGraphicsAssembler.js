// Restored from the original Cocos module factory: LineGraphicsAssembler
(function(){
var V=require;
var X=module;
var Q=exports;

  'use strict';
  var dY=lf;
  if(!cc["_RF"]["push"](X,"45751WTYV5D+Is/tvj6g65D","LineGraphicsAssembler")){
    var R;
    Q["__esModule"]=!0x0,Q["default"]=void 0x0;
    var Z={
    }
    ;
    Z['Gh']="_impl";
    Z['Th']="_strokeColor";
    Z['Nh']="_val";
    Z['gh']="_updatePathOffset";
    Z['ph']="_paths";
    Z['bh']="_pathOffset";
    Z['mh']="_pathLength";
    Z['Sh']="_pathBufferDatas";
    Z['_h']="_tessTol";
    Z['Eh']="_flushIA";
    Z['Lh']="_vData";
    Z['Ph']="_iData";
    Z['Rh']="_uintVData";
    Z['Dh']="_dirty";
    Z['Uh']="_flush";
    Z['vh']="_count";
    Z["_vb"]="_vb";
    Z["_ib"]="_ib";
    Z['Hh']="_handle";
    Z['kh']="_materials";
    var Y=require("./LineGraphics")["LineGraphics"],N=cc["MeshBuffer"],x=cc["renderer"],q=cc["Graphics"],W=q["PointFlags"],F=q["LineJoin"],J=q["LineCap"],E=q["earcut"],U=cc["gfx"],z=Math['PI'],j=Math["min"],k=Math["max"],T=Math["ceil"],P=Math["acos"],L=Math["cos"],v0=Math["sin"],v1=Math["atan2"],v2=0x0,v3=0x0,v4=0x0,v5=null,v6=cc["Enum"](((R=Z)['Hh']="_handle",R['jh']="_fillColor",R['xh']="_buffer",R['Wh']="_vertexBuffer",R['Fh']="_indexBuffer",R['Vh']="_primitiveType",R['zh']="_start",R['vh']="_count",R)),v7=(function(){
      var dN=dY;
      function vD(vX,vA,vo){
        var dp=m;
        void 0x0===vo&&(vo=U["PT_TRIANGLES"]),this[v6['Wh']]=vX,this[v6['Fh']]=vA,this[v6['Vh']]=vo,this[v6['zh']]=0x0,this[v6['vh']]=-0x1;
      }
      var vm,vl;
      var vV={
      }
      ;
      vV["key"]="count";
      vV["get"]=function(){
        var dy=dN;
        return-0x1!==this[v6['vh']]?this[v6['vh']]:this[v6['Fh']]?this[v6['Fh']]["count"]:this[v6['Wh']]?this[v6['Wh']]["count"]:0x0;
      }
      ;
      return vm=vD,(vl=[vV])&&vv(vm["prototype"],vl),vD;
    }
    ()),v8=function(vD){
      var dd=dY;
      if("scIdR"==="FCeEl"){
        this["playMenuIconPressSound"](),this["openUserProfileMenu"]();
      }
      else{
        var vm,vl;
        function vX(vA){
          var dt=dd;
          var vo;
          return(vo=vD["call"](this,vA)||this)[v6['xh']]=null,vo['qh']=[],vo['Kh']=0x0,vo;
        }
        vl=vD,(vm=vX)["prototype"]=Object["create"](vl["prototype"]),vm["prototype"]["constructor"]=vm,v9(vm,vl);
        var vV=vX["prototype"];
        return vV["getVfmt"]=function(){
          var dx=dd;
          return U["VertexFormat"]["XY_UV_Color"];
        }
        ,vV["getVfmtFloatCount"]=function(){
          return 0x5;
        }
        ,vV["requestBuffer"]=function(){
          var dq=dd;
          if("axPip"!=="XHGTJ"){
            var vA={
            }
            ;
            vA["indiceStart"]=0x0;
            vA["vertexStart"]=0x0;
            var vo=vA,vM=new N(x[v6['Hh']],this["getVfmt"]());
            vo["meshbuffer"]=vM;
            var vs=new v7(vM[v6["_vb"]],vM[v6["_ib"]]);
            return vo['ia']=vs,this['qh']["push"](vo),vo;
          }
          else{
            X["opacity"]=v7?N["uiAppearanceHelper"]['v']("setting.white_button_transition_a.pressed")['a']:v4["uiAppearanceHelper"]['v']("setting.white_button_transition_a.normal")['a'];
          }
        }
        ,vV["getBuffers"]=function(){
          var dW=dd;
          return 0x0===this['qh']["length"]&&this["requestBuffer"](),this['qh'];
        }
        ,vV["clear"]=function(vA){
          var dh=dd;
          if("qRJON"!=="qRJON"){
            var vn=this;
            return function(vI){
              var dF=dh;
              vn["showLoadingPage"](vI);
            }
            ;
          }
          else{
            this['Kh']=0x0;
            var vo=this['qh'];
            if(vA){
              if("hUZTG"!=="Onire"){
                for(var vM=0x0,vs=vo["length"];
                vM<vs;
                vM++){
                  var vw=vo[vM];
                  vw["meshbuffer"]["destroy"](),vw["meshbuffer"]=null;
                }
                vo["length"]=0x0;
              }
              else{
                var vn=V["touch"]["getLocation"]();
                this["clickPos"]=vn,this["clickTarget"]=X["currentTarget"],this["timer"]=v7["now"]();
              }
            }
            else for(var vQ=0x0,vS=vo["length"];
            vQ<vS;
            vQ++){
              var vf=vo[vQ];
              vf["indiceStart"]=0x0,vf["vertexStart"]=0x0,vf["meshbuffer"]["reset"]();
            }
          }
        }
        ,vV["fillBuffers"]=function(vA,vo){
          var db=dd;
          vo[v6['Uh']](),vo["node"]=vA["node"],vo["material"]=vA[v6['kh']][0x0];
          for(var vM=this["getBuffers"](),vs=0x0,vw=vM["length"];
          vs<vw;
          vs++){
            var vQ=vM[vs],vS=vQ["meshbuffer"];
            vQ['ia'][v6[v6['vh']]]=vQ["indiceStart"],vo[v6['Eh']](vQ['ia']),vS["uploadData"]();
          }
        }
        ,vV["genBuffer"]=function(vA,vo){
          var dJ=dd;
          var vM=this["getBuffers"](),vs=vM[this['Kh']],vw=vs["meshbuffer"],vQ=vs["vertexStart"]+vo;
          return(vQ>0xffff||0x3*vQ>0x1fffe)&&(++this['Kh'],vQ=vo,this['Kh']<vM["length"]?vs=vM[this['Kh']]:(vs=this["requestBuffer"](vA),vM[this['Kh']]=vs),vw=vs["meshbuffer"]),vQ>vw["vertexOffset"]&&vw["requestStatic"](vo,0x3*vo),this[v6['xh']]=vs,vs;
        }
        ,vV["stroke"]=function(vA){
          this['Yh']=vA[v6['Th']][v6['Nh']],this['Jh'](vA[v6['Gh']]),this['Qh'](vA),vA[v6['Gh']][v6['gh']]=!0x0;
        }
        ,vV["fill"]=function(vA){
          var dc=dd;
          if("HHePo"!=="HHePo"){
            var vo=v7["call"](this)||this;
            return vo["state"]=N["IDLE"],vo["config"]=void 0x0,vo["runtimeConfig"]=void 0x0,vo["config"]=v4,vo["runtimeConfig"]=vo({
            }
            ,v8),vo;
          }
          else{
            this['Yh']=vA[v6['jh']][v6['Nh']],this['Zh'](vA),vA[v6['Gh']][v6['gh']]=!0x0;
          }
        }
        ,vV['Qh']=function(vA){
          var de=dd;
          if("XYcgo"!=="XYcgo"){
            return this['Sn'];
          }
          else{
            var vo,vM,vs,vw=0.5*vA["lineWidth"],vQ=vA["lineCap"],vS=vA["lineJoin"],vf=vA["miterLimit"],vn=vA[v6['Gh']],vI=(vo=vw,z,vM=vn[v6['_h']],vs=0x2*P(vo/(vo+vM)),k(0x2,T(3.141592653589793/vs)));
            this['Xh'](vn,vw,vS,vf);
            for(var vR=vn[v6['ph']],vZ=0x0,vH=vn[v6['bh']],vG=vn[v6['mh']];
            vH<vG;
            vH++){
              var vO=vR[vH],vC=vO["points"]["length"];
              vS===F["ROUND"]?vZ+=0x2*(vC+vO["nbevel"]*(vI+0x2)+0x1):vZ+=0x2*(vC+0x5*vO["nbevel"]+0x1),vO["closed"]||(vQ===J["ROUND"]?vZ+=0x2*(0x2*vI+0x2):vZ+=0xc);
            }
            for(var vY=this["genBuffer"](vA,vZ),vp=vY["meshbuffer"],vN=vp[v6['Lh']],vy=vp[v6['Ph']],vd=this['Kh'],vt=vn[v6['bh']],vx=vn[v6['mh']];
            vt<vx;
            vt++){
              if("dxdLk"==="HHXMh"){
                var K2=vH["zIndex"],K3=vI-this["contentLayout"]["paddingLeft"]+this["layoutSetting"]["spacingX"];
                if(0x0>K3&&this['qo'](vw-0x1,K2-0x1,K3),v5>0x0&&this["outerCellsMatrix"][vW-0x1]&&this["outerCellsMatrix"][vr-0x1][0x0]){
                  var K4=T-vd+this["layoutSetting"]["spacingX"]+this["outerCellsMatrix"][v2]["width"];
                  K4<0x0&&this['Ko'](z,K4,ve);
                }
              }
              else{
                v4=0x0;
                var vq=vR[vt],vW=vq["points"],vh=vW["length"],vF=vY["vertexStart"];
                var vb={
                }
                ;
                vb["buffer"]=vd;
                vb['v0']=vF;
                vb['i0']=vY["indiceStart"];
                v5=vn[v6['Sh']][vt]=vn[v6['Sh']][vt]||vb;
                var vJ,vc=void 0x0,ve=void 0x0,vE=void 0x0,vU=void 0x0;
                if((vJ=vq["closed"])?(vc=vW[vh-0x1],ve=vW[0x0],vE=0x0,vU=vh):(vc=vW[0x0],ve=vW[0x1],vE=0x1,vU=vh-0x1),ve=ve||vc,v2=0x0,!vJ){
                  var vz=ve["sub"](vc);
                  vz["normalizeSelf"]();
                  var vB=vz['x'],vj=vz['y'];
                  vQ===J["BUTT"]?this['$h'](vc,vB,vj,vw,0x0):vQ===J["SQUARE"]?this['$h'](vc,vB,vj,vw,vw):vQ===J["ROUND"]&&this['ta'](vc,vB,vj,vw,vI);
                }
                for(var vk=0x0,vg=vE;
                vg<vU;
                ++vg)v2=(vk+=vc["len"])/v3,vS===F["ROUND"]?this['sa'](vc,ve,vw,vw,vI):0x0!=(ve["flags"]&(W["PT_BEVEL"]|W["PT_INNERBEVEL"]))?this['ea'](vc,ve,vw,vw):(this['na'](ve['x']+ve["dmx"]*vw,ve['y']+ve["dmy"]*vw,0x1),this['na'](ve['x']-ve["dmx"]*vw,ve['y']-ve["dmy"]*vw,-0x1)),vc=ve,ve=vW[vg+0x1];
                if(vJ){
                  var vT=this["getVfmtFloatCount"](),vu=vF*vT;
                  this['na'](vN[vu],vN[vu+0x1],0x1),this['na'](vN[vu+vT],vN[vu+vT+0x1],-0x1);
                }
                else{
                  v2=0x1;
                  var vr=ve["sub"](vc);
                  vr["normalizeSelf"]();
                  var va=vr['x'],vP=vr['y'];
                  vQ===J["BUTT"]?this['oa'](ve,va,vP,vw,0x0):vQ===J["SQUARE"]?this['oa'](ve,va,vP,vw,vw):vQ===J["ROUND"]&&this['ra'](ve,va,vP,vw,vI);
                }
                for(var vi=vY["indiceStart"],vL=vF+0x2,K0=vY["vertexStart"];
                vL<K0;
                vL++){
                  var K1=0x1+(v4=0x1-v4);
                  vy[vi++]=vL-(0x3-K1),vy[vi++]=vL-K1,vy[vi++]=vL;
                }
                vY["indiceStart"]=vi,v5['v1']=vY["vertexStart"],v5['i1']=vY["indiceStart"];
              }
            }
          }
        }
        ,vV['Zh']=function(vA){
          var dE=dd;
          for(var vo=vA[v6['Gh']],vM=vo[v6['ph']],vs=0x0,vw=vo[v6['bh']],vQ=vo[v6['mh']];
          vw<vQ;
          vw++)vs+=vM[vw]["points"]["length"];
          for(var vS=this["genBuffer"](vA,vs),vf=vS["meshbuffer"],vn=vf[v6['Lh']],vI=vf[v6['Ph']],vR=vo[v6['bh']],vZ=vo[v6['mh']];
          vR<vZ;
          vR++){
            var vH=vM[vR],vG=vH["points"],vO=vG["length"];
            if(0x0!==vO){
              for(var vC=vS["vertexStart"],vY=0x0;
              vY<vO;
              ++vY)this['na'](vG[vY]['x'],vG[vY]['y']);
              var vp=vS["indiceStart"];
              if(vH["complex"]){
                if("BSZeY"!=="CfNWC"){
                  for(var vN=[],vy=this["getVfmtFloatCount"](),vd=vC,vt=vS["vertexStart"];
                  vd<vt;
                  vd++){
                    if("yaWde"==="yaWde"){
                      var vx=vd*vy;
                      vN["push"](vn[vx]),vN["push"](vn[vx+0x1]);
                    }
                    else{
                      var vc={
                      }
                      ;
                      vc["opacity"]=0xff;
                      cc["tween"](this["collectButtonNode"])['to'](0.2,vc)["start"]();
                    }
                  }
                  var vq=E(vN,null,0x2);
                  if(!vq||0x0===vq["length"])continue;
                  for(var vW=0x0,vh=vq["length"];
                  vW<vh;
                  vW++)vI[vp++]=vq[vW]+vC;
                }
                else{
                  return{
                  }
                  ;
                }
              }
              else for(var vF=vC,vb=vC+0x2,vJ=vS["vertexStart"];
              vb<vJ;
              vb++)vI[vp++]=vF,vI[vp++]=vb-0x1,vI[vp++]=vb;
              vS["indiceStart"]=vp;
            }
          }
        }
        ,vV['Xh']=function(vA,vo,vM,vs){
          var dU=dd;
          var vw=0x0;
          vo>0x0&&(vw=0x1/vo);
          for(var vQ=vA[v6['ph']],vS=vA[v6['bh']],vf=vA[v6['mh']];
          vS<vf;
          vS++){
            var vn=vQ[vS],vI=vn["points"],vR=vI["length"],vZ=vI[vR-0x1],vH=vI[0x0];
            vn["nbevel"]=0x0;
            for(var vG=0x0;
            vG<vR;
            vG++){
              if("pTIry"==="pTIry"){
                var vO,vC,vY=vZ['dy'],vp=-vZ['dx'],vN=vH['dy'],vy=-vH['dx'];
                if(vH["dmx"]=0.5*(vY+vN),vH["dmy"]=0.5*(vp+vy),(vO=vH["dmx"]*vH["dmx"]+vH["dmy"]*vH["dmy"])>0.000001){
                  if("VhYJe"!=="qxkeE"){
                    var vd=0x1/vO;
                    vd>0x258&&(vd=0x258),vH["dmx"]*=vd,vH["dmy"]*=vd;
                  }
                  else{
                    var vW=cc["Camera"]["main"];
                    cc["Tween"]["stopAllByTarget"](vW);
                    var vh=this['ws'];
                    vh&&(this['ws']=void 0x0,vW["zoomRatio"]=vh);
                    var vF=this['As'];
                    this['As']=void 0x0,vF&&vF();
                  }
                }
                vH['dx']*vZ['dy']-vZ['dx']*vH['dy']>0x0&&(vH["flags"]|=W["PT_LEFT"]),vO*(vC=k(0xb,j(vZ["len"],vH["len"])*vw))*vC<0x1&&(vH["flags"]|=W["PT_INNERBEVEL"]);
                var vt=vH["dmx"]*vo,vx=vH["dmy"]*vo,vq=vt*vt+vx*vx;
                (vq>vH["len"]*vH["len"]||vq>vZ["len"]*vZ["len"])&&(vH["flags"]|=W["PT_INNERBEVEL"]),vH["flags"]&W["PT_CORNER"]&&(vO*vs*vs<0x1||vM===F["BEVEL"]||vM===F["ROUND"])&&(vH["flags"]|=W["PT_BEVEL"]),0x0!=(vH["flags"]&(W["PT_BEVEL"]|W["PT_INNERBEVEL"]))&&vn["nbevel"]++,vZ=vH,vH=vI[vG+0x1];
              }
              else{
                var vW=vt[vQ];
                if(vW['fn']===vy){
                  if(vW['id']===Q)return;
                  if(!vC||!vW['id'])return;
                }
              }
            }
          }
        }
        ,vV['Jh']=function(vA){
          var dz=dd;
          v3=0x0;
          for(var vo=vA[v6['ph']],vM=vA[v6['bh']],vs=vA[v6['mh']];
          vM<vs;
          vM++){
            var vw=vo[vM],vQ=vw["points"],vS=vQ[vQ["length"]-0x1],vf=vQ[0x0];
            vQ["length"]>0x2&&vS["equals"](vf)&&(vw["closed"]=!0x0,vQ["pop"](),vS=vQ[vQ["length"]-0x1]);
            for(var vn=0x0,vI=vQ["length"];
            vn<vI;
            vn++){
              var vR=vf["sub"](vS);
              vS["len"]=vR["mag"](),vn>0x0&&(v3+=vS["len"]),(vR['x']||vR['y'])&&vR["normalizeSelf"](),vS['dx']=vR['x'],vS['dy']=vR['y'],vS=vf,vf=vQ[vn+0x1];
            }
          }
        }
        ,vV['ha']=function(vA,vo,vM,vs){
          var dB=dd;
          var vw,vQ,vS,vf,vn=vM['x'],vI=vM['y'];
          return 0x0!==vA?(vw=vn+vo['dy']*vs,vQ=vI-vo['dx']*vs,vS=vn+vM['dy']*vs,vf=vI-vM['dx']*vs):(vw=vS=vn+vM["dmx"]*vs,vQ=vf=vI+vM["dmy"]*vs),[vw,vQ,vS,vf];
        }
        ,vV['$h']=function(vA,vo,vM,vs,vw){
          var vQ=vA['x']-vo*vw,vS=vA['y']-vM*vw,vf=vM,vn=-vo;
          this['na'](vQ+vf*vs,vS+vn*vs,0x1),this['na'](vQ-vf*vs,vS-vn*vs,-0x1);
        }
        ,vV['oa']=function(vA,vo,vM,vs,vw){
          var dj=dd;
          if("OvUHp"==="OvUHp"){
            var vQ=vA['x']+vo*vw,vS=vA['y']+vM*vw,vf=vM,vn=-vo;
            this['na'](vQ+vf*vs,vS+vn*vs,0x1),this['na'](vQ-vf*vs,vS-vn*vs,-0x1);
          }
          else{
            var vI,vR,vZ,vH=this;
            if(this['bt'](),this["commonSkipAction"](),this["isBigWinPlaying"]&&this["isCounting"]){
              var vG=this["winAmount"],vO=this["winThreshold"];
              this["isCounting"]=!0x1,vG>=vO["superMegaWinThreshold"]?this["currentPrizeState"]=vQ["SUPER_MEGA_WIN"]:vG>=vO["megaWinThreshold"]&&(this["currentPrizeState"]=v4["MEGA_WIN"]),null===(vI=this["numberDisplayNode"])||void 0x0===vI||vI["stopAllActions"](),this["onTransitionComplete"]=function(){
                var dk=dj;
                var vC={
                }
                ;
                vC["displayState"]="DidUpdate";
                vC["effectType"]="BigWin";
                vH["skipAnimationActive"](),vH["scheduleOnce"](vH['ft'],vH["config"]["DISMISS_BIG_WIN_DELAY"]),vI["emitGameEffectStateChangedEvent"](vC);
              }
              ,this['_t'](),null===(vR=this["timedNumberRollController"])||void 0x0===vR||vR["stop"](),null===(vZ=this["numberDisplayController"])||void 0x0===vZ||vZ["displayNumber"](this["winAmount"],!0x0),this["scheduleOnce"](this['pt'],this["getAutoDismissDelay"]()),this['gt']();
            }
            else this["unschedule"](this['pt']),this['pt']();
          }
        }
        ,vV['ta']=function(vA,vo,vM,vs,vw){
          for(var vQ=vA['x'],vS=vA['y'],vf=vM,vn=-vo,vI=0x0;
          vI<vw;
          vI++){
            var vR=vI/(vw-0x1)*z,vZ=L(vR)*vs,vH=v0(vR)*vs;
            this['na'](vQ-vf*vZ-vo*vH,vS-vn*vZ-vM*vH,0x1),this['na'](vQ,vS,0x0);
          }
          this['na'](vQ+vf*vs,vS+vn*vs,0x1),this['na'](vQ-vf*vs,vS-vn*vs,-0x1);
        }
        ,vV['ra']=function(vA,vo,vM,vs,vw){
          var dg=dd;
          var vQ=vA['x'],vS=vA['y'],vf=vM,vn=-vo;
          this['na'](vQ+vf*vs,vS+vn*vs,0x1),this['na'](vQ-vf*vs,vS-vn*vs,-0x1);
          for(var vI=0x0;
          vI<vw;
          vI++){
            if("pnGtZ"==="pnGtZ"){
              var vR=vI/(vw-0x1)*z,vZ=L(vR)*vs,vH=v0(vR)*vs;
              this['na'](vQ,vS,0x0),this['na'](vQ-vf*vZ+vo*vH,vS-vn*vZ+vM*vH,0x1);
            }
            else{
              v8["clearTracks"](),Q["setToSetupPose"]();
              var vG=v0["setAnimation"](0x0,vH,vw)["animation"]["duration"];
              v5['V_']=R["delayCallback"](vG)(Z['xd']["bind"](vv));
            }
          }
        }
        ,vV['sa']=function(vA,vo,vM,vs,vw){
          var dT=dd;
          var vQ=vA['dy'],vS=-vA['dx'],vf=vo['dy'],vn=-vo['dx'],vI=vo['x'],vR=vo['y'];
          if(0x0!=(vo["flags"]&W["PT_LEFT"])){
            var vZ=this['ha'](vo["flags"]&W["PT_INNERBEVEL"],vA,vo,vM),vH=vZ[0x0],vG=vZ[0x1],vO=vZ[0x2],vC=vZ[0x3],vY=v1(-vS,-vQ),vp=v1(-vn,-vf);
            vp>vY&&(vp-=0x2*z),this['na'](vH,vG,0x1),this['na'](vI-vQ*vs,vo['y']-vS*vs,-0x1);
            for(var vN=vK(T((vY-vp)/z)*vw,0x2,vw),vy=0x0;
            vy<vN;
            vy++){
              if("tRbBW"!=="gtMqi"){
                var vd=vY+vy/(vN-0x1)*(vp-vY),vt=vI+L(vd)*vs,vx=vR+v0(vd)*vs;
                this['na'](vI,vR,0x0),this['na'](vt,vx,-0x1);
              }
              else{
                this['si']["spriteFrame"]=Z?this["normalSpriteFrame"]:this["disableSpriteFrame"];
              }
            }
            this['na'](vO,vC,0x1),this['na'](vI-vf*vs,vR-vn*vs,-0x1);
          }
          else{
            var vq=this['ha'](vo["flags"]&W["PT_INNERBEVEL"],vA,vo,-vs),vW=vq[0x0],vh=vq[0x1],vF=vq[0x2],vb=vq[0x3],vJ=v1(vS,vQ),vc=v1(vn,vf);
            vc<vJ&&(vc+=0x2*z),this['na'](vI+vQ*vs,vR+vS*vs,0x1),this['na'](vW,vh,-0x1);
            for(var ve=vK(T((vc-vJ)/z)*vw,0x2,vw),vE=0x0;
            vE<ve;
            vE++){
              var vU=vJ+vE/(ve-0x1)*(vc-vJ),vz=vI+L(vU)*vM,vB=vR+v0(vU)*vM;
              this['na'](vz,vB,0x1),this['na'](vI,vR,0x0);
            }
            this['na'](vI+vf*vs,vR+vn*vs,0x1),this['na'](vF,vb,-0x1);
          }
        }
        ,vV['ea']=function(vA,vo,vM,vs){
          var du=dd;
          if("nBDfX"!=="nBDfX"){
            vR&&V();
          }
          else{
            var vw,vQ,vS,vf,vn,vI,vR,vZ,vH=vA['dy'],vG=-vA['dx'],vO=vo['dy'],vC=-vo['dx'];
            if(vo["flags"]&W["PT_LEFT"]){
              var vY=this['ha'](vo["flags"]&W["PT_INNERBEVEL"],vA,vo,vM);
              vn=vY[0x0],vI=vY[0x1],vR=vY[0x2],vZ=vY[0x3],this['na'](vn,vI,0x1),this['na'](vo['x']-vH*vs,vo['y']-vG*vs,-0x1),this['na'](vR,vZ,0x1),this['na'](vo['x']-vO*vs,vo['y']-vC*vs,-0x1);
            }
            else{
              var vp=this['ha'](vo["flags"]&W["PT_INNERBEVEL"],vA,vo,-vs);
              vw=vp[0x0],vQ=vp[0x1],vS=vp[0x2],vf=vp[0x3],this['na'](vo['x']+vH*vM,vo['y']+vG*vM,0x1),this['na'](vw,vQ,-0x1),this['na'](vo['x']+vO*vM,vo['y']+vC*vM,0x1),this['na'](vS,vf,-0x1);
            }
          }
        }
        ,vV['na']=function(vA,vo,vM){
          var dr=dd;
          void 0x0===vM&&(vM=0x0);
          var vs=this[v6['xh']],vw=vs["meshbuffer"],vQ=vs["vertexStart"]*this["getVfmtFloatCount"](),vS=vw[v6['Lh']],vf=vw[v6['Rh']];
          vS[vQ]=vA,vS[vQ+0x1]=vo,vS[vQ+0x2]=v2,vS[vQ+0x3]=vM,vf[vQ+0x4]=this['Yh'],vs["vertexStart"]++,vw[v6['Dh']]=!0x0;
        }
        ,vX;
      }
    }
    (cc["Assembler"]);
    Q["default"]=v8,cc["Assembler"]["register"](Y,v8),X["exports"]=Q["default"],cc["_RF"]["pop"]();
  }
  function v9(vD,vm){
    var da=dY;
    if("rxIGQ"==="rxIGQ"){
      return(v9=Object["setPrototypeOf"]||function(vl,vV){
        var dP=da;
        return vl["__proto__"]=vV,vl;
      }
      )(vD,vm);
    }
    else{
      for(var vl=0x0,vV=function(){
        var di=da;
        vl===vl["length"]-0x1?vV&&vX():vl++;
      }
      ,vX=0x0;
      vX<vV["length"];
      vX++)v8[vX]["moveAndScaleMultiplier"](vV);
    }
  }
  function vv(vD,vm){
    var dL=dY;
    for(var vl=0x0;
    vl<vm["length"];
    vl++){
      if("MPRBr"==="MPRBr"){
        var vV=vm[vl];
        vV["enumerable"]=vV["enumerable"]||!0x1,vV["configurable"]=!0x0,"value"in vV&&(vV["writable"]=!0x0),Object["defineProperty"](vD,vV["key"],vV);
      }
      else{
        var vX=this['Hm'];
        this['Hm']=void 0x0,vX&&vX();
        var vA=this['Gm'];
        this['Gm']=void 0x0,vA&&vA(),this["turboSpinEffectAnim"]["stop"](),this["lightingEffectAnim"]["stop"](),this["spriteLightShadowEffectNode"]["opacity"]=0x0,this["spriteLightEffectNode"]["getComponent"](cc["Sprite"])["spriteFrame"]=void 0x0,this["spriteLightEffectNode"]['x']=0x0,this["spriteLightEffectNode"]['y']=0x0,this["spriteEffect"]["node"]["opacity"]=0xff;
      }
    }
  }
  function vK(vD,vm,vl){
    return vD<vm?vm:vD>vl?vl:vD;
  }

window.__FD_MODULES["LineGraphicsAssembler"]=module.exports;
}).call(this);
