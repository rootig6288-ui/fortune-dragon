// Restored from the original Cocos module factory: AppStateMachine
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var VN=lf;
  if(!cc["_RF"]["push"](l,"99b03/f499C5qBVb5FCdxDf","AppStateMachine")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A,M=require("./AppState");
    (function(Q){
      var Vy=VN;
      Q[Q["Ready"]=0x0]="Ready",Q[Q["Running"]=0x1]="Running",Q[Q["Exiting"]=0x2]="Exiting",Q[Q["End"]=0x3]="End";
    }
    (A||(A={
    }
    )));
    var w=(function(){
      var Vd=VN;
      if("KfffU"!=="CZBnq"){
        function f(I){
          var Vt=Vd;
          this['C']=void 0x0,this['M']=void 0x0,this['I']=A["Ready"],this['O']=I["getNextAppState"],this['A']=I["exitAppStateMachineCallback"];
        }
        var Q={
        }
        ;
        Q["get"]=function(){
          return this['C'];
        }
        ;
        Q["enumerable"]=!0x1;
        Q["configurable"]=!0x0;
        var S={
        }
        ;
        S["get"]=function(){
          return this['M'];
        }
        ;
        S["enumerable"]=!0x1;
        S["configurable"]=!0x0;
        return Object["defineProperty"](f["prototype"],"previousAppState",Q),Object["defineProperty"](f["prototype"],"currentAppState",S),Object["defineProperty"](f["prototype"],"isStateReady",{
          'get':function(){
            var Vx=Vd;
            if("ppCKW"==="VlhyK"){
              Q["gameDataSource"]["transactionModel"]["multiplierTrain"]["length"]%0x2==0x0?this['Vc']=!0x1:this['Vc']=!0x0;
            }
            else{
              return this['I']===A["Ready"];
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](f["prototype"],"isStateRunning",{
          'get':function(){
            var Vq=Vd;
            return this['I']===A["Running"];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](f["prototype"],"isStateExiting",{
          'get':function(){
            var VW=Vd;
            return this['I']===A["Exiting"];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](f["prototype"],"isStateEnd",{
          'get':function(){
            var Vh=Vd;
            return this['I']===A["End"];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),f["prototype"]["setExitAppStateMachineCallback"]=function(I){
          this['A']=I;
        }
        ,f["prototype"]["run"]=function(){
          var VF=Vd;
          if("SiVQa"==="SiVQa"){
            this["isStateReady"]&&(this['I']=A["Running"],this['B']());
          }
          else{
            return this['Ep'];
          }
        }
        ,f["prototype"]["exit"]=function(I){
          var Vb=Vd;
          if(!this["isStateExiting"]&&!this["isStateEnd"]){
            if("qqVDb"!=="qqVDb"){
              var Z={
              }
              ;
              Z["name"]="Turbo Spin";
              Z["index"]=M;
              cc["sys"]["isBrowser"]&&X['ga']["sendEvent"](A['ga']["CATEGORY_GENERAL"],w['ga']["EVENT_CHANGE_SETTING"],Z);
            }
            else{
              this['I']=A["Exiting"];
              var R=this["currentAppState"];
              R&&(R["setExitCallback"](this['H']["bind"](this)),R["forceExit"](I));
            }
          }
        }
        ,f["prototype"]["dispatchEvent"]=function(I,R){
          var VJ=Vd;
          if(this["isStateRunning"]){
            if("wRJSL"!=="wRJSL"){
              var C={
              }
              ;
              C["opacity"]=0xff;
              C["scale"]=0x1;
              var Y={
              }
              ;
              Y["easing"]=Z["TweenEasingTypes"]["cubicOut"];
              var p={
              }
              ;
              p["opacity"]=0xff;
              var N={
              }
              ;
              N["opacity"]=0x0;
              var y={
              }
              ;
              y["opacity"]=0x0;
              var d={
              }
              ;
              d["opacity"]=0x0;
              var x={
              }
              ;
              x["scale"]=6.5;
              var q={
              }
              ;
              q["opacity"]=0x0;
              var W={
              }
              ;
              W["opacity"]=0xff;
              var h={
              }
              ;
              h["opacity"]=0xff;
              var F={
              }
              ;
              F["scale"]=0x2;
              var b={
              }
              ;
              b["opacity"]=0xff;
              var J={
              }
              ;
              J["scale"]=2.8;
              var c={
              }
              ;
              c["easing"]=M["TweenEasingTypes"]["exponentialOut"];
              cc["tween"](this["bonusFeatureHolder"])['to'](0.2,C,Y)["start"](),cc["tween"](this["mountainAndCloudsHolder"])['to'](0.1,p)["start"](),this["yellowCircleSpriteNode"]["opacity"]=0xff,this["blueGlowNode"]&&this["orangeGlowNode"]&&this["rainbowGlowNode"]&&(cc["tween"](this["blueGlowNode"])['to'](0.2,N)["start"](),cc["tween"](this["orangeGlowNode"])['to'](0.2,y)["start"](),cc["tween"](this["rainbowGlowNode"])['to'](0.2,d)["start"]()),this["yellowRediusParticle"]["stopSystem"](),cc["tween"](this["yellowCircleSpriteNode"])["parallel"](cc["tween"]()['to'](1.5,x,{
                'easing':y["TweenEasingTypes"]["cubicOut"]}
              ),cc["tween"]()['to'](0x1,q))["start"](),this["cloudLeftHolder"]&&this["cloudRightHolder"]&&(cc["tween"](this["cloudLeftHolder"])['to'](0.3,{
                'x':this["cloudLeftHolder"]['x']+0x32}
              )['to'](2.5,{
                'x':this["cloudLeftHolder"]['x']+0x32+0x64}
              )["start"](),cc["tween"](this["cloudRightHolder"])['to'](0.3,{
                'x':this["cloudRightHolder"]['x']-0x32}
              )['to'](2.5,{
                'x':this["cloudRightHolder"]['x']-0x32-0x64}
              )["start"]()),cc["tween"](this["moonCloudLeft"])['to'](0.3,{
                'x':this["moonCloudLeft"]['x']+0x8c}
              )['to'](2.5,{
                'x':this["moonCloudLeft"]['x']+0x8c+0x46}
              ,{
                'easing':d["TweenEasingTypes"]["cubicOut"]}
              )["start"](),cc["tween"](this["moonCloudRight"])['to'](0.3,{
                'x':this["moonCloudRight"]['x']-0x8c}
              )['to'](2.5,{
                'x':this["moonCloudRight"]['x']-0x8c-0x46}
              ,{
                'easing':x["TweenEasingTypes"]["cubicOut"]}
              )["start"](),cc["tween"](this["tint"])['to'](0.2,W)["start"](),cc["tween"](this["moon"])["parallel"](cc["tween"]()['to'](0.2,h),cc["tween"]()['to'](0.3,F,{
                'easing':q["TweenEasingTypes"]["cubicOut"]}
              ))["start"](),cc["tween"](this["shineVfx"])["parallel"](cc["tween"]()['to'](0.3,b),cc["tween"]()['to'](0x5,J,c))["start"](),this["fireworkParticle"]["opacity"]=0xff,this['fi']["resetSystem"](),W&&h();
            }
            else{
              var Z=this["currentAppState"];
              Z&&Z["dispatchEvent"]&&Z["dispatchEvent"](I,R);
            }
          }
        }
        ,f["prototype"]["destroy"]=function(){
          var Vc=Vd;
          if("BMMdC"!=="Sndxp"){
            this['A']=void 0x0,this['O']=void 0x0;
          }
          else{
            X["opacity"]=A?w["uiAppearanceHelper"]['v']("setting.white_button_transition_a.pressed")['a']:M["uiAppearanceHelper"]['v']("setting.white_button_transition_a.normal")['a'];
          }
        }
        ,f["prototype"]['B']=function(){
          var Ve=Vd;
          if("IhcdZ"!=="BJeOL"){
            var I=this;
            if(this["isStateRunning"]){
              if("vmhOc"==="vmhOc"){
                var R=this['O']();
                switch(this['C']=this["currentAppState"],this['M']=void 0x0,!0x0){
                  case R instanceof M["default"]:var Z=this['M']=R;
                  Z["setExitCallback"](this['B']["bind"](this)),Z["run"]();
                  break;
                  case "object"==typeof R:var H=R,G=H["nextState"],O=H["enterStateTransition"],C=H["exitStateTransition"];
                  this['M']=G,G["setExitCallback"](function(){
                    C?C(function(){
                      var VE=m;
                      I["isStateRunning"]&&I['B']();
                    }
                    ):I['B']();
                  }
                  ),O?O(function(){
                    var VU=Ve;
                    if("AbGop"!=="AbGop"){
                      var Y=0x1-w["pow"](0x1-Q/S,f["bounceFactor"]);
                      return M=this["decelerateDistance"]-I["bounceDistance"]*Y,R["scrollCallback"](this,Z-this["previousY"]),void(this["previousY"]=H);
                    }
                    else{
                      I["isStateRunning"]&&G["run"]();
                    }
                  }
                  ):G["run"]();
                  break;
                  case void 0x0===R:this['I']=A["Exiting"],this['H']();
                }
              }
              else{
                this["enabled"]=!0x1;
              }
            }
          }
          else{
            void 0x0===w&&(Q=!0x1);
            var Y=cc["instantiate"](this['X_'][S])["getComponent"]("GenericSettingButton");
            return this['Z_']["push"](Y["button"]),Y["onClick"]=f,Y["willHideOnceClick"]=M,this['ip'][I]=!0x1,this['sp'][R]=Y,this['op'][Z[H]]=!0x0,Y;
          }
        }
        ,f["prototype"]['H']=function(){
          var Vz=Vd;
          if("cHIBr"==="zkYdQ"){
            var R=w["pow"](0x2,-0xc*Q)*S["sin"](0x2*f['PI']*(0.1*M-0.075)/0.3)+0x1,Z=(I=this["decelerateDistance"]-R["bounceDistance"]*R)-this["previousY"];
            return Z["scrollCallback"](this,Z),Z>0x0&&!this['ye']&&(this['ye']=!0x0),void(this["previousY"]=H);
          }
          else{
            if(!this["isStateEnd"]){
              this['I']=A["End"];
              var I=this['A'];
              this['A']=void 0x0,I&&I();
            }
          }
        }
        ,f;
      }
      else{
        return this["snapDone"];
      }
    }
    ());
    V["default"]=w,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["AppStateMachine"]=module.exports;
}).call(this);
