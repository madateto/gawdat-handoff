/* One photo, many boats: the picture is stored with neutral materials plus masks, and the colours are worked out live. */
{
const VS='attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 u;uniform sampler2D B,S,M1,M2,M3,M4,Q;uniform vec2 px;uniform float t,hz,amp;
uniform vec3 foam,line,mid,u1,u2,paint,stripe,canopy,dash,pat,k;uniform vec2 st;
vec3 inv(vec3 y){y=min(pow(y,vec3(2.2)),vec3(.972));vec3 a=2.43*y-2.51,b=.59*y-.03,c=.14*y;return max((-b-sqrt(max(b*b-4.*a*c,0.)))/(2.*a),0.);}
vec3 fwd(vec3 x){return pow(clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.),vec3(1./2.2));}
float cut(vec2 v){vec3 m=texture2D(M4,v).rgb,g=texture2D(M3,v).rgb;return mix(dot(m,pat),g.g,clamp(g.b*k.x,0.,1.));}
void main(){
 vec2 v=u;float d=clamp((u.y-hz)/(1.-hz),0.,1.);
 if(amp>0.){vec2 o=vec2(sin(u.y*mix(520.,70.,sqrt(d))+t*1.3+sin(u.x*23.+t*.6)*1.4),cos(u.x*61.+u.y*90.+t*1.05)*.55)*amp*(.12+d);
  float w=min(texture2D(Q,u).b,min(texture2D(Q,u+o*2.6).b,texture2D(Q,u-o*2.6).b));v=u+o*smoothstep(.82,1.,w)*step(hz,u.y);}
 vec3 L=inv(texture2D(B,v).rgb),s=inv(texture2D(S,v).rgb),D=max(L-s,0.)*1.02;
 vec3 a=clamp(texture2D(M1,v).rgb*1.16-.05,0.,1.),b=clamp(texture2D(M2,v).rgb*1.16-.05,0.,1.),c=clamp(texture2D(M3,v).rgb*1.16-.05,0.,1.),q=texture2D(Q,v).rgb;
 float n=cut(v);vec2 e=px*2.2;float h=clamp(max(max(cut(v+vec2(e.x,0.)),cut(v-vec2(e.x,0.))),max(cut(v+vec2(0.,e.y)),cut(v-vec2(0.,e.y))))-n,0.,1.)*k.y;
 vec3 f=mix(mix(foam,mid,h*.9),line,n*k.z);
 float sh=mix(1.,q.r*2.,st.x)*mix(1.,q.g*2.,st.y);
 vec3 o=L;
 o=mix(o,D*f+s,a.r);o=mix(o,D*u1*sh+s,a.g);o=mix(o,D*u2+s,a.b);o=mix(o,D*paint+s,b.r);o=mix(o,D*stripe+s,b.g);o=mix(o,D*canopy+s,b.b);o=mix(o,D*dash+s,c.r);
 gl_FragColor=vec4(fwd(o),1.);}`;
const NAMES=['B','S','M1','M2','M3','M4','Q'], KEYS=['foam','line','mid','u1','u2','paint','stripe','canopy','dash','pat','k','st'];
const pic=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=s});
const js=src=>new Promise((r,j)=>{const s=document.createElement('script');s.src=src;s.onload=r;s.onerror=j;document.head.append(s)});
const cache={};
window.Boat={
 /* loads a picture set once; every set has its own drawing surface */
 get(name){return cache[name]||=(async()=>{
  window.SET||={};if(!SET[name])await js(`p-${name}.js`);const d=SET[name],im=await Promise.all(NAMES.map(n=>pic(d[n])));
  const cv=document.createElement('canvas');cv.width=im[0].width;cv.height=im[0].height;
  const gl=cv.getContext('webgl',{preserveDrawingBuffer:true,antialias:false});if(!gl)throw Error('no webgl');
  const sh=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s};
  const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(p,'p'),2,gl.FLOAT,false,0,0);
  im.forEach((m,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);gl.uniform1i(gl.getUniformLocation(p,NAMES[i]),i)});
  const U={};for(const x of[...KEYS,'px','t','hz','amp'])U[x]=gl.getUniformLocation(p,x);gl.uniform2f(U.px,1/cv.width,1/cv.height);gl.uniform1f(U.hz,d.hz||0);
  return{cv,w:cv.width,h:cv.height,draw(v,time=0,amp=0){if(gl.isContextLost())return;for(const x of KEYS)gl[x==='st'?'uniform2fv':'uniform3fv'](U[x],v[x]);gl.uniform1f(U.t,time);gl.uniform1f(U.amp,amp);gl.viewport(0,0,cv.width,cv.height);gl.drawArrays(gl.TRIANGLES,0,3)}}})()},
 KEYS,mix(a,b,p){const o={};for(const k of KEYS)o[k]=a[k].map((x,i)=>x+(b[k][i]-x)*p);return o}};
}
