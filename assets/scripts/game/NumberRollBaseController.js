// Restored from the original Cocos module factory: NumberRollBaseController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var e9=lf;
  if(!cc["_RF"]["push"](l,"b940fHCDN9PkIykJo0EuNqR","NumberRollBaseController")){
    if("hRQqd"!=="myefQ"){
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=require("./NumberDisplayInterface"),M=cc["_decorator"],w=M["ccclass"],Q=M["property"],S=function(f){
        var ev=e9;
        if("mvsVK"!=="aAEYG"){
          function I(){
            var eK=ev;
            var R=null!==f&&f["apply"](this,arguments)||this;
            return R["rollDuration"]=0x2,R["displayController"]=void 0x0,R['Nd']=0x0,R['jd']=0x0,R['Sf']=0x0,R['ah']=0x0,R;
          }
          return __extends(I,f),I["prototype"]["onLoad"]=function(){
            var eD=ev;
            this["enabled"]=!0x1;
          }
          ,I["prototype"]["play"]=function(R,Z,H,G){
            var em=ev;
            if(void 0x0===G&&(G=!0x0),!(Z<0x0||R<0x0)){
              if(R===Z)return G&&this["displayController"]["clear"](),void this["displayController"]["displayNumber"](Z,!0x0,H);
              this['xd']=H,this['Nd']=R,this['jd']=Z,this['Sf']=this["rollDuration"],this['ah']=0x0,G&&this["displayController"]["clear"](),this["displayController"]["displayNumber"](R,!0x1),this["enabled"]=!0x0;
            }
          }
          ,I["prototype"]["skip"]=function(){
            var el=ev;
            if("WsgCF"!=="uPOez"){
              var R=this;
              this["enabled"]&&(this["stop"](!0x1),this["displayController"]["displayNumber"](this['jd'],!0x0,function(){
                var Z=R['xd'];
                R['xd']=void 0x0,Z&&Z();
              }
              ));
            }
            else{
              ++X===A&&w&&M();
            }
          }
          ,I["prototype"]["stop"]=function(R){
            var eV=ev;
            if("TZQBD"==="TZQBD"){
              this["enabled"]=!0x1,R&&(this["displayController"]["clear"](),this['xd']=void 0x0);
            }
            else{
              if(V+=this["outerCellsMatrix"][w]["width"],Q===S)return this["outerCellsMatrix"][f]["totalWidth"]=M,I;
              R+=this["layoutSetting"]["spacingX"];
            }
          }
          ,I["prototype"]["update"]=function(R){
            var eX=ev;
            if("tEcxW"!=="tEcxW"){
              for(var O=this['_a'],C=O[0x0],Y=O[O["length"]-0x1],p=l,N=0x0,y=[];
              p<this['Sa']&&N<=V&&p!==C["listViewIndex"]&&p!==Y["listViewIndex"];
              ){
                var d=this['pi']["getItem"](this,p);
                d["listViewIndex"]=p,this["content"]["addChild"](d),y["push"](d),N+=d["height"],p++;
              }
              return y;
            }
            else{
              var Z=this;
              this['ah']+=R;
              var H=this['ah']/this['Sf'];
              if(H>=0x1)this["stop"](!0x1),this["displayController"]["displayNumber"](this['jd'],!0x0,function(){
                var O=Z['xd'];
                Z['xd']=void 0x0,O&&O();
              }
              );
              else{
                H=0x1-Math["cos"](H*Math['PI']*0.5);
                var G=cc["misc"]["lerp"](this['Nd'],this['jd'],H);
                this["displayController"]["displayNumber"](G,!0x1);
              }
            }
          }
          ,__decorate([Q(cc["Integer"])],I["prototype"],"rollDuration",void 0x0),__decorate([Q({
            'override':!0x0,'type':A["default"]}
          )],I["prototype"],"displayController",void 0x0),__decorate([w],I);
        }
        else{
          l["showLoadingPage"](V);
        }
      }
      (cc["Component"]);
      V["default"]=S,cc["_RF"]["pop"]();
    }
    else{
      var f=cc["Material"]["create"](K,0x0);
      f["setBlend"](!0x0,cc["gfx"]["BLEND_FUNC_ADD"],this['da'],this['va'],cc["gfx"]["BLEND_FUNC_ADD"],this['da'],this['va']),this["setMaterial"](0x0,f);
    }
  }

window.__FD_MODULES["NumberRollBaseController"]=module.exports;
}).call(this);
