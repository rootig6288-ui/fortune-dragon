// Restored from the original Cocos module factory: SlotDataHandler
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var iw=lf;
  if(!cc["_RF"]["push"](l,"c92e6Vflr1IcZlyJUaCowMg","SlotDataHandler")){
    if("fwEdz"!=="otLtS"){
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=(function(){
        var iS=iw;
        function o(){
          var iQ=m;
          this["slotViews"]=void 0x0,this["spinType"]=void 0x0,this["topBufferRow"]=void 0x0,this["bottomBufferRow"]=void 0x0,this["numberOfRow"]=void 0x0,this["numberOfColumn"]=void 0x0,this["getSymbolSize"]=void 0x0,this["getRandomSymbol"]=void 0x0,this["isStopping"]=void 0x0,this["formattedReelData"]=void 0x0,this["backupBufferedSymbol"]=void 0x0,this["bufferedEmptyItemInfo"]=void 0x0,this["formattedDataPositions"]=void 0x0;
        }
        return o["prototype"]["init"]=function(M){
          var iI=iS;
          this["slotViews"]=M["slotViews"],this["topBufferRow"]=M["topBufferRow"]?M["topBufferRow"]:0x0,this["bottomBufferRow"]=M["bottomBufferRow"]?M["bottomBufferRow"]:0x0,this["numberOfRow"]=M["numberOfRow"],this["numberOfColumn"]=M["numberOfColumn"],this["getSymbolSize"]=M["getSymbolSize"],this["getRandomSymbol"]=M["getRandomSymbol"],this["formattedDataPositions"]=[],this["bufferedEmptyItemInfo"]=[];
          for(var w=0x0;
          w<M["numberOfColumn"];
          w++)this["formattedDataPositions"][w]=-this["bottomBufferRow"];
          this["setSpinType"](M["spinType"]),this["setReelData"](M["reelData"],M["largeSymbolDatas"]);
        }
        ,o["prototype"]["reset"]=function(){
          var iR=iS;
          this["isStopping"]=!0x1,this["bufferedEmptyItemInfo"]["length"]=0x0;
          for(var M=0x0;
          M<this["formattedDataPositions"]["length"];
          M++)this["formattedDataPositions"][M]=-this["bottomBufferRow"];
        }
        ,o["prototype"]["setSpinType"]=function(M){
          var iZ=iS;
          this["spinType"]=M;
        }
        ,o["prototype"]["setReelDataPosition"]=function(M,w){
          var iH=iS;
          this["isStopping"]=!0x0,this["formattedDataPositions"][M]=w-this["bottomBufferRow"];
        }
        ,o["prototype"]["getReelDataPosition"]=function(M){
          var iG=iS;
          return this["formattedDataPositions"][M]+this["bottomBufferRow"];
        }
        ,o["prototype"]["getItemInfo"]=function(M,w){
          var iO=iS;
          if("wtftC"==="Zhdwu"){
            this['Ve']["releaseSlotItem"](H);
          }
          else{
            var Q=this["slotViews"]["indexOf"](M),S=this["bufferedEmptyItemInfo"][Q];
            if(S)return this["bufferedEmptyItemInfo"][Q]=void 0x0,S;
            for(var f=w,I=this["getSymbol"](Q,f);
            void 0x0===I;
            )f--,I=this["getSymbol"](Q,f);
            if(I<0x0)return this["createEmptyItemInfo"](-I,f);
            var R=this["getSymbolSize"],Z=R?R(I):cc["size"](0x1,0x1);
            var H={
            }
            ;
            H["positionIndex"]=f;
            H["symbolColumn"]=Z["width"];
            H["symbolRow"]=Z["height"];
            H["symbolIndex"]=I;
            return H;
          }
        }
        ,o["prototype"]["setReelData"]=function(M,w){
          var iC=iS;
          if("jUKER"==="jUKER"){
            for(var Q=this["numberOfColumn"],S=this["numberOfRow"],I=this["topBufferRow"],R=this["bottomBufferRow"],Z=this["spinType"],H=this["getRandomSymbol"],G=R+S,O=G+I,C=this["backupBufferedSymbol"]=[],Y=0x0;
            Y<Q;
            Y++){
              for(var p=C[Y]=[],N=0x0;
              N<R;
              N++)p[N]=H(Y,Z,N,!0x1,!0x0,0x1);
              for(N=G;
              N<O;
              N++)p[N]=H(Y,Z,N,!0x1,!0x0,0x1);
            }
            this["updateReelData"](M,w);
          }
          else{
            if(Y["isRTLLanguage"]()&&(this['Vr']=0x1,this['zr']=0x1),this["winText"]){
              var y=this["winText"]["node"]["parent"],x=this['qr']=y["getComponent"](cc["Layout"]);
              X["isRTLLanguage"]()&&(x["horizontalDirection"]=cc["Layout"]["HorizontalDirection"]["RIGHT_TO_LEFT"]);
            }
          }
        }
        ,o["prototype"]["updateReelData"]=function(M,w){
          var iY=iS;
          for(var Q=this["numberOfColumn"],S=this["numberOfRow"],f=this["bottomBufferRow"],I=this["backupBufferedSymbol"],R=this["getSymbolSize"],Z=this["formattedReelData"]=[],H=0x0;
          H<Q;
          H++){
            var G=H*S,O=__spread(I[H]);
            O["splice"]["apply"](O,__spread([f,S],M["slice"](G,G+S)["reverse"]())),Z["push"](O);
          }
          R&&w&&w["forEach"](function(C){
            var ip=iY;
            if("ZmMLJ"!=="ZmMLJ"){
              this['UM']=q,this['kM']=V,this['WM']=!0x0;
            }
            else{
              C["sort"](function(J,E){
                var iN=ip;
                if("wgrpn"!=="NaXDw"){
                  return J-E;
                }
                else{
                  return this["label"]["string"];
                }
              }
              );
              for(var Y,p,N=M[C[0x0]],y=R(N),x=Math["floor"](C[0x0]/S),q=C[0x0]%S,W=0x1;
              W<C["length"];
              W++)if(Math["floor"](C[W]/S)!==x){
                Y=C[W-0x1]%S;
                break;
              }
              for(p=0x0===q?S-Y-0x1+f:S-q+f-y["height"],W=0x0;
              W<y["width"];
              W++){
                var F=Z[W+x];
                F[p]=W?-y["height"]:N;
                for(var b=0x1;
                b<y["height"];
                b++)F[b+p]=void 0x0;
              }
            }
          }
          );
        }
        ,o["prototype"]["getFormattedData"]=function(M){
          var iy=iS;
          return __spread(this["formattedReelData"][M]);
        }
        ,o["prototype"]["overwriteFormattedData"]=function(M,w,Q){
          var id=iS;
          this["formattedReelData"][M][w]=Q;
        }
        ,o["prototype"]["getSymbol"]=function(M,w){
          var it=iS;
          if("zMlCY"==="zMlCY"){
            var Q=this["formattedDataPositions"][M];
            if(void 0x0!==Q){
              var S=this["formattedReelData"][M];
              if(w>=Q&&w<=Q+S["length"]-0x1)return S[w-Q];
            }
            var f=this["getSymbolSize"],I=0x1;
            if(f)for(var R=M+0x1;
            R<this["numberOfColumn"]&&!this["slotViews"][R]["isIndexVisible"](w);
            R++)I++;
            var Z=this["getRandomSymbol"](M,this["spinType"],w,this["isStopping"],!0x1,I);
            if(f){
              var H=f(Z);
              for(R=0x1;
              R<H["width"];
              R++)this["bufferedEmptyItemInfo"][M+R]=this["createEmptyItemInfo"](H["height"],w);
            }
            return Z;
          }
          else{
            var G=null!==l&&V["apply"](this,arguments)||this;
            return G['tn']=void 0x0,G;
          }
        }
        ,o["prototype"]["createEmptyItemInfo"]=function(M,w){
          var ix=iS;
          var Q={
          }
          ;
          Q["positionIndex"]=w;
          Q["symbolColumn"]=0x1;
          Q["symbolRow"]=M;
          Q["symbolIndex"]=-0x1;
          return Q;
        }
        ,o;
      }
      ());
      V["default"]=A,cc["_RF"]["pop"]();
    }
    else{
      var o={
      }
      ;
      o["opacity"]=0xff;
      var M={
      }
      ;
      M["opacity"]=0x0;
      cc["tween"](o["normalNeonCloud"])['to'](0.69,o)['to'](1.42,M)["start"]();
    }
  }

window.__FD_MODULES["SlotDataHandler"]=module.exports;
}).call(this);
