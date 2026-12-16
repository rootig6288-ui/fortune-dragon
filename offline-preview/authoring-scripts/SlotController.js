// Restored from the original Cocos module factory: SlotController
(function(){
var V=require;
var X=module;
var A=exports;

  'use strict';
  var PZ=lf;
  if(!cc["_RF"]["push"](X,"fbce87/y2JIJa/FPILJvZIj","SlotController")){
    var M={
    }
    ;
    M["value"]=!0x0;
    Object["defineProperty"](A,"__esModule",M);
    var w=require("./SlotStateMachine"),Q=require("./NodePoolHandler"),S=require("./SymbolImageHandler"),I=require("./NormalSlotHandler"),R=require("./SlotProperties"),Z=require("./AudioManager"),H=require("./GeneralAudio"),G=require("./HorizontalMultiplierHandler"),O=require("./GDataSource"),C=require("./GConstants"),Y=require("./SlotProperties"),N=cc["_decorator"],y=N["ccclass"],x=N["property"],q=function(W){
      var PH=PZ;
      if("LirZf"!=="LirZf"){
        O['vi'][V]["clear"]();
      }
      else{
        function F(){
          var PG=PH;
          var J=null!==W&&W["apply"](this,arguments)||this;
          return J["slotItemPrefab"]=void 0x0,J["multiplierSlotItemPrefab"]=void 0x0,J["slotHolder"]=void 0x0,J["innerLayer"]=void 0x0,J['bS']=void 0x0,J['mS']=new I["NormalSlotHandler"](),J['SS']=new w["default"](),J['gS']=void 0x0,J['ns']=void 0x0,J['yS']=void 0x0,J['CS']=void 0x0,J['Nf']=void 0x0,J['MS']=void 0x0,J['IS']=void 0x0,J['Ef']=void 0x0,J;
        }
        return __extends(F,W),F["prototype"]["setSlotFastScrollEffectStartCallback"]=function(J){
          var PO=PH;
          this['mS']["onFastScrollEffectStart"]=J;
        }
        ,F["prototype"]["setSlotFastScrollEffectEndCallback"]=function(J){
          var PC=PH;
          this['mS']["onFastScrollEffectStop"]=J;
        }
        ,Object["defineProperty"](F["prototype"],"isFreeSpin",{
          'get':function(){
            var PY=PH;
            return this['mS']["isFreeSpin"];
          }
          ,'set':function(J){
            var Pp=PH;
            this['mS']["isFreeSpin"]=J,G["horizontalMultiplierHandler"]["setFreeSpin"](J);
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),F["prototype"]["setOnClickCallback"]=function(J){
          this['ns']=J;
        }
        ,F["prototype"]["setOnSpinStopCallback"]=function(J){
          var PN=PH;
          this['mS']["onSpinStop"]=J;
        }
        ,F["prototype"]["setStopCompletedCallback"]=function(J){
          this['yS']=J;
        }
        ,F["prototype"]["setDoneReloadDataCallback"]=function(J){
          var Py=PH;
          if("gyWvK"==="BtPdb"){
            this['bi'](),M.prototype.destroy.call(this);
          }
          else{
            this['CS']=J;
          }
        }
        ,F["prototype"]["setReelStopCallback"]=function(J){
          var Pd=PH;
          if("XpFFm"!=="XpFFm"){
            var E=this["generalControllers"]["sureWinController"],U=this["dataSource"]["systemModel"]["maxLineNumber"],z=this["dataSource"]["transactionModel"],B=z["betSizeValue"]*z["betLevelValue"]*U*(E["isSureWin"]?0x5:0x1);
            return M["toDecimalWithExp"](B,0x2);
          }
          else{
            this['Nf']=J;
          }
        }
        ,F["prototype"]["setReelReachBottomCallback"]=function(J){
          this['OS']=J;
        }
        ,F["prototype"]["setOnInterruptCallback"]=function(J){
          this['qc']=J;
        }
        ,F["prototype"]["setSlotHandlerReelStopCallback"]=function(J){
          var Pt=PH;
          if("zSiIZ"==="uQQcN"){
            var E=A(B[M["length"]-0x1]),U=this["content"]["convertToWorldSpaceAR"](cc['v2'](0x0,E)),z=E(this["view"]),B=this["view"]["parent"]["convertToWorldSpaceAR"](cc['v2'](0x0,z));
            U['y']<B['y']&&(w=!0x0);
          }
          else{
            this['mS']["onReelStop"]=J;
          }
        }
        ,F["prototype"]["setOnReelReachesBouncePointCallback"]=function(J){
          var Px=PH;
          this['mS']["setOnReelReachesBouncePointCallback"](J);
        }
        ,F["prototype"]["setOnReelReachesLowestPointCallback"]=function(J){
          var Pq=PH;
          this['mS']["setOnReelReachesLowestPointCallback"](J);
        }
        ,F["prototype"]["setOnReelReachesSlowDownPointCallback"]=function(J){
          var PW=PH;
          this['mS']["setOnReelReachesSlowDownPointCallback"](J);
        }
        ,F["prototype"]["setTrainReelReachBottomCallback"]=function(J){
          this['AS']=J;
        }
        ,F["prototype"]["setOnTrainReelStopCallback"]=function(J){
          this['lS']=J;
        }
        ,F["prototype"]["setTrainItemDropCallback"]=function(J){
          var Ph=PH;
          G["horizontalMultiplierHandler"]["setItemDropCallback"](J);
        }
        ,F["prototype"]["setTrainItemStartDropCallback"]=function(J){
          var PF=PH;
          if("fgpKa"!=="fgpKa"){
            var E=null!==O&&V["apply"](this,arguments)||this;
            return E["buttonPrefab"]=void 0x0,E["delegate"]=void 0x0,E['Fd']=0x0,E['Vd']=0x0,E['zd']=[],E;
          }
          else{
            G["horizontalMultiplierHandler"]["setItemStartDropCallback"](J);
          }
        }
        ,Object["defineProperty"](F["prototype"],"isFastSpin",{
          'get':function(){
            var Pb=PH;
            if("XMLCv"!=="aMBxN"){
              return this['mS']["isFastSpin"];
            }
            else{
              return this['Rp'];
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),F["prototype"]["setSpinTiming"]=function(J,E){
          this['MS']=J,this['IS']=E;
        }
        ,F["prototype"]["setClickEffectController"]=function(J){
          this['xn']=J;
        }
        ,F["prototype"]["setSlotItemsVisible"]=function(J,E){
          var PJ=PH;
          E&&0x0!==E["length"]&&this['mS']["setSlotItemsVisible"](J,E);
        }
        ,F["prototype"]["getStopStyle"]=function(){
          var Pc=PH;
          return this['SS']["getStopStyle"]();
        }
        ,F["prototype"]["getAllSlotItems"]=function(){
          var Pe=PH;
          for(var J=[],E=0x0;
          E<R["SLOT_SIZE"]["row"]*R["SLOT_SIZE"]["column"];
          E++)J["push"](E);
          return this['mS']["getSlotItemByIndices"](J);
        }
        ,F["prototype"]["getSlotItem"]=function(J){
          var PE=PH;
          if("Qxqsg"==="Qxqsg"){
            if(J)return 0x0===J["length"]?[]:this['mS']["getSlotItemByIndices"](J);
          }
          else{
            var E={
            }
            ;
            E["opacity"]=0x0;
            void 0x0===A&&(S=0.3),cc["tween"](this["footerSpriteNode"])['to'](M,E)["call"](function(){
              Q&&S();
            }
            )["start"]();
          }
        }
        ,F["prototype"]["getSlotItemWorldPosition"]=function(J){
          var PU=PH;
          if(J)return 0x0===J["length"]?[]:this['mS']["getSlotItemsWorldPosition"](J);
        }
        ,F["prototype"]["getIsFastStopped"]=function(){
          var Pz=PH;
          return this['mS']["getFastStop"]();
        }
        ,F["prototype"]["getRespinColumn"]=function(){
          var PB=PH;
          return this['mS']["getRespinColumn"]();
        }
        ,Object["defineProperty"](F["prototype"],"mask",{
          'get':function(){
            var Pj=PH;
            return this['mS']["mask"];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),F["prototype"]["init"]=function(J,E,U){
          var Pk=PH;
          var z={
          }
          ;
          z['up']=0x0;
          z["down"]=0xa;
          z["left"]=0xc;
          z["right"]=0xa;
          var B={
          }
          ;
          B["height"]=Y["MULTIPLIER_ITEM_SIZE"]["height"];
          B["width"]=Y["MULTIPLIER_ITEM_SIZE"]["width"];
          Q["nodePoolHandler"]["registerReusableItem"]("slotItem",this["slotItemPrefab"],"GSlotItem",0xf),Q["nodePoolHandler"]["registerReusableItem"]("multiplierSlotItem",this["multiplierSlotItemPrefab"],"MSlotItem",0xf),this['mS']["init"]({
            'reelData':J,'containerNode':this["slotHolder"],'row':R["SLOT_SIZE"]["row"],'column':R["SLOT_SIZE"]["column"],'slotItemSize':{
              'height':R["SLOT_ITEM_SIZE"]["height"],'width':R["SLOT_ITEM_SIZE"]["width"]}
            ,'symbolNormalScale':R["NORMAL_SYMBOL_SCALE"],'symbolBlurScale':R["BLUR_SYMBOL_SCALE"],'normalSymbolSpriteFrame':S["symbolImageHandler"]["symbolImages"],'blurSymbolSpriteFrame':S["symbolImageHandler"]["blurSymbolImages"],'spinType':U,'maskMargin':z,'onReelStopCallbackWrapper':this['zf']["bind"](this),'onSpinStopCallbackWrapper':this['rd']["bind"](this),'onInterruptCallbackWrapper':this['wS']["bind"](this),'onReelReachBottomCallbackWrapper':this['BS']["bind"](this)}
          ),G["horizontalMultiplierHandler"]["init"](O["gameDataSource"]["transactionModel"],this['bS'],B,this['lS']["bind"](this),this['fS']["bind"](this),this['HS']["bind"](this));
        }
        ,F["prototype"]["setHorizontalHolder"]=function(J){
          this['bS']=J;
        }
        ,F["prototype"]["setReelData"]=function(J,E){
          var Pg=PH;
          if("VSAys"!=="lEFna"){
            this['mS']["setReelData"](J),G["horizontalMultiplierHandler"]["setReelData"](E);
          }
          else{
            O&&V();
          }
        }
        ,F["prototype"]["reloadData"]=function(J,E){
          var PT=PH;
          if("yTudK"!=="KSgPJ"){
            this['mS']["reloadData"](J),G["horizontalMultiplierHandler"]["reloadData"](E);
          }
          else{
            V['Pv']=!0x0,X&&A();
          }
        }
        ,F["prototype"]["setupNormalSpinSlotConfig"]=function(){
          var Pu=PH;
          if("zZRob"!=="zZRob"){
            void 0x0===X&&(A=0.2),this['Bs'](S,M);
          }
          else{
            this['mS']["updateNormalSpinSlotConfig"]();
          }
        }
        ,F["prototype"]["setLongSpinAudioCallback"]=function(J){
          var Pr=PH;
          this['mS']["setLongSpinAudioCallback"](J);
        }
        ,F["prototype"]["show"]=function(){
          var Pa=PH;
          this["node"]["active"]=!0x0;
        }
        ,F["prototype"]["hide"]=function(){
          var PP=PH;
          this["node"]["active"]=!0x1;
        }
        ,F["prototype"]["spin"]=function(J,E){
          var Pi=PH;
          Z["playSfx"](H["GENERAL_AUDIO"]["spinReelStart"]),Z["playSfx"](H["GENERAL_AUDIO"]["spinActiveLoop"],!0x0);
          var U=J?this['MS']:this['MS']+this['mS']["scrollInterval"]*R["SLOT_SIZE"]["column"],z=this['IS']-0.25;
          this['SS']["spin"](U,z),this['mS']["spin"](J,E);
          var B=O["gameDataSource"]["transactionModel"]["stateTransitionTo"];
          G["horizontalMultiplierHandler"]["spin"](B,J),J?this["markFastStop"]():(G["horizontalMultiplierHandler"]["setFastStop"](!0x1),this['GS']());
        }
        ,F["prototype"]["stopSpin"]=function(){
          var PL=PH;
          var J=this;
          this['SS']["stop"](function(){
            var i0=PL;
            G["horizontalMultiplierHandler"]["stopSpin"](J['mS']["stopSpin"]["bind"](J['mS']));
          }
          );
        }
        ,F["prototype"]["fastStop"]=function(){
          var i1=PH;
          var J=this;
          this['SS']["fastStop"](function(){
            var i2=i1;
            J['mS']["fastStop"](),G["horizontalMultiplierHandler"]["fastStop"]();
          }
          );
        }
        ,F["prototype"]["markFastStop"]=function(){
          var i3=PH;
          if("iECOD"!=="alsEl"){
            this['SS']["markFastStop"](),G["horizontalMultiplierHandler"]["setFastStop"](!0x0);
          }
          else{
            this['Ye']["forEach"](function(J){
              var i4=i3;
              J["setOnScrollerReachesBouncePointCallback"](O);
            }
            );
          }
        }
        ,F["prototype"]["unmarkFastStop"]=function(){
          var i5=PH;
          this['SS']["unmarkFastStop"](),this['mS']["unsetFastStop"](),G["horizontalMultiplierHandler"]["setFastStop"](!0x1);
        }
        ,F["prototype"]["enableTouchEvent"]=function(){
          var i6=PH;
          if("yvqjh"!=="yvqjh"){
            this['Jr']=this["node"]["getComponent"](cc["Label"]),this['Jr']||(this['Jr']=this["node"]["getComponent"](cc["RichText"])),this['$r'](),this['th']();
          }
          else{
            this['GS']();
          }
        }
        ,F["prototype"]["disableTouchEvent"]=function(){
          var i7=PH;
          if("erQTv"==="erQTv"){
            this['TS']();
          }
          else{
            return this["slotHelper"]["slotItemPool"]["releaseSlotItem"](M);
          }
        }
        ,F["prototype"]['zf']=function(J){
          var E=this['Nf'];
          E&&E(J);
        }
        ,F["prototype"]['rd']=function(){
          var i8=PH;
          Z["stopSfx"](H["GENERAL_AUDIO"]["spinActiveLoop"]),this['SS']["stopped"]();
          var J=this['yS'];
          this['yS']=void 0x0,J&&J();
        }
        ,F["prototype"]['GS']=function(){
          var i9=PH;
          if("KkaFo"==="bRVsm"){
            this["navigationBar"]["disableButtons"]();
          }
          else{
            this["node"]['on'](cc["Node"]["EventType"]["TOUCH_START"],this['NS'],this);
          }
        }
        ,F["prototype"]['TS']=function(){
          var iv=PH;
          this["node"]["off"](cc["Node"]["EventType"]["TOUCH_START"],this['NS'],this);
        }
        ,F["prototype"]['NS']=function(J){
          var iK=PH;
          if(this['ns']){
            if("hWXLt"!=="hWXLt"){
              var U=this['sp'][M];
              return U?U["node"]:void 0x0;
            }
            else{
              this['TS'](),this['xn']["showClickEffect"](J["getLocation"]()),this['xn']["showFlash"]();
              var E=this['ns'];
              this['ns']=void 0x0,E&&E();
            }
          }
        }
        ,F["prototype"]["onSlotRegionClicked"]=function(J){
          this['NS'](J);
        }
        ,F["prototype"]["onKeyBoardDownClicked"]=function(){
          var iD=PH;
          if(this['ns']){
            if("AHQzl"!=="ixPNn"){
              var J=this['ns'];
              this['ns']=void 0x0,J&&J();
            }
            else{
              var E=this['Oo'](S);
              if(null!==E){
                C=this["getFocusPoint"](),this["currentIndex"]=Q,0x1===I["type"]?this["target"]=this['wo'](E)-this["outerCellsMatrix"][E]["width"]-R["width"]+this["outerCellsMatrix"][E][0x0]["width"]/0x2:this["target"]=this['wo'](E)-this["outerCellsMatrix"][E]["width"]-this["layoutSetting"]["spacingLeft"];
                var U=this["content"]["width"]-this["viewSize"]["width"];
                this["target"]<0x0?this["target"]=0x0:this["target"]>U&&(this["target"]=U);
              }
              else this["target"]=this["estimatedWidth"],this["suddenStopIndex"]=S;
            }
          }
        }
        ,F["prototype"]["setTrainReelCallback"]=function(J){
          this['ES']=J;
        }
        ,F["prototype"]["setTrainReelInterruptCallback"]=function(J){
          this['LS']=J;
        }
        ,F["prototype"]["getAllTrainSlotItem"]=function(){
          var im=PH;
          for(var J=[],E=0x0;
          E<C["NUMBER_OF_TRAIN_COLUMN"]*C["NUMBER_OF_TRAIN_ROW"];
          E++)J["push"](E);
          return G["horizontalMultiplierHandler"]["getSlotItemByIndices"](J);
        }
        ,F["prototype"]["getAllTrainSlotItemExclude"]=function(J){
          var il=PH;
          for(var E=[],U=0x0;
          U<C["NUMBER_OF_TRAIN_COLUMN"]*C["NUMBER_OF_TRAIN_ROW"];
          U++)E["push"](U);
          var z=[];
          if(J&&0x0!==J["length"]){
            var B=__spread(J);
            z=E["filter"](function(j){
              var iV=il;
              var k=B["indexOf"](j);
              return!(k>=0x0&&(B["splice"](k,0x1),0x1));
            }
            );
          }
          return G["horizontalMultiplierHandler"]["getSlotItemByIndices"](z);
        }
        ,F["prototype"]["getTrainSlotItem"]=function(J){
          var iX=PH;
          if("tBpzY"==="tBpzY"){
            if(J)return G["horizontalMultiplierHandler"]["getSlotItemByIndices"](J);
          }
          else{
            var E=null!==O&&V["apply"](this,arguments)||this;
            return E["sprite"]=void 0x0,E["selectImg"]=void 0x0,E["normalImg"]=void 0x0,E["selectTintColor"]=void 0x0,E["normalTintColor"]=void 0x0,E["index"]=0x0,E['Wd']=!0x1,E;
          }
        }
        ,F["prototype"]['HS']=function(J,E){
          var U=this['AS'];
          U&&U(J,E);
        }
        ,F["prototype"]['lS']=function(J,E){
          var U=this['ES'];
          U&&U(J,E);
        }
        ,F["prototype"]['fS']=function(J){
          var E=this['LS'];
          E&&E(J);
        }
        ,F["prototype"]['BS']=function(J,E){
          var U=this['OS'];
          U&&U(J,E);
        }
        ,F["prototype"]['wS']=function(J){
          var E=this['qc'];
          E&&E(J);
        }
        ,F["prototype"]["setWinPositionData"]=function(J){
          var iA=PH;
          if("jxxpo"==="jxxpo"){
            this['mS']["setWinPositionData"](J);
          }
          else{
            O&&V();
          }
        }
        ,F["prototype"]["setSpinType"]=function(J){
          var iM=PH;
          this['mS']["setSpinType"](J);
        }
        ,F["prototype"]["playShiftSlotEffect"]=function(J){
          var is=PH;
          this['mS']["playShiftSlotEffect"](J);
        }
        ,__decorate([x(cc["Prefab"])],F["prototype"],"slotItemPrefab",void 0x0),__decorate([x(cc["Prefab"])],F["prototype"],"multiplierSlotItemPrefab",void 0x0),__decorate([x(cc["Node"])],F["prototype"],"slotHolder",void 0x0),__decorate([y],F);
      }
    }
    (cc["Component"]);
    A["default"]=q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SlotController"]=module.exports;
}).call(this);
