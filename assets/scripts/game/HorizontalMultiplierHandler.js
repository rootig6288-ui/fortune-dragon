// Restored from the original Cocos module factory: HorizontalMultiplierHandler
(function(){
var X=require;
var A=module;
var M=exports;

  'use strict';
  var p5=lf;
  if(!cc["_RF"]["push"](A,"ece73eEP4lBRbomIjabVrXM","HorizontalMultiplierHandler")){
    var w={
    }
    ;
    w["value"]=!0x0;
    Object["defineProperty"](M,"__esModule",w),M["horizontalMultiplierHandler"]=void 0x0;
    var Q={
    }
    ;
    Q["accelerateDuration"]=0.1;
    Q["accelerateFactor"]=0.8;
    Q["accelerateDistance"]=-0x64;
    Q["bounceDistance"]=0x14;
    Q["bounceDuration"]=0.1;
    Q["bounceFactor"]=0x1;
    var I=require("./GConstants"),R=require("./GSlotTransactionModel"),Z=require("./GNormalStopScroller"),H=require("./GDataSource"),G=require("./SlotGenerator"),O=require("./SlotHelper"),C=require("./SettingMenuHelper"),Y=require("./Utils"),N=require("./SlotProperties"),x=require("./GUtils"),q=require("./SymbolImageHandler"),W=require("./MultiplierSlotHelper"),F=require("./GSlotDataHandler"),J=require("./MultiplierSlotView"),E=require("./MSlotItemPool"),U=require("./MSlotItem"),z=Object["freeze"](Q),B=Object["freeze"]({
      'accelerateDuration':0.1*I["TURBO_MODE_SPEED_FACTOR"],'accelerateFactor':1.2*I["TURBO_MODE_SPEED_FACTOR"],'accelerateDistance':-0x1f4*I["TURBO_MODE_SPEED_FACTOR"],'bounceDistance':0x14,'bounceDuration':0.1,'bounceFactor':0.5}
    ),j=new(function(){
      var p6=p5;
      function k(){
        this['kc']=void 0x0,this['ie']=void 0x0,this['jc']=0x0,this['xc']=!0x1,this['Wc']=!0x0,this['Fc']=[0x0,0x0,0x0,0x0,0x0],this['Vc']=!0x0,this['zc']=void 0x0,this['qc']=void 0x0;
      }
      return k["prototype"]["setFastStop"]=function(T){
        void 0x0===T&&(T=!0x0),this['xc']=T;
      }
      ,k["prototype"]["setSlotItemsVisible"]=function(T,P){
        var p7=p6;
        if("bsxHC"!=="bsxHC"){
          N&&Q();
        }
        else{
          var L,v0=this['Kc'](P);
          return(L=this['kc'])["setItemsVisible"]["apply"](L,__spread([T],v0));
        }
      }
      ,k["prototype"]["getFastStop"]=function(){
        return this['xc'];
      }
      ,k["prototype"]["getSlotItemsWorldPosition"]=function(T){
        var p8=p6;
        if("qHrxa"!=="qHrxa"){
          this[L['wh']](w,Q,z["PT_CORNER"]),this[x['Mh']]=R,this[I['Ih']]=R;
        }
        else{
          var P,L=this['Kc'](T);
          return(P=this['kc'])["getItemsWorldPositionAR"]["apply"](P,__spread(L));
        }
      }
      ,k["prototype"]["getFormattedData"]=function(T){
        var p9=p6;
        if("rVKPk"==="rVKPk"){
          return this['kc']["getFormattedData"](T);
        }
        else{
          this["name"]="UI State",this["uiStateStatus"]=X["Ready"],this["setDataSource"](A),this["setControllerPool"](Z),this["setExitCallback"](M),this["onReady"]();
        }
      }
      ,k["prototype"]["getSlotItemByIndices"]=function(T){
        var pv=p6;
        if("HwAxg"==="HwAxg"){
          var P;
          T||(T=[]);
          var L=this['Kc'](T);
          return(P=this['kc']["slotItemHandler"])["getSlotItems"]["apply"](P,__spread(L));
        }
        else{
          this["showProgressBarAniamtion"](function(){
            X&&A();
          }
          );
        }
      }
      ,Object["defineProperty"](k["prototype"],"slotHelper",{
        'get':function(){
          return this['kc'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),k["prototype"]["init"]=function(T,P,L,v0,v1,v2){
        var pK=p6;
        var v3=this;
        this['qc']=v1,this['ie']=T;
        var v4=T["stateTransitionTo"],v5=T["multiplierTrain"],v6=cc["size"](L["height"],L["width"]);
        P["width"]=L["width"]*I["NUMBER_OF_TRAIN_COLUMN"],P["height"]=L["height"]*I["NUMBER_OF_TRAIN_ROW"];
        var v7={
        }
        ;
        v7["dontGenerateMask"]=!0x0;
        v7["containerNode"]=P;
        v7["numberOfColumn"]=I["NUMBER_OF_TRAIN_COLUMN"];
        v7["slotView"]=J["default"];
        var v8=this['kc']=new W["default"](),v9=new E["default"](),vv=G["generateSlot"](v7);
        var vK={
        }
        ;
        vK["accelerateDuration"]=0.1;
        vK["accelerateFactor"]=1.6;
        vK["accelerateDistance"]=-0xe6;
        vK["bounceDistance"]=0x28;
        vK["bounceDuration"]=0.1;
        vK["bounceFactor"]=1.22;
        var vD={
        }
        ;
        vD["maxSpeed"]=-0x1110;
        var vm={
        }
        ;
        vm["endSpeed"]=-0x7d0;
        vm["bounceDistance"]=-0x28;
        vm["bounceDuration"]=0.2;
        vm["bounceFactor"]=0x1;
        v8["init"]({
          'isHorizontal':!0x0,'slotItem':U["default"],'slotItemPool':v9,'spinType':v4,'numberOfColumn':I["NUMBER_OF_TRAIN_COLUMN"],'numberOfRow':I["NUMBER_OF_TRAIN_ROW"],'topBufferRow':0x0,'bottomBufferRow':0x0,'sortBottomItemToFront':!0x0,'getSymbolZOrder':x["getSymbolZOrder"],'startScrollerConfig':__assign(__assign({
          }
          ,Object["freeze"](vK)),vD),'stopScrollerConfig':__assign(__assign({
          }
          ,Object["freeze"](vm)),{
            'maxSpeed':I["MULTIPLIER_SCROLL_SPEED"]}
          ),'reelData':this['Yc'](v5),'symbolSize':v6,'normalSymbolScale':N["NORMAL_SYMBOL_SCALE"],'blurSymbolScale':N["BLUR_SYMBOL_SCALE"],'slotViews':vv["slotViews"],'slotScrollerController':vv["slotScrollerController"],'normalSymbolSpriteFrame':q["symbolImageHandler"]["symbolImages"],'blurSymbolSpriteFrame':q["symbolImageHandler"]["blurSymbolImages"],'getRandomSymbol':this['Jc']["bind"](this),'runScroller':this['Qc']["bind"](this),'slotDataHandler':new F["default"](),'stopScroller':Z["default"],'getSymbolSize':function(vl){
            var pD=pK;
            return cc["size"](0x1,Math["floor"](vl%0x3e8/0x64)+0x1);
          }
        }
        ),v0&&v8["setOnReelStopCallback"](function(vl){
          v0(vl,v3['xc']);
        }
        ),v8["setOnSlotStopCallback"](function(){
          var pm=pK;
          if("jOZNl"!=="jgfmj"){
            var vl=v3['zc'];
            v3['zc']=void 0x0,vl&&Y["delayCallback"](0.1)(vl);
          }
          else{
            if("number"==typeof N){
              var vV=this['N'][v7];
              if(vV)return vV["duration"];
            }
            else if(this['Y'])return this['Y']["duration"];
            return 0x0;
          }
        }
        ),this["onReelReachBottomCallback"]=v2,v8["setOnReelReachBottomCallback"](this["onReelReachBottomCallbackWrapper"]["bind"](this)),vv["slotScrollerController"]["node"]["parent"]["angle"]=-0x5a;
      }
      ,k["prototype"]["spin"]=function(T,P){
        var pl=p6;
        void 0x0===P&&(P=!0x1);
        var L=this['kc'];
        this['jc']=Date["now"](),this['Wc']=!0x0;
        var v0=I["MULTIPLIER_SCROLL_SPEED"],v1=z;
        this["isTurboMode"]()?(v0*=I["TURBO_SPEED_FACTOR"],v1=B):this["isFreeSpinTurboMode"]()&&(v0*=I["TURBO_MODE_SPEED_FACTOR"],v1=B);
        var v2={
        }
        ;
        v2["maxSpeed"]=v0;
        var v3={
        }
        ;
        v3["maxSpeed"]=v0;
        for(var v4=0x0;
        v4<I["NUMBER_OF_TRAIN_COLUMN"];
        v4++)L["setStartScrollerConfig"](v4,__assign(v2,v1)),L["setStopScrollerConfig"](v4,v3);
        this["postSetMustEmptySlot"](),L["setSpinType"](T),L["startScroll"]();
      }
      ,k["prototype"]["stopSpin"]=function(T){
        var pV=p6;
        if("kJMbu"==="NNrFf"){
          var L=X[A],v0=L["indexOf"](Z);
          if(-0x1===v0)throw M("Audio Manager :: unRegisterAudio : audio not found");
          L["splice"](v0,0x1);
        }
        else{
          var P=this['kc'];
          this['xc']?(this["instantStopScroll"](),this['zc']=T):(P["stopScroll"](),T());
        }
      }
      ,k["prototype"]["instantStopScroll"]=function(){
        var pA=p6;
        var T=this;
        if(this['Wc']){
          this['xc']=!0x0,this['Wc']=!0x1;
          var P=this['kc'],L=function(){
            var pX=m;
            if("cUHom"!=="cUHom"){
              if(this['FC']()){
                this['Ds']=v1["playing"],this['GC']=M,this["displayController"]["clear"](),this['AC']=0x0,this['QM']=0x0,this['FM']=0x0,this['jd']=v3;
                var v3=this['KM'];
                this['ZM']=this['VM']=v3/this['UM'];
              }
            }
            else{
              P["instantStopScroll"]();
              var v2=H["gameDataSource"]["transactionModel"]["multiplierTrain"];
              T["reloadData"](v2),T['qc']&&T['qc'](T["slotHelper"]["slotItemHandler"]["getSlotItems"]());
            }
          }
          ;
          if(P["getSlotState"]()===O["SlotState"]["START"]){
            if("UYsLP"!=="UYsLP"){
              var v2=Q["get"]("common")["JSONSerializer"];
              X["exports"]["JSONSerializer"]=v2,A["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
            }
            else{
              var v0,v1=(Date["now"]()-this['jc'])/0x3e8;
              if(v0=C["settingMenuHelper"]["turboSpinOn"]||this['xc']?I["TURBO_SPIN_TIME"]-v1:I["FAST_STOP_DELAY"]-v1)return void Y["delayCallback"](v0)(L);
            }
          }
          P["getSlotState"]()!==O["SlotState"]["IDLE"]&&L();
        }
      }
      ,k["prototype"]["postSetMustEmptySlot"]=function(){
        var po=p6;
        var train=H["gameDataSource"]["transactionModel"]["multiplierTrain"];
        this['Vc']=!isBlankMultiplierTrain(train)&&train["length"]%0x2!==0x0;
      }
      ,k["prototype"]["preSetMustEmptySlot"]=function(T){
        var pM=p6;
        this["slotHelper"]["setIsOddItemEmptySlot"](!isBlankMultiplierTrain(T)&&T["length"]%0x2!==0x0);
      }
      ,k["prototype"]["reloadData"]=function(T){
        var ps=p6;
        this["preSetMustEmptySlot"](T);
        var P=this['kc'],L=this['Yc'](T);
        P["setReelData"](L),P["reloadSlot"]();
      }
      ,k["prototype"]["setReelData"]=function(T){
        var pw=p6;
        this["preSetMustEmptySlot"](T);
        var P=this['kc'],L=this['Yc'](T);
        P["setReelData"](L);
      }
      ,k["prototype"]["isTurboMode"]=function(){
        var pQ=p6;
        if("lxwDm"!=="MAsfu"){
          return C["settingMenuHelper"]["turboSpinOn"]&&!this["isFreeSpin"]();
        }
        else{
          if(!Y)return 0x0===J?cc["rotateTo"](N,-j):cc["sequence"](cc["delayTime"](q*x),cc["rotateTo"](q-W*O,-F));
          var P=E(J);
          return 0x0===P?cc["rotateTo"](I,-E)["easing"](P):cc["sequence"](cc["delayTime"](U*z),cc["rotateTo"](B-j*k,-B)["easing"](P));
        }
      }
      ,k["prototype"]["isFreeSpinTurboMode"]=function(){
        var pS=p6;
        return C["settingMenuHelper"]["turboSpinOn"]&&this["isFreeSpin"]();
      }
      ,k["prototype"]["isFreeSpin"]=function(){
        var pf=p6;
        return H["gameDataSource"]["transactionModel"]["stateTransitionFrom"]===R["SpinType"]["FREESPIN"];
      }
      ,k["prototype"]["setFreeSpin"]=function(T){
        var pn=p6;
        this['kc']["isFreeSpin"](T);
      }
      ,k["prototype"]["fastStop"]=function(){
        var pI=p6;
        this['xc']=!0x0,this["instantStopScroll"]();
      }
      ,k["prototype"]['Qc']=function(T,P){
        var pR=p6;
        return T===O["SlotState"]["START"]?this['Zc'](P):T===O["SlotState"]["STOP"]?this['Xc'](P):void 0x0;
      }
      ,k["prototype"]['Zc']=function(T){
        T(0x0);
      }
      ,k["prototype"]['Xc']=function(T){
        var pZ=p6;
        this['xc']?this['Wc']&&this["instantStopScroll"]():T(0x0);
      }
      ,k["prototype"]['Yc']=function(T){
        var pH=p6;
        if(0x0===T["length"])return T;
        // A blank result still occupies the center of the nine-slot display.
        // Neighbor multipliers decorate the sphere; the selected result stays NONE.
        if(isBlankMultiplierTrain(T))return [N["SLOT_INDEX"]["NONE"],N["SLOT_INDEX"]["MULTIPLIER_TWO"],N["SLOT_INDEX"]["NONE"],N["SLOT_INDEX"]["MULTIPLIER_TWO"],N["SLOT_INDEX"]["NONE"],N["SLOT_INDEX"]["MULTIPLIER_TWO"],N["SLOT_INDEX"]["NONE"],N["SLOT_INDEX"]["MULTIPLIER_TWO"],N["SLOT_INDEX"]["NONE"]];
        var P=T,L=P["slice"](0x0,P["length"]);
        L["reverse"]();
        for(var v0=0x0;
        v0<L["length"];
        v0++)switch(L[v0]){
          case 0x2:L[v0]=N["SLOT_INDEX"]["MULTIPLIER_TWO"];
          break;
          case 0x5:L[v0]=N["SLOT_INDEX"]["MULTIPLIER_FIVE"];
          break;
          case 0xa:L[v0]=N["SLOT_INDEX"]["MULTIPLIER_TEN"];
        }
        if(L["length"]%0x2==0x0){
          if("CMVjD"!=="CMVjD"){
            N&&Q();
          }
          else{
            for(0x2===L["length"]&&(L["unshift"](N["SLOT_INDEX"]["MULTIPLIER_TWO"]),L["push"](N["SLOT_INDEX"]["MULTIPLIER_TWO"])),v0=0x0;
            v0<L["length"];
            v0++)L[v0]!==N["SLOT_INDEX"]["NONE"]&&0x6!==v0&&L["splice"](v0+0x1,0x0,N["SLOT_INDEX"]["NONE"]);
            L["unshift"](N["SLOT_INDEX"]["NONE"]),L["push"](N["SLOT_INDEX"]["NONE"]);
          }
        }
        else{
          for(0x1===L["length"]&&(L["unshift"](N["SLOT_INDEX"]["MULTIPLIER_TWO"]),L["push"](N["SLOT_INDEX"]["MULTIPLIER_TWO"])),L["unshift"](N["SLOT_INDEX"]["NONE"]),v0=0x0;
          v0<L["length"];
          v0++)L[v0]!==N["SLOT_INDEX"]["NONE"]&&L["splice"](v0+0x1,0x0,N["SLOT_INDEX"]["NONE"]);
          L["unshift"](N["SLOT_INDEX"]["MULTIPLIER_TWO"]),L["push"](N["SLOT_INDEX"]["MULTIPLIER_TWO"]);
        }
        return L;
      }
      ,k["prototype"]['Jc']=function(T,P,L){
        var pG=p6;
        return this['Vc']?L%0x2?N["SLOT_INDEX"]["NONE"]:Y["randomInt"](N["SLOT_INDEX"]["MULTIPLIER_TWO"],N["SLOT_INDEX"]["MULTIPLIER_TEN"]):L%0x2?Y["randomInt"](N["SLOT_INDEX"]["MULTIPLIER_TWO"],N["SLOT_INDEX"]["MULTIPLIER_TEN"]):N["SLOT_INDEX"]["NONE"];
      }
      ,k["prototype"]['Kc']=function(T){
        var pO=p6;
        for(var P=Array["isArray"](T)?__spread(T):[T],L=0x0;
        L<P["length"];
        L++)P[L]=I["NUMBER_OF_TRAIN_ROW"]-0x1-P[L];
        return P;
      }
      ,k["prototype"]["onReelReachBottomCallbackWrapper"]=function(T){
        var pC=p6;
        this["onReelReachBottomCallback"]&&this["onReelReachBottomCallback"](T,this["getSlotItemByReels"](T));
      }
      ,k["prototype"]["getSlotItemByReels"]=function(T){
        var pY=p6;
        if("lJibm"==="HEZTw"){
          if(this["vertical"]){
            var P=this["beginPullPos"]['y']-this['zi']["getScrollY"]();
            this['ho']&&0x1===this["pullDir"]?(P>0x0&&(P=0x0),this['ho'](X["abs"](P))):this['uo']&&0x2===this["pullDir"]&&(P<0x0&&(P=0x0),this['uo'](P));
          }
          else P=this["beginPullPos"]['x']-this['zi']["getScrollY"](),this['co']&&0x1===this["pullDir"]?(P>0x0&&(P=0x0),this['co'](Q["abs"](P))):this['no']&&0x2===this["pullDir"]&&(P<0x0&&(P=0x0),this['no'](P));
          this["pullDir"]=null;
        }
        else{
          return this["slotHelper"]["getSlotItemByReel"](T);
        }
      }
      ,k;
    }
    ())();
    function isBlankMultiplierTrain(train){
      return train["length"]===0x1&&train[0x0]===N["SLOT_INDEX"]["NONE"];
    }
    M["horizontalMultiplierHandler"]=j,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["HorizontalMultiplierHandler"]=module.exports;
}).call(this);
