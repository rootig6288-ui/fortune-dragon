// Restored from the original Cocos module factory: UIAppearanceHelper
(function(){
var Z=require;
var H=module;
var G=exports;

  'use strict';
  var v8l=lf;
  if(!cc["_RF"]["push"](H,"f4549VlHlxOL4w7V7h4rhZg","UIAppearanceHelper")){
    var O={
    }
    ;
    O["value"]=!0x0;
    Object["defineProperty"](G,"__esModule",O),G["uiAppearanceHelper"]=G["getOffsetY"]=void 0x0;
    var C={
    }
    ;
    C["native"]=0x4;
    C["non_native"]=0x3;
    var Y={
    }
    ;
    Y["native"]=0x4;
    Y["non_native"]=0x5;
    var p={
    }
    ;
    p["native"]=0x2;
    p["non_native"]=0x2;
    var N={
    }
    ;
    N["native"]=0x5;
    N["non_native"]=0x4;
    var y={
    }
    ;
    y["native"]=0x0;
    y["non_native"]=0x5;
    var x={
    }
    ;
    x["native"]=0x2;
    x["non_native"]=0x3;
    var q={
    }
    ;
    q["native"]=0x0;
    q["non_native"]=0x3;
    var W={
    }
    ;
    W["native"]=0x4;
    W["non_native"]=0x4;
    var F={
    }
    ;
    F["windows"]=y;
    F["macos"]=x;
    F["ios"]=q;
    F["android"]=W;
    var b=require("./BACKUP_DATA"),J=(function(){
      var v8V=v8l;
      if("zvxVS"!=="VTfbo"){
        function v0(){
        }
        return v0["prototype"]["interpret"]=function(v1){
          return v1[0x0];
        }
        ,v0;
      }
      else{
        O["currentTransitionState"]=void 0x0;
      }
    }
    ()),E=(function(){
      var v8X=v8l;
      if("vMTEy"==="tgzQq"){
        g&&C();
      }
      else{
        function v0(){
        }
        return v0["prototype"]["interpret"]=function(v1){
          var v8A=v8X;
          if("RgRVD"==="PXUob"){
            if(this['mm']=cc["Canvas"]["instance"]["node"]["width"]/0x2,this['Sm']){
              for(var v2=this['ym'],v3=0x0,v4=v2["length"];
              v3<v4;
              v3++)v2[v3]["node"]['x']=this['mm']+0xb7*v3;
              this["updateSlider"]();
            }
          }
          else{
            return new cc["Color"](v1[0x0],v1[0x1],v1[0x2],v1[0x3]);
          }
        }
        ,v0;
      }
    }
    ()),U=cc["_decorator"]["ccclass"],z=function(v0){
      var v8o=v8l;
      if("AsBlE"!=="AsBlE"){
        return this['jb'];
      }
      else{
        function v1(){
          var v8M=v8o;
          var v2=v0["call"](this)||this;
          v2['pM']=void 0x0;
          var v3=v2['pM']=shell["uiAppearance"];
          return v3&&(v3["registerInterpreter"]("font",new J()),v3["registerInterpreter"]("value",new J()),v3["registerInterpreter"]("path",new J()),v3["registerInterpreter"]("color",new E()),v3["registerInterpreter"]("classname",new J())),v2;
        }
        return __extends(v1,v0),v1["prototype"]['v']=function(v2){
          var v3=this['pM']&&this['pM']['v'](v2);
          return null===v3&&(v3=L(v2)),v3;
        }
        ,v1["prototype"]["unregisterInterpreter"]=function(v2){
          var v8s=v8o;
          return this['pM']&&this['pM']["unregisterInterpreter"](v2);
        }
        ,__decorate([U("UIAppearanceHelper")],v1);
      }
    }
    (cc["Object"]),B=Object["freeze"]({
      'windows':C,'macos':Y,'ios':p,'android':N}
    ),j=Object["freeze"](F),k=shell["I18n"]["currentLocale"],g=shell["getBrowserBaseType"]()["toLowerCase"](),T='zh'===k||'ko'===k||'ja'===k?j:B;
    G["getOffsetY"]=function(){
      var v8w=v8l;
      if("HrQnX"!=="HrQnX"){
        this['Z_']=[],this['X_']=E["create"](null),this['tp']=N["create"](null),this['ip']=G["create"](null),this['sp']=y["create"](null),this['ep']=x["create"](null),this['np']=q["create"](null),this['op']={
        }
        ;
      }
      else{
        switch(cc["sys"]['os']){
          case cc["sys"]["OS_WINDOWS"]:return'ie'===g||"edge"===g?T["windows"]["native"]:T["windows"]["non_native"];
          case cc["sys"]["OS_ANDROID"]:return "chrome"===g?T["android"]["native"]:T["android"]["non_native"];
          case cc["sys"]["OS_OSX"]:return "safari"===g?T["macos"]["native"]:T["macos"]["non_native"];
          case cc["sys"]["OS_IOS"]:return "mobile safari"===g?T["ios"]["native"]:T["ios"]["non_native"];
          default:return T["macos"]["non_native"];
        }
      }
    }
    ;
    var P=new z();
    G["uiAppearanceHelper"]=P,cc["_RF"]["pop"]();
  }
  function L(v0){
    var v8Q=v8l;
    for(var v1,v2=v0["split"]('.'),v3=0x0,v4=v2["length"];
    v3<v4;
    v3++){
      var v5=v2[v3];
      if(void 0x0===(v1=v1&&v1[v5]||b["default"][v5]))return null;
    }
    return v1;
  }

window.__FD_MODULES["UIAppearanceHelper"]=module.exports;
}).call(this);
