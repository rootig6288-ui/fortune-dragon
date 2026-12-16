// Restored from the original Cocos module factory: ShakeEffect
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var aV=lf;
  if(!cc["_RF"]["push"](l,"0c453eQjLhGT5KcgoL8cZIL","ShakeEffect")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["ShakeEffect"]=void 0x0;
    var A=require("./Utils"),M=A["getSharedScheduler"](),w=(function(){
      var aX=aV;
      function f(){
        this['km']=[],this['jm']=void 0x0,this['xm']=void 0x0,this['Wm']=void 0x0;
      }
      return f["prototype"]["setup"]=function(I,R){
        var aA=aX;
        I instanceof cc["Node"]&&(I=[I]),this['km']=I,this['Fm']=R;
      }
      ,f["prototype"]["play"]=function(I,R){
        var ao=aX;
        if("MscKP"==="MscKP"){
          this["stop"]();
          for(var Z=this['km'],H=this['Fm'],G=H["speed"],O=H["xRange"],C=H["yRange"],Y=[],p=0x0;
          p<Z["length"];
          p++){
            var N=Z[p];
            Y["push"](N["getPosition"]());
          }
          var y=function(){
            var aM=ao;
            if("rYBZF"!=="kWptf"){
              for(var x=0x0;
              x<Z["length"];
              x++){
                if("Iczko"==="Iczko"){
                  var q=Z[x],W=S(O,C),F=Y[x];
                  q["setPosition"](cc['v2'](F['x']+W['x'],F['y']+W['y']));
                }
                else{
                  if(!this['x_'])throw K("SettingInfoFooter :: returnHolder : Do not have parent to return");
                  var b=this["node"];
                  b["removeFromParent"](!0x1),this['x_']["addChild"](b),this['W_'](this['l_']),this['F_'](this['f_']);
                }
              }
            }
            else{
              var b=function(){
                b&&S();
              }
              ;
              M["gameDataSource"]["transactionModel"]["accumulatedWinAmount"]>0x0?b():((0x0,Z["hideFullLoadingPage"])(),w["delayCallback"](0.3)(b));
            }
          }
          ;
          M["schedule"](y,0x1/G,cc["macro"]["REPEAT_FOREVER"],0x0),this['jm']=function(){
            var as=ao;
            if("rQqHK"!=="KnWYX"){
              M["unschedule"](y);
              for(var x=0x0;
              x<Z["length"];
              x++){
                var q=Z[x],W=Y[x];
                q["setPosition"](W);
              }
            }
            else{
              if(this["pauseUpdate"]){
                if(this["vertical"]){
                  var F=this["beginPullPos"]['y']-this['zi']["getScrollY"]();
                  this['ho']&&0x1===this["pullDir"]?(F>0x0&&(F=0x0),this['ho'](H["abs"](F))):this['uo']&&0x2===this["pullDir"]&&(F<0x0&&(F=0x0),this['uo'](F));
                }
                else F=this["beginPullPos"]['x']-this['zi']["getScrollY"](),this['co']&&0x1===this["pullDir"]?(F>0x0&&(F=0x0),this['co'](A["abs"](F))):this['no']&&0x2===this["pullDir"]&&(F<0x0&&(F=0x0),this['no'](F));
                this["pullDir"]=null;
              }
              this["snapPause"]=!0x1,this["requestSnap"]=!0x0,this["autoSnap"]&&this['xo'](),this['zi']=void 0x0;
            }
          }
          ,I&&(this['Wm']=R,this['xm']=A["delayCallback"](I)(this["stop"]["bind"](this)));
        }
        else{
          p&&V();
        }
      }
      ,f["prototype"]["stop"]=function(){
        var I=this['xm'];
        this['xm']=void 0x0,I&&I();
        var R=this['jm'];
        this['jm']=void 0x0,R&&R();
        var Z=this['Wm'];
        this['Wm']=void 0x0,Z&&Z();
      }
      ,f["prototype"]["setConfig"]=function(I){
        var aw=aX;
        if("KVJIk"!=="nxfWW"){
          this['Fm']=I;
        }
        else{
          var R=this["titleLabel"]["node"],Z=R["parent"]["convertToWorldSpaceAR"](cc['v2'](R['x'],R['y'])),H=this["animatedLayer"]["convertToNodeSpaceAR"](Z),G=new cc["Node"](),O=G["addComponent"](cc["Label"]);
          G["parent"]=this["animatedLayer"],G["position"]=H,O["node"]["color"]=this['Fl'],this['Ql'](O);
          var C=cc["spawn"](cc["moveBy"](0.2,cc['v2'](-K/0x2,0x0))["easing"](cc["easeIn"](0x3)),cc["fadeOut"](0.2)["easing"](cc["easeIn"](0x3)));
          G["runAction"](cc["sequence"](C,cc["callFunc"](function(){
            var aQ=aw;
            G["active"]=!0x1,G["removeFromParent"]();
          }
          )));
        }
      }
      ,f;
    }
    ());
    V["ShakeEffect"]=w,cc["_RF"]["pop"]();
  }
  function Q(f){
    var aS=aV;
    return(Math["random"]()-0.5)*f;
  }
  function S(f,I){
    return void 0x0===I&&(I=f),cc['v2'](Q(f),Q(I));
  }

window.__FD_MODULES["ShakeEffect"]=module.exports;
}).call(this);
