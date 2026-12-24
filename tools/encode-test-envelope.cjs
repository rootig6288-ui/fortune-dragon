'use strict';
// Test-only encoder for documented ResponseEnvelope/google.protobuf.Value.
function uint(value){let n=BigInt(value),out=[];do{out.push(Number(n&127n)|(n>127n?128:0));n>>=7n;}while(n);return Buffer.from(out);}
function field(number,bytes){return Buffer.concat([uint(number*8+2),uint(bytes.length),bytes]);}
function text(number,value){return field(number,Buffer.from(value,'utf8'));}
function value(input){if(input===null)return Buffer.from([8,0]);if(typeof input==='string')return text(3,input);if(typeof input==='boolean')return Buffer.from([32,input?1:0]);if(typeof input==='number'){const n=Buffer.alloc(9);n[0]=17;n.writeDoubleLE(input,1);return n;}if(Array.isArray(input))return field(6,Buffer.concat(input.map(x=>field(1,value(x)))));return field(5,Buffer.concat(Object.entries(input).map(([k,v])=>field(1,Buffer.concat([text(1,k),field(2,value(v))])))));}
module.exports=data=>Buffer.concat([Buffer.from([8,1]),text(2,'OK'),field(4,value(data))]);
