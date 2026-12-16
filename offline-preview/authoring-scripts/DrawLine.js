// Restored from the original Cocos module factory: DrawLine
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var fj=lf;
  if(!cc["_RF"]["push"](l,"0b006l9a0tOS5No6bQvo8YJ","DrawLine")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=cc["_decorator"],M=A["ccclass"],w=A["property"],Q=function(S){
      var fk=fj;
      if("urEsj"!=="urEsj"){
        this["bonusBgAvatarSpine"]["clearTracks"](),this["bonusBgAvatarSpine"]["setToSetupPose"](),this["bonusFgAvatarSpine"]["clearTracks"](),this["bonusFgAvatarSpine"]["setToSetupPose"]();
      }
      else{
        function f(){
          var fg=fk;
          if("fkJiG"==="PhnuZ"){
            var R=this['$i']();
            this['Qa'](function(){
              R['vu']=!0x1,A['Dc'](cc['v2'](0x0,0x0));
            }
            ,R);
          }
          else{
            var I=null!==S&&S["apply"](this,arguments)||this;
            return I["horizontal"]=!0x0,I["vertical"]=!0x1,I;
          }
        }
        return __extends(f,S),f["prototype"]["onLoad"]=function(){
          var fT=fk;
          this["graphics"]=this["node"]["addComponent"](cc["Graphics"]),this['Ys'](),this["node"]['on']("size-changed",this['Ys'],this);
        }
        ,f["prototype"]['Ys']=function(){
          var fu=fk;
          var I,R;
          this["graphics"]["clear"](),this["horizontal"]?(I=-this["node"]["width"]*this["node"]["anchorX"],R=this["node"]["width"]-this["node"]["width"]*this["node"]["anchorX"],this["graphics"]["moveTo"](I,this["node"]["height"]/0x2),this["graphics"]["lineTo"](R,this["node"]["height"]/0x2)):(I=this["node"]["height"]*this["node"]["anchorX"],R=this["node"]["height"]*this["node"]["anchorX"]-this["node"]["height"],this["graphics"]["moveTo"](this["node"]["width"]/0x2,I),this["graphics"]["lineTo"](this["node"]["width"]/0x2,R)),this["graphics"]["stroke"]();
        }
        ,f["prototype"]["onDestroy"]=function(){
          var fr=fk;
          this["node"]["off"]("size-changed",this['Ys'],this),this["graphics"]["clear"]();
        }
        ,__decorate([w(cc["Boolean"])],f["prototype"],"horizontal",void 0x0),__decorate([w(cc["Boolean"])],f["prototype"],"vertical",void 0x0),__decorate([M],f);
      }
    }
    (cc["Component"]);
    V["default"]=Q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["DrawLine"]=module.exports;
}).call(this);
