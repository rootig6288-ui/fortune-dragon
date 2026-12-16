// Restored from the original Cocos module factory: SymbolPayoutController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v4L=lf;
  if(!cc["_RF"]["push"](l,"7c05ali6OlCEJ+GOnxbYWHT","SymbolPayoutController")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./SymbolPayoutPanelGenerator"),M=require("./SinglePayoutModel"),w=require("./Utils"),Q=require("./PopOutItemHandler"),S=cc["_decorator"],f=S["ccclass"],I=S["property"],R=function(Z){
      var v50=v4L;
      if("DJdhh"!=="DJdhh"){
        l['Us']=void 0x0,V['Ws']();
      }
      else{
        function H(){
          var v51=v50;
          if("sybHJ"!=="sybHJ"){
            A["loadAudio"](w[M],function(O){
              O&&Q(O),S(void 0x0);
            }
            );
          }
          else{
            var G=null!==Z&&Z["apply"](this,arguments)||this;
            return G["popOutItem"]=void 0x0,G["popOutTint"]=void 0x0,G['By']=[],G['Hy']=void 0x0,G['Gy']=void 0x0,G['Ty']=new Q["default"](),G['Ny']=void 0x0,G['Ey']=new M["default"](),G['Ly']=A["symbolPayoutPanelGenerator"],G;
          }
        }
        return __extends(H,Z),H["prototype"]["init"]=function(G){
          var v52=v50;
          if("VaDTR"!=="prMKF"){
            G["containerNode"]=G["containerNode"]?G["containerNode"]:this["node"],this['Fm']=G;
            var O=G["numberOfTint"]?G["numberOfTint"]:0x1;
            if(this['Py'](),this['Ly']["generatePanel"](G),O>0x1){
              this['By']=[];
              for(var C=0x0;
              C<O;
              C++){
                var Y=cc["instantiate"](this["popOutTint"]);
                Array["isArray"](this['Ry'])?this['Ry'][C]["addChild"](Y):this['Ry']["addChild"](Y);
                var p,N=Y["getComponent"]("PopOutTintController");
                p=Array["isArray"](this['Dy'])?this['Dy'][C]:this['Dy'],this['By']["push"](N),N["setup"](p);
              }
            }
            else Y=cc["instantiate"](this["popOutTint"]),this['Ry']["addChild"](Y),this['By']=Y["getComponent"]("PopOutTintController"),this['By']["setup"](this['Dy']);
            this['Ty']["init"](this["popOutItem"],this['Uy']),this['Ey']["payoutData"]=G["payoutData"],this['Ny']&&this['Ny'](G);
          }
          else{
            var y=null!==l&&V["apply"](this,arguments)||this;
            return y["defaultNavigationBar"]=void 0x0,y["statusBarPlaceholderNode"]=void 0x0,y["contentNode"]=void 0x0,y['nf']=void 0x0,y['cf']=[],y['rf']=!0x1,y['hf']=void 0x0,y;
          }
        }
        ,H["prototype"]["resetPanel"]=function(G){
          var v53=v50;
          G["containerNode"]=G["containerNode"]?G["containerNode"]:this["node"],this['Fm']=G,this['Ly']["regeneratePanel"](G),this['Ey']["payoutData"]=G["payoutData"]?G["payoutData"]:this['Ey']["payoutData"];
        }
        ,H["prototype"]["setExtraInitialzation"]=function(G){
          var v54=v50;
          if("cVaUx"!=="cVaUx"){
            return this["appStateStatus"]===K["End"];
          }
          else{
            this['Ny']=G;
          }
        }
        ,H["prototype"]["setPopOutDisplayHolder"]=function(G){
          this['Uy']=G;
        }
        ,H["prototype"]["setPopOutTintHolder"]=function(G){
          var v55=v50;
          if("HGVCi"!=="iJkTV"){
            this['Ry']=G;
          }
          else{
            return void 0x0===w&&(M=V["SLOT_SIZE"]["column"]),w["floor"](Q%S);
          }
        }
        ,H["prototype"]["setReelData"]=function(G,O,C){
          var v56=v50;
          this['Ey']["reelData"]=G,this['Ey']["extendSymbolData"]=O,this['Ey']["extendBlockData"]=C;
        }
        ,H["prototype"]["setAdditionalData"]=function(G){
          var v57=v50;
          if("iueyz"!=="iueyz"){
            K["off"](cc["Node"]["EventType"]["TOUCH_START"],this['Et'],this,!0x1);
          }
          else{
            this['Ey']["additionalData"]=G;
          }
        }
        ,H["prototype"]["setTintConfig"]=function(G){
          this['Dy']=G;
        }
        ,H["prototype"]["setupButtonEvent"]=function(G){
          var v58=v50;
          var O=this;
          void 0x0===G&&(G=[]);
          var C=this['Ly']["getButtonControllerList"](),Y=this['Ly']["getButtonComponentList"]();
          C["forEach"](function(p,N){
            var v59=v58;
            if(G["includes"](N))p["setClickCallback"](void 0x0),Y[N]["clickEvents"]=[];
            else{
              var y=O['ky']["bind"](O,N,O['Ey']["reelData"][N],O['Ey']["payoutData"]);
              p["setClickCallback"](y);
              var d=p["getControllerAndHandlerName"](),x=d["ControllerName"],q=d["HandlerName"],W=new cc["Component"]["EventHandler"]();
              W["target"]=p["node"],W["component"]=x,W["handler"]=q,Y[N]["clickEvents"]=[],Y[N]["clickEvents"]["push"](W);
            }
          }
          );
        }
        ,H["prototype"]["setAdditionalOnClickCallback"]=function(G){
          this['Hy']=G;
        }
        ,H["prototype"]["setAdditionalOnCancelCallback"]=function(G){
          this['Gy']=G;
        }
        ,H["prototype"]["clearOnClickCallback"]=function(){
          var v5v=v50;
          if("ZGuIc"!=="VulHO"){
            this['Ly']["getButtonControllerList"]()["forEach"](function(G){
              var v5K=v5v;
              G["clearClickCallback"]();
            }
            );
          }
          else{
            if(V<w["height"])for(;
            Q['Ra']();
            )S['Da']();
            else for(;
            f['Ga']();
            )M['Ta']();
            I['Ya'](),R['Ja']=!0x1;
          }
        }
        ,H["prototype"]["enablePanel"]=function(){
          var v5D=v50;
          if("qKevv"==="UyqYF"){
            var G=this["spinButtonController"];
            G["isAutoSpin"]()||l["featureConfig"]["fastStopFeature"]&&!V["settingMenuHelper"]["turboSpinOn"]?this["enableSpinAction"]():G["disableButton"](),this["startSlotController"]();
          }
          else{
            this["node"]["active"]=!0x0,this['Ly']["getButtonComponentList"]()["forEach"](function(G){
              var v5m=v5D;
              G["interactable"]=!0x0;
            }
            );
          }
        }
        ,H["prototype"]["disablePanel"]=function(){
          var v5l=v50;
          this['Ly']["getButtonComponentList"]()["forEach"](function(G){
            var v5V=v5l;
            G["interactable"]=!0x1;
          }
          ),this["node"]["active"]=!0x1;
        }
        ,H["prototype"]["hidePopOutItem"]=function(G){
          var v5X=v50;
          if("jdySp"==="jdySp"){
            this['jy'](G);
          }
          else{
            var O=null!==l&&V["apply"](this,arguments)||this;
            return O["numberContainer"]=void 0x0,O["maxContainerSize"]=0x476,O["enableComma"]=!0x0,O["enableDecimal"]=!0x0,O["enableShortenNumber"]=!0x1,O;
          }
        }
        ,Object["defineProperty"](H["prototype"],"buttonList",{
          'get':function(){
            var v5A=v50;
            if("EbqOH"==="TNRdT"){
              X["setProgressVisible"](!0x1),A["showMessage"](w["I18n"]['t']("General.LoadingCompleted")),M["requestGameStart"](!0x0,this['hl']["bind"](this));
            }
            else{
              return this['Ly']["getButtonList"]();
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](H["prototype"],"buttonControllerList",{
          'get':function(){
            var v5o=v50;
            if("iUotS"==="iUotS"){
              return this['Ly']["getButtonControllerList"]();
            }
            else{
              this['M_']=K;
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](H["prototype"],"buttonComponentList",{
          'get':function(){
            var v5M=v50;
            if("LvaNn"!=="LvaNn"){
              if(b["state"]===J["MAIN_LOOP"]||Q["state"]===A["FREE_SPIN_LOOP"]){
                if(vm&&vl(),vV&&vX(),vA["adapter"]&&vo['id']){
                  vq["adapter"]["getCurrentTime"](vW['id']);
                  var G=vh["adapter"]["getInstantVolume"](vF['id']),O=G/0x1*vb["AUDIO_TIMING"]["BGM_TO_BIG_WIN_FADE_OUT_DURATION"];
                  O>0x0?(vJ["adapter"]["setVolume"](0x0),!vc["adapter"]["isPlaying"]()&&(ve['id']=vE["adapter"]["play"]()),vU["adapter"]["fade"](G,0x0,O)):(vz["adapter"]["setVolume"](0x0),!vB["adapter"]["isPlaying"]()&&(vj['id']=vk["adapter"]["play"]()));
                }
                var C=vY(vp["TOTAL_WIN"]);
                C["isPlaying"]()&&C["stop"](),C["setVolume"](0x1),vN['id']=C["play"](),vy["key"]=void 0x0,vd["adapter"]=C,vt["state"]=vx["TOTAL_WIN"];
              }
            }
            else{
              return this['Ly']["getButtonComponentList"]();
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),H["prototype"]['ky']=function(G,O,C){
          var v5s=v50;
          var Y=this;
          this['xy'](this['jy']["bind"](this)),w["spawnCallback"](this['Wy']["bind"](this,G,O),this['Fy']["bind"](this,G,O,C))(function(){
            Y['Vy']();
          }
          );
        }
        ,H["prototype"]["setPopOutItemLayout"]=function(G,O){
          var v5w=v50;
          var C;
          C=O<Math["round"](this['Fm']["numberOfColumn"]/0x2)*this['Fm']["numberOfRow"];
          var Y=G["parent"]["convertToWorldSpaceAR"](G["position"]);
          return{
            'isLeftToRight':C,'position':this['Uy']["convertToNodeSpaceAR"](Y)}
          ;
        }
        ,H["prototype"]['Fy']=function(G,O,C,Y){
          var v5Q=v50;
          var p=this['Ey'],N=p["extendSymbolData"],y=p["extendBlockData"],d=p["additionalData"];
          N&&Object["keys"](N)["forEach"](function(b){
            var v5S=v5Q;
            if("qaOum"==="zQHgQ"){
              this['$']=this["discoBallAnim"]["node"]["position"],this['tt']();
            }
            else{
              if(N[b]["includes"](G)){
                var J=N[b]["length"];
                G=N[b][J-0x1];
              }
            }
          }
          );
          var x=this['Ly']["getButtonList"]()[G],q=this["setPopOutItemLayout"](x,G),W=q["isLeftToRight"],F=q["position"];
          this['Ty']["runPopoutItemShowCallback"](Y,C,G,O,cc['v2'](F),W,N,y,d);
        }
        ,H["prototype"]['xy']=function(G){
          var v5f=v50;
          if("OOPvl"==="HCExr"){
            void 0x0===V&&(X=0x0),this["unschedule"](this["playRandomTips"]),this["scheduleOnce"](this["playRandomTips"],A);
          }
          else{
            this['Ty']["setCancelCallback"](G);
          }
        }
        ,H["prototype"]['Wy']=function(G,O,C){
          var v5n=v50;
          var Y=function(){
            C&&C();
          }
          ;
          if(Array["isArray"](this['By'])){
            if("iczYc"!=="iczYc"){
              return this['hp']["slice"]();
            }
            else{
              var p=[];
              this['By']["forEach"](function(N){
                var v5I=v5n;
                p["push"](N["show"]["bind"](N));
              }
              ),w["spawnCallback"](p)(Y);
            }
          }
          else this['By']["show"](function(){
            var v5R=v5n;
            if("XVgOg"!=="rxWlN"){
              Y();
            }
            else{
              this['zM']=K;
            }
          }
          );
        }
        ,H["prototype"]['jy']=function(G){
          var v5Z=v50;
          if("UuUgt"==="hhfCx"){
            void 0x0===V&&(X=!0x0),this['xc']=A;
          }
          else{
            this['Ty']["runPopoutItemHideCallback"]();
            var O=function(){
              var v5H=v5Z;
              if("vlYyu"!=="HouTE"){
                G&&G();
              }
              else{
                var Y=!!X;
                A["resetInfoboard"](Y),this["updateBalance"](),w&&M();
              }
            }
            ;
            if(Array["isArray"](this['By'])){
              var C=[];
              this['By']["forEach"](function(Y){
                var v5G=v5Z;
                C["push"](Y["hide"]["bind"](Y));
              }
              ),w["spawnCallback"](C)(O);
            }
            else this['By']["hide"](O);
            this['zy']();
          }
        }
        ,H["prototype"]['Vy']=function(){
          this['Hy']&&this['Hy']();
        }
        ,H["prototype"]['zy']=function(){
          this['Gy']&&this['Gy']();
        }
        ,H["prototype"]['Py']=function(){
          var v5O=v50;
          this['Fm']["symbolPayoutPanelGenerator"]&&(this['Ly']=this['Fm']["symbolPayoutPanelGenerator"]);
        }
        ,Object["defineProperty"](H["prototype"],"singlePayoutModel",{
          'get':function(){
            var v5C=v50;
            if("RfSEh"==="bIBpM"){
              this['_C']=K;
            }
            else{
              return this['Ey'];
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),__decorate([I(cc["Prefab"])],H["prototype"],"popOutItem",void 0x0),__decorate([I(cc["Prefab"])],H["prototype"],"popOutTint",void 0x0),__decorate([f],H);
      }
    }
    (cc["Component"]);
    V["default"]=R,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SymbolPayoutController"]=module.exports;
}).call(this);
