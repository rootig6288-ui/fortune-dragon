// Restored from the original Cocos module factory: GApiClient
(function(){
var K=require;
var V=module;
var X=exports;

  'use strict';
  var nu=lf;
  if(!cc["_RF"]["push"](V,"ef30ecYnGhOPZyUUPxlV9UN","GApiClient")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A),X["gameApiClient"]=void 0x0;
    var M=require("./APIClient"),w=(require("./TweaksData"),require("./Utils")),Q=require("./GDataSource"),S=require("./AutomationDecorator"),f=require("./GApiClient.spec"),I=require("./APIEncryptor"),R=w["getPlatform"](),Z=function(G){
      var nr=nu;
      if("xlRMu"!=="xlRMu"){
        return 0x0===this['qh']["length"]&&this["requestBuffer"](),this['qh'];
      }
      else{
        function O(){
          var na=nr;
          if("OpUjA"==="BxXMr"){
            var Y=this['Xf'](function(q,W){
              var nP=na;
              var F=Y['kc']["scrollerAtIndex"](q);
              F&&F["updateEndSpeed"](H["NORMAL_SLOT_SETUP_PROPERTIES"]["stopScrollerConfig"]["endSpeed"]),G['xc']?O['Zf']():void 0x0!==C['$f']?(Y(q),W&&W()):p['td'](q,N,W);
            }
            ,this['qf'],this['Le']);
            this['sd']=Y;
          }
          else{
            var C=null!==G&&G["apply"](this,arguments)||this;
            return C['ie']=void 0x0,C['se']=void 0x0,C;
          }
        }
        return __extends(O,G),O["prototype"]["updateTransactionInfo"]=function(){
          var ni=nr;
          var C=this['ie'];
          C&&this["dataSource"]["updateTransactionInfo"](C);
        }
        ,O["prototype"]["spin"]=function(C){
          var nL=nr;
          var Y=Q["gameDataSource"]["transactionModel"],p=Y["transactionId"],N=Y["betLevelValue"],y=Y["betSizeValue"];
          this['se']=C;
          var d=Q["gameDataSource"]["playerModel"]["walletKey"],x={
            'cs':y,'ml':N,'pf':R,'id':p,'wk':d}
          ,q=I["protoMessage"]("FortuneDragonBetRequest",!0x0)[0x0]()["addInt32"]('pf',0x3)["addString"]('id',0x5)["addString"]('wk',0xc)["addDouble"]('cs',0x15)["addInt32"]('ml',0x16);
          Q["gameDataSource"]["isSureWinIn"]&&(x['sw']=0x1,q["addInt32"]('sw',0x20)),this['ee']("v4/Spin",x,[q],this['ne']["bind"](this));
        }
        ,O["prototype"]['ee']=function(C,Y,p,N){
          var I0=nr;
          if("OrLsL"==="OrLsL"){
            this["requestEngine"](C,Y,p,N);
          }
          else{
            var y=this[f['Gh']][q['Sh']],d=this[I['aa']][R['xh']],x=y[Z],q=d["meshbuffer"],U=q[H['Ph']],z=x['i0'],B=x['i1'];
            if(void 0x0===this['ua'][G]){
              this['ua'][y]=[];
              for(var j=z;
              j<B;
              j++)this['ua'][d][j]=U[j],U[j]=0x0;
            }
            else{
              for(j=z;
              j<B;
              j++)U[j]=this['ua'][x][j];
              this['ua'][q]=void 0x0;
            }
            q[N['Dh']]=!0x0;
          }
        }
        ,O["prototype"]['ne']=function(C,Y){
          var I1=nr;
          if("HxqKj"!=="kFFgy"){
            var p=this['se'];
            this['se']=void 0x0,this['ie']=Y;
            try{
              this["updateTransactionInfo"](),p&&p(C,Y);
            }
            catch(N){
              (C=new shell["Error"](shell["ServerError"]["Domain"],0x1965,void 0x0,0x1))["cause"]=N,p&&p(C,Y);
            }
          }
          else{
            var y={
              'holder':this["lineHolder"],'data':H,'cycleDuration':0.5,'thickness':0x14,'smoothness':0x1,'color':new cc["Color"](0xf5,0x30,0x7f,0xff),'srcBlendFactor':cc["macro"]["BlendFactor"]["SRC_ALPHA"],'dstBlendFactor':cc["macro"]["BlendFactor"]["ONE"],'shader':this["effectAsset"]}
            ;
            this['qd']=new V["LineController"](y);
          }
        }
        ,__decorate([S["automationDec"]({
          'func':f["onRequestSent"]}
        )],O["prototype"],"spin",null),__decorate([S["automationDec"]({
          'func':f["onRequestSent"]}
        )],O["prototype"],"_onRequest",null),__decorate([S["automationDec"]({
          'func':f["onRequestReceived"]}
        )],O["prototype"],"_onRespond",null),O;
      }
    }
    (M["default"]);
    X["default"]=Z;
    var H=new Z(Q["gameDataSource"]);
    X["gameApiClient"]=H,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GApiClient"]=module.exports;
}).call(this);
