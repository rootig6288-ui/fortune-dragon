// Restored from the original Cocos module factory: ResourceLoader
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var zW=lf;
  if(!cc["_RF"]["push"](l,"517d1jsi4lLyboQPLjM/Od/","ResourceLoader")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["LoaderType"]=void 0x0;
    var A,M=require("./RetryHandler"),w=require("./ResRC"),Q=require("./ResourceQualifierHelper");
    (function(f){
      var zh=zW;
      f[f["CUSTOM"]=-0x1]="CUSTOM";
    }
    (A=V["LoaderType"]||(V["LoaderType"]={
    }
    )));
    var S=(function(){
      var zb=zW;
      function f(){
        var zF=m;
        this['$v']=new M["default"]();
      }
      return f["prototype"]["loadAsset"]=function(I){
        var zJ=zb;
        return I["type"]===A["CUSTOM"]?this['t_'](I):this['i_'](I);
      }
      ,f["prototype"]["releaseAsset"]=function(I){
        var zc=zb;
        return I["type"]===A["CUSTOM"]?this['s_'](I):this['e_'](I);
      }
      ,f["prototype"]["loadBundle"]=function(I){
        var ze=zb;
        var R=this,Z=this['$v'],H=I["bundle"],G=I["retryMessage"],O=I["retryHandling"],C=I["retryingCallback"],Y=I["progressCallback"];
        return new Promise(function(p){
          var zE=ze;
          var N=0x0,y=H["length"],x=H["slice"](),q=H["slice"](),W=[],F=Object["create"](null);
          Z["init"](G,function(){
            var zU=zE;
            if("JLYJK"==="zCRfa"){
              q&&V();
            }
            else{
              x=W["slice"](),q=W["slice"](),W=[],J();
            }
          }
          );
          var b=function(){
            var zz=zE;
            if(0x0===q["length"]){
              if("HXEAO"==="DIqzg"){
                this['Nf']=K;
              }
              else{
                if(0x0===W["length"])return void p(F);
                W["length"]>0x0&&(Z["canRetry"]()?(C(Z["getRetryCount"]()),Z["execute"]()):O(Z["execute"]["bind"](Z),F,W,Z["getRetryCount"]()));
              }
            }
          }
          ,J=function(){
            var zB=zE;
            x["forEach"](function(E){
              var zj=zB;
              R["loadAsset"](E)["then"](function(U){
                var zk=zj;
                if("QZMkw"!=="KMESJ"){
                  N++;
                  var z=U["config"]["name"];
                  F[z],F[z]=U,q["splice"](q["indexOf"](E),0x1),Y(N,y),b();
                }
                else{
                  this['mS']["onReelStop"]=K;
                }
              }
              )["catch"](function(){
                var zg=zj;
                if("UhpqN"==="UhpqN"){
                  W["push"](E),q["splice"](q["indexOf"](E),0x1),b();
                }
                else{
                  switch(S){
                    case p["MAIN_LOOP"]:return N["GeneralAudioPool"]["bgm_mg_loop"];
                    case y["MAIN_INTRO"]:return F["GeneralAudioPool"]["bgm_mg_intro"];
                    case x["FREE_SPIN_LOOP"]:return q["GeneralAudioPool"]["bgm_fs_loop"];
                    case W["BIG_WIN"]:return N["GeneralAudioPool"]["bgm_bigwin"];
                    case F["TOTAL_WIN"]:return b["GeneralAudioPool"]["bgm_totalwin"];
                    default:return;
                  }
                }
              }
              );
            }
            );
          }
          ;
          J();
        }
        );
      }
      ,f["prototype"]["releaseBundle"]=function(I){
        var zT=zb;
        var R=this,Z=[];
        return I["forEach"](function(H){
          var zu=zT;
          if("MaKPb"!=="MaKPb"){
            var G=V[X["length"]-0x1];
            this['Oi'](G),A["pop"]();
          }
          else{
            Z["push"](R["releaseAsset"](H));
          }
        }
        ),new Promise(function(H){
          var zr=zT;
          Promise["all"](Z)["then"](function(G){
            var za=zr;
            var O=Object["create"](null);
            G["forEach"](function(C){
              var zP=za;
              if("jTndq"==="RFSPh"){
                this["getComponent"](cc["Layout"])["spacingX"]=K;
              }
              else{
                O[C["config"]["name"]]=C;
              }
            }
            ),H(O);
          }
          );
        }
        );
      }
      ,f["prototype"]['i_']=function(I){
        return new Promise(function(R,Z){
          var zi=m;
          var H=I["isLocalized"]?Q["getResourceURL"](I["url"]):I["url"];
          w["load"](H,I["type"],function(G,O){
            var zL=zi;
            var C={
            }
            ;
            C["config"]=I;
            C["result"]=O;
            G?Z(G):R(C);
          }
          );
        }
        );
      }
      ,f["prototype"]['t_']=function(I){
        var B0=zb;
        if("YSUta"!=="pzMTT"){
          return new Promise(function(R,Z){
            var B1=B0;
            I["loadFunc"](function(H){
              var B2=B1;
              var G={
              }
              ;
              G["config"]=I;
              G["result"]=H;
              R(G);
            }
            ,function(H){
              Z(H);
            }
            );
          }
          );
        }
        else{
          w["gameDataSource"]["isSureWinIn"]=!0x0,M&&V["settingMenuHelper"]["updateBetValues"](),w["generalControllers"]["spinButtonController"]["setIsSureWin"](!0x0),Q["playSfx"](S["GENERAL_AUDIO"]["surewinBtnOn"]);
        }
      }
      ,f["prototype"]['e_']=function(I){
        var B3=zb;
        if("mVyCy"!=="ZRQkx"){
          return new Promise(function(R){
            var B4=B3;
            if("NKNNZ"!=="kTWvg"){
              var Z=I["isLocalized"]?Q["getResourceURL"](I["url"]):I["url"];
              w["release"](Z,I["type"]),R({
                'config':I}
              );
            }
            else{
              var H=this["holder"]["height"];
              if(this["viewHeight"]!==H){
                var G=this["viewHeight"];
                this["viewHeight"]=H;
                var O=this["slotAnchor"];
                if(O){
                  var C=H-G;
                  this["changePositionY"](O*C/0x2);
                }
                else this["reviseVisibleItem"]();
              }
            }
          }
          );
        }
        else{
          this['Mb'](!0x1),this['Sp']["emit"]("SlotMenu.HideBetOptions");
        }
      }
      ,f["prototype"]['s_']=function(I){
        return new Promise(function(R){
          var B5=m;
          I["releaseFunc"]?new Promise(I["releaseFunc"])["then"](function(){
            var B6=B5;
            var Z={
            }
            ;
            Z["config"]=I;
            R(Z);
          }
          ):R({
            'config':I}
          );
        }
        );
      }
      ,f;
    }
    ());
    V["default"]=S,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["ResourceLoader"]=module.exports;
}).call(this);
