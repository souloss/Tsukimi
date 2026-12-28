import"./disclose-version.DwdwGuwu.js";import{$ as Ee,C as Le,E as ze,J as ee,K as De,L as Z,M as h,N as re,P as C,Q as Me,R,S as q,V as s,W as T,X as k,Y as A,Z as Te,_ as Re,at as O,b as He,g as Ve,h as N,it as J,k as U,l as S,lt as Ie,m as we,ot as Be,q as v,st as d,t as te,tt as ne,v as ke,w as qe,x as Fe,z as Ae}from"./client.CEPXaaBS.js";import{t as V}from"./LocalIcon.CrnCzvgU.js";import{n as D,t as M}from"./translation.CH5gZQrS.js";import{o as me}from"./config.CUnenNL3.js";import{t as L}from"./musicPlayerStore.BygbARlR.js";import{a as Ne,i as Ke,n as ve,r as Xe,t as je}from"./SidebarMusicClient.BuMJoG3Q.js";function We(r){const e=r-1;return e*e*e+1}function _e(r){const e=r-1;return e*e*e+1}function be(r){const e=typeof r=="string"&&r.match(/^\s*(-?[\d.]+)([^\s]*)\s*$/);return e?[parseFloat(e[1]),e[2]||"px"]:[r,"px"]}function ie(r,e,t){return Number.isNaN(e)?"":`${r}: ${t*e}px;`}function Ye(r,{delay:e=0,duration:t=400,easing:u=_e,x:n=0,y:a=0,opacity:x=0}={}){const o=getComputedStyle(r),_=+o.opacity,i=o.transform==="none"?"":o.transform,c=_*(1-x),[f,g]=be(n),[w,p]=be(a);return{delay:e,duration:t,easing:u,css:(l,H)=>`
			transform: ${i} translate(${(1-l)*f}${g}, ${(1-l)*w}${p});
			opacity: ${_-c*H}`}}function Ue(r,{delay:e=0,duration:t=400,easing:u=_e,axis:n="y"}={}){const a=getComputedStyle(r),x=+a.opacity,o=n==="y"?"height":"width",_=parseFloat(a[o]),i=n==="y"?["top","bottom"]:["left","right"],c=i.map(b=>`${b[0].toUpperCase()}${b.slice(1)}`),f=parseFloat(a[`padding${c[0]}`]),g=parseFloat(a[`padding${c[1]}`]),w=parseFloat(a[`margin${c[0]}`]),p=parseFloat(a[`margin${c[1]}`]),l=parseFloat(a[`border${c[0]}Width`]),H=parseFloat(a[`border${c[1]}Width`]);return{delay:e,duration:t,easing:u,css:b=>`overflow: hidden;opacity: ${Math.min(b*20,1)*x};`+ie(o,_,b)+ie(`padding-${i[0]}`,f,b)+ie(`padding-${i[1]}`,g,b)+ie(`margin-${i[0]}`,w,b)+ie(`margin-${i[1]}`,p,b)+ie(`border-${i[0]}-width`,l,b)+ie(`border-${i[1]}-width`,H,b)+`min-${o}: 0`}}var Oe=C('<div id="music-player-panel" class="fab-music-panel card-base shadow-xl rounded-2xl p-4 w-[20rem] max-w-[80vw] svelte-1lty5dg" role="region"><!></div>');function Je(r,e){O(e,!0);var t=Oe(),u=v(t);je(u,{floating:!0}),d(t),T(n=>S(t,"aria-label",n),[()=>M(D.musicPlayer)]),h(r,t),J()}var Qe=C('<div class="flex-1 min-w-0"><div class="text-sm font-medium text-90 truncate"> </div> <div class="text-xs text-50 truncate"> </div></div>'),Ze=C('<div class="text-xs text-30 mt-1"> </div>'),Ge=C('<div class="flex-1 min-w-0"><div class="song-title text-lg font-bold text-90 truncate mb-1"> </div> <div class="song-artist text-sm text-50 truncate"> </div> <!></div>');function ye(r,e){O(e,!0);const t=te(e,"showTime",3,!1),u=te(e,"size",3,"mini");function n(i){return!Number.isFinite(i)||i<0?"0:00":`${Math.floor(i/60)}:${Math.floor(i%60).toString().padStart(2,"0")}`}var a=re(),x=ee(a),o=i=>{var c=Qe(),f=v(c),g=A(f,!0),w=k(f,2),p=A(w,!0);d(c),T(()=>{U(g,e.song.title),U(p,e.song.artist)}),h(i,c)},_=i=>{var c=Ge(),f=v(c),g=A(f,!0),w=k(f,2),p=A(w,!0),l=k(w,2),H=b=>{var K=Ze(),P=A(K);T((m,F)=>U(P,`${m??""} / ${F??""}`),[()=>n(e.currentTime),()=>n(e.duration)]),h(b,K)};q(l,b=>{t()&&b(H)}),d(c),T(()=>{U(g,e.song.title),U(p,e.song.artist)}),h(i,c)};q(x,i=>{u()==="mini"?i(o):i(_,-1)}),h(r,a),J()}var $e=C('<!> <div class="flex-1 min-w-0 cursor-pointer" role="button" tabindex="0"><!></div> <div class="flex items-center gap-1"><button class="btn-plain w-8 h-8 rounded-lg flex items-center justify-center"><!></button> <button class="btn-plain w-8 h-8 rounded-lg flex items-center justify-center"><!></button></div>',1),et=C('<div class="flex items-center gap-1"><button class="btn-plain w-8 h-8 rounded-lg flex items-center justify-center"><!></button> <button><!></button></div>'),tt=C("<!> <!> <!>",1),it=C("<div><!></div>");function pe(r,e){O(e,!0);const t=te(e,"size",3,"mini"),u=te(e,"showControls",3,!1),n=te(e,"showPlaylist",3,!1);var a=it(),x=v(a),o=i=>{var c=$e(),f=ee(c);ve(f,{get cover(){return e.song.cover},get isPlaying(){return e.isPlaying},get isLoading(){return e.isLoading},size:"mini",interactive:!0,get onclick(){return e.onCoverClick}});var g=k(f,2),w=v(g);ye(w,{get song(){return e.song},get currentTime(){return e.currentTime},get duration(){return e.duration},size:"mini"}),d(g);var p=k(g,2),l=v(p),H=v(l);V(H,{icon:"material-symbols:visibility-off",class:"text-lg"}),d(l);var b=k(l,2),K=v(b);V(K,{icon:"material-symbols:expand-less",class:"text-lg"}),d(b),d(p),T((P,m,F,I)=>{S(g,"aria-label",P),S(l,"title",m),S(l,"aria-label",F),S(b,"aria-label",I)},[()=>M(D.musicPlayerExpand),()=>M(D.musicPlayerHide),()=>M(D.musicPlayerHide),()=>M(D.musicPlayerExpand)]),R("click",g,function(...P){e.onInfoClick?.apply(this,P)}),R("keydown",g,P=>{(P.key==="Enter"||P.key===" ")&&(P.preventDefault(),e.onInfoClick?.())}),R("click",l,P=>{P.stopPropagation(),e.onHideClick?.()}),R("click",b,P=>{P.stopPropagation(),e.onExpandClick?.()}),h(i,c)},_=i=>{var c=tt(),f=ee(c);ve(f,{get cover(){return e.song.cover},get isPlaying(){return e.isPlaying},get isLoading(){return e.isLoading},size:"expanded"});var g=k(f,2);ye(g,{get song(){return e.song},get currentTime(){return e.currentTime},get duration(){return e.duration},showTime:!0,size:"expanded"});var w=k(g,2),p=l=>{var H=et(),b=v(H),K=v(b);V(K,{icon:"material-symbols:visibility-off",class:"text-lg"}),d(b);var P=k(b,2);let m;var F=v(P);V(F,{icon:"material-symbols:queue-music",class:"text-lg"}),d(P),d(H),T((I,ue,ce,de)=>{S(b,"title",I),S(b,"aria-label",ue),m=N(P,1,"btn-plain w-8 h-8 rounded-lg flex items-center justify-center",null,m,{"text-[var(--primary)]":n()}),S(P,"title",ce),S(P,"aria-label",de)},[()=>M(D.musicPlayerHide),()=>M(D.musicPlayerHide),()=>M(D.musicPlayerPlaylist),()=>M(D.musicPlayerPlaylist)]),R("click",b,function(...I){e.onHideClick?.apply(this,I)}),R("click",P,function(...I){e.onPlaylistClick?.apply(this,I)}),h(l,H)};q(w,l=>{u()&&l(p)}),h(i,c)};q(x,i=>{t()==="mini"?i(o):i(_,-1)}),d(a),T(()=>N(a,1,Ve(t()==="mini"?"flex items-center gap-3 mb-0":"flex items-center gap-4 mb-4"))),h(r,a),J()}Z(["click","keydown"]);var nt=C("<div><!></div>");function at(r,e){var t=nt();let u;var n=v(t);pe(n,{get song(){return e.song},get currentTime(){return e.currentTime},get duration(){return e.duration},get isPlaying(){return e.isPlaying},get isLoading(){return e.isLoading},size:"mini",get onCoverClick(){return e.onCoverClick},get onInfoClick(){return e.onInfoClick},get onHideClick(){return e.onHideClick},get onExpandClick(){return e.onExpandClick}}),d(t),T(()=>u=N(t,1,"mini-player card-base shadow-xl rounded-2xl p-3 absolute bottom-0 right-0 w-[17.5rem] svelte-g9ac72",null,u,{"mini-enter":!e.isHidden,"mini-leave":e.isHidden,"pointer-events-none":e.isHidden})),h(r,t)}var he=C("<button><!></button>");function xe(r,e){O(e,!0);const t=te(e,"repeatMode",3,0),u=te(e,"disabled",3,!1);var n=re(),a=ee(n),x=_=>{var i=he();let c;var f=v(i);V(f,{icon:"material-symbols:shuffle",class:"text-lg"}),d(i),T(g=>{c=N(i,1,"w-10 h-10 rounded-lg",null,c,{"btn-regular":e.isActive,"btn-plain":!e.isActive}),i.disabled=u(),S(i,"aria-label",g)},[()=>M(D.musicPlayerShuffle)]),R("click",i,function(...g){e.onclick?.apply(this,g)}),h(_,i)},o=_=>{var i=he();let c;var f=v(i),g=l=>{V(l,{icon:"material-symbols:repeat-one",class:"text-lg"})},w=l=>{V(l,{icon:"material-symbols:repeat",class:"text-lg"})},p=l=>{V(l,{icon:"material-symbols:repeat",class:"text-lg opacity-50"})};q(f,l=>{t()===1?l(g):t()===2?l(w,1):l(p,-1)}),d(i),T(l=>{c=N(i,1,"w-10 h-10 rounded-lg",null,c,{"btn-regular":e.isActive,"btn-plain":!e.isActive}),S(i,"aria-label",l)},[()=>t()===1?M(D.musicPlayerRepeatOne):M(D.musicPlayerRepeat)]),R("click",i,function(...l){e.onclick?.apply(this,l)}),h(_,i)};q(a,_=>{e.mode==="shuffle"?_(x):_(o,-1)}),h(r,n),J()}Z(["click"]);var rt=C('<div class="controls flex items-center justify-center gap-2 mb-4"><!> <!> <!> <!> <!></div>');function ot(r,e){var t=rt(),u=v(t);xe(u,{mode:"shuffle",get isActive(){return e.isShuffled},get onclick(){return e.onShuffleClick}});var n=k(u,2);Xe(n,{get onclick(){return e.onPrevClick},disabled:!1});var a=k(n,2);Ke(a,{get isPlaying(){return e.isPlaying},get isLoading(){return e.isLoading},get onclick(){return e.onPlayClick}});var x=k(a,2);Ne(x,{get onclick(){return e.onNextClick},disabled:!1});var o=k(x,2);{let _=ne(()=>e.isRepeating>0);xe(o,{mode:"repeat",get isActive(){return s(_)},get repeatMode(){return e.isRepeating},get onclick(){return e.onRepeatClick}})}d(t),h(r,t)}var lt=C('<div class="progress-bar flex-1 h-2 bg-[var(--btn-regular-bg)] rounded-full cursor-pointer" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100"><div class="h-full bg-[var(--primary)] rounded-full transition-all duration-100"></div></div>');function st(r,e){O(e,!0);var t=lt(),u=A(t);T(n=>{S(t,"aria-label",n),S(t,"aria-valuenow",e.duration>0?e.currentTime/e.duration*100:0),we(u,`width: ${e.duration>0?e.currentTime/e.duration*100:0}%`)},[()=>M(D.musicPlayerProgress)]),R("click",t,function(...n){e.onclick?.apply(this,n)}),R("keydown",t,function(...n){e.onkeydown?.apply(this,n)}),h(r,t),J()}Z(["click","keydown"]);var ut=C('<div class="progress-section mb-4"><!></div>');function ct(r,e){var t=ut(),u=v(t);st(u,{get currentTime(){return e.currentTime},get duration(){return e.duration},get onclick(){return e.onProgressClick},get onkeydown(){return e.onProgressKeyDown}}),d(t),h(r,t)}var dt=C('<button class="btn-plain w-8 h-8 rounded-lg"><!></button>');function gt(r,e){O(e,!0);var t=dt(),u=v(t),n=o=>{V(o,{icon:"material-symbols:volume-off",class:"text-lg"})},a=o=>{V(o,{icon:"material-symbols:volume-down",class:"text-lg"})},x=o=>{V(o,{icon:"material-symbols:volume-up",class:"text-lg"})};q(u,o=>{e.isMuted||e.volume===0?o(n):e.volume<.5?o(a,1):o(x,-1)}),d(t),T(o=>S(t,"aria-label",o),[()=>M(D.musicPlayerVolume)]),R("click",t,function(...o){e.onclick?.apply(this,o)}),h(r,t),J()}Z(["click"]);var mt=C('<div class="flex-1 h-2 bg-[var(--btn-regular-bg)] rounded-full cursor-pointer touch-none" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100"><div></div></div>');function vt(r,e){var t=mt(),u=v(t);let n;d(t),Re(t,a=>e.volumeBarRef?.(a)),T(()=>{S(t,"aria-label",e.ariaLabel),S(t,"aria-valuenow",e.volume*100),n=N(u,1,"h-full bg-[var(--primary)] rounded-full transition-all",null,n,{"duration-100":!e.isVolumeDragging,"duration-0":e.isVolumeDragging}),we(u,`width: ${e.volume*100}%`)}),R("pointerdown",t,function(...a){e.onpointerdown?.apply(this,a)}),R("keydown",t,function(...a){e.onkeydown?.apply(this,a)}),h(r,t)}Z(["pointerdown","keydown"]);var ft=C('<div class="bottom-controls flex items-center gap-2"><!> <!> <!></div>');function bt(r,e){var t=ft(),u=v(t);gt(u,{get volume(){return e.volume},get isMuted(){return e.isMuted},get onclick(){return e.onVolumeButtonClick}});var n=k(u,2);{let x=ne(()=>e.isMuted?0:e.volume);vt(n,{get volume(){return s(x)},get isVolumeDragging(){return e.isVolumeDragging},get volumeBarRef(){return e.volumeBarRef},get onpointerdown(){return e.onSliderPointerDown},get onkeydown(){return e.onSliderKeyDown},get ariaLabel(){return e.ariaLabel}})}var a=k(n,2);ze(a,()=>e.children??Ie),d(t),h(r,t)}var yt=C('<button class="btn-plain w-8 h-8 rounded-lg flex items-center justify-center"><!></button>'),ht=C("<div><!> <!> <!> <!></div>");function xt(r,e){O(e,!0);var t=ht();let u;var n=v(t);pe(n,{get song(){return e.song},get currentTime(){return e.currentTime},get duration(){return e.duration},get isPlaying(){return e.isPlaying},get isLoading(){return e.isLoading},size:"expanded",showControls:!0,get showPlaylist(){return e.showPlaylist},get onHideClick(){return e.onHideClick},get onPlaylistClick(){return e.onPlaylistClick}});var a=k(n,2);ct(a,{get currentTime(){return e.currentTime},get duration(){return e.duration},get onProgressClick(){return e.onProgressClick},get onProgressKeyDown(){return e.onProgressKeyDown}});var x=k(a,2);ot(x,{get isPlaying(){return e.isPlaying},get isLoading(){return e.isLoading},get isShuffled(){return e.isShuffled},get isRepeating(){return e.isRepeating},get canSkip(){return e.canSkip},get onPlayClick(){return e.onPlayClick},get onPrevClick(){return e.onPrevClick},get onNextClick(){return e.onNextClick},get onShuffleClick(){return e.onShuffleClick},get onRepeatClick(){return e.onRepeatClick}});var o=k(x,2);{let _=ne(()=>M(D.musicPlayerVolume));bt(o,{get volume(){return e.volume},get isMuted(){return e.isMuted},get isVolumeDragging(){return e.isVolumeDragging},get volumeBarRef(){return e.volumeBarRef},get onVolumeButtonClick(){return e.onVolumeButtonClick},get onSliderPointerDown(){return e.onSliderPointerDown},get onSliderKeyDown(){return e.onSliderKeyDown},get ariaLabel(){return s(_)},children:(i,c)=>{var f=yt(),g=v(f);V(g,{icon:"material-symbols:expand-more",class:"text-lg"}),d(f),T((w,p)=>{S(f,"title",w),S(f,"aria-label",p)},[()=>M(D.musicPlayerCollapse),()=>M(D.musicPlayerCollapse)]),R("click",f,function(...w){e.onCollapseClick?.apply(this,w)}),h(i,f)},$$slots:{default:!0}})}d(t),T(()=>u=N(t,1,"expanded-player card-base shadow-xl rounded-2xl p-4 transition-all duration-500 ease-in-out absolute bottom-0 right-0 w-80",null,u,{"opacity-0":e.isHidden,"scale-95":e.isHidden,"pointer-events-none":e.isHidden})),h(r,t),J()}Z(["click"]);var wt=C('<span class="text-sm text-[var(--content-meta)]"> </span>'),kt=C('<div role="button" tabindex="0"><div class="w-6 h-6 flex items-center justify-center"><!></div> <div class="w-10 h-10 rounded-lg overflow-hidden bg-[var(--btn-regular-bg)] flex-shrink-0"><img decoding="async" class="w-full h-full object-cover"/></div> <div class="flex-1 min-w-0"><div> </div> <div> </div></div></div>');function _t(r,e){O(e,!0);const t=te(e,"lazy",3,!0);function u(m){return m.startsWith("http://")||m.startsWith("https://")||m.startsWith("/")?m:`/${m}`}var n=kt();let a;var x=v(n),o=v(x),_=m=>{V(m,{icon:"material-symbols:graphic-eq",class:"text-[var(--primary)] animate-pulse"})},i=m=>{V(m,{icon:"material-symbols:pause",class:"text-[var(--primary)]"})},c=m=>{var F=wt(),I=A(F,!0);T(()=>U(I,e.index+1)),h(m,F)};q(o,m=>{e.isCurrent&&e.isPlaying?m(_):e.isCurrent?m(i,1):m(c,-1)}),d(x);var f=k(x,2),g=A(f),w=k(f,2),p=v(w);let l;var H=A(p,!0),b=k(p,2);let K;var P=A(b,!0);d(w),d(n),T(m=>{a=N(n,1,"playlist-item flex items-center gap-3 p-3 hover:bg-[var(--btn-plain-bg-hover)] cursor-pointer transition-colors",null,a,{"bg-[var(--btn-plain-bg)]":e.isCurrent,"text-[var(--primary)]":e.isCurrent}),S(n,"aria-label",`播放 ${e.song.title??""} - ${e.song.artist??""}`),S(g,"src",m),S(g,"alt",e.song.title),S(g,"loading",t()?"lazy":"eager"),l=N(p,1,"font-medium truncate",null,l,{"text-[var(--primary)]":e.isCurrent,"text-90":!e.isCurrent}),U(H,e.song.title),K=N(b,1,"text-sm text-[var(--content-meta)] truncate",null,K,{"text-[var(--primary)]":e.isCurrent}),U(P,e.song.artist)},[()=>u(e.song.cover)]),R("click",n,function(...m){e.onclick?.apply(this,m)}),R("keydown",n,m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),e.onclick())}),h(r,n),J()}Z(["click","keydown"]);var pt=C('<div class="playlist-panel card-base-transparent fixed bottom-70 right-4 w-80 max-h-96 overflow-hidden z-50 svelte-1v267om"><div class="playlist-header flex items-center justify-between p-4 border-b border-[var(--line-divider)]"><h3 class="text-lg font-semibold text-90"> </h3> <button class="btn-plain w-8 h-8 rounded-lg"><!></button></div> <div class="playlist-content overflow-y-auto max-h-80 hide-scrollbar" role="presentation"></div></div>');function Pt(r,e){O(e,!0);var t=re(),u=ee(t),n=a=>{var x=pt(),o=v(x),_=v(o),i=A(_,!0),c=k(_,2),f=v(c);V(f,{icon:"material-symbols:close",class:"text-lg"}),d(c),d(o);var g=k(o,2);He(g,21,()=>e.playlist,Fe,(w,p,l)=>{{let H=ne(()=>l===e.currentIndex);_t(w,{get song(){return s(p)},index:l,get isCurrent(){return s(H)},get isPlaying(){return e.isPlaying},onclick:()=>e.onPlaySong(l),lazy:l!==0})}}),d(g),d(x),T((w,p)=>{U(i,w),S(c,"aria-label",p)},[()=>M(D.musicPlayerPlaylist),()=>M(D.announcementClose)]),R("click",c,function(...w){e.onClose?.apply(this,w)}),ke(3,x,()=>Ue,()=>({duration:300,axis:"y"})),h(a,x)};q(u,a=>{e.show&&a(n)}),h(r,t),J()}Z(["click"]);var Ct=C('<div class="fixed bottom-20 right-4 z-[60] max-w-sm" role="alert" aria-live="assertive"><div class="bg-red-500 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-slide-up"><!> <span class="text-sm flex-1"> </span> <button type="button" class="text-white/80 hover:text-white transition-colors"><!></button></div></div>'),St=C('<div class="music-player-fab-anchor fixed z-[55]"><div class="music-player-fab-shell"><!></div></div>'),Et=C("<div><div><!></div> <!> <!> <!></div>"),Lt=C(`<!> <!> <style>.music-player-fab-anchor {
			right: var(--fab-group-right, 1.5rem);
			bottom: calc(
				var(--fab-group-bottom, 10rem) +
					(
						var(--fab-button-size, 3rem) *
							var(--fab-visible-count, 1)
					) +
					(
						var(--fab-group-gap, 0.5rem) *
							(var(--fab-visible-count, 1) - 1)
					)
			);
			width: 0;
			height: 0;
			pointer-events: none;
		}

		.music-player-fab-shell {
			position: absolute;
			right: 0;
			bottom: 0.75rem;
			transform-origin: bottom right;
			pointer-events: auto;
			will-change: transform, opacity;
		}

		.orb-player-container {
			position: absolute;
			bottom: 0;
			right: 0;
		}

		.orb-enter {
			animation: orbElasticIn 460ms cubic-bezier(0.22, 1.25, 0.36, 1)
				forwards;
		}

		.orb-leave {
			animation: orbElasticOut 360ms cubic-bezier(0.4, 0, 1, 1) forwards;
		}

		@keyframes orbElasticIn {
			0% {
				opacity: 0;
				transform: translateX(0) scale(0.55);
			}
			70% {
				opacity: 1;
				transform: translateX(0) scale(1.12);
			}
			100% {
				opacity: 1;
				transform: translateX(0) scale(1);
			}
		}

		@keyframes orbElasticOut {
			0% {
				opacity: 1;
				transform: translateX(0) scale(1);
			}
			100% {
				opacity: 0;
				transform: translateX(0) scale(0.6);
			}
		}

		.music-player.hidden-mode {
			width: 3rem;
			height: 3rem;
		}

		.music-player {
			width: 20rem;
			max-width: 20rem;
			min-width: 20rem;
			user-select: none;
		}

		:global(.mini-player) {
			position: absolute;
			bottom: 0;
			right: 0;
		}

		:global(.expanded-player) {
			position: absolute;
			bottom: 0;
			right: 0;
		}

		:global(.orb-player) {
			position: relative;
			backdrop-filter: blur(10px);
			-webkit-backdrop-filter: blur(10px);
		}

		:global(.orb-player::before) {
			content: "";
			position: absolute;
			inset: -0.125rem;
			background: linear-gradient(
				45deg,
				var(--primary),
				transparent,
				var(--primary)
			);
			border-radius: 50%;
			z-index: -1;
			opacity: 0;
			transition: opacity 0.3s ease;
		}

		:global(.orb-player:hover::before) {
			opacity: 0.3;
			animation: rotate 2s linear infinite;
		}

		:global(.orb-player .animate-pulse) {
			animation: musicWave 1.5s ease-in-out infinite;
		}

		@keyframes rotate {
			from {
				transform: rotate(0deg);
			}
			to {
				transform: rotate(360deg);
			}
		}

		@keyframes musicWave {
			0%,
			100% {
				transform: scaleY(0.5);
			}
			50% {
				transform: scaleY(1);
			}
		}

		:global(.animate-pulse) {
			animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
		}

		@keyframes pulse {
			0%,
			100% {
				opacity: 1;
			}
			50% {
				opacity: 0.5;
			}
		}

		:global(.progress-section div:hover),
		:global(.bottom-controls > div:hover) {
			transform: scaleY(1.2);
			transition: transform 0.2s ease;
		}

		@media (max-width: 768px) {
			.music-player-fab-anchor {
				right: var(--fab-group-right, 0.75rem) !important;
				bottom: calc(
					var(--fab-group-bottom, 5rem) +
						(
							var(--fab-button-size, 2.75rem) *
								var(--fab-visible-count, 1)
						) +
						(
							var(--fab-group-gap, 0.5rem) *
								(var(--fab-visible-count, 1) - 1)
						)
				) !important;
			}

			.music-player-fab-shell {
				right: 0 !important;
				bottom: 0.75rem !important;
			}

			.music-player {
				width: 280px !important;
				min-width: 280px !important;
				max-width: 280px !important;
				bottom: 0.5rem !important;
				right: 0.5rem !important;
			}
			:global(.mini-player) {
				width: 280px !important;
			}
			:global(.expanded-player) {
				width: 280px !important;
				max-width: 280px !important;
			}
			.music-player.expanded {
				width: 280px !important;
				min-width: 280px !important;
				max-width: 280px !important;
				right: 0.5rem !important;
			}
			:global(.playlist-panel) {
				width: 280px !important;
				right: 0.5rem !important;
				max-width: 280px !important;
			}
			:global(.controls) {
				gap: 8px;
			}
			:global(.controls button) {
				width: 36px;
				height: 36px;
			}
			:global(.controls button:nth-child(3)) {
				width: 44px;
				height: 44px;
			}
		}

		@media (max-width: 480px) {
			.music-player-fab-anchor {
				right: var(--fab-group-right, 0.5rem) !important;
				bottom: calc(
					var(--fab-group-bottom, 4.5rem) +
						(
							var(--fab-button-size, 2.5rem) *
								var(--fab-visible-count, 1)
						) +
						(
							var(--fab-group-gap, 0.5rem) *
								(var(--fab-visible-count, 1) - 1)
						)
				) !important;
			}

			.music-player-fab-shell {
				right: 0 !important;
				bottom: 0.75rem !important;
			}

			.music-player {
				width: 260px !important;
				min-width: 260px !important;
				max-width: 260px !important;
			}
			:global(.expanded-player) {
				width: 260px !important;
				max-width: 260px !important;
			}
			:global(.playlist-panel) {
				width: 260px !important;
				max-width: 260px !important;
				right: 0.5rem !important;
			}
			:global(.song-title) {
				font-size: 14px;
			}
			:global(.song-artist) {
				font-size: 12px;
			}
			:global(.controls) {
				gap: 6px;
				margin-bottom: 12px;
			}
			:global(.controls button) {
				width: 32px;
				height: 32px;
			}
			:global(.controls button:nth-child(3)) {
				width: 40px;
				height: 40px;
			}
			:global(.playlist-item) {
				padding: 8px 12px;
			}
			:global(.playlist-item .w-10) {
				width: 32px;
				height: 32px;
			}
		}

		@keyframes slide-up {
			from {
				transform: translateY(100%);
				opacity: 0;
			}
			to {
				transform: translateY(0);
				opacity: 1;
			}
		}

		.animate-slide-up {
			animation: slide-up 0.3s ease-out;
		}

		@media (hover: none) and (pointer: coarse) {
			:global(.music-player button),
			:global(.playlist-item) {
				min-height: 44px;
			}
			:global(.progress-section > div),
			:global(.bottom-controls > div:nth-child(2)) {
				height: 12px;
			}
		}

		@keyframes spin-continuous {
			from {
				transform: rotate(0deg);
			}
			to {
				transform: rotate(360deg);
			}
		}

		:global(.cover-container img) {
			animation: spin-continuous 3s linear infinite;
			animation-play-state: paused;
		}

		:global(.cover-container img.spinning) {
			animation-play-state: running;
		}

		:global(button.bg-\\\\[var\\\\(--primary\\\\)\\\\]) {
			box-shadow: 0 0 0 2px var(--primary);
			border: none;
		}</style>`,1);function Bt(r,e){O(e,!0);let t=Ee(Te(L.getState()));const u=me.showFloatingPlayer,n=(me.floatingEntryMode??"default")==="fab",a=u&&me.enable,x=M(D.announcementClose);let o;function _(){L.toggle()}function i(){L.prev()}function c(){L.next()}function f(){L.toggleShuffle()}function g(){L.toggleRepeat()}function w(y){L.playIndex(y)}function p(y){const E=y.currentTarget;if(!E)return;const Q=E.getBoundingClientRect(),Y=(y.clientX-Q.left)/Q.width;L.setProgress(Y)}function l(y){(y.key==="Enter"||y.key===" ")&&(y.preventDefault(),L.setProgress(.5))}function H(){L.toggleMute()}function b(){L.toggleMute()}function K(y){const E=y.currentTarget;if(!E)return;const Q=z=>{const X=E.getBoundingClientRect();if(X.width<=0)return;const j=Math.max(0,Math.min(1,(z-X.left)/X.width));L.setVolume(j)};Q(y.clientX);const Y=y.pointerId;E.setPointerCapture(Y);const oe=z=>{z.pointerId===Y&&Q(z.clientX)},le=()=>{E.removeEventListener("pointermove",oe),E.removeEventListener("pointerup",se),E.removeEventListener("pointercancel",B),E.hasPointerCapture(Y)&&E.releasePointerCapture(Y)},se=z=>{z.pointerId===Y&&(Q(z.clientX),le())},B=z=>{z.pointerId===Y&&le()};E.addEventListener("pointermove",oe),E.addEventListener("pointerup",se),E.addEventListener("pointercancel",B)}function P(y){const E=y.target;if(!(E?.tagName==="INPUT"||E?.tagName==="TEXTAREA"||E?.contentEditable==="true"||E?.closest("button, a, select, option, [role='button'], [role='menuitem']"))){if(y.key==="ArrowLeft"||y.key==="ArrowDown"){y.preventDefault(),L.setVolume(s(t).volume-.05);return}if(y.key==="ArrowRight"||y.key==="ArrowUp"){y.preventDefault(),L.setVolume(s(t).volume+.05);return}(y.key==="Enter"||y.key===" "||y.key==="m"||y.key==="M")&&(y.preventDefault(),H())}}function m(){L.togglePlaylist()}function F(){L.toggleExpanded()}function I(){L.toggleHidden()}function ue(){L.hideError()}function ce(y){}function de(){return L.canSkip()}qe(()=>{o=L.subscribe(y=>{Me(t,y,!0)}),L.initialize()}),Le(()=>{o&&o(),L.destroy()});var fe=re();Ae("keydown",De,P);var Pe=ee(fe),Ce=y=>{var E=Lt(),Q=ee(E),Y=B=>{var z=Ct(),X=v(z),j=v(X);V(j,{icon:"material-symbols:error",class:"text-xl flex-shrink-0"});var G=k(j,2),$=A(G,!0),W=k(G,2),ae=v(W);V(ae,{icon:"material-symbols:close",class:"text-lg"}),d(W),d(X),d(z),T(()=>{U($,s(t).errorMessage),S(W,"aria-label",x)}),R("click",W,ue),h(B,z)};q(Q,B=>{s(t).showError&&B(Y)});var oe=k(Q,2),le=B=>{var z=re(),X=ee(z),j=G=>{var $=St(),W=v($),ae=v(W);Je(ae,{}),d(W),d($),ke(3,W,()=>Ye,()=>({y:16,duration:280,opacity:.12,easing:We})),h(G,$)};q(X,G=>{s(t).isExpanded&&G(j)}),h(B,z)},se=B=>{var z=Et();let X;var j=v(z),G=v(j);ve(G,{get cover(){return s(t).currentSong.cover},get isPlaying(){return s(t).isPlaying},get isLoading(){return s(t).isLoading},size:"orb",onclick:I}),d(j);var $=k(j,2);{let ge=ne(()=>s(t).isExpanded||s(t).isHidden);at($,{get song(){return s(t).currentSong},get currentTime(){return s(t).currentTime},get duration(){return s(t).duration},get isPlaying(){return s(t).isPlaying},get isLoading(){return s(t).isLoading},get isHidden(){return s(ge)},onCoverClick:_,onInfoClick:F,onHideClick:I,onExpandClick:F})}var W=k($,2);{let ge=ne(de),Se=ne(()=>!s(t).isExpanded);xt(W,{get song(){return s(t).currentSong},get currentTime(){return s(t).currentTime},get duration(){return s(t).duration},get isPlaying(){return s(t).isPlaying},get isLoading(){return s(t).isLoading},get isShuffled(){return s(t).isShuffled},get isRepeating(){return s(t).isRepeating},get showPlaylist(){return s(t).showPlaylist},get canSkip(){return s(ge)},get volume(){return s(t).volume},get isMuted(){return s(t).isMuted},isVolumeDragging:!1,get isHidden(){return s(Se)},volumeBarRef:ce,onPlayClick:_,onPrevClick:i,onNextClick:()=>c(),onShuffleClick:f,onRepeatClick:g,onProgressClick:p,onProgressKeyDown:l,onVolumeButtonClick:b,onSliderPointerDown:K,onSliderKeyDown:P,onHideClick:I,onPlaylistClick:m,onCollapseClick:F})}var ae=k(W,2);Pt(ae,{get playlist(){return s(t).playlist},get currentIndex(){return s(t).currentIndex},get isPlaying(){return s(t).isPlaying},get show(){return s(t).showPlaylist},onClose:m,onPlaySong:w}),d(z),T(()=>{X=N(z,1,"music-player fixed bottom-4 right-4 z-50 transition-all duration-300 ease-in-out",null,X,{expanded:s(t).isExpanded,"hidden-mode":s(t).isHidden}),N(j,1,`orb-player-container ${s(t).isHidden?"orb-enter pointer-events-auto":"orb-leave pointer-events-none"}`)}),h(B,z)};q(oe,B=>{n?B(le):B(se,-1)}),Be(2),h(y,E)};q(Pe,y=>{a&&y(Ce)}),h(r,fe),J()}Z(["click"]);export{Bt as default};
