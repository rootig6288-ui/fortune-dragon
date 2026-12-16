// Restored from the original Cocos module factory: GeneralSlotController
(function(){
var A=require;
var M=module;
var w=exports;

  'use strict';
  var Ow=lf;
  if(!cc["_RF"]["push"](M,"6906bRTBGpEebu4wJuj8OyW","GeneralSlotController")){
    var Q={
    }
    ;
    Q["value"]=!0x0;
    Object["defineProperty"](w,"__esModule",Q),w["DEFAULT_NORMAL_STOP_SCROLL_INTERVAL"]=w["DEFAULT_NORMAL_START_SCROLL_INTERVAL"]=w["DEFAULT_FAST_STOP_DELAY"]=w["DEFAULT_TURBO_STOP_DELAY"]=w["DEFAULT_TURBO_START_SCROLLER_CONFIG"]=w["DEFAULT_TURBO_SPEED_FACTOR"]=w["DEFAULT_STOP_SCROLLER_CONFIG"]=w["DEFAULT_START_SCROLLER_CONFIG"]=w["DEFAULT_SCROLL_SPEED"]=void 0x0;
    var S=require("./SlotHelper"),I=require("./SlotGenerator"),R=require("./Utils"),Z=require("./SlotStateMachine"),H=require("./SpinConfigHandler"),G=cc["_decorator"],O=G["ccclass"],C=G["property"],Y=R["getSharedScheduler"]();
    var p={
    }
    ;
    p["accelerateDuration"]=0.1;
    p["accelerateFactor"]=1.68;
    p["accelerateDistance"]=-0x12c;
    p["bounceDistance"]=0x3c;
    p["bounceDuration"]=0.1;
    p["bounceFactor"]=0x1;
    var N={
    }
    ;
    N["endSpeed"]=-0xdde;
    N["bounceDistance"]=0xf;
    N["bounceDuration"]=0.15;
    N["bounceFactor"]=1.7;
    var y={
    }
    ;
    y["accelerateDuration"]=0.24;
    y["accelerateFactor"]=2.5;
    y["accelerateDistance"]=-0x3e8;
    y["bounceDistance"]=0x3c;
    y["bounceDuration"]=0.1;
    y["bounceFactor"]=0x1;
    w["DEFAULT_SCROLL_SPEED"]=-0x1388,w["DEFAULT_START_SCROLLER_CONFIG"]=Object["freeze"](p),w["DEFAULT_STOP_SCROLLER_CONFIG"]=Object["freeze"](N),w["DEFAULT_TURBO_SPEED_FACTOR"]=1.67,w["DEFAULT_TURBO_START_SCROLLER_CONFIG"]=Object["freeze"](y),w["DEFAULT_TURBO_STOP_DELAY"]=0.3,w["DEFAULT_FAST_STOP_DELAY"]=0.7,w["DEFAULT_NORMAL_START_SCROLL_INTERVAL"]=0.1,w["DEFAULT_NORMAL_STOP_SCROLL_INTERVAL"]=0.2;
    var d=function(x){
      var OS=Ow;
      function q(){
        var OQ=m;
        var W=null!==x&&x["apply"](this,arguments)||this;
        return W["slotContainer"]=void 0x0,W["stateMachine"]=new Z["default"](),W["startScrollingTime"]=0x0,W["isTurboMode"]=!0x1,W["isTurboNormalSpin"]=!0x1,W["columnCount"]=0x0,W["rowCount"]=0x0,W['kn']=R["emptyFunc"],W;
      }
      return __extends(q,x),Object["defineProperty"](q["prototype"],"isFastStop",{
        'get':function(){
          var Of=OS;
          if("KMioZ"!=="gVwgh"){
            return this["stateMachine"]["getStopStyle"]()===Z["StopStyle"]["FAST"];
          }
          else{
            var W=this;
            this['Tb']=function(F,b){
              var On=Of;
              W["checkSelectedValue"](W["toDecimalWithExp"](F*b*W["betLineValue"],0x2)),A(F,b);
            }
            ;
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),q["prototype"]["isNormalTransition"]=function(W){
        var OI=OS;
        if("GvegP"!=="ymlla"){
          return 0x1===W;
        }
        else{
          this["name"]="Base UI Helper",this["unsubscribeUpdateSymWinCount"]=void 0x0,this['Yt']=0x1,this['Jt']=0x1,this['Qt']=0x1,this["generalControllers"]=y,this["bonusControllers"]=A,this['Zt']=R,this["dataSource"]=M;
        }
      }
      ,q["prototype"]["readySymbolShake"]=function(){
        var OR=OS;
        var W=this;
        this['kn']=R["delayCallback"](0.5)(function(){
          var OZ=OR;
          if("uybHw"!=="dbFGz"){
            W['kn']=R["emptyFunc"],W["startSymbolShake"]();
          }
          else{
            if(this["pauseUpdate"]){
              if(this["vertical"]){
                var F=this["beginPullPos"]['y']-G["touch"]["getLocation"]()['y'];
                this['ho']&&0x1===this["pullDir"]?(F<0x0&&(F=0x0),this['ho'](F)):this['uo']&&0x2===this["pullDir"]&&(F>0x0&&(F=0x0),this['uo'](O["abs"](F)));
              }
              else F=this["beginPullPos"]['x']-Z["touch"]["getLocation"]()['x'],this['co']&&0x1===this["pullDir"]?(F>0x0&&(F=0x0),this['co'](H["abs"](F))):this['no']&&0x2===this["pullDir"]&&(F<0x0&&(F=0x0),this['no'](F));
              this["pullDir"]=null;
            }
            this["snapPause"]=!0x1,this["requestSnap"]=!0x0,S["prototype"]['Ri']["call"](this,d,I);
          }
        }
        );
      }
      ,q["prototype"]["startSymbolShake"]=function(){
      }
      ,q["prototype"]["stopSymbolShake"]=function(){
        this['kn']();
      }
      ,q["prototype"]["setOnClickCallback"]=function(W){
        this['ns']=W;
      }
      ,q["prototype"]["setStopCompletedCallback"]=function(W){
        this['jn']=W;
      }
      ,q["prototype"]["setClickEffectController"]=function(W){
        this['xn']=W;
      }
      ,q["prototype"]["setSlotItemsVisible"]=function(W,F){
        var OH=OS;
        var b;
        (b=this["slotHelper"])["setItemsVisible"]["apply"](b,__spread([W],F));
      }
      ,q["prototype"]["setupSlotHelper"]=function(){
        var OG=OS;
        var W={
        }
        ;
        W['up']=0x0;
        W["down"]=0x0;
        W["left"]=0x0;
        W["right"]=0x0;
        var F=this["slotHelper"]=new S["default"](),b=this["slotContainer"],J=this["columnCount"],E=this["rowCount"],U=this["dataSource"]["transactionModel"],z=U["stateTransitionTo"],B=U["originalReels"],j=I["generateSlot"]({
          'containerNode':b,'numberOfColumn':J,'maskMargin':W}
        );
        F["init"]({
          'spinType':z,'numberOfColumn':J,'numberOfRow':E,'sortBottomItemToFront':!0x0,'reelData':B,'symbolSize':cc["size"](b["width"]/J,b["height"]/E),'normalSymbolScale':0x1,'blurSymbolScale':0.5,'slotViews':j["slotViews"],'slotScrollerController':j["slotScrollerController"],'normalSymbolSpriteFrame':[new cc["SpriteFrame"]()],'blurSymbolSpriteFrame':[new cc["SpriteFrame"]()],'getSymbolZOrder':this["getSymbolZOrder"]["bind"](this),'getRandomSymbol':this["getRandomSymbol"]["bind"](this),'runScroller':this["runScroller"]["bind"](this),'getSymbolSize':function(){
            var OO=OG;
            return cc["size"](0x1,0x1);
          }
        }
        ),F["setOnReelStopCallback"](this["reelStop"]["bind"](this)),F["setOnSlotStopCallback"](this["spinStop"]["bind"](this));
      }
      ,q["prototype"]["onInit"]=function(){
      }
      ,q["prototype"]["init"]=function(W){
        var OC=OS;
        this["dataSource"]=W["dataSource"],this["columnCount"]=W["columnCount"],this["rowCount"]=W["rowCount"],this["setupSlotHelper"](),this["onInit"]({
          'reelArea':this["node"]}
        );
      }
      ,q["prototype"]["spin"]=function(W){
        var OY=OS;
        void 0x0===W&&(W=!0x1);
        var F=this["dataSource"]["transactionModel"]["stateTransitionTo"],b=H["featureConfig"]["minimumSpinningTime"],J=H["featureConfig"]["regularSpinningTime"],E=H["featureConfig"]["minimumTurboSpinningTime"],U=H["featureConfig"]["regularTurboSpinningTime"],z=this["isNormalTransition"](F)&&W;
        this["isTurboMode"]=W,this["isTurboNormalSpin"]=z,z?(this["stateMachine"]["spin"](E,U),this["markFastStop"]()):this["stateMachine"]["spin"](b,J),this["startScroll"](),this["enableTouchEvent"]();
      }
      ,q["prototype"]["stopSpin"]=function(){
        var Op=OS;
        if("VZZVM"==="HqqXD"){
          var W=N["bigWinFadingOutCallback"];
          y["bigWinFadingOutCallback"]=void 0x0,W(A);
        }
        else{
          this["getStopStyle"]()===Z["StopStyle"]["NORMAL"]&&this["stateMachine"]["stop"](this["stopScroll"]["bind"](this));
        }
      }
      ,q["prototype"]["getStopStyle"]=function(){
        var ON=OS;
        if("BeEgD"!=="BeEgD"){
          var W={
          }
          ;
          W['r0']="releaseBundleAsset";
          W['r1']="release";
          W['r2']="releaseBundle";
          W['r3']="removeBundle";
          W['r4']="loadBundleAsset";
          W['r5']="loadRemoteSingle";
          var F=function(J,E){
            var Oy=ON;
            var U={
            }
            ;
            for(var z in(F,E))J["hasOwnProperty"](z)?U[J[z]]=E[z]:U[z]=E[z];
            return b,U;
          }
          (W,M["get"]("common")["ResRC"]);
          for(var b in F)F["hasOwnProperty"](b)&&(F["exports"][b]=F[b]);
          w["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
        }
        else{
          return this["stateMachine"]["getStopStyle"]();
        }
      }
      ,q["prototype"]["startScroll"]=function(){
        var Od=OS;
        var W=this["dataSource"]["transactionModel"]["stateTransitionTo"],F=this["slotHelper"],b=w["DEFAULT_SCROLL_SPEED"],J=w["DEFAULT_START_SCROLLER_CONFIG"],E=w["DEFAULT_STOP_SCROLLER_CONFIG"];
        this["isTurboMode"]&&(b*=w["DEFAULT_TURBO_SPEED_FACTOR"],J=w["DEFAULT_TURBO_START_SCROLLER_CONFIG"]);
        var U={
        }
        ;
        U["maxSpeed"]=b;
        var z={
        }
        ;
        z["maxSpeed"]=b;
        for(var B=0x0;
        B<this["columnCount"];
        B++)F["setStartScrollerConfig"](B,__assign(U,J)),F["setStopScrollerConfig"](B,__assign(z,E));
        F["setSpinType"](W),F["startScroll"](),this["startScrollingTime"]=Date["now"]();
      }
      ,q["prototype"]["stopScroll"]=function(){
        var Ot=OS;
        if("LTvUy"==="yhpsq"){
          this['Tu']&&this['Nu']&&p["getGameContext"]()["emit"]("Game.SymbolCreated",this);
        }
        else{
          this["slotHelper"]["stopScroll"]();
        }
      }
      ,q["prototype"]["instantStopScroll"]=function(){
        var Ox=OS;
        if("qzGZK"!=="qzGZK"){
          var U=this;
          this['Vs'](),this['zs'](),this["mainAvatarSpine"]["setAnimation"](0x0,this["MAIN_SPINE_ANIM"]["TEASE_SUCCESS"],!0x1),this["mainAvatarSpine"]["setCompleteListener"](function(){
            var Oq=Ox;
            U["mainAvatarSpine"]["setCompleteListener"](U["emptyFunc"]),U["mainAvatarSpine"]["setAnimation"](0x0,U["MAIN_SPINE_ANIM"]["TEASE_SUCCESS_LOOP"],!0x0),M&&w();
          }
          );
        }
        else{
          var W=this,F=this["slotHelper"],b=function(){
            var OW=Ox;
            if("KpecC"==="mIaus"){
              var U=this;
              if(!0x0!==this["isBigWinPlaying"]){
                this["node"]["active"]=!0x0,this["isBigWinPlaying"]=!0x0,this["winAmount"]=C,this["winThreshold"]=Y,this["onBigWinCompleted"]=p,this["onTransitionComplete"]=void 0x0;
                var z=this["timedNumberRollController"];
                var B={
                }
                ;
                B["bigWinThreshold"]=x["bigWinThreshold"];
                B["megaWinThreshold"]=q["megaWinThreshold"];
                B["superMegaWinThreshold"]=W["superMegaWinThreshold"];
                B["bigWinDuration"]=this["config"]["BIG_WIN_ROLL_DURATION"];
                B["megaWinDuration"]=this["config"]["MEGA_WIN_ROLL_DURATION"];
                B["superMegaWinDuration"]=this["config"]["SUPER_MEGA_WIN_ROLL_DURATION"];
                B["totalWin"]=G;
                z&&(z["setNumbersCallback"]([N["bigWinThreshold"],y["megaWinThreshold"],d["superMegaWinThreshold"]]),z["init"](B)),this["scheduleOnce"](function(){
                  var Oh=OW;
                  U["scheduleOnce"](function(){
                    var OF=Oh;
                    U["skipButtonActive"](),U['ft']();
                  }
                  ,U["config"]["SKIP_ROLL_DELAY"]),U['vt']();
                }
                ,this["config"]["SHOW_BIG_WIN_DELAY"]);
              }
            }
            else{
              F["instantStopScroll"](),W["reloadData"]();
            }
          }
          ;
          if(F["getSlotState"]()===S["SlotState"]["START"]){
            var J=(Date["now"]()-this["startScrollingTime"])/0x3e8,E=w["DEFAULT_FAST_STOP_DELAY"]-J;
            this["isTurboNormalSpin"]&&(E=w["DEFAULT_TURBO_STOP_DELAY"]-J),E>0x0?R["delayCallback"](E)(b):b();
          }
          else F["getSlotState"]()===S["SlotState"]["STOP"]&&b();
        }
      }
      ,q["prototype"]["markFastStop"]=function(){
        var Ob=OS;
        if("tmztv"==="LaWXg"){
          this['LS']=p;
        }
        else{
          this["stateMachine"]["markFastStop"]();
        }
      }
      ,q["prototype"]["unmarkFastStop"]=function(){
        var OJ=OS;
        this["stateMachine"]["unmarkFastStop"]();
      }
      ,q["prototype"]["fastStop"]=function(){
        var Oc=OS;
        this["stateMachine"]["fastStop"](this["instantStopScroll"]["bind"](this));
      }
      ,q["prototype"]["getSlotItems"]=function(W){
        var Oe=OS;
        if("jcaCL"!=="LmgyP"){
          var F;
          return W?"number"==typeof W&&(W=[W]):W=[],(F=this["slotHelper"]["slotItemHandler"])["getSlotItems"]["apply"](F,__spread(W));
        }
        else{
          var b=b['Z'];
          b&&b(),w['Z']=void 0x0,Q['Z']=S["sequenceCallback"](d['ht']["bind"](I),I["delayCallback"](6.3))(R);
        }
      }
      ,q["prototype"]["getSlotItem"]=function(W){
        var OE=OS;
        return this["getSlotItems"](W)[0x0];
      }
      ,q["prototype"]["createSlotItem"]=function(W,F){
        var OU=OS;
        if("EHgxF"==="RTQGx"){
          return-0x1!==this[R['vh']]?this[M['vh']]:this[w['Fh']]?this[w['Fh']]["count"]:this[Q['Wh']]?this[S['Wh']]["count"]:0x0;
        }
        else{
          return void 0x0===F&&(F=!0x1),this["slotHelper"]["slotItemPool"]["getSlotItem"](W,F);
        }
      }
      ,q["prototype"]["releaseSlotItem"]=function(W){
        var Oz=OS;
        return this["slotHelper"]["slotItemPool"]["releaseSlotItem"](W);
      }
      ,q["prototype"]["setReelData"]=function(W){
        var OB=OS;
        this["dataSource"]=W;
        var F=this["dataSource"]["transactionModel"];
        this["slotHelper"]["setReelData"](F["originalReels"]);
      }
      ,q["prototype"]["reloadData"]=function(){
        var Oj=OS;
        this["slotHelper"]["reloadSlot"]();
      }
      ,q["prototype"]["runScroller"]=function(W,F){
        var Ok=OS;
        return W===S["SlotState"]["START"]?this["onStartScroller"](F):W===S["SlotState"]["STOP"]?this["onStopScroller"](F):R["emptyFunc"];
      }
      ,q["prototype"]["onStartScroller"]=function(W){
        var Og=OS;
        if("APTyH"==="APTyH"){
          if(this["isTurboNormalSpin"]){
            for(var F=0x0;
            F<this["columnCount"];
            F++)W(F);
            return R["emptyFunc"];
          }
          return this["scheduleIterator"](function(b,J){
            W(b),J();
          }
          ,w["DEFAULT_NORMAL_START_SCROLL_INTERVAL"],this["columnCount"]);
        }
        else{
          if(vl=(vV=this['pi']["getItem"](this,vX,this['Si']))["width"],vA=vo["height"]+vM,!(vs>0x0))return this['$o'](),this['Oi'](vw),void this["setMasterControl"](!0x1);
          if(this["outerCellsMatrix"][vQ]||(this["outerCellsMatrix"][vS]={
          }
          ,this["outerCellsMatrix"][vf][vn]={
          }
          ,this["outerCellsMatrix"][vI]["itemCount"]=0x0,this["outerCellsMatrix"][vR]["width"]=0x0,this["outerCellsMatrix"][vZ]["freeHeight"]=this["viewSize"]["height"]-vH),this["outerCellsMatrix"][vG]["freeHeight"]-vO>=0x0)this["outerCellsMatrix"][vC]["width"]=vY["max"](vp,this["outerCellsMatrix"][vN]["width"]),this['ic'](vy,vd,vt,vx),this["outerCellsMatrix"][vq]["freeHeight"]-=vW,vh+=0x1,this["outerCellsMatrix"][vF]["itemCount"]=vb,vJ++,this['$o']();
          else if(this["outerCellsMatrix"][vc]["freeHeight"]+ve-vE>=0x0)this["outerCellsMatrix"][vU]["width"]=vz["max"](vB,this["outerCellsMatrix"][vj]["width"]),this['ic'](vk,vg,vT,vu),this["outerCellsMatrix"][vr]["freeHeight"]-=va,vP+=0x1,this["outerCellsMatrix"][vi]["itemCount"]=vL,K0++,this['$o']();
          else{
            var b=(KV-=KX)-(this["outerCellsMatrix"][KA]["width"]+Ko);
            b>0x0?KM=b:b+Ks>0x0?(Kw=b+KQ,KS=Kf):Kn=b,this['$o'](),this['Oi'](KI),KR+=0x1,KZ=0x0;
          }
        }
      }
      ,q["prototype"]["onStopScroller"]=function(W){
        var OT=OS;
        if(this["isFastStop"])return this["instantStopScroll"](),R["emptyFunc"];
        var F=this["columnCount"];
        return this["scheduleIterator"](function(b,J){
          var Ou=OT;
          if("FddEZ"!=="FddEZ"){
            var E=this['P_'],U=R<=M||!E?w:Q;
            this["rolloverPrizeBalance"]=S["isNumeric"](U)?U:0x0,E&&E["skip"](this["rolloverPrizeBalance"]),this["previousRolloverPrizeBalance"]=this["rolloverPrizeBalance"];
          }
          else{
            W(b),J();
          }
        }
        ,w["DEFAULT_NORMAL_STOP_SCROLL_INTERVAL"],F);
      }
      ,q["prototype"]["onReelStop"]=function(){
      }
      ,q["prototype"]["onReelStopped"]=function(){
      }
      ,q["prototype"]["onSpinStopped"]=function(){
      }
      ,q["prototype"]["reelStop"]=function(W){
        var Or=OS;
        if("hUrpc"!=="hUrpc"){
          N["stop"](y[A]);
        }
        else{
          var F=this;
          this["onReelStop"](W),R["deferCallback"](this,!0x0)(function(){
            var Oa=Or;
            F["onReelStopped"](W);
          }
          );
        }
      }
      ,q["prototype"]["spinStop"]=function(){
        var OP=OS;
        if("Jihmq"==="OzauE"){
          'use strict';
          if(!cc["_RF"]["push"](y,"d571cdfj6pHMqHdyAI82QnG","WebSocketHandler")){
            var F=F["get"]("bvframework")["WebSocketHandler"];
            for(var b in F)F["hasOwnProperty"](b)&&(w["exports"][b]=F[b]);
            Q["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
          }
        }
        else{
          this["disableTouchEvent"](),this["stateMachine"]["stopped"]();
          var W=this['jn'];
          this['jn']=void 0x0,W&&W(),this["onSpinStopped"]();
        }
      }
      ,q["prototype"]["getRandomSymbol"]=function(){
        return 0x1;
      }
      ,q["prototype"]["getSymbolZOrder"]=function(){
        return 0x1;
      }
      ,q["prototype"]["onSlotRegionClicked"]=function(W){
        var Oi=OS;
        if(this['ns']){
          this["disableTouchEvent"](),W&&(this['xn']["showClickEffect"](W["getLocation"]()),this['xn']["showFlash"]());
          var F=this['ns'];
          this['ns']=void 0x0,F&&F();
        }
      }
      ,q["prototype"]["enableTouchEvent"]=function(){
        var OL=OS;
        this["slotContainer"]['on'](cc["Node"]["EventType"]["TOUCH_START"],this["onSlotRegionClicked"]["bind"](this));
      }
      ,q["prototype"]["disableTouchEvent"]=function(){
        var C0=OS;
        if("MyISz"!=="MyISz"){
          var W=Y["touch"];
          this["content"]&&this['Ui'](W),this['ki']=!0x1,this['ji'](N);
        }
        else{
          this["slotContainer"]["off"](cc["Node"]["EventType"]["TOUCH_START"],this["onSlotRegionClicked"]["bind"](this));
        }
      }
      ,q["prototype"]["scheduleIterator"]=function(W,F,b,J){
        var C2=OS;
        var E=0x0,U=0x0,z=function(){
          var C1=m;
          if("DOyKX"!=="DOyKX"){
            if(this['U']=y,0x0===this['L'])return;
            for(var j in this['N']){
              var k;
              (k=this['N'][j])["volume"]!==j&&(k["volume"]=w,this['q'](Q["AUDIO_ADAPTER_EVENT"]["VOLUME"],+j));
            }
          }
          else{
            ++U===b&&J&&J();
          }
        }
        ,B=function(){
          W(E,z),E++;
        }
        ;
        return B(),b>=0x2&&Y["schedule"](B,F,b-0x2,void 0x0),function(){
          var C3=C2;
          b>=0x2&&Y["unschedule"](B),J=void 0x0;
        }
        ;
      }
      ,__decorate([C(cc["Node"])],q["prototype"],"slotContainer",void 0x0),__decorate([O],q);
    }
    (cc["Component"]);
    w["default"]=d,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GeneralSlotController"]=module.exports;
}).call(this);
