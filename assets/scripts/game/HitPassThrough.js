// Restored from the original Cocos module factory: HitPassThrough
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var Yi=lf;
  if(!cc["_RF"]["push"](l,"c55eeQvpvBJQ70BFU5konXG","HitPassThrough")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A,M=cc["_decorator"],w=M["ccclass"],Q=M["property"];
    (function(f){
      var YL=Yi;
      if("iKPNf"!=="MjKBi"){
        f['as']="_hitTest";
      }
      else{
        var I=V["get"]("bvframework")["LaunchConfig"];
        for(var R in I)X["exports"][R]=I[R];
        A["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
      }
    }
    (A||(A={
    }
    )));
    var S=function(f){
      var p1=Yi;
      function I(){
        var p0=m;
        if("emPUP"!=="JqxlP"){
          var R=null!==f&&f["apply"](this,arguments)||this;
          return R["passPoint"]=cc['v2'](0x0,0x0),R["passSize"]=cc["size"](0x0,0x0),R;
        }
        else{
          V["symbolIndex"]!==X["SLOT_INDEX"]["WILD"]&&A["playSpineLanded"]();
        }
      }
      return __extends(I,f),I["prototype"]["onEnable"]=function(){
        var p2=p1;
        if("jpSBq"==="xAxSL"){
          for(var Z=K(this["scrollers"]),H=Z["next"]();
          !H["done"];
          H=Z["next"]()){
            var G=H["value"];
            G&&G["end"]();
          }
        }
        else{
          var R=this;
          this['Uc']=this["node"][A['as']],this["node"][A['as']]=function(Z,H){
            var p3=p2;
            if("oSyjR"!=="oSyjR"){
              for(var q=V["length"],W=new X(0x4*q),F=0x0;
              F<q;
              F++){
                var b=J[F],J=0x4*F;
                W[J]=b["getR"](),W[J+0x1]=b["getG"](),W[J+0x2]=b["getB"](),W[J+0x3]=b["getA"]();
              }
              return W;
            }
            else{
              if(!R['Uc']["call"](this,Z,H))return!0x1;
              for(var G=R["passPoint"]['x']+this['x']-R["passSize"]["width"]/0x2,O=R["passPoint"]['y']+this['y']-R["passSize"]["height"]/0x2,C=this["getParent"]();
              null!==C;
              C=C["parent"])G+=C['x'],O+=C['y'];
              var Y=R["passSize"]["width"],p=R["passSize"]["height"],N=Z['x']-G,y=G+Y-Z['x'],d=O+p-Z['y'],x=Z['y']-O;
              return!(N>=0x0&&y>=0x0&&d>=0x0&&x>=0x0);
            }
          }
          ;
        }
      }
      ,I["prototype"]["onDisable"]=function(){
        var p4=p1;
        this["node"][A['as']]=this['Uc'],this['Uc']=void 0x0;
      }
      ,__decorate([Q(cc["Vec2"])],I["prototype"],"passPoint",void 0x0),__decorate([Q(cc["Size"])],I["prototype"],"passSize",void 0x0),__decorate([w],I);
    }
    (cc["Component"]);
    V["default"]=S,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["HitPassThrough"]=module.exports;
}).call(this);
