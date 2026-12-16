// Restored from the original Cocos module factory: Button
(function(){
var l=require;
var V=module;
var X=exports;

  'use strict';
  var S2=lf;
  if(!cc["_RF"]["push"](V,"0a573tIV9xKS4qfPLe+tVuo","Button")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A);
    var M={
    }
    ;
    M['vs']="_transitionFinished";
    M['_s']="_fromColor";
    M['ps']="_toColor";
    M['bs']="_fromScale";
    M['Ss']="_toScale";
    M['gs']="_pressed";
    var w=cc["Enum"](M),Q=cc["_decorator"],S=Q["ccclass"],f=Q["property"],I=function(R){
      var S3=S2;
      if("zxaLY"!=="Epyzp"){
        function Z(){
          var S4=S3;
          if("kkpPT"==="kkpPT"){
            var H=null!==R&&R["apply"](this,arguments)||this;
            return H["targetCascadeOpacity"]=!0x1,H['ys']=void 0x0,H;
          }
          else{
            var G=l["step"];
            V["show"](G);
          }
        }
        return __extends(Z,R),Z["prototype"]["update"]=function(H){
          var S5=S3;
          var G=this["target"];
          if(!this[w['vs']]&&(this["transition"]===cc["Button"]["Transition"]["COLOR"]||this["transition"]===cc["Button"]["Transition"]["SCALE"])){
            this["time"]+=H;
            var O,C,Y,p=0x1;
            if(this["duration"]>0x0&&(p=this["time"]/this["duration"]),p>=0x1&&(p=0x1,this[w['vs']]=!0x0),this["transition"]===cc["Button"]["Transition"]["COLOR"]){
              this[w['_s']]['a']=G["opacity"];
              var N=this[w['_s']]["lerp"](this[w['ps']],p);
              G["opacity"]=N['a'],N['a']=0xff,G["color"]=N;
            }
            else this["transition"]===cc["Button"]["Transition"]["SCALE"]&&(G["scale"]=(O=this[w['bs']],C=this[w['Ss']],Y=p,cc["misc"]["lerp"](O,C,Y)));
          }
        }
        ,Z["prototype"]['Gi']=function(H){
          var S6=S3;
          this['ys']=this["node"]["parent"]["convertToWorldSpaceAR"](H["touch"]["getLocation"]()),R["prototype"]['Gi']["call"](this,H);
        }
        ,Z["prototype"]['Cs']=function(H){
          var S7=S3;
          if("isNVd"==="CBGJN"){
            var O=this["controllers"];
            if(O&&O["length"]>0x1)return O[O["length"]-0x2];
          }
          else{
            var G;
            this[w['gs']]?(G=this["node"]["parent"]["convertToWorldSpaceAR"](H["touch"]["getLocation"]()),this['ys']["sub"](G)["mag"]()>0x32&&(this[w['gs']]=!0x1,this['ys']=void 0x0)):this['ys']=void 0x0;
            R["prototype"]['Cs']["call"](this,H);
          }
        }
        ,__decorate([f(cc["Boolean"])],Z["prototype"],"targetCascadeOpacity",void 0x0),__decorate([S],Z);
      }
      else{
        for(var H,G,O=this["layoutSetting"],C=O["spacingY"],Y=O["spacingTop"]+O["spacingBottom"],p=0x0,N=0x0,y=0x0,d=this['vo'];
        p<d;
        ){
          if(this["isDynamicSize"]){
            var x=this['pi']["getCellSize"](p);
            H=x["width"],G=x["height"]+C;
          }
          else H=this["constCellSize"]["width"],G=this["constCellSize"]["height"]+C;
          this["outerCellsMatrix"][y]||(this["outerCellsMatrix"][y]={
          }
          ,this["outerCellsMatrix"][y][N]={
          }
          ,this["outerCellsMatrix"][y]["itemCount"]=0x0,this["outerCellsMatrix"][y]["width"]=0x0,this["outerCellsMatrix"][y]["freeHeight"]=this["viewSize"]["height"]-Y,this["freeHeight"]=this["viewSize"]["height"]-Y),this["freeHeight"]-G>=0x0?(this["outerCellsMatrix"][y]["width"]=X["max"](H,this["outerCellsMatrix"][y]["width"]),this["outerCellsMatrix"][y][N]=null,this["freeHeight"]-=G,N+=0x1,this["outerCellsMatrix"][y]["itemCount"]=N,p++):this["freeHeight"]+this["layoutSetting"]["spacingY"]-G>=0x0?(this["outerCellsMatrix"][y]["width"]=A["max"](H,this["outerCellsMatrix"][y]["width"]),this["outerCellsMatrix"][y][N]=null,this["freeHeight"]-=G,N+=0x1,this["outerCellsMatrix"][y]["itemCount"]=N,p++):(y+=0x1,N=0x0);
        }
        this["freeHeight"]=void 0x0,this['$o']();
      }
    }
    (cc["Button"]);
    X["default"]=I,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["Button"]=module.exports;
}).call(this);
