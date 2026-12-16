// Restored from the original Cocos module factory: SymbolPayoutPanelGenerator
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v5Y=lf;
  if(!cc["_RF"]["push"](l,"b4807S7wZxNyKaQIPwkQNfI","SymbolPayoutPanelGenerator")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["regeneratePanel"]=V["getButtonList"]=V["getButtonComponentList"]=V["getButtonControllerList"]=V["generatePanel"]=V["symbolPayoutPanelGenerator"]=void 0x0;
    var A=require("./ButtonController"),o=(function(){
      var v5p=v5Y;
      if("opnPd"==="ymXQT"){
        var w=this['qe']["getItemInfo"](V,X),Q=this['Re']["indexOf"](A),S=this['Ve']["getSlotItem"](w["symbolIndex"],this['We'][Q]);
        return S["positionIndex"]=w["positionIndex"],S["symbolColumn"]=w["symbolColumn"],S["symbolRow"]=w["symbolRow"],S;
      }
      else{
        function M(){
          var v5N=v5p;
          this['ds']=[],this['qy']=[],this['Ky']=[],this['Yy']=new cc["NodePool"]();
        }
        return M["prototype"]['Jy']=function(w,Q,S,I,R,Z,H){
          var v5y=v5p;
          if("Zkhdv"!=="Zkhdv"){
            var q=this['Yy']["get"](),W=void 0x0,F=void 0x0;
            if(q)W=q["getComponent"](Y["default"]),F=q["getComponent"](cc["Button"]);
            else{
              q=new cc["Node"]("payout_button");
              var b=new cc["Node"]("background");
              q["addChild"](b),F=q["addComponent"](cc["Button"]),W=q["addComponent"](T["default"]),F["target"]=b,q["height"]=Y["buttonHeight"]?G["buttonHeight"]:C,q["width"]=P["buttonWidth"]?Q["buttonWidth"]:L,F["transition"]=cc["Button"]["Transition"]["COLOR"],F["pressedColor"]=cc["Color"]["GRAY"];
              var J=b["addComponent"](cc["Sprite"]);
              J["sizeMode"]=cc["Sprite"]["SizeMode"]["CUSTOM"],v0["buttonBase"]&&(J["spriteFrame"]=v1["buttonBase"]["spriteFrame"]),b["height"]=v2,b["width"]=v3;
            }
            q["parent"]=H;
            var E=I["buttonPosition"];
            E?q["setPosition"](E[E]):this['Jy'](U,q,z,B,j,k,g),this['ds']["push"](q),this['qy']["push"](W),this['Ky']["push"](F);
          }
          else{
            var G=Math["floor"](S%H),O=Math["floor"](S/H),C=R*(0x1-w["anchorY"]),Y=I*w["anchorX"],p=C-Q["height"]/0x2,N=-(Y-Q["width"]/0x2),y=p-Q["height"]*G,x=N+Q["width"]*O;
            Q["setPosition"](x,y);
          }
        }
        ,M["prototype"]["generatePanel"]=function(w){
          var v5d=v5p;
          if("wxFae"==="wxFae"){
            var Q=w["containerNode"],S=w["containerSize"]?w["containerSize"]:Q["getContentSize"](),I=S["width"],R=S["height"];
            Q["width"]=I,Q["height"]=R;
            for(var Z=w["numberOfColumn"],H=w["numberOfRow"],G=w["numberOfButton"]?w["numberOfButton"]:Z*H,O=I/Z,C=R/H,Y=0x0;
            Y<G;
            Y++){
              if("IFJVf"!=="IFJVf"){
                var J=cc["moveTo"](A,J);
                return M?J["easing"](S(w)):J;
              }
              else{
                var N=this['Yy']["get"](),y=void 0x0,x=void 0x0;
                if(N)y=N["getComponent"](A["default"]),x=N["getComponent"](cc["Button"]);
                else{
                  N=new cc["Node"]("payout_button");
                  var q=new cc["Node"]("background");
                  N["addChild"](q),x=N["addComponent"](cc["Button"]),y=N["addComponent"](A["default"]),x["target"]=q,N["height"]=w["buttonHeight"]?w["buttonHeight"]:C,N["width"]=w["buttonWidth"]?w["buttonWidth"]:O,x["transition"]=cc["Button"]["Transition"]["COLOR"],x["pressedColor"]=cc["Color"]["GRAY"];
                  var W=q["addComponent"](cc["Sprite"]);
                  W["sizeMode"]=cc["Sprite"]["SizeMode"]["CUSTOM"],w["buttonBase"]&&(W["spriteFrame"]=w["buttonBase"]["spriteFrame"]),q["height"]=C,q["width"]=O;
                }
                N["parent"]=Q;
                var F=w["buttonPosition"];
                F?N["setPosition"](F[Y]):this['Jy'](Q,N,Y,I,R,Z,H),this['ds']["push"](N),this['qy']["push"](y),this['Ky']["push"](x);
              }
            }
          }
          else{
            this["setSlotData"](),Y["spawnCallback"](this["stopSlot"]["bind"](this),this["slotDidStartStopping"]["bind"](this))(V);
          }
        }
        ,M["prototype"]["getButtonList"]=function(){
          return this['ds'];
        }
        ,M["prototype"]["getButtonControllerList"]=function(){
          return this['qy'];
        }
        ,M["prototype"]["getButtonComponentList"]=function(){
          return this['Ky'];
        }
        ,M["prototype"]["regeneratePanel"]=function(w){
          var v5t=v5p;
          var Q=this;
          this['ds']["forEach"](function(S){
            var v5x=v5t;
            if("uNKTV"==="uNKTV"){
              Q['Yy']["put"](S);
            }
            else{
              l['XM'](V);
            }
          }
          ),this['ds']=[],this['Ky']=[],this['qy']=[],this["generatePanel"](w);
        }
        ,M;
      }
    }
    ());
    V["default"]=o,V["symbolPayoutPanelGenerator"]=new o(),V["generatePanel"]=V["symbolPayoutPanelGenerator"]["generatePanel"]["bind"](V["symbolPayoutPanelGenerator"]),V["getButtonControllerList"]=V["symbolPayoutPanelGenerator"]["getButtonControllerList"]["bind"](V["symbolPayoutPanelGenerator"]),V["getButtonComponentList"]=V["symbolPayoutPanelGenerator"]["getButtonComponentList"]["bind"](V["symbolPayoutPanelGenerator"]),V["getButtonList"]=V["symbolPayoutPanelGenerator"]["getButtonList"]["bind"](V["symbolPayoutPanelGenerator"]),V["regeneratePanel"]=V["symbolPayoutPanelGenerator"]["regeneratePanel"]["bind"](V["symbolPayoutPanelGenerator"]),cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SymbolPayoutPanelGenerator"]=module.exports;
}).call(this);
