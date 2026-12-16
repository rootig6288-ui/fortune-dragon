// Restored from the original Cocos module factory: NormalSlotHandler
(function(){
var w=require;
var Q=module;
var S=exports;

  'use strict';
  var JO=lf;
  if(!cc["_RF"]["push"](Q,"203426RlfZIcoVkq7H6jfmP","NormalSlotHandler")){
    var f={
    }
    ;
    f["value"]=!0x0;
    Object["defineProperty"](S,"__esModule",f),S["NormalSlotHandler"]=S["NORMAL_SLOT_SETUP_PROPERTIES"]=S["SLOT_SCATTER_TYPE"]=void 0x0;
    var I,R,Z=require("./SlotHandler"),H=require("./GNormalStopScroller"),G=require("./Utils"),O=require("./GConstants"),C=require("./SlotProperties");
    var Y={
    }
    ;
    Y["fastSpinMaxSpeed"]=-0x1770;
    Y["fastSpinSpeedUpDuration"]=0x1;
    var p={
    }
    ;
    p["accelerateDuration"]=0.05;
    p["accelerateFactor"]=1.6;
    p["accelerateDistance"]=-0xe6;
    p["bounceDistance"]=0x1e;
    p["bounceDuration"]=0.1;
    p["bounceFactor"]=0x1;
    var N={
    }
    ;
    N["endSpeed"]=-0x740;
    N["bounceDistance"]=-0x19;
    N["bounceDuration"]=0.15;
    N["bounceFactor"]=0x1;
    var y={
    }
    ;
    y["accelerateDuration"]=0.05;
    y["accelerateFactor"]=1.68;
    y["accelerateDistance"]=-0xfc;
    y["bounceDistance"]=0x0;
    y["bounceDuration"]=0x0;
    y["bounceFactor"]=0x0;
    var d={
    }
    ;
    d["endSpeed"]=0x0;
    d["bounceDistance"]=0x0;
    d["bounceDuration"]=0x0;
    d["bounceFactor"]=0x0;
    var x={
    }
    ;
    x["endSpeed"]=0x0;
    x["bounceDistance"]=-0x28;
    x["bounceDuration"]=0.4;
    x["bounceFactor"]=0x1;
    (function(W){
      var JC=JO;
      W[W["NO_FAST_SPIN"]=0x0]="NO_FAST_SPIN",W[W["FAST_SPIN_FOR_ONE_REEL"]=0x1]="FAST_SPIN_FOR_ONE_REEL",W[W["FAST_SPIN_FOR_TWO_REELS"]=0x2]="FAST_SPIN_FOR_TWO_REELS",W[W["FAST_SPIN_FOR_THREE_REELS"]=0x3]="FAST_SPIN_FOR_THREE_REELS";
    }
    (I=S["SLOT_SCATTER_TYPE"]||(S["SLOT_SCATTER_TYPE"]={
    }
    )),function(W){
      var JY=JO;
      W[W["NORMAL"]=0x0]="NORMAL",W[W["RESPIN"]=0x1]="RESPIN";
    }
    (R||(R={
    }
    )),S["NORMAL_SLOT_SETUP_PROPERTIES"]={
      'topExtraBufferRow':0x0,'bottomExtraBufferRow':0x0,'scrollInterval':0.07,'stopScrollInterval':0.3,'respinStopScrollInterval':0.4,'maxSpeed':-0x1110,'turboSpeedFactor':1.67,'blurSpeedFactor':0.9,'unblurSpeedFactor':0.8,'fastSpinConfig':Y,'startScrollerConfig':Object["freeze"](p),'stopScrollerConfig':Object["freeze"](N),'turboStartScrollerConfig':Object["freeze"](y),'interruptScrollStopScrollerConfig':Object["freeze"](d),'fastSpinStopScrollerConfig':Object["freeze"](x)}
    );
    var q=function(W){
      var JN=JO;
      function F(){
        var Jp=m;
        var b=null!==W&&W["apply"](this,arguments)||this;
        return b['P']=R["NORMAL"],b['Nf']=void 0x0,b['Ef']=void 0x0,b['Lf']=!0x1,b['Pf']=void 0x0,b['Rf']=void 0x0,b['Df']=void 0x0,b['Uf']=[],b['kf']=[],b['jf']=void 0x0,b['xf']=void 0x0,b['Wf']=void 0x0,b['Ff']=void 0x0,b['Vf']=void 0x0,b;
      }
      return __extends(F,W),F["prototype"]["init"]=function(b){
        var Jy=JN;
        b=__assign(__assign(__assign({
        }
        ,b),S["NORMAL_SLOT_SETUP_PROPERTIES"]),{
          'getRandomSymbol':this['Jc']["bind"](this),'stopScroller':H["default"]}
        ),W["prototype"]["init"]["call"](this,b),this['jf']=b["fastSpinConfig"],this['xf']=b["fastSpinStopScrollerConfig"];
      }
      ,Object["defineProperty"](F["prototype"],"onReelStop",{
        'set':function(b){
          this['Nf']=b;
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](F["prototype"],"isFreeSpin",{
        'get':function(){
          return this['gl'];
        }
        ,'set':function(b){
          var Jd=JN;
          this['gl']=b,this['kc']["slotItemPool"]["setIsFreeSpin"](b);
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),F["prototype"]['zf']=function(b){
        var Jt=JN;
        this['Nf']&&this['Nf'](b,this['P']===R["RESPIN"]);
      }
      ,F["prototype"]["updateNormalSpinSlotConfig"]=function(){
        var Jx=JN;
        this['qf']=S["NORMAL_SLOT_SETUP_PROPERTIES"]["stopScrollInterval"],this['kc']["setStopScrollerEndSpeed"](0x2,S["NORMAL_SLOT_SETUP_PROPERTIES"]["stopScrollerConfig"]["endSpeed"]),this['kc']["updateNormalSpinSlotHelperConfig"](),this['P']=R["NORMAL"];
      }
      ,Object["defineProperty"](F["prototype"],"isFastSpin",{
        'get':function(){
          var Jq=JN;
          return this["isFastSpinning"];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),F["prototype"]["setOnReelReachesBouncePointCallback"]=function(b){
        var JW=JN;
        this['kc']["setOnScrollerReachesBouncePointCallback"](b);
      }
      ,F["prototype"]["setOnReelReachesLowestPointCallback"]=function(b){
        var Jh=JN;
        this['kc']["setOnScrollerReachesLowestPointCallback"](b);
      }
      ,F["prototype"]["setOnReelReachesSlowDownPointCallback"]=function(b){
        var JF=JN;
        if("CUTlt"!=="CUTlt"){
          this['I']=Y["End"];
          var J=this['gM'];
          this['gM']=void 0x0,J&&J();
        }
        else{
          this['kc']["setOnScrollerReachesSlowDownPointCallback"](b);
        }
      }
      ,F["prototype"]["setLongSpinAudioCallback"]=function(b){
        var Jb=JN;
        this['Kf']=b["first"],this['Yf']=b["second"],this['Jf']=b["third"],this['Qf']=b["stopAllLongSpinAudio"];
      }
      ,F["prototype"]['Xc']=function(b){
        var JJ=JN;
        if("ceZir"==="ceZir"){
          var J=this;
          if(this['Wf']=void 0x0,this['Ff']=0x0,this['xc'])this['Zf']();
          else{
            var E=this['Xf'](function(U,z){
              var Jc=JJ;
              var B=J['kc']["scrollerAtIndex"](U);
              B&&B["updateEndSpeed"](S["NORMAL_SLOT_SETUP_PROPERTIES"]["stopScrollerConfig"]["endSpeed"]),J['xc']?J['Zf']():void 0x0!==J['$f']?(b(U),z&&z()):J['td'](U,b,z);
            }
            ,this['qf'],this['Le']);
            this['sd']=E;
          }
        }
        else{
          Z["__esModule"]=!0x0,x["default"]=void 0x0;
          var U=cc["Class"]({
            'extends':cc["Component"],'editor':!0x1,'properties':{
              'key':{
                'tooltip':'','default':'','notify':function(){
                  this['Yr']();
                }
              }
            }
            ,'onLoad':function(){
              var Je=JJ;
              this['Jr']=this["node"]["getComponent"](cc["Label"]),this['Jr']||(this['Jr']=this["node"]["getComponent"](cc["RichText"])),this['Yr']();
            }
            ,'Yr':function(){
              var JE=JJ;
              var z=this['Jr'];
              z&&(z["string"]=U["I18n"]['t'](this["key"]));
            }
          }
          );
          w["default"]=U,Q["exports"]=S["default"],cc["_RF"]["pop"]();
        }
      }
      ,F["prototype"]['ed']=function(b){
        var JU=JN;
        this['kc']["setReelData"](b),this['nd'](b);
      }
      ,F["prototype"]['Jc']=function(b,J,E,U,z){
        var Jz=JN;
        var B=C["SLOT_INDEX"]["INGOT"],j=C["SLOT_INDEX"]["COINS"];
        return z||Math["random"]()<0.05&&(B=C["SLOT_INDEX"]["WILD"],j=C["SLOT_INDEX"]["SCATTER"]),Math["floor"](Math["random"]()*(j-B))+B;
      }
      ,F["prototype"]['od']=function(){
      }
      ,F["prototype"]['rd']=function(){
        var JB=JN;
        if("srRhv"!=="srRhv"){
          var J=x,E=0x0;
          if(S)for(var U=J;
          U<w["length"]&&!((E+=Q[U]["height"])>=S);
          U++);
          else for(U=J;
          U>=0x0&&!((E+=f[U]["height"])>=J);
          U--);
          return E;
        }
        else{
          this['sd']=void 0x0;
          var b=this['Ef'];
          this['Ef']=void 0x0,b&&b(),this['hd']&&this['hd'](this['xc']);
        }
      }
      ,F["prototype"]['nd']=function(b){
        var Jj=JN;
        this['kf']=[];
        for(var J=0x0;
        J<0x5;
        J++){
          var E=J*C["SLOT_SIZE"]["row"],U=E+C["SLOT_SIZE"]["row"];
          this['kf'][J]=b["slice"](E,U);
        }
        this['ad']();
      }
      ,F["prototype"]['ad']=function(){
        var Jk=JN;
        this['Df']=I["NO_FAST_SPIN"],this['Uf']=[];
        for(var b=0x0,J=0x0;
        J<C["SLOT_SIZE"]["column"];
        J++)b<0x2?this['kf'][J]["includes"](C["SLOT_INDEX"]["SCATTER"])&&b++:this['Uf']["push"](J);
        this['Df']=this['Uf']["length"];
      }
      ,F["prototype"]['ud']=function(b){
        var Jg=JN;
        return!(!this['Uf']["includes"](b+0x1)||this['gl']);
      }
      ,F["prototype"]['ld']=function(b,J){
        var JT=JN;
        if("cWWWQ"!=="iCdws"){
          var E=this,U=b+0x1,z=[];
          this["isFastSpinning"]=!0x0;
          for(var B=function(g){
            var Ju=JT;
            z["push"](function(T){
              var Jr=Ju;
              if("CGLyj"!=="CGLyj"){
                for(var v2=this['$y'],v3=this['cf'],v4=0x0;
                v4<v3["length"];
                v4++)v4!==v2&&(v3[v4]["node"]["opacity"]=0x0);
              }
              else{
                var P=E['Uf'][g],L=E['kc']["scrollerAtIndex"](P),v0=E['jf']["fastSpinSpeedUpDuration"],v1=E['jf']["fastSpinMaxSpeed"];
                L["updateRunTimeConfig"](E['xf']),G["sequenceCallback"](function(v2){
                  E['fd']&&E['fd'](U+g,function(){
                    var Ja=m;
                    if("SZEiB"!=="gSCAy"){
                      v2&&v2();
                    }
                    else{
                      var v3=this["numberContainer"]["width"],v4=this["maxContainerSize"]/v3,v5=v3*this["numberContainer"]["scaleX"];
                      p(v4)&&N["round"](v5)>this["maxContainerSize"]&&(this["numberContainer"]["scale"]=v4);
                    }
                  }
                  );
                }
                ,function(v2){
                  var JP=Jr;
                  if("jnfVQ"==="jnfVQ"){
                    L&&L["changeIdleSpeed"](v0,v1),v2&&v2();
                  }
                  else{
                    p&&N();
                  }
                }
                ,G["delayCallback"](v0),function(v2){
                  var Ji=Jr;
                  L&&L["changeIdleSpeed"](0.85,0.35*v1),v2&&v2();
                }
                ,G["delayCallback"](0.85),function(v2){
                  var JL=Jr;
                  if("pjxxA"!=="fElUO"){
                    E['kc']["setItemsBlur"](!0x1,U+g),J(P),v2&&v2();
                  }
                  else{
                    this['Pu']=Y;
                  }
                }
                )(T);
              }
            }
            ),z["push"](G["delayCallback"](0x1)),z["push"](j['dd']["bind"](j,U+g));
          }
          ,j=this,k=0x0;
          k<this['Uf']["length"];
          k++)B(k);
          this['vd']=G["sequenceCallback"]["apply"](void 0x0,__spread(z))(function(){
            var c0=JT;
            E["isFastSpinning"]=!0x1;
          }
          );
        }
        else{
          return this['xp']["getButtonNode"](Y);
        }
      }
      ,F["prototype"]["setWinPositionData"]=function(b){
        this['Pf']=b;
      }
      ,F["prototype"]['td']=function(b,J,E){
        var c5=JN;
        var U,z=this,B=this['ud'](b),j=function(P){
          var c1=m;
          if("ISadN"==="ISadN"){
            return function(L){
              J(P),L();
            }
            ;
          }
          else{
            this['I']=g["Exiting"];
            var L=this["currentAppState"];
            L&&(L["setExitCallback"](this['H']["bind"](this)),L["forceExit"](N));
          }
        }
        ,k=function(P){
          var c2=m;
          if("xsSUJ"!=="xsSUJ"){
            var L=this;
            this['LC']&&(this["stop"](!0x1),this["displayController"]["displayNumber"](this['jd'],!0x0,function(){
              L['GC']&&L['GC'](L['jd']);
            }
            ));
          }
          else{
            return function(L){
              var c3=c2;
              B?(U&&U(),z['vd']=G["sequenceCallback"](G["delayCallback"](2.5),j(P))(z['ld']["bind"](z,b,J))):z['vd']=G["sequenceCallback"](G["delayCallback"](2.5),j(P))(L);
            }
            ;
          }
        }
        ,g=function(P){
          var c4=m;
          if("yKNIR"==="yKNIR"){
            var L=C["SLOT_SIZE"]["column"]-(b+0x1),v0=function(){
              P&&P();
            }
            ;
            if(B)U&&U(),z['vd']=G["sequenceCallback"](G["delayCallback"](z['qf']),j(C["SLOT_SIZE"]["column"]-L))(z['ld']["bind"](z,b,J));
            else{
              for(var v1=[];
              L>0x0;
              ){
                if("DSxTG"==="XumOa"){
                  return this['Ey'];
                }
                else{
                  var v2=z['qf']+O["LONG_SPIN_REEL_STOP_DELAY"];
                  v1["push"](G["delayCallback"](v2)),v1["push"](j(C["SLOT_SIZE"]["column"]-L)),z['vd']=G["sequenceCallback"](G["delayCallback"](0.25))(v0),L--;
                }
              }
              z['vd']=G["sequenceCallback"]["apply"](void 0x0,__spread(v1))(v0);
            }
          }
          else{
            this["config"]=B?x(P({
            }
            ,w),Q):S;
          }
        }
        ,T=this['sd'];
        switch(this['Ff']>=0x6&&(this['Ff']=0x5),this['Rf']=this['Ff']-this['Wf'],this['Rf']){
          default:B?(this["isFastSpinning"]=!0x0,T&&T(),this['vd']=G["sequenceCallback"](function(P){
            J(b),P();
          }
          ,G["delayCallback"](0.4))(this['ld']["bind"](this,b,J))):(J(b),E&&E());
          break;
          case 0x1:T&&T(),U=G["sequenceCallback"](this['Kf'],k(b),g)(function(){
          }
          );
          break;
          case 0x2:T&&T(),U=G["sequenceCallback"](this['Kf'],k(b),this['Yf'],k(b+0x1),g)(G["emptyFunc"]);
          break;
          case 0x3:T&&T(),U=G["sequenceCallback"](this['Kf'],k(b),this['Yf'],k(b+0x1),this['Jf'],k(b+0x2))(G["emptyFunc"]);
        }
      }
      ,F["prototype"]["setSpinType"]=function(b){
        var c6=JN;
        this['kc']["setSpinType"](b);
      }
      ,F["prototype"]["playShiftSlotEffect"]=function(b){
        var c7=JN;
        if("VpNRd"!=="jjRXA"){
          this['_d']["playEffect"](b);
        }
        else{
          this['kc']["isFreeSpin"](Y);
        }
      }
      ,F;
    }
    (Z["SlotHandler"]);
    S["NormalSlotHandler"]=q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["NormalSlotHandler"]=module.exports;
}).call(this);
