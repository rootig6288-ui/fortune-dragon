// Restored from the original Cocos module factory: SlotScrollerController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v0P=lf;
  if(!cc["_RF"]["push"](l,"3383aiogiFCOKC9u2Q0E3sA","SlotScrollerController")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./SlotScrollerController.spec"),M=require("./AutomationDecorator"),w=cc["_decorator"]["ccclass"],Q=function(S){
      var v0L=v0P;
      function f(){
        var v0i=m;
        var I=null!==S&&S["apply"](this,arguments)||this;
        return I["slotViews"]=void 0x0,I["isEnded"]=!0x0,I["slotState"]=void 0x0,I["pendingSlotState"]=void 0x0,I["scrollers"]=[],I["abortRunScroller"]=void 0x0,I["bindedRunScrollerAtIndex"]=void 0x0,I;
      }
      return __extends(f,S),f["prototype"]["onEnable"]=function(){
        var v10=v0L;
        if(void 0x0!==this["pendingSlotState"]){
          var I=this["pendingSlotState"];
          this["pendingSlotState"]=void 0x0;
          var R=this["slotState"];
          R!==I&&this["onStateChange"](I,R);
        }
      }
      ,f["prototype"]["onDisable"]=function(){
        var v11=v0L;
        var I,R;
        try{
          if("lXZiT"==="GtOuu"){
            var C;
            this["isCounting"]=!0x0,null===(C=this["timedNumberRollController"])||void 0x0===C||C["play"](this["onValueReached"]["bind"](this)),this["currentPrizeState"]=O["BIG_WIN"],this["currentTransitionState"]=void 0x0,this["node"]["opacity"]=0xff,this['_t'](!0x0);
          }
          else{
            for(var Z=__values(this["scrollers"]),H=Z["next"]();
            !H["done"];
            H=Z["next"]()){
              var G=H["value"];
              G["isEnded"]||G["end"]();
            }
          }
        }
        catch(C){
          var O={
          }
          ;
          O["error"]=C;
          I=O;
        }
        finally{
          try{
            H&&!H["done"]&&(R=Z["return"])&&R["call"](Z);
          }
          finally{
            if("dNmxL"!=="dNmxL"){
              var Y=l["floor"](V["random"]()*this['Dr'])+this['Rr'];
              this["unschedule"](this["playRandomTips"]),this["scheduleOnce"](this["playRandomTips"],Y);
            }
            else{
              if(I)throw I["error"];
            }
          }
        }
      }
      ,f["prototype"]["update"]=function(I){
        var v12=v0L;
        var R,Z,H,G;
        if(this["isEnded"])try{
          for(var O=__values(this["scrollers"]),C=O["next"]();
          !C["done"];
          C=O["next"]())(x=C["value"])&&x["update"]&&x["update"](I);
        }
        catch(F){
          var Y={
          }
          ;
          Y["error"]=F;
          R=Y;
        }
        finally{
          try{
            C&&!C["done"]&&(Z=O["return"])&&Z["call"](O);
          }
          finally{
            if("thqAy"!=="thqAy"){
              var b=this;
              if(v3(v4))throw v5("SettingInfoFooterController :: updateBetAmount : bet amount invalid");
              var U=this['y_'],z=this["betAmountLabel"];
              if(!U)return this['C_']=this['y_']=O,z["string"]=C["formatCurrency"](Y),void p["delayCallback"](0x0)(this['m_']["bind"](this));
              var B=z["node"];
              var j={
              }
              ;
              j['y']=-0xf;
              j["opacity"]=0x41;
              var k={
              }
              ;
              k['y']=4.5;
              var g={
              }
              ;
              g["opacity"]=0xff;
              var T={
              }
              ;
              T['y']=-0x2;
              var P={
              }
              ;
              P['y']=0x1;
              var L={
              }
              ;
              L['y']=0x0;
              var v0={
              }
              ;
              v0['y']=0xf;
              v0["opacity"]=0x41;
              var v1={
              }
              ;
              v1['y']=-4.5;
              var v2={
              }
              ;
              v2["opacity"]=0xff;
              var v3={
              }
              ;
              v3['y']=0x2;
              var v4={
              }
              ;
              v4['y']=-0x1;
              var v5={
              }
              ;
              v5['y']=0x0;
              cc["Tween"]["stopAllByTarget"](B),this['C_']=U,U>=N?(B["setPosition"](B["position"]['x'],0xa),cc["tween"](B)['to'](0.05,j)["call"](function(){
                var v13=v12;
                z["string"]=b["formatCurrency"](U),z["delayCallback"](0x0)(b['m_']["bind"](b));
              }
              )["parallel"](cc["tween"]()['to'](0.1,k),cc["tween"]()['to'](0.05,g))['to'](0.05,T)['to'](0.1,P)['to'](0.15,L)["start"]()):U<=q?(B["setPosition"](B["position"]['x'],-0xa),cc["tween"](B)['to'](0.05,v0)["call"](function(){
                var v14=v12;
                z["string"]=b["formatCurrency"](U),z["delayCallback"](0x0)(b['m_']["bind"](b));
              }
              )["parallel"](cc["tween"]()['to'](0.1,v1),cc["tween"]()['to'](0.05,v2))['to'](0.05,v3)['to'](0.1,v4)['to'](0.15,v5)["start"]()):B["setPosition"](B["position"]['x'],0x0),this['y_']=b;
            }
            else{
              if(R)throw R["error"];
            }
          }
        }
        else{
          if("zPbHN"==="zPbHN"){
            var p=!0x0;
            try{
              for(var N=__values(this["scrollers"]),y=N["next"]();
              !y["done"];
              y=N["next"]()){
                var x;
                (x=y["value"])&&(x["update"]&&x["update"](I),x["isEnded"]||(p=!0x1));
              }
            }
            catch(b){
              var q={
              }
              ;
              q["error"]=b;
              H=q;
            }
            finally{
              try{
                y&&!y["done"]&&(G=N["return"])&&G["call"](N);
              }
              finally{
                if(H)throw H["error"];
              }
            }
            if(p){
              this["isEnded"]=!0x0,this["abortRunScroller"]=void 0x0;
              var W=this["callbacks"]["onSlotStateEnd"];
              W&&W(this["slotState"]);
            }
          }
          else{
            this['Mp']&&this['Mp']();
          }
        }
      }
      ,f["prototype"]["init"]=function(I,R){
        var v15=v0L;
        if("QpDmN"!=="UoBhc"){
          this["slotViews"]=I,this["callbacks"]=R,this["bindedRunScrollerAtIndex"]=this["runScrollerAtIndex"]["bind"](this);
        }
        else{
          this["mainUI"]["active"]=!l,this["bonusUI"]["active"]=V;
        }
      }
      ,f["prototype"]["scrollerAtIndex"]=function(I){
        var v16=v0L;
        if("VcvUz"!=="NYXWQ"){
          return this["scrollers"][I];
        }
        else{
          this['M_']&&this['M_'](),this['I_']();
        }
      }
      ,f["prototype"]["indexOfScroller"]=function(I){
        var v17=v0L;
        if("lqsGE"!=="lqsGE"){
          var R=this["target"];
          if(!this[Z['vs']]&&(this["transition"]===cc["Button"]["Transition"]["COLOR"]||this["transition"]===cc["Button"]["Transition"]["SCALE"])){
            this["time"]+=Z;
            var Z,H,G,O=0x1;
            if(this["duration"]>0x0&&(O=this["time"]/this["duration"]),O>=0x1&&(O=0x1,this[H['vs']]=!0x0),this["transition"]===cc["Button"]["Transition"]["COLOR"]){
              this[N['_s']]['a']=R["opacity"];
              var C=this[y['_s']]["lerp"](this[d['ps']],O);
              R["opacity"]=C['a'],C['a']=0xff,R["color"]=C;
            }
            else this["transition"]===cc["Button"]["Transition"]["SCALE"]&&(R["scale"]=(Z=this[Y['bs']],H=this[p['Ss']],G=O,cc["misc"]["lerp"](Z,H,G)));
          }
        }
        else{
          return this["scrollers"]["indexOf"](I);
        }
      }
      ,f["prototype"]["getSlotState"]=function(){
        var v18=v0L;
        if("QulyY"==="qkboa"){
          return this['lg'];
        }
        else{
          return this["slotState"];
        }
      }
      ,f["prototype"]["setSlotState"]=function(I){
        var v19=v0L;
        if(this["enabledInHierarchy"]){
          this["pendingSlotState"]=void 0x0;
          var R=this["slotState"];
          R!==I&&this["onStateChange"](I,R);
        }
        else this["pendingSlotState"]=I;
      }
      ,f["prototype"]["endCurrentState"]=function(){
        var v1v=v0L;
        if("Ckuxq"!=="Ckuxq"){
          this['I']=C["End"];
          var Y=this['A'];
          this['A']=void 0x0,Y&&Y();
        }
        else{
          var I,R,Z=this["abortRunScroller"];
          Z&&(this["abortRunScroller"]=void 0x0,Z());
          try{
            for(var H=__values(this["scrollers"]),G=H["next"]();
            !G["done"];
            G=H["next"]()){
              if("RsKxX"==="xDeJB"){
                X["playMultiColorGlow"](),A["discoBallMoveHalfWay"](),O["discoBallMoveHalfWay"](M);
              }
              else{
                var O=G["value"];
                O&&O["end"]();
              }
            }
          }
          catch(Y){
            var C={
            }
            ;
            C["error"]=Y;
            I=C;
          }
          finally{
            try{
              if("BWQwh"!=="BcARX"){
                G&&!G["done"]&&(R=H["return"])&&R["call"](H);
              }
              else{
                l&&V();
              }
            }
            finally{
              if("eTyTH"!=="eTyTH"){
                for(var p=C?0x2d:0x1bd,N=0x0;
                N<this['Pu']["length"];
                N++)this['Pu'][N]['y']=p;
                this['Ru']['y']=p-0x195;
              }
              else{
                if(I)throw I["error"];
              }
            }
          }
        }
      }
      ,f["prototype"]["onStateChange"]=function(I,R){
        var v1K=v0L;
        var Z=this["slotViews"],H=this["scrollers"],G=this["callbacks"];
        G["willChangeSlotState"]&&G["willChangeSlotState"](I,R);
        var O=this["abortRunScroller"];
        O&&(this["abortRunScroller"]=void 0x0,O());
        for(var C=0x0,Y=Z["length"];
        C<Y;
        C++){
          var p=H[C],N=G["getScroller"](C,Z[C],I,R,p);
          H[C]=N,p&&(p["isEnded"]||p["end"](),G["releaseScroller"]&&G["releaseScroller"](C,p)),N&&(N["reset"](),this["isEnded"]=!0x1);
        }
        this["slotState"]=I,G["didChangeSlotState"]&&G["didChangeSlotState"](I,R),this["abortRunScroller"]=G["runScroller"](I,this["bindedRunScrollerAtIndex"]);
      }
      ,f["prototype"]["runScrollerAtIndex"]=function(I){
        var v1D=v0L;
        if("ISDAH"==="OZlSh"){
          var Z=this['Rc']();
          !K(Z,cc['v2'](0x0,0x0),0.0001)&&this["brake"]<0x1?this['Dc'](Z):this["autoSnap"]&&this['xo']();
        }
        else{
          var R=this["scrollers"][I];
          R&&R["run"]();
        }
      }
      ,__decorate([M["automationDec"]({
        'func':A["onStateChange"]}
      )],f["prototype"],"onStateChange",null),__decorate([w],f);
    }
    (cc["Component"]);
    V["default"]=Q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SlotScrollerController"]=module.exports;
}).call(this);
