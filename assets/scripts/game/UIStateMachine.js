// Restored from the original Cocos module factory: UIStateMachine
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v8t=lf;
  if(!cc["_RF"]["push"](l,"c32dchyVoJJ6YgRw+Shog7m","UIStateMachine")){
    if("jNVrR"==="jNVrR"){
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A,M=require("./UIState");
      (function(Q){
        var v8x=v8t;
        if("LdwKA"==="QVLpQ"){
          return S["equals"](cc["Color"]["BLACK"])?f:new cc["Color"]((0x0,M["getRandomFromRange"])(I["getR"](),R["getR"]()),(0x0,Z["getRandomFromRange"])(H["getG"](),G["getG"]()),(0x0,O["getRandomFromRange"])(C["getB"](),Y["getB"]()));
        }
        else{
          Q[Q["Ready"]=0x0]="Ready",Q[Q["Running"]=0x1]="Running",Q[Q["Exiting"]=0x2]="Exiting",Q[Q["End"]=0x3]="End";
        }
      }
      (A||(A={
      }
      )));
      var w=(function(){
        var v8W=v8t;
        function Q(S){
          var v8q=m;
          this['bM']=void 0x0,this['mM']=void 0x0,this['I']=A["Ready"],this['SM']=S["getNextUIState"],this['gM']=S["exitUIStateMachineCallback"];
        }
        return Object["defineProperty"](Q["prototype"],"previousUIState",{
          'get':function(){
            var v8h=v8W;
            if("bEdfA"!=="SxlFL"){
              return this['bM'];
            }
            else{
              var S=this,f=this['za'];
              this['Ja']=!0x0;
              for(var I,R=this['_a'],Z=f?f["layoutDuration"]():0.5,H=f?f["layoutDelay"](M):0x0,G=function(j){
                var v8F=v8h;
                var k=R[j],g=k['y'],T=S-k["height"]*k["anchorY"];
                f=T-k["height"]*k["anchorY"],j===R["length"]-0x1&&(I=I["abs"](T)+k["height"]*k["anchorY"]),g!==T&&R?k["runAction"](cc["sequence"](cc["delayTime"](H),cc["moveTo"](Z,cc['v2'](k['x'],T)),cc["callFunc"](function(){
                  var v8b=v8F;
                  k['y']=T,j===R["length"]-0x1&&(S['du'](I),C&&j(),f&&f["animationEnd"]());
                }
                ))):(k['y']=T,j===R["length"]-0x1&&(O['du'](I),G&&f(),f&&f["animationEnd"]()));
              }
              ,O=this,C=p;
              C<R["length"];
              C++)G(C);
              N>=R["length"]&&(y&&C(),f&&f["animationEnd"]());
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](Q["prototype"],"currentUIState",{
          'get':function(){
            return this['mM'];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](Q["prototype"],"isStateReady",{
          'get':function(){
            var v8J=v8W;
            return this['I']===A["Ready"];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](Q["prototype"],"isStateRunning",{
          'get':function(){
            var v8c=v8W;
            return this['I']===A["Running"];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](Q["prototype"],"isStateExiting",{
          'get':function(){
            var v8e=v8W;
            return this['I']===A["Exiting"];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](Q["prototype"],"isStateEnd",{
          'get':function(){
            var v8E=v8W;
            if("FtbYI"==="FtbYI"){
              return this['I']===A["End"];
            }
            else{
              return this["numberDisplayHolderNode"];
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Q["prototype"]["setExitUIStateMachineCallback"]=function(S){
          var v8U=v8W;
          if("SStNn"==="sWMtr"){
            K['as']="_hitTest";
          }
          else{
            this['gM']=S;
          }
        }
        ,Q["prototype"]["run"]=function(){
          var v8z=v8W;
          this["isStateReady"]&&(this['I']=A["Running"],this['B']());
        }
        ,Q["prototype"]["exit"]=function(S){
          var v8B=v8W;
          if("FlOqx"!=="FlOqx"){
            var I=R/(Z-0x1)*H,R=G(I)*O,Z=C(I)*Y;
            this['na'](p,N,0x0),this['na'](y-d*R+x*Z,q-W*R+h*Z,0x1);
          }
          else{
            if(!this["isStateExiting"]&&!this["isStateEnd"]){
              this['I']=A["Exiting"];
              var f=this["currentUIState"];
              f&&(f["setExitCallback"](this['H']["bind"](this)),f["forceExit"](S));
            }
          }
        }
        ,Q["prototype"]["dispatchEvent"]=function(S,f){
          var v8j=v8W;
          if(this["isStateRunning"]){
            if("CdOye"!=="wRKcE"){
              var I=this["currentUIState"];
              I&&I["dispatchEvent"]&&I["dispatchEvent"](S,f);
            }
            else{
              var R=this;
              if(this['Wc']){
                this['xc']=!0x0,this['Wc']=!0x1;
                var Z=this['kc'],H=function(){
                  var v8k=v8j;
                  Z["instantStopScroll"]();
                  var E=y["gameDataSource"]["transactionModel"]["multiplierTrain"];
                  R["reloadData"](E),R['qc']&&R['qc'](R["slotHelper"]["slotItemHandler"]["getSlotItems"]());
                }
                ;
                if(Z["getSlotState"]()===H["SlotState"]["START"]){
                  var G,O=(y["now"]()-this['jc'])/0x3e8;
                  if(G=d["settingMenuHelper"]["turboSpinOn"]||this['xc']?x["TURBO_SPIN_TIME"]-O:q["FAST_STOP_DELAY"]-O)return void W["delayCallback"](G)(H);
                }
                Z["getSlotState"]()!==N["SlotState"]["IDLE"]&&H();
              }
            }
          }
        }
        ,Q["prototype"]["destroy"]=function(){
          this['gM']=void 0x0,this['SM']=void 0x0;
        }
        ,Q["prototype"]['B']=function(){
          var v8g=v8W;
          var S=this;
          if(this["isStateRunning"]){
            if("ZVqnA"!=="lpBnc"){
              var f=this['SM']();
              switch(this['bM']=this["currentUIState"],this['mM']=void 0x0,!0x0){
                case f instanceof M["default"]:var I=this['mM']=f;
                I["setExitCallback"](this['B']["bind"](this)),I["run"]();
                break;
                case "object"==typeof f:var R=f,Z=R["nextState"],H=R["enterStateTransition"],G=R["exitStateTransition"];
                this['mM']=Z,Z["setExitCallback"](function(){
                  var v8T=v8g;
                  if("fggzd"==="HRfOL"){
                    if(this["betOptionsButton"]["interactable"]=V,X?(this["betOptionsButton"]["node"]['on'](cc["Node"]["EventType"]["MOUSE_ENTER"],this['O_'],this),this["betOptionsButton"]["node"]['on'](cc["Node"]["EventType"]["MOUSE_LEAVE"],this['I_'],this)):(this['I_'](),this["betOptionsButton"]["node"]["off"](cc["Node"]["EventType"]["MOUSE_ENTER"],this['O_'],this),this["betOptionsButton"]["node"]["off"](cc["Node"]["EventType"]["MOUSE_LEAVE"],this['I_'],this)),void 0x0===this['A_'])throw A("SettingInfoFooter :: interactableBetOptionsButton : Please call boot() to setup default label color first!");
                    this["betAmountLabel"]["node"]["color"]=this['A_'];
                  }
                  else{
                    G?G(function(){
                      var v8u=v8T;
                      S["isStateRunning"]&&S['B']();
                    }
                    ):S['B']();
                  }
                }
                ),H?H(function(){
                  var v8r=v8g;
                  if("AfgSj"!=="AfgSj"){
                    var O=f[O["length"]-0x1]["listViewIndex"];
                    for(I["content"]["off"]("position-changed",R['Oa'],Z);
                    O<H&&G['Ga']();
                    )O['Ta'](),O+=0x1;
                    C['Ya'](),Y["content"]['on']("position-changed",p['Oa'],N);
                  }
                  else{
                    S["isStateRunning"]&&Z["run"]();
                  }
                }
                ):Z["run"]();
                break;
                case void 0x0===f:this['I']=A["Exiting"],this['H']();
              }
            }
            else{
              var O=this['zr'];
              M["setAnchorPoint"](this['Vr'],I["anchorY"]),R["setPosition"](cc['v2']((Z/0x2-H)*O,G['y'])),this['wr']=O["position"];
              var C=C["width"]*Y["scaleY"]+0x2*p,Y=cc["delayTime"](1.5),p=cc["moveBy"](C/0x82,cc['v2'](C*O,0x0)),N=void 0x0;
              N=this['Er']?cc["sequence"](Y,p,cc["callFunc"](this["playScheduleRandomSpriteTips"],this)):cc["sequence"](Y,p,cc["callFunc"](function(){
                var v8a=v8g;
                O["position"]=C['wr'];
              }
              ))["repeatForever"](),d["runAction"](N);
            }
          }
        }
        ,Q["prototype"]['H']=function(){
          var v8P=v8W;
          if(!this["isStateEnd"]){
            this['I']=A["End"];
            var S=this['gM'];
            this['gM']=void 0x0,S&&S();
          }
        }
        ,Q;
      }
      ());
      V["default"]=w,cc["_RF"]["pop"]();
    }
    else{
      this['Cp']=l,this['Mp']=V;
    }
  }

window.__FD_MODULES["UIStateMachine"]=module.exports;
}).call(this);
