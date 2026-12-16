// Restored from the original Cocos module factory: AdapterEventEmitter
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var lC=lf;
  if(!cc["_RF"]["push"](l,"4a843d9tZpBC5Aag4RGjJxr","AdapterEventEmitter")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./Utils"),M=(require("./AudioAdapterConstant"),(function(){
      var lp=lC;
      function Q(){
        var lY=m;
        this['t']=Object["create"](null),this['i']=A["deferCallback"](this);
      }
      return Q["prototype"]["once"]=function(S,f,I){
        var lN=lp;
        if("dbwoU"==="dbwoU"){
          this['on'](S,f,I,!0x0);
        }
        else{
          var R=this['pi']["getItem"](this,A);
          R["listViewIndex"]=w,this["content"]["addChild"](R),M["unshift"](R),I+=R["height"],w--;
        }
      }
      ,Q["prototype"]["emit"]=function(S,f,I,R){
        var lt=lp;
        void 0x0===R&&(R=!0x1);
        var Z=this['t'],H=Z[S];
        H||(H=Z[S]=[]);
        for(var G=0x0,O=function(N){
          var ly=m;
          if("bvIZS"!=="mzDMe"){
            var y=H[N];
            y['id']&&y['id']!==f||(G=N,C['i'](function(){
              var ld=ly;
              var d=y['fn'];
              d!==A["emptyFunc"]&&(y["once"]&&this["off"](S,d,y['id']),d(f,I)),N===G&&void 0x0!==f&&R&&this["off"](f);
            }
            ));
          }
          else{
            var W=f['x']+R*I,F=R['y']+Z*H,b=G,J=-O;
            this['na'](W+b*C,F+J*Y,0x1),this['na'](W-b*p,F-J*N,-0x1);
          }
        }
        ,C=this,Y=0x0,p=H["length"];
        Y<p;
        Y++)O(Y);
      }
      ,Q["prototype"]['on']=function(S,f,I,R){
        var lx=lp;
        var Z=this['t'],H=Z[S];
        H||(H=Z[S]=[]);
        for(var G=0x0,O=H["length"];
        G<O;
        G++){
          var C=H[G];
          if(C['fn']===f){
            if("GCNce"!=="GCNce"){
              V['cp']=!0x1,X['lp']=!0x1,A["subControllerBG"]["opacity"]=0x0;
            }
            else{
              if(C['id']===I)return;
              if(!I||!C['id'])return;
            }
          }
        }
        var Y={
        }
        ;
        Y['id']=I;
        Y['fn']=f;
        Y["once"]=!!R;
        H["push"](Y);
      }
      ,Q["prototype"]["off"]=function(S,f,I){
        var lq=lp;
        if(void 0x0!==S)switch(typeof S){
          case "number":return this['o'](void 0x0,S);
          case "function":return this['o'](S,f);
          default:return "number"==typeof f&&(I=f,f=void 0x0),this['h'](S,f,I);
        }
        else for(var R in this['t'])this['t'][R]["length"]=0x0;
      }
      ,Q["prototype"]['h']=function(S,f,I){
        var lW=lp;
        var R=this['t'][S];
        R&&(void 0x0!==f||void 0x0!==I?this['t'][S]=R["filter"](function(Z){
          var lh=lW;
          if("azutQ"==="hIeQy"){
            this['wv']=K;
          }
          else{
            return w(Z,f,I);
          }
        }
        ):R["length"]=0x0);
      }
      ,Q["prototype"]['o']=function(S,f){
        var lF=lp;
        for(var I in this['t'])this['t'][I]=this['t'][I]["filter"](function(R){
          return w(R,S,f);
        }
        );
      }
      ,Q;
    }
    ()));
    V["default"]=M,cc["_RF"]["pop"]();
  }
  function w(Q,S,f){
    var lb=lC;
    if("nXXhr"==="hzEyv"){
      this["lastContentY"]=-0x1*this["content"]['x'];
      for(var I,R,Z,H=this["layoutSetting"]["spacingTop"]+this["layoutSetting"]["spacingBottom"],G=p,O=I,C=this['vo'];
      I<C;
      ){
        if(R=(I=this['pi']["getItem"](this,y,this['Si']))["width"],Z=I["height"]+this["layoutSetting"]["spacingY"],!(0x0<d))return this['$o'](),void this['Oi'](I);
        if(this["outerCellsMatrix"][O]||(this["outerCellsMatrix"][O]={
        }
        ,this["outerCellsMatrix"][O][G]={
        }
        ,this["outerCellsMatrix"][O]["itemCount"]=0x0,this["outerCellsMatrix"][O]["width"]=0x0,this["outerCellsMatrix"][O]["freeHeight"]=this["viewSize"]["height"]-H),this["outerCellsMatrix"][O]["freeHeight"]-Z>=0x0)this['io']&&this['io'](),this["outerCellsMatrix"][O]["width"]=x["max"](R,this["outerCellsMatrix"][O]["width"]),this['ic'](I,G,O,q),this["outerCellsMatrix"][O]["freeHeight"]-=Z,G+=0x1,this["outerCellsMatrix"][O]["itemCount"]=G,++W>=C&&this['$o']();
        else if(this["outerCellsMatrix"][O]["freeHeight"]+this["layoutSetting"]["spacingY"]-Z>=0x0)this['io']&&this['io'](),this["outerCellsMatrix"][O]["width"]=G["max"](R,this["outerCellsMatrix"][O]["width"]),this['ic'](I,G,O,F),this["outerCellsMatrix"][O]["freeHeight"]-=Z,G+=0x1,this["outerCellsMatrix"][O]["itemCount"]=G,b++,this['$o']();
        else{
          var Y=this["content"]["children"][this["content"]["children"]["length"]-0x1]["col"],p=this['wo'](Y)-this["viewSize"]["width"];
          Z=-0x1*this["content"]['x']-p,this['$o'](),this['Oi'](I),O+=0x1,G=0x0;
        }
      }
    }
    else{
      return!!(f&&f!==Q['id']||S&&S!==Q['fn'])||(Q['fn']=A["emptyFunc"],!0x1);
    }
  }

window.__FD_MODULES["AdapterEventEmitter"]=module.exports;
}).call(this);
