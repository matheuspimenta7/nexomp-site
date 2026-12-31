// Malha viva: um único shader desenha ponto por ponto uma meia-malha de verdade.
// Cada ponto escolhe a própria cor lendo a logo no centro dele, como num tear jacquard.
import { gabarito } from './logo';

const VERT = `#version 300 es
in vec2 a; void main(){ gl_Position=vec4(a,0.,1.); }`;

const FRAG = `#version 300 es
precision highp float;
out vec4 cor;
uniform vec2 uRes; uniform float uT,uDpr,uPonto,uZoom,uTece,uTroca,uForca;
uniform vec2 uMouse,uFoco;
uniform vec3 uA,uB,uFio,uFundo;
uniform float uRib,uBrilho,uFelpa,uFusao,uCostura;
uniform sampler2D uLogo; uniform vec4 uCaixa; uniform float uTemLogo;

float h21(vec2 p){ p=fract(p*vec2(234.34,435.345)); p+=dot(p,p+34.23); return fract(p.x*p.y); }
float ruido(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }

void main(){
  vec2 px=gl_FragCoord.xy/uDpr;
  vec2 foco=uFoco*uRes;
  vec2 q=(px-foco)/uZoom+foco-uRes*.5;

  // Caimento: dobras lentas do tecido.
  float o1=q.x*.0075+q.y*.003+uT*.32, o2=q.x*.013-q.y*.008+uT*.21;
  float dobra=sin(o1)*.6+sin(o2)*.4;
  vec2 desl=vec2(cos(q.y*.009+uT*.27)*3.,dobra*4.);

  // O cursor puxa a malha.
  vec2 d=q-(uMouse-uRes*.5);
  float raio=min(uRes.x,uRes.y)*.2+40.;
  float puxa=exp(-dot(d,d)/(2.*raio*raio))*uForca;
  desl-=d*puxa*.3;

  vec2 p=(q+desl)/uPonto;
  float col=floor(p.x), fx=fract(p.x)*2.-1., ax=abs(fx);
  float yy=p.y/.78-ax*.72;
  float lin=floor(yy), b=fract(yy)*2.-1., a=(ax-.5)*2.;
  vec2 centro=vec2(col+.5,(lin+.86)*.78)*uPonto;

  // Volume de cada perna do ponto.
  float e=pow(abs(a),2.4)*.92+pow(abs(b),2.6)*.86;
  float alt=sqrt(max(0.,1.-e));
  vec3 n=normalize(vec3(-a*sign(fx)*.95,-b*.8+a*.25,.35+alt));
  vec3 luz=normalize(vec3(-.5,.62,.75)+vec3(-d/raio*puxa*.6,0.));
  float dif=max(dot(n,luz),0.);

  // Detalhe do fio só aparece quando o ponto é grande o bastante na tela.
  float tam=uPonto*uZoom*uDpr;
  float perto=smoothstep(16.,42.,tam);
  float torcao=.5+.5*sin((b*2.6+a*1.5)*6.2831*.9);
  float fibra=ruido(vec2((b*9.+a*3.)*sign(fx)+col*7.,a*2.+lin*5.)*2.);

  // Cor: troca de novelo, carreira por carreira, e logo em jacquard.
  float H=uRes.y, W=uRes.x;
  float alturaL=uPonto*.78;
  float ordem=(centro.y+H*.5)/alturaL;
  float sentido=mod(lin,2.)<.5?(centro.x/W+.5):(.5-centro.x/W);
  float total=H/alturaL+1.;
  float seq=floor(ordem)+clamp(sentido,0.,1.);
  vec3 tinta=mix(uA,uB,step(seq,uTroca*(total+1.)-.001));
  if(uTemLogo>.5){
    vec2 uv=(centro-uCaixa.xy)/uCaixa.zw+.5;
    if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){
      float m=textureLod(uLogo,vec2(uv.x,1.-uv.y),0.6).r;
      tinta=mix(tinta,uFio,smoothstep(.34,.58,m));
    }
  }
  tinta*=.94+.12*h21(vec2(col,lin));

  // Canelado: colunas que avançam e recuam.
  float cn=mod(col,4.);
  float vale=cn<2.?0.:1.;
  float borda=(cn<.5||(cn>1.5&&cn<2.5))?1.:0.;
  float rib=mix(1.,mix(1.12,.5+.12*borda,vale),uRib);

  float luzTotal=mix(.46,1.3,dif)*(.4+.6*smoothstep(0.,.5,alt));
  luzTotal*=mix(1.,.8+.32*torcao,perto*(1.-uFelpa*.5));
  luzTotal*=mix(1.,.84+.32*fibra,perto*.7);
  vec3 c=tinta*luzTotal*rib;

  // Algodão: pelinhos que quebram a sombra.
  float pelo=ruido(p*vec2(17.,23.)+dobra)*ruido(p*7.);
  c=mix(c,tinta*(.62+.75*pelo)+c*.42,uFelpa*.55*mix(.4,1.,perto));

  // Fio trilobal: brilho acetinado em desenho de jacquard.
  float des=smoothstep(-.1,.35,sin(col*.62+sin(lin*.31)*1.6)*sin(lin*.44+.6));
  vec3 vista=vec3(0.,0.,1.);
  float esp=pow(max(dot(reflect(-luz,n),vista),0.),9.);
  c+=(tinta*.9+.28)*esp*uBrilho*(.25+1.1*des);
  c*=mix(1.,.72+.38*des,uBrilho);
  c+=vec3(1.)*pow(max(dot(reflect(-luz,n),vista),0.),14.)*.05;

  // Tecnofusão: a borda é soldada, não costurada.
  float fx0=q.x+desl.x-dobra*2., larg=uPonto*2.7;
  float faixa=smoothstep(larg+1.,larg-1.,abs(fx0))*uFusao;
  float relevo=1.-pow(abs(fx0)/larg,2.);
  vec3 fita=tinta*(.74+.34*clamp(relevo,0.,1.))+.05*smoothstep(.75,1.,sin(q.y*.02+uT*.6)*.5+.5);
  c=mix(c,fita,faixa);
  c*=1.-.55*uFusao*smoothstep(1.6,0.,abs(abs(fx0)-larg));

  // Costura comum: o relevo que o seamless elimina.
  float sx=(q.x+desl.x)/uPonto, sy=(q.y+desl.y)/uPonto;
  float crista=exp(-sx*sx*.55);
  float zig=abs(fract(sy*.55)-.5)*2.;
  float linha=smoothstep(.2,.08,abs(sx-(zig*2.6-1.3)))+smoothstep(.17,.06,abs(abs(sx)-1.35));
  c=mix(c,c*(1.+.5*crista*sign(-sx+.2))*(1.-.35*exp(-pow(abs(sx)-2.,2.)*3.)),uCostura);
  c=mix(c,vec3(.93,.93,.95)*(.68+.32*zig),clamp(linha,0.,1.)*uCostura*step(abs(sx),1.75));

  // Dobras e cantos.
  c*=.93+.17*cos(o1)*.6+.17*cos(o2)*.4;
  vec2 v=px/uRes-.5; c*=1.-dot(v,v)*.5;

  // Tecer: a peça nasce de baixo para cima, uma carreira de cada vez.
  float lim=uTece*(total+2.);
  float feito=step(seq,lim);
  float agulha=smoothstep(2.4,0.,lim-seq)*feito*step(uTece,.999);
  c=mix(uFundo,c+agulha*.5*uFio,feito);
  cor=vec4(pow(c,vec3(.94)),1.);
}`;

export type Trama = 'seamless' | 'canelado' | 'fusao' | 'brilho' | 'algodao';
export const TRAMAS: Record<Trama, Partial<Estado>> = {
  seamless: { rib: 0, brilho: 0, felpa: 0, fusao: 0, costura: 0 },
  canelado: { rib: 1, brilho: 0, felpa: 0, fusao: 0, costura: 0 },
  fusao: { rib: 0, brilho: 0, felpa: .1, fusao: 1, costura: 0 },
  brilho: { rib: 0, brilho: 1, felpa: 0, fusao: 0, costura: 0 },
  algodao: { rib: 0, brilho: 0, felpa: 1, fusao: 0, costura: 0 },
};

export interface Estado {
  ponto: number; zoom: number; tece: number; troca: number; forca: number; focoX: number; focoY: number;
  rib: number; brilho: number; felpa: number; fusao: number; costura: number;
  /** centro e largura da logo, em fração da tela (y para cima) */
  logoX: number; logoY: number; logoL: number;
}

export const rgb = (hex: string): [number, number, number] => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
};

export class Malha {
  e: Estado = { ponto: 9, zoom: 1, tece: 1, troca: 0, forca: 0, focoX: .5, focoY: .5, rib: 0, brilho: 0, felpa: 0, fusao: 0, costura: 0, logoX: 0, logoY: 0, logoL: 0 };
  a = '#27358f'; b = '#27358f'; fio = '#ffffff'; fundo = '#0e0f14';
  ok = false;
  private gl: WebGL2RenderingContext | null = null;
  private u: Record<string, WebGLUniformLocation | null> = {};
  private mouse = [-999, -999]; private alvo = [-999, -999]; private visivel = false; private raf = 0; private t0 = performance.now();
  private quieto: boolean;

  constructor(private c: HTMLCanvasElement, opt: Partial<Estado> & { cor?: string; quieto?: boolean } = {}) {
    const { cor, quieto, ...e } = opt;
    Object.assign(this.e, e);
    this.quieto = !!quieto;
    if (cor) this.a = this.b = cor;
    try { this.monta(); } catch (err) { console.warn('Malha sem WebGL2:', err); }
    if (!this.ok) { c.style.background = this.a; return; }
    new ResizeObserver(() => { this.mede(); this.pinta(); }).observe(c);
    new IntersectionObserver(([x]) => { this.visivel = x.isIntersecting; if (this.visivel) this.roda(); }, { rootMargin: '80px' }).observe(c);
    const alvo = c.parentElement!;
    alvo.addEventListener('pointermove', (ev) => {
      const r = c.getBoundingClientRect();
      const p = [ev.clientX - r.left, r.height - (ev.clientY - r.top)];
      if (this.alvo[0] < -900) this.mouse = [...p];
      this.alvo = p; this.forcaAlvo = 1;
    }, { passive: true });
    alvo.addEventListener('pointerleave', () => { this.forcaAlvo = 0; });
    this.mede();
  }
  private forcaAlvo = 0;

  private monta() {
    const gl = this.c.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) throw new Error('indisponível');
    const faz = (tipo: number, src: string) => {
      const s = gl.createShader(tipo)!; gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
      return s;
    };
    const p = gl.createProgram()!;
    gl.attachShader(p, faz(gl.VERTEX_SHADER, VERT)); gl.attachShader(p, faz(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link');
    gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    for (const n of ['uRes', 'uT', 'uDpr', 'uPonto', 'uZoom', 'uTece', 'uTroca', 'uForca', 'uMouse', 'uFoco', 'uA', 'uB', 'uFio', 'uFundo', 'uRib', 'uBrilho', 'uFelpa', 'uFusao', 'uCostura', 'uLogo', 'uCaixa', 'uTemLogo'])
      this.u[n] = gl.getUniformLocation(p, n);
    if (this.e.logoL) {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, gabarito());
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    }
    this.gl = gl; this.ok = true;
  }

  private w = 1; private h = 1; private dpr = 1;
  private mede() {
    this.w = this.c.clientWidth || 1; this.h = this.c.clientHeight || 1;
    this.dpr = Math.min(devicePixelRatio || 1, this.w * this.h > 900_000 ? 1.5 : 2);
    this.c.width = Math.round(this.w * this.dpr); this.c.height = Math.round(this.h * this.dpr);
    this.gl?.viewport(0, 0, this.c.width, this.c.height);
  }

  /** Tricota a tela inteira em outra cor, de baixo para cima. */
  novelo(cor: string) { this.a = this.b; this.b = cor; this.e.troca = 0; }

  private roda = () => {
    cancelAnimationFrame(this.raf);
    const passo = () => { if (!this.visivel) return; this.pinta(); this.raf = requestAnimationFrame(passo); };
    passo();
  };

  pinta() {
    const gl = this.gl; if (!gl) return;
    const { u, e } = this;
    for (const i of [0, 1]) this.mouse[i] += (this.alvo[i] - this.mouse[i]) * .1;
    e.forca += (this.forcaAlvo - e.forca) * .06;
    const t = this.quieto ? 3 : (performance.now() - this.t0) / 1000;
    gl.uniform2f(u.uRes, this.w, this.h); gl.uniform1f(u.uT, t); gl.uniform1f(u.uDpr, this.dpr);
    gl.uniform1f(u.uPonto, e.ponto); gl.uniform1f(u.uZoom, e.zoom); gl.uniform1f(u.uTece, e.tece); gl.uniform1f(u.uTroca, e.troca);
    gl.uniform1f(u.uForca, this.quieto ? 0 : e.forca); gl.uniform2f(u.uMouse, this.mouse[0], this.mouse[1]); gl.uniform2f(u.uFoco, e.focoX, e.focoY);
    gl.uniform3fv(u.uA, rgb(this.a)); gl.uniform3fv(u.uB, rgb(this.b)); gl.uniform3fv(u.uFio, rgb(this.fio)); gl.uniform3fv(u.uFundo, rgb(this.fundo));
    gl.uniform1f(u.uRib, e.rib); gl.uniform1f(u.uBrilho, e.brilho); gl.uniform1f(u.uFelpa, e.felpa); gl.uniform1f(u.uFusao, e.fusao); gl.uniform1f(u.uCostura, e.costura);
    gl.uniform1f(u.uTemLogo, e.logoL ? 1 : 0);
    const lw = e.logoL * this.w;
    gl.uniform4f(u.uCaixa, e.logoX * this.w, e.logoY * this.h, lw || 1, lw * 512 / 2000 || 1);
    gl.uniform1i(u.uLogo, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}
