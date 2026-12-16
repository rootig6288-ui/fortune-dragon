// Restored from the original Cocos module factory: ScrollViewEx
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var BO=lf;
  if(!cc["_RF"]["push"](l,"4403eAPMfNGO4d5KWMoVrU7","ScrollViewEx")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=cc["_decorator"],M=A["ccclass"],w=A["property"],Q=function(S){
      var BC=BO;
      if("wSxVZ"==="ouPuT"){
        this['xc']?this['Wc']&&this["instantStopScroll"]():K(0x0);
      }
      else{
        function f(){
          var BY=BC;
          var I=null!==S&&S["apply"](this,arguments)||this;
          return I["speed"]=0x1,I["freeCells"]=[],I["snapPause"]=!0x1,I["snapDone"]=!0x1,I["nextAppearTarget"]=void 0x0,I["snapFinish"]=void 0x0,I["clickPos"]=void 0x0,I["clickTarget"]=void 0x0,I["timer"]=void 0x0,I;
        }
        return __extends(f,S),f["prototype"]["cellsInsertToParent"]=function(){
          var Bp=BC;
          if(this["freeCells"]["length"]){
            for(var I=0x0;
            I<this["content"]["children"]["length"];
            I++)this["freeCells"][I]&&(this["freeCells"][I]["cellNode"]["parent"]=this["content"]["children"][I],this["freeCells"][I]["cellNode"]["setPosition"](cc['v2'](0x0,0x0)),this['Ai'](this["freeCells"][I]["cellNode"]));
            this["freeCells"]=[];
          }
          this["snapPause"]=!0x1;
        }
        ,f["prototype"]["cellsPullOutFromParent"]=function(I){
          var BN=BC;
          if(!this["freeCells"]["length"]){
            this["snapPause"]=!0x0,this["setSnapDone"](!0x0);
            for(var R=0x0;
            R<this["content"]["children"]["length"];
            R++){
              var Z=this["content"]["children"][R]["children"][0x0];
              if(Z){
                this['n_'](Z);
                var H=Z["parent"]["convertToWorldSpaceAR"](Z["getPosition"]()),G=I["convertToNodeSpaceAR"](H);
                this["freeCells"][R]={
                  'cellNode':Z,'position':G,'index':R}
                ,this["freeCells"][R]["cellNode"]["setPosition"](G),this["freeCells"][R]["cellNode"]["parent"]=I;
              }
            }
            return this["freeCells"];
          }
        }
        ,f["prototype"]["setSnapPause"]=function(I){
          var By=BC;
          this["snapPause"]=I;
        }
        ,f["prototype"]["setSnapDone"]=function(I){
          var Bd=BC;
          if("rDwep"!=="rDwep"){
            this["process"]=l["SpinStateProcess"]["REEL_STOPPED"];
            var R=this["spinButtonController"];
            R["isAutoSpin"]()||this["disableSpinAction"](),R["stopSpin"](),(this["dataSource"]["transactionModel"]["winLines"]||this["hasFeature"])&&R["disableButton"](),this["renderFeature"](V);
          }
          else{
            this["snapDone"]=I;
          }
        }
        ,f["prototype"]["isSnapDone"]=function(){
          var Bt=BC;
          return this["snapDone"];
        }
        ,f["prototype"]["setNextAppearTarget"]=function(I){
          var Bx=BC;
          if("IWuho"==="zKYog"){
            var R=this['t'][M];
            R&&(void 0x0!==V||void 0x0!==w?this['t'][Q]=R["filter"](function(G){
              return R(G,R,Z);
            }
            ):R["length"]=0x0);
          }
          else{
            this["nextAppearTarget"]=I;
          }
        }
        ,f["prototype"]["setSnapFinish"]=function(I){
          var Bq=BC;
          this["snapFinish"]=I;
        }
        ,f["prototype"]['Ai']=function(I){
          var BW=BC;
          I['on'](cc["Node"]["EventType"]["TOUCH_START"],this['o_'],this),I['on'](cc["Node"]["EventType"]["TOUCH_END"],this['c_'],this),I['on'](cc["Node"]["EventType"]["TOUCH_MOVE"],this['r_'],this),I['on'](cc["Node"]["EventType"]["TOUCH_CANCEL"],this['h_'],this);
        }
        ,f["prototype"]['n_']=function(I){
          var Bh=BC;
          if("BmPay"!=="wypkm"){
            I["off"](cc["Node"]["EventType"]["TOUCH_START"],this['o_'],this),I["off"](cc["Node"]["EventType"]["TOUCH_END"],this['c_'],this),I["off"](cc["Node"]["EventType"]["TOUCH_MOVE"],this['r_'],this),I["off"](cc["Node"]["EventType"]["TOUCH_CANCEL"],this['h_'],this);
          }
          else{
            this['Us']&&this['Us'](),this['Us']=void 0x0;
          }
        }
        ,f["prototype"]['o_']=function(I){
          var BF=BC;
          if("DpqYL"!=="DpqYL"){
            return this['Jm'];
          }
          else{
            var R=I["touch"]["getLocation"]();
            this["clickPos"]=R,this["clickTarget"]=I["currentTarget"],this["timer"]=Date["now"]();
          }
        }
        ,f["prototype"]['r_']=function(){
        }
        ,f["prototype"]['c_']=function(I){
          var Bb=BC;
          if(this["clickPos"]){
            var R=I["touch"]["getLocation"](),Z=this["clickPos"],H=this["timer"];
            this['Li'](Z['x'],R['x'])||this['Li'](Z['y'],R['y'])||!H||Date["now"]()-H>0x78||this['a_']();
          }
        }
        ,f["prototype"]['h_']=function(I){
          var BJ=BC;
          if("Bfydx"!=="Bfydx"){
            for(var G=V["winPositions"],O=0x0,C=0x0;
            C<G["length"];
            C++)O+=X["getWinValueByPosition"](A(G[C]));
            return O;
          }
          else{
            if(this["clickPos"]){
              var R=I["touch"]["getLocation"](),Z=this["clickPos"],H=this["timer"];
              this['Li'](Z['x'],R['x'])||this['Li'](Z['y'],R['y'])||!H||Date["now"]()-H>0x78||this['a_']();
            }
          }
        }
        ,f["prototype"]['Li']=function(I,R){
          var Bc=BC;
          return Math["abs"](R-I)>0x64;
        }
        ,f["prototype"]['Hi']=function(I,R,Z,H,G){
          var Be=BC;
          if(void 0x0===H&&(H=0x1),O=cc['v2'](I,0x0),C=cc['v2'](R,0x0),O["sub"](C)["mag"]()<=0x1)return this["setSnapDone"](!0x0),G&&G(),R;
          var O,C,Y=I+(Z*=H)*(R-I);
          return I>=R?Y<=R&&(G&&G(),Y=R):Y>=R&&(G&&G(),Y=R),Y;
        }
        ,f["prototype"]['a_']=function(){
          var BE=BC;
          this["clickTarget"]=void 0x0,this["timer"]=void 0x0;
        }
        ,__decorate([w(cc["Integer"])],f["prototype"],"speed",void 0x0),__decorate([M],f);
      }
    }
    (cc["ScrollView"]);
    V["default"]=Q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["ScrollViewEx"]=module.exports;
}).call(this);
