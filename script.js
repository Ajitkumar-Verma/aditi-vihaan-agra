/* Agra: a lamp crosses the pool and the garden lights up behind it. */
const LOOK = `
float pool(vec2 u){ float k=(u.y-.752)/.12; return smoothstep(.752,.762,u.y)*smoothstep(.873,.868,u.y)*smoothstep(.012,0.,abs(u.x-.505)-mix(.1,.212,k)); }
float depth(vec2 u){ float a=max(smoothstep(.27,.24,u.x),smoothstep(.745,.775,u.x)); float arch=smoothstep(.0,.03,.30*pow(abs(u.x-.5)/.25,2.)+.03-u.y); return max(max(a,arch)*.95,smoothstep(.72,1.,u.y)*.75); }
vec3 paint(vec2 u){ float w=pool(u), edge=max(smoothstep(.24,.08,u.x),smoothstep(.77,.93,u.x));
 vec2 q=u+breeze(u,.0016)*edge; if(w>0.) q+=ripple(u,.735,.0034)*w; vec3 c=pic(q); float y=lum(c);
 float dark=smoothstep(.13,.07,y)*smoothstep(.5,.42,u.y)*smoothstep(.26,.3,u.x)*smoothstep(.745,.71,u.x);
 c+=w*pow(max(0.,noise(vec2(u.x*90.,u.y*330.-T*1.4))),9.)*vec3(1.,.72,.35)*.5; // sparkle
 c*=1.+smoothstep(.88,.95,u.y)*.3*(noise(u*vec2(16.,30.)+vec2(T*.22,0.))-.5); // moving leaf shade
 vec3 night=c*vec3(.5,.68,1.)*.82+vec3(.0,.012,.03); c=mix(c,night,L); c+=dark*(stars(u,70.)+stars(u+.31,40.))*(.25+L)*vec3(.9,.95,1.); c+=dark*L*comet(u,9.)*vec3(.9,.95,1.);
 vec2 g=(u-vec2(.508,.66))*vec2(A,1.); c+=exp(-dot(g,g)*260.)*vec3(1.,.55,.18)*(.10+.42*O)*flick(3.);
 for(int i=0;i<16;i++){ float f=float(i),s=smoothstep(0.,.1,O*1.5-.35-f*.05),k=h1(f+1.); vec2 l=vec2(.505+(h1(f+31.)-.5)*mix(.17,.38,k)+.004*sin(T*.3+f),.772+.088*k); vec2 d=(u-l)*vec2(A,1.); float r=mix(.0022,.0052,k),fl=flick(f); c+=s*fl*(exp(-dot(d,d)/(r*r))*vec3(1.6,1.2,.6)+exp(-dot(d,d)/(r*r*26.))*vec3(.55,.24,.05)); vec2 e=d+vec2(ripple(u,.735,.004).x,0.); c+=s*fl*w*step(0.,d.y)*exp(-e.x*e.x/(r*r*1.6)-d.y*18./(1.+k))*vec3(.7,.36,.1); }
 for(int i=0;i<12;i++){ float f=float(i); vec2 l=vec2(fract(h1(f+60.)+sin(T*.09+f)*.06),.5+.34*h1(f+80.)+.03*sin(T*.23+f*2.)); vec2 d=(u-l)*vec2(A,1.); c+=O*(.4+.6*L)*pow(.5+.5*sin(T*1.1+f*2.4),4.)*exp(-dot(d,d)*52000.)*vec3(1.,.95,.45); }
 return c; }
vec3 over(vec3 c, vec2 s, vec2 u, float ra){ vec2 d=(s-K.xy)*vec2(ra,1.); float near=exp(-dot(d,d)/(K.z*K.z+.001))*K.w; return c*mix(min(1.,.09+near*1.3),1.,O)*mix(mix(vec3(.65,.8,1.),vec3(1.15,.95,.75),min(1.,near*1.5)),vec3(1.),O); }`
lock(); setupPage();
$('#arches').replaceChildren(...INVITE.events.map((e, i) => { const a = document.createElement('article'); a.className = 'arch rise'; a.style.setProperty('--d', i * .15 + 's'); a.innerHTML = '<div class="view"><div></div></div><h3></h3><time></time><p></p>'; const v = $('.view div', a), look = [['96% 4%', '420%', 'brightness(1.25)'], ['50% 74%', '520%', 'hue-rotate(-12deg) saturate(1.4) brightness(1.5)'], ['50% 68%', '270%', 'brightness(1.25)']][i % 3]; v.style.setProperty('--p', look[0]); v.style.setProperty('--z', look[1]); v.style.setProperty('--f', look[2]); $('h3', a).textContent = e.name; $('time', a).textContent = eventTime(e); $('p', a).textContent = e.line; onSee(a, null, .25); return a }));
Petals.start($('#petals'), ['#d9447f', '#e86a9b', '#f2a3bf', '#c22f6b']);
Scene.start({ canvas: $('#scene'), look: LOOK, focus: [.5, .5], path: [[.5, .55], [.26, .5, .12], [.5, .7]], zoom: 1.06 }).then(scene => {
  scene.touch = [.5, .82, .3, 1]; if (!calm) scene.zoom = 1.32; scene.busy = true;
  const lamp = $('#lamp'); let going = false;
  const float = async () => { if (going) return; going = true; Music.play(); $('#open').classList.add('go'); const from = lamp.getBoundingClientRect();
    await tween(5200, k => { const y = .82 + (.585 - .82) * k ** .8, s = 1 - .93 * k ** .7; scene.touch = [.5, y, .3 + 1.2 * k, 1]; scene.open = Math.max(0, (k - .25) / .75); scene.zoom = 1.32 - .32 * k; lamp.style.transform = `translateY(${(y - .82) * innerHeight}px) scale(${s})`; lamp.style.opacity = k > .86 ? (1 - k) / .14 : 1 });
    Petals.burst($('h1'), 30); finish() };
  const finish = () => { scene.open = 1; scene.zoom = 1; scene.busy = false; unlock() };
  lamp.onclick = float; $('#skip').onclick = () => { going = true; finish() };
});
