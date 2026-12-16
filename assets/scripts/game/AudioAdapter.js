// Restored from the original Cocos module factory: AudioAdapter
(function(){
var V=require;
var X=module;
var A=exports;

  'use strict';
  var Xl=lf;
  if(!cc["_RF"]["push"](X,"5c3d2SrYLxJYqXl2p30apID","AudioAdapter")){
    if("EkIrL"==="EkIrL"){
      var M={
      }
      ;
      M["value"]=!0x0;
      Object["defineProperty"](A,"__esModule",M);
      var w,Q,S=require("./ResRC"),f=require("./AudioAdapterConstant"),I=require("./AdapterEventEmitter"),R=require("./AudioFactory"),Z=(w=0x0,function(){
        return++w;
      }
      );
      (function(C){
        var XV=Xl;
        C['G']="_audio";
      }
      (Q||(Q={
      }
      )));
      var H={
      }
      ;
      H["load"]=S["load"];
      H["unload"]=S["release"];
      var G=H,O=(function(){
        var Xo=Xl;
        function C(Y){
          var XX=m;
          if("KCoiz"==="KCoiz"){
            var p=this;
            this['T']=!0x1,this['N']=Object["create"](null),this['L']=0x0,this['P']=f["AUDIO_ADAPTER_STATE"]["UNLOADED"],this['R']=!0x1,this["maxInstance"]=f["MAX_INSTANCE_NUMBER"],this['D']=Y["src"],this['U']="number"==typeof Y["volume"]?Y["volume"]:0x1,this['k']="number"==typeof Y["rate"]?Y["rate"]:0x1,this['j']=!!Y["mute"],this['W']=!!Y["loop"],this['F']=Y["sprite"],this['V']=Y["loader"]||G,this["factory"]=Y["soundFactory"]||new R["default"]();
            var N=Y["eventEmitter"]||new I["default"]();
            this['on']=function(y,d,x,q){
              null!=x&&x in p['N']==0x0||N['on'](y,d,x,q);
            }
            ,this["off"]=N["off"]["bind"](N),this["once"]=function(y,d,x){
              var XA=XX;
              if("MBaXy"==="fdDDQ"){
                this[M['_s']]['a']=N["opacity"];
                var q=this[w['_s']]["lerp"](this[Q['ps']],S);
                f["opacity"]=q['a'],q['a']=0xff,x["color"]=q;
              }
              else{
                null!=x&&x in p['N']==0x0||N["once"](y,d,x);
              }
            }
            ,this['q']=N["emit"]["bind"](N),Y["preload"]&&setTimeout(this["load"]["bind"](this),0x0);
          }
          else{
            this["node"]["opacity"]=0x0;
          }
        }
        return C["prototype"]["load"]=function(){
          var XM=Xo;
          this['P']!==f["AUDIO_ADAPTER_STATE"]["LOADED"]&&this['P']!==f["AUDIO_ADAPTER_STATE"]["LODING"]&&(this['V']["load"](this['D'],this['K']["bind"](this)),this['P']=f["AUDIO_ADAPTER_STATE"]["LODING"]);
        }
        ,C["prototype"]['K']=function(Y,p){
          var Xs=Xo;
          if("mMkGr"!=="mMkGr"){
            if(!this['Is']){
              this['Is']=!0x0;
              var N=cc["Camera"]["main"],y=this['Os'];
              this['Ms']["setup"](N["node"],y);
            }
            this['Ms']["play"](O,V);
          }
          else{
            Y?(this['q'](f["AUDIO_ADAPTER_EVENT"]["LOAD_ERROR"],void 0x0,Y["message"]||Y),this['R']=!0x1,this['P']=f["AUDIO_ADAPTER_STATE"]["UNLOADED"]):(this['P']=f["AUDIO_ADAPTER_STATE"]["LOADED"],p&&(this['Y']=p[Q['G']]),this['q'](f["AUDIO_ADAPTER_EVENT"]["LOADED"]),this['R']&&this["unload"]());
          }
        }
        ,C["prototype"]["unload"]=function(){
          var Xw=Xo;
          this['P']!==f["AUDIO_ADAPTER_STATE"]["UNLOADED"]&&(this['P']!==f["AUDIO_ADAPTER_STATE"]["LODING"]?(0x0!==this['L']&&this["stop"](),this['Y']=void 0x0,this['V']["unload"](this['D']),this['R']=!0x1,this['P']=f["AUDIO_ADAPTER_STATE"]["UNLOADED"]):this['R']=!0x0);
        }
        ,C["prototype"]["play"]=function(Y){
          var XQ=Xo;
          var p=this;
          if(this['P']!==f["AUDIO_ADAPTER_STATE"]["LOADED"])throw Error("Audio Adapter:: play : audio not yet loaded!");
          var N="number"==typeof Y,y=!N&&"string"==typeof Y;
          if(this['T']||N)return this["resume"](Y),N?Y:-0x1;
          var x=this['N'];
          if(this['L']>=this["maxInstance"]){
            var q=void 0x0;
            for(var W in x){
              q=W;
              break;
            }
            var F=this['N'][q];
            F["stop"](),delete this['N'][q],this['L']--,this["off"](q),this["addAudioToPool"](F);
          }
          var b=this["getAudioFromPool"]();
          var J={
          }
          ;
          J["loop"]=this['W'];
          J["muted"]=this['j'];
          J["volume"]=this['U'];
          J["rate"]=this['k'];
          b["reset"](J);
          var E=y&&this['F']?this['F'][Y]:void 0x0,U=0x0,z=0x0;
          E&&(U=E["from"],z=E['to']-U);
          var B=Z();
          return b["play"](U,z),b["once"](shell["WebAudioEvent"]["ENDED"],function(){
            var XS=XQ;
            if(!p['N'][B])throw Error("AudioAdapter :: play : audio doesn't exist on this adapter anymore");
            delete p['N'][B],p['L']--,p['q'](f["AUDIO_ADAPTER_EVENT"]["END"],B,void 0x0,!0x0),p["addAudioToPool"](b);
          }
          ),x[B]=b,this['L']++,this['q'](f["AUDIO_ADAPTER_EVENT"]["PLAY"],B),B;
        }
        ,C["prototype"]["stop"]=function(Y){
          var Xf=Xo;
          if(this['P']!==f["AUDIO_ADAPTER_STATE"]["LOADED"])throw Error("Audio Adapter :: stop : Attemp to stop not loaded audio!");
          if(0x0!==this['L'])if("number"==typeof Y)(N=this['N'][Y])&&(delete this['N'][Y],this['L']--,N["stop"](),this['q'](f["AUDIO_ADAPTER_EVENT"]["STOP"],Y,void 0x0,!0x0),this["addAudioToPool"](N));
          else{
            for(var p in this['N']){
              var N;
              (N=this['N'][p])["stop"](),this['q'](f["AUDIO_ADAPTER_EVENT"]["STOP"],+p,void 0x0,!0x0),this["addAudioToPool"](N);
            }
            this['N']=Object["create"](null),this['L']=0x0;
          }
        }
        ,C["prototype"]["pause"]=function(Y){
          var Xn=Xo;
          if("number"==typeof Y)(N=this['N'][Y])&&N["playing"]&&(N["pause"](),this['q'](f["AUDIO_ADAPTER_EVENT"]["PAUSE"],Y));
          else{
            if("dBYjI"==="dBYjI"){
              if(this['T']=!0x0,0x0===this['L'])return;
              for(var p in this['N']){
                if("zexEz"==="MIbbw"){
                  'use strict';
                  var y={
                  }
                  ;
                  y["value"]=!0x0;
                  cc["_RF"]["push"](w,"d7af7yj0OxMqZa0P2+9ESqP","SlotGameConstants")||(Q["defineProperty"](S,"__esModule",y),f["DEFAULT_AUTO_SPIN_DELAY_TIME"]=Q["TOTAL_WIN_DISMISS_TIME"]=I["BIG_WIN_DISMISS_TIME"]=void 0x0,R["BIG_WIN_DISMISS_TIME"]=0x6,Z["TOTAL_WIN_DISMISS_TIME"]=0x6,H["DEFAULT_AUTO_SPIN_DELAY_TIME"]=0.3,cc["_RF"]["pop"]());
                }
                else{
                  var N;
                  (N=this['N'][p])["playing"]&&(N["pause"](),this['q'](f["AUDIO_ADAPTER_EVENT"]["PAUSE"],+p));
                }
              }
            }
            else{
              this['dh']!==V&&(this['dh']=X,this["getMaterial"](0x0)["setProperty"]("texture",A));
            }
          }
        }
        ,C["prototype"]["resume"]=function(Y){
          var XI=Xo;
          if("number"==typeof Y)(N=this['N'][Y])&&N["paused"]&&(N["resume"](),this['q'](f["AUDIO_ADAPTER_EVENT"]["RESUME"],Y));
          else{
            if(this['T']=!0x1,0x0===this['L'])return;
            for(var p in this['N']){
              var N;
              (N=this['N'][p])["paused"]&&(N["resume"](),this['q'](f["AUDIO_ADAPTER_EVENT"]["RESUME"],+p));
            }
          }
        }
        ,C["prototype"]["setMute"]=function(Y,p){
          var XR=Xo;
          if("number"==typeof p)(y=this['N'][p])&&y["muted"]!==Y&&(y["muted"]=Y,this['q'](f["AUDIO_ADAPTER_EVENT"]["MUTE"],p));
          else{
            if("tuLbF"!=="SMirc"){
              if(this['j']=Y,0x0===this['L'])return;
              for(var N in this['N']){
                if("PjIEP"==="PjIEP"){
                  var y;
                  (y=this['N'][N])["muted"]!==Y&&(y["muted"]=Y,this['q'](f["AUDIO_ADAPTER_EVENT"]["MUTE"],+N));
                }
                else{
                  var d=new cc["Node"]("slot_item"),x=new cc["Node"]("sprite");
                  x["parent"]=d;
                  var q=x["addComponent"](cc["Sprite"]);
                  q["sizeMode"]=cc["Sprite"]["SizeMode"]["RAW"],q["trim"]=!0x1;
                  var W=d["addComponent"](this["slotItemConstructor"]);
                  var F={
                  }
                  ;
                  F["sprite"]=q;
                  F["normalScale"]=this["normalScale"];
                  F["blurScale"]=this["blurScale"];
                  F["getSymbolZOrder"]=this["getSymbolZOrder"];
                  return W["init"](F),W;
                }
              }
            }
            else{
              if(!(S=M["get"]())){
                var d=this["templates"][f];
                Q=cc["instantiate"](d);
              }
              Q["lv_type"]=S;
            }
          }
        }
        ,C["prototype"]["isMute"]=function(Y){
          var XZ=Xo;
          if("number"==typeof Y){
            var p=this['N'][Y];
            return!!p&&p["muted"];
          }
          return this['j'];
        }
        ,C["prototype"]["setVolume"]=function(Y,p){
          var XH=Xo;
          if("pZwJt"==="bjLEo"){
            var d=function(){
              Z&&H();
            }
            ;
            if(Q["dataSource"]["transactionModel"]["stateTransitionTo"]===S["SpinType"]["FREESPIN"]){
              var x=new Z["ToFreeSpinTransition"]();
              var q={
              }
              ;
              q["generalControllers"]=H["generalControllers"];
              q["bonusControllers"]=G["bonusControllers"];
              q["loadingController"]=O['Zt'];
              x["run"](q,function(){
                var XG=XH;
                x["destroy"](),d();
              }
              );
            }
            else d();
          }
          else{
            if("number"==typeof p)(y=this['N'][p])&&y["volume"]!==Y&&(y["volume"]=Y,this['q'](f["AUDIO_ADAPTER_EVENT"]["VOLUME"],p));
            else{
              if(this['U']=Y,0x0===this['L'])return;
              for(var N in this['N']){
                var y;
                (y=this['N'][N])["volume"]!==Y&&(y["volume"]=Y,this['q'](f["AUDIO_ADAPTER_EVENT"]["VOLUME"],+N));
              }
            }
          }
        }
        ,C["prototype"]["getVolume"]=function(Y){
          var XO=Xo;
          if("number"==typeof Y){
            if("qBGvb"!=="qBGvb"){
              this["content"]["off"](cc["Node"]["EventType"]["POSITION_CHANGED"],this['Ho'],this),this["autoSnap"]&&this["node"]["off"]("scroll-ended",this['xo'],this),this["node"]["off"](cc["Node"]["EventType"]["SIZE_CHANGED"],this['yi'],this);
            }
            else{
              var p=this['N'][Y];
              return p?p["volume"]:0x0;
            }
          }
          return this['U'];
        }
        ,C["prototype"]["getInstantVolume"]=function(Y){
          var XC=Xo;
          if("dHClb"==="KmVWv"){
            var N,y=(R=Z(H({
            }
            ,G),O))["containerNode"],d=C["slotSize"]?Y["slotSize"]:y["getContentSize"](),x=d["width"],q=d["height"],W=new cc["Node"]("slot_scroller");
            if(p["dontGenerateMask"])W["parent"]=y,W["width"]=x,W["height"]=q;
            else{
              var F=F(b({
              }
              ,J),f["maskMargin"]),b=new cc["Node"]("slot_mask");
              b["parent"]=y,b["width"]=x+F["left"]+F["right"],b["height"]=q+F['up']+F["down"],b['x']=(F["right"]-F["left"])/0x2,b['y']=(F['up']-F["down"])/0x2,(N=b["addComponent"](cc["Mask"]))["type"]=cc["Mask"]["Type"]["RECT"],N["inverted"]=!0x1,W["parent"]=b,W["width"]=x,W["height"]=q,W['x']=-b['x'],W['y']=-b['y'];
            }
            for(var J=q["numberOfColumn"],L=x/J,v0=(L-x)/0x2,v1=[],v2=0x0;
            v2<J;
            v2++)v1[v2]=new W["slotView"](W,v0+L*v2);
            return{
              'mask':N,'slotScrollerController':W["addComponent"](W["slotScrollerController"]),'slotViews':v1}
            ;
          }
          else{
            var p=this['N'][Y];
            return p?p["instantVolume"]:0x0;
          }
        }
        ,C["prototype"]["fade"]=function(Y,p,N,y){
          var XY=Xo;
          var d=this;
          if(this['P']!==f["AUDIO_ADAPTER_STATE"]["LOADED"])throw Error("Audio Adpater :: fade : Audio not loaded!");
          if(0x0!==this['L'])if("number"==typeof y){
            var x=this['N'][y];
            x&&(x["off"](shell["WebAudioEvent"]["FADED"]),x["once"](shell["WebAudioEvent"]["FADED"],function(){
              var Xp=XY;
              if("BIJKT"!=="kNkyt"){
                d['q'](f["AUDIO_ADAPTER_EVENT"]["FADED"],y);
              }
              else{
                w["bonusGameBg"]["opacity"]=0xff,Q["leftBonusMask"]["opacity"]=0xff,S["rightBonusMask"]["opacity"]=0xff,f["leftBonusMask"]['x']=-0x101,d["rightBonusMask"]['x']=0x101,I["setMaskType"](!0x0),R["multiplierMask"]["node"]["setPosition"](Z),H["setMultiplierVisible"]();
              }
            }
            ),x["fade"](Y,p,N));
          }
          else{
            this['U']=p;
            var q=function(b){
              var XN=XY;
              var J=W['N'][b];
              J["off"](shell["WebAudioEvent"]["FADED"]),J["once"](shell["WebAudioEvent"]["FADED"],function(){
                var Xy=XN;
                d['q'](f["AUDIO_ADAPTER_EVENT"]["FADED"],+b);
              }
              ),J["fade"](Y,p,N);
            }
            ,W=this;
            for(var F in this['N'])q(F);
          }
        }
        ,C["prototype"]["setLoop"]=function(Y,p){
          var Xd=Xo;
          if("OatOz"!=="lKAYZ"){
            if("number"==typeof p)(y=this['N'][p])&&(y["loop"]=Y);
            else{
              if(this['W']=Y,0x0===this['L'])return;
              for(var N in this['N']){
                if("nirpG"==="GXHBT"){
                  if(void 0x0===I&&(R=!0x0),!(Z<0x0||H<0x0)){
                    if(W===R)return F&&this["displayController"]["clear"](),void this["displayController"]["displayNumber"](b,!0x0,J);
                    this['xd']=f,this['Nd']=y,this['jd']=E,this['Sf']=this["rollDuration"],this['ah']=0x0,U&&this["displayController"]["clear"](),this["displayController"]["displayNumber"](z,!0x1),this["enabled"]=!0x0;
                  }
                }
                else{
                  var y;
                  (y=this['N'][N])["loop"]=Y;
                }
              }
            }
          }
          else{
            V-=0x1,X["updateAutoSpinCount"](A);
          }
        }
        ,C["prototype"]["isLoop"]=function(Y){
          var Xt=Xo;
          if("number"==typeof Y){
            var p=this['N'][Y];
            return!!p&&p["loop"];
          }
          return this['W'];
        }
        ,C["prototype"]["setRate"]=function(Y,p){
          var Xx=Xo;
          if("number"==typeof p)(y=this['N'][p])&&(y["rate"]=Y);
          else{
            if(this['k']=Y,0x0===this['L'])return;
            for(var N in this['N']){
              var y;
              (y=this['N'][N])["rate"]=Y;
            }
          }
        }
        ,C["prototype"]["getRate"]=function(Y){
          var Xq=Xo;
          if("QlvSQ"!=="TmtdG"){
            if("number"==typeof Y){
              var p=this['N'][Y];
              if(p)return p["rate"];
            }
            return this['k'];
          }
          else{
            this["activeNumberDisplayNode"]["active"]=!0x0,this["inactiveNumberDisplayNode"]["active"]=!0x1,this["inactiveFSNumberDisplayNode"]["active"]=!0x1;
          }
        }
        ,C["prototype"]["isPlaying"]=function(Y){
          var XW=Xo;
          if("number"==typeof Y){
            if("elTuA"!=="lbpOt"){
              var p=this['N'][Y];
              return void 0x0!==p&&p["playing"];
            }
            else{
              void 0x0===Q&&(S=!0x0),void 0x0===f&&(Q=!0x0),this["settingInfoFooter"]["updateWinAmount"](I,R,Z),this['Sp']["emit"]("SlotMenu.UpdateWinAmount",H),this['Rb']({
                'totalWin':G["toDecimalWithExp"](O,0x2)}
              );
            }
          }
          return this['L']>0x0&&!0x1===this['T'];
        }
        ,C["prototype"]["getDuration"]=function(Y){
          var Xh=Xo;
          if("ONKdS"!=="ONKdS"){
            var N=S[f];
            N["node"]["parent"]=this["content"],this['nC'](Q);
            var q=N["tabBarItem"];
            if(!(q&&q instanceof I["default"])){
              var W=N["title"];
              (q=cc["instantiate"](this["tabBarItemPrefab"])["getComponent"](p["default"]))["init"](W,void 0x0,void 0x0,N),N["tabBarItem"]=q;
            }
            q["selectAction"]=this['oC']["bind"](this,H,G),O["push"](q),N["enabled"]=C===Y;
          }
          else{
            if("number"==typeof Y){
              var p=this['N'][Y];
              if(p)return p["duration"];
            }
            else if(this['Y'])return this['Y']["duration"];
            return 0x0;
          }
        }
        ,C["prototype"]["getState"]=function(){
          return this['P'];
        }
        ,C["prototype"]["getCurrentTime"]=function(Y){
          var XF=Xo;
          var p=this['N'][Y];
          return p?p["currentTime"]:0x0;
        }
        ,C["prototype"]["seek"]=function(Y,p){
          var Xb=Xo;
          if("mXrCF"==="sYZQj"){
            this['ls']();
          }
          else{
            var N=this;
            if(this['P']!==f["AUDIO_ADAPTER_STATE"]["LOADED"])throw Error("Audio Adapter:: seek : audio not yet loaded!");
            if(0x0!==this['L'])if("number"==typeof p){
              var y=this['N'][p];
              y&&(y["once"](shell["WebAudioEvent"]["SEEK"],function(){
                var XJ=Xb;
                if("qOVua"==="qOVua"){
                  N['q'](f["AUDIO_ADAPTER_EVENT"]["SEEK"],p);
                }
                else{
                  var W=O["generalControllers"]["spinButtonController"];
                  V?W["node"]["pauseSystemEvents"](!0x0):W["node"]["resumeSystemEvents"](!0x0);
                }
              }
              ),y["seek"](Y),y["off"](shell["WebAudioEvent"]["SEEK"]));
            }
            else{
              if(0x0===this['L'])return;
              this['T']=!0x1;
              var d=__assign({
              }
              ,this['N']),x=function(W){
                var Xc=Xb;
                var F=d[W];
                F["once"](shell["WebAudioEvent"]["SEEK"],function(){
                  var Xe=Xc;
                  N['q'](f["AUDIO_ADAPTER_EVENT"]["SEEK"],+W);
                }
                ),F["seek"](Y),F["off"](shell["WebAudioEvent"]["SEEK"]);
              }
              ;
              for(var q in d)x(q);
            }
          }
        }
        ,C["prototype"]["getAudioFromPool"]=function(){
          var XE=Xo;
          return this["factory"]["get"]()||new shell["WebAudio"](this['Y']);
        }
        ,C["prototype"]["addAudioToPool"]=function(Y){
          var XU=Xo;
          Y["reset"](),Y["removeAll"](),this["factory"]["put"](Y)||Y["destroy"]();
        }
        ,C["prototype"]["stereo"]=function(){
        }
        ,C["getNewId"]=Z,C;
      }
      ());
      A["default"]=O,cc["_RF"]["pop"]();
    }
    else{
      for(var C=this["layoutSetting"]["spacingTop"]+this["layoutSetting"]["spacingBottom"],Y=this["outerCellsMatrix"][Q]["itemCount"]-0x1;
      0x0<S;
      )if(Y>=0x0)this['Co'](this["outerCellsMatrix"][f][Y]),Y--;
      else{
        if(this["contentLayout"]["paddingLeft"]+=this["outerCellsMatrix"][C]["width"]+this["layoutSetting"]["spacingX"],this["outerCellsMatrix"][Y]["freeHeight"]=this["viewSize"]["height"]-C,(p+=0x1)>=this["outerCellsMatrix"]["length"]-0x1||!this["outerCellsMatrix"][N][0x0])return;
        Y=this["outerCellsMatrix"][y]["itemCount"]-0x1,d=-0x1*this["content"]['x']-this["contentLayout"]["paddingLeft"]-this["outerCellsMatrix"][x]["width"];
      }
    }
  }

window.__FD_MODULES["AudioAdapter"]=module.exports;
}).call(this);
