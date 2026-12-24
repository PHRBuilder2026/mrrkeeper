globalThis.sqlite3Worker1Promiser=function e(t=e.defaultConfig){if(arguments.length===1&&typeof arguments[0]==`function`){let n=t;t=Object.assign(Object.create(null),e.defaultConfig),t.onready=n}else t=Object.assign(Object.create(null),e.defaultConfig,t);let n=Object.create(null),r=function(){},i=t.onerror||r,a=t.debug||r,o=t.generateMessageId?void 0:Object.create(null),s=t.generateMessageId||function(e){return e.type+`#`+(o[e.type]=(o[e.type]||0)+1)},c=(...e)=>{throw Error(e.join(` `))};t.worker||(t.worker=e.defaultConfig.worker),typeof t.worker==`function`&&(t.worker=t.worker());let l,u;return t.worker.onmessage=function(e){e=e.data,a(`worker1.onmessage`,e);let r=n[e.messageId];if(!r){if(e&&e.type===`sqlite3-api`&&e.result===`worker1-ready`){t.onready&&t.onready(u);return}if(r=n[e.type],r&&r.onrow){r.onrow(e);return}t.onunhandled?t.onunhandled(arguments[0]):i(`sqlite3Worker1Promiser() unhandled worker message:`,e);return}switch(delete n[e.messageId],e.type){case`error`:r.reject(e);return;case`open`:l||=e.dbId;break;case`close`:e.dbId===l&&(l=void 0)}try{r.resolve(e)}catch(e){r.reject(e)}},u=function(){let e;arguments.length===1?e=arguments[0]:arguments.length===2?(e=Object.create(null),e.type=arguments[0],e.args=arguments[1],e.dbId=e.args.dbId):c(`Invalid arguments for sqlite3Worker1Promiser()-created factory.`),!e.dbId&&e.type!==`open`&&(e.dbId=l),e.messageId=s(e),e.departureTime=performance.now();let r=Object.create(null);r.message=e;let i;e.type===`exec`&&e.args&&(typeof e.args.callback==`function`?(i=e.messageId+`:row`,r.onrow=e.args.callback,e.args.callback=i,n[i]=r):typeof e.args.callback==`string`&&c(`exec callback may not be a string when using the Promise interface.`));let o=new Promise(function(i,o){r.resolve=i,r.reject=o,n[e.messageId]=r,a(`Posting`,e.type,`message to Worker dbId=`+(l||`default`)+`:`,e),t.worker.postMessage(e)});return i&&(o=o.finally(()=>delete n[i])),o}},globalThis.sqlite3Worker1Promiser.defaultConfig={worker:function(){return new Worker(new URL(`/assets/sqlite3-worker1-DzE_QjK9.js`,``+import.meta.url),{type:`module`})},onerror:(...e)=>console.error(`sqlite3Worker1Promiser():`,...e)},globalThis.sqlite3Worker1Promiser.v2=function e(t=e.defaultConfig){let n;typeof t==`function`?(n=t,t={}):typeof t?.onready==`function`&&(n=t.onready,delete t.onready);let r=Object.create(null);t=Object.assign(t||Object.create(null),{onready:async function(e){try{n&&await n(e),r.resolve(e)}catch(e){r.reject(e)}}});let i=new Promise(function(e,t){r.resolve=e,r.reject=t});try{this.original(t)}catch(e){r.reject(e)}return i}.bind({original:sqlite3Worker1Promiser}),globalThis.sqlite3Worker1Promiser.v2.defaultConfig=globalThis.sqlite3Worker1Promiser.defaultConfig,sqlite3Worker1Promiser.v2,delete globalThis.sqlite3Worker1Promiser;
/* @preserve
**
** LICENSE for the sqlite3 WebAssembly/JavaScript APIs.
**
** This bundle (typically released as sqlite3.js or sqlite3.mjs)
** is an amalgamation of JavaScript source code from two projects:
**
** 1) https://emscripten.org: the Emscripten "glue code" is covered by
**    the terms of the MIT license and University of Illinois/NCSA
**    Open Source License, as described at:
**
**    https://emscripten.org/docs/introducing_emscripten/emscripten_license.html
**
** 2) https://sqlite.org: all code and documentation labeled as being
**    from this source are released under the same terms as the sqlite3
**    C library:
**
** 2022-10-16
**
** The author disclaims copyright to this source code.  In place of a
** legal notice, here is a blessing:
**
** *   May you do good and not evil.
** *   May you find forgiveness for yourself and forgive others.
** *   May you share freely, never taking more than you give.
*/
/* @preserve
** This code was built from sqlite3 version...
**
** SQLITE_VERSION "3.53.0"
** SQLITE_VERSION_NUMBER 3053000
** SQLITE_SOURCE_ID "2026-04-09 11:41:38 4525003a53a7fc63ca75c59b22c79608659ca12f0131f52c18637f829977f20b"
**
** Emscripten SDK: 5.0.5
*/
async function e(e={}){var t,n=e,r=!!globalThis.window,i=!!globalThis.WorkerGlobalScope;globalThis.process?.versions?.node&&globalThis.process?.type;var a=`./this.program`,o=import.meta.url,s=``;function c(e){return n.locateFile?n.locateFile(e,s):s+e}var l,u;if(r||i){try{s=new URL(`.`,o).href}catch{}i&&(u=e=>{var t=new XMLHttpRequest;return t.open(`GET`,e,!1),t.responseType=`arraybuffer`,t.send(null),new Uint8Array(t.response)}),l=async e=>{var t=await fetch(e,{credentials:`same-origin`});if(t.ok)return t.arrayBuffer();throw Error(t.status+` : `+t.url)}}var d=console.log.bind(console),f=console.error.bind(console),p,m=!1,h,g,_=!1;function y(){var e=U.buffer;F=new Int8Array(e),M=new Int16Array(e),R=new Uint8Array(e),ie=new Uint16Array(e),N=new Int32Array(e),I=new Uint32Array(e),ne=new Float32Array(e),re=new Float64Array(e),P=new BigInt64Array(e),L=new BigUint64Array(e)}function b(){if(n.wasmMemory)U=n.wasmMemory;else{var e=n.INITIAL_MEMORY||8388608;U=new WebAssembly.Memory({initial:e/65536,maximum:32768})}y()}function x(){if(n.preRun)for(typeof n.preRun==`function`&&(n.preRun=[n.preRun]);n.preRun.length;)H(n.preRun.shift());z(V)}function S(){_=!0,!n.noFSInit&&!Q.initialized&&Q.init(),pe.init(),Ft.__wasm_call_ctors(),Q.ignorePermissions=!1}function C(){if(n.postRun)for(typeof n.postRun==`function`&&(n.postRun=[n.postRun]);n.postRun.length;)ae(n.postRun.shift());z(B)}function w(e){n.onAbort?.(e),e=`Aborted(${e})`,f(e),m=!0,e+=`. Build with -sASSERTIONS for more info.`;var t=new WebAssembly.RuntimeError(e);throw g?.(t),t}var T;function E(){return n.locateFile?c(`sqlite3.wasm`):new URL(`/assets/sqlite3-BVKGSWc-.wasm`,``+import.meta.url).href}function D(e){if(e==T&&p)return new Uint8Array(p);if(u)return u(e);throw`both async and sync fetching of the wasm failed`}async function O(e){if(!p)try{var t=await l(e);return new Uint8Array(t)}catch{}return D(e)}async function A(e,t){try{var n=await O(e);return await WebAssembly.instantiate(n,t)}catch(e){f(`failed to asynchronously prepare wasm: ${e}`),w(e)}}async function ee(e,t,n){if(!e)try{var r=fetch(t,{credentials:`same-origin`});return await WebAssembly.instantiateStreaming(r,n)}catch(e){f(`wasm streaming compile failed: ${e}`),f(`falling back to ArrayBuffer instantiation`)}return A(t,n)}function te(){return{env:Nt,wasi_snapshot_preview1:Nt}}async function j(){function e(e,t){return Ft=e.exports,Mt(Ft),Ft}function t(t){return e(t.instance)}var r=te();return n.instantiateWasm?new Promise((t,i)=>{n.instantiateWasm(r,(n,r)=>{t(e(n,r))})}):(T??=E(),t(await ee(p,T,r)))}var M,N,P,F,ne,re,ie,I,L,R,z=e=>{for(;e.length>0;)e.shift()(n)},B=[],ae=e=>B.push(e),V=[],H=e=>V.push(e),U,W={isAbs:e=>e.charAt(0)===`/`,splitPath:e=>/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(e).slice(1),normalizeArray:(e,t)=>{for(var n=0,r=e.length-1;r>=0;r--){var i=e[r];i===`.`?e.splice(r,1):i===`..`?(e.splice(r,1),n++):n&&(e.splice(r,1),n--)}if(t)for(;n;n--)e.unshift(`..`);return e},normalize:e=>{var t=W.isAbs(e),n=e.slice(-1)===`/`;return e=W.normalizeArray(e.split(`/`).filter(e=>!!e),!t).join(`/`),!e&&!t&&(e=`.`),e&&n&&(e+=`/`),(t?`/`:``)+e},dirname:e=>{var t=W.splitPath(e),n=t[0],r=t[1];return!n&&!r?`.`:(r&&=r.slice(0,-1),n+r)},basename:e=>e&&e.match(/([^\/]+|\/)\/*$/)[1],join:(...e)=>W.normalize(e.join(`/`)),join2:(e,t)=>W.normalize(e+`/`+t)},oe=()=>e=>(crypto.getRandomValues(e),0),se=e=>(se=oe())(e),G={resolve:(...e)=>{for(var t=``,n=!1,r=e.length-1;r>=-1&&!n;r--){var i=r>=0?e[r]:Q.cwd();if(typeof i!=`string`)throw TypeError(`Arguments to path.resolve must be strings`);if(!i)return``;t=i+`/`+t,n=W.isAbs(i)}return t=W.normalizeArray(t.split(`/`).filter(e=>!!e),!n).join(`/`),(n?`/`:``)+t||`.`},relative:(e,t)=>{e=G.resolve(e).slice(1),t=G.resolve(t).slice(1);function n(e){for(var t=0;t<e.length&&e[t]===``;t++);for(var n=e.length-1;n>=0&&e[n]===``;n--);return t>n?[]:e.slice(t,n-t+1)}for(var r=n(e.split(`/`)),i=n(t.split(`/`)),a=Math.min(r.length,i.length),o=a,s=0;s<a;s++)if(r[s]!==i[s]){o=s;break}for(var c=[],s=o;s<r.length;s++)c.push(`..`);return c=c.concat(i.slice(o)),c.join(`/`)}},ce=new TextDecoder,le=(e,t,n,r)=>{var i=t+n;if(r)return i;for(;e[t]&&!(t>=i);)++t;return t},K=(e,t=0,n,r)=>{var i=le(e,t,n,r);return ce.decode(e.buffer?e.subarray(t,i):new Uint8Array(e.slice(t,i)))},ue=[],q=e=>{for(var t=0,n=0;n<e.length;++n){var r=e.charCodeAt(n);r<=127?t++:r<=2047?t+=2:r>=55296&&r<=57343?(t+=4,++n):t+=3}return t},J=(e,t,n,r)=>{if(!(r>0))return 0;for(var i=n,a=n+r-1,o=0;o<e.length;++o){var s=e.codePointAt(o);if(s<=127){if(n>=a)break;t[n++]=s}else if(s<=2047){if(n+1>=a)break;t[n++]=192|s>>6,t[n++]=128|s&63}else if(s<=65535){if(n+2>=a)break;t[n++]=224|s>>12,t[n++]=128|s>>6&63,t[n++]=128|s&63}else{if(n+3>=a)break;t[n++]=240|s>>18,t[n++]=128|s>>12&63,t[n++]=128|s>>6&63,t[n++]=128|s&63,o++}}return t[n]=0,n-i},de=(e,t,n)=>{var r=n>0?n:q(e)+1,i=Array(r),a=J(e,i,0,i.length);return t&&(i.length=a),i},fe=()=>{if(!ue.length){var e=null;if(globalThis.window?.prompt&&(e=window.prompt(`Input: `),e!==null&&(e+=`
`)),!e)return null;ue=de(e,!0)}return ue.shift()},pe={ttys:[],init(){},shutdown(){},register(e,t){pe.ttys[e]={input:[],output:[],ops:t},Q.registerDevice(e,pe.stream_ops)},stream_ops:{open(e){var t=pe.ttys[e.node.rdev];if(!t)throw new Q.ErrnoError(43);e.tty=t,e.seekable=!1},close(e){e.tty.ops.fsync(e.tty)},fsync(e){e.tty.ops.fsync(e.tty)},read(e,t,n,r,i){if(!e.tty||!e.tty.ops.get_char)throw new Q.ErrnoError(60);for(var a=0,o=0;o<r;o++){var s;try{s=e.tty.ops.get_char(e.tty)}catch{throw new Q.ErrnoError(29)}if(s===void 0&&a===0)throw new Q.ErrnoError(6);if(s==null)break;a++,t[n+o]=s}return a&&(e.node.atime=Date.now()),a},write(e,t,n,r,i){if(!e.tty||!e.tty.ops.put_char)throw new Q.ErrnoError(60);try{for(var a=0;a<r;a++)e.tty.ops.put_char(e.tty,t[n+a])}catch{throw new Q.ErrnoError(29)}return r&&(e.node.mtime=e.node.ctime=Date.now()),a}},default_tty_ops:{get_char(e){return fe()},put_char(e,t){t===null||t===10?(d(K(e.output)),e.output=[]):t!=0&&e.output.push(t)},fsync(e){e.output?.length>0&&(d(K(e.output)),e.output=[])},ioctl_tcgets(e){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(e,t,n){return 0},ioctl_tiocgwinsz(e){return[24,80]}},default_tty1_ops:{put_char(e,t){t===null||t===10?(f(K(e.output)),e.output=[]):t!=0&&e.output.push(t)},fsync(e){e.output?.length>0&&(f(K(e.output)),e.output=[])}}},me=(e,t)=>R.fill(0,e,e+t),he=(e,t)=>Math.ceil(e/t)*t,Y=e=>{e=he(e,65536);var t=jt(65536,e);return t&&me(t,e),t},X={ops_table:null,mount(e){return X.createNode(null,`/`,16895,0)},createNode(e,t,n,r){if(Q.isBlkdev(n)||Q.isFIFO(n))throw new Q.ErrnoError(63);X.ops_table||={dir:{node:{getattr:X.node_ops.getattr,setattr:X.node_ops.setattr,lookup:X.node_ops.lookup,mknod:X.node_ops.mknod,rename:X.node_ops.rename,unlink:X.node_ops.unlink,rmdir:X.node_ops.rmdir,readdir:X.node_ops.readdir,symlink:X.node_ops.symlink},stream:{llseek:X.stream_ops.llseek}},file:{node:{getattr:X.node_ops.getattr,setattr:X.node_ops.setattr},stream:{llseek:X.stream_ops.llseek,read:X.stream_ops.read,write:X.stream_ops.write,mmap:X.stream_ops.mmap,msync:X.stream_ops.msync}},link:{node:{getattr:X.node_ops.getattr,setattr:X.node_ops.setattr,readlink:X.node_ops.readlink},stream:{}},chrdev:{node:{getattr:X.node_ops.getattr,setattr:X.node_ops.setattr},stream:Q.chrdev_stream_ops}};var i=Q.createNode(e,t,n,r);return Q.isDir(i.mode)?(i.node_ops=X.ops_table.dir.node,i.stream_ops=X.ops_table.dir.stream,i.contents={}):Q.isFile(i.mode)?(i.node_ops=X.ops_table.file.node,i.stream_ops=X.ops_table.file.stream,i.usedBytes=0,i.contents=X.emptyFileContents??=new Uint8Array):Q.isLink(i.mode)?(i.node_ops=X.ops_table.link.node,i.stream_ops=X.ops_table.link.stream):Q.isChrdev(i.mode)&&(i.node_ops=X.ops_table.chrdev.node,i.stream_ops=X.ops_table.chrdev.stream),i.atime=i.mtime=i.ctime=Date.now(),e&&(e.contents[t]=i,e.atime=e.mtime=e.ctime=i.atime),i},getFileDataAsTypedArray(e){return e.contents.subarray(0,e.usedBytes)},expandFileStorage(e,t){var n=e.contents.length;if(!(n>=t)){t=Math.max(t,n*(n<1048576?2:1.125)>>>0),n&&(t=Math.max(t,256));var r=X.getFileDataAsTypedArray(e);e.contents=new Uint8Array(t),e.contents.set(r)}},resizeFileStorage(e,t){if(e.usedBytes!=t){var n=e.contents;e.contents=new Uint8Array(t),e.contents.set(n.subarray(0,Math.min(t,e.usedBytes))),e.usedBytes=t}},node_ops:{getattr(e){var t={};return t.dev=Q.isChrdev(e.mode)?e.id:1,t.ino=e.id,t.mode=e.mode,t.nlink=1,t.uid=0,t.gid=0,t.rdev=e.rdev,t.size=Q.isDir(e.mode)?4096:Q.isFile(e.mode)?e.usedBytes:Q.isLink(e.mode)?e.link.length:0,t.atime=new Date(e.atime),t.mtime=new Date(e.mtime),t.ctime=new Date(e.ctime),t.blksize=4096,t.blocks=Math.ceil(t.size/t.blksize),t},setattr(e,t){for(let n of[`mode`,`atime`,`mtime`,`ctime`])t[n]!=null&&(e[n]=t[n]);t.size!==void 0&&X.resizeFileStorage(e,t.size)},lookup(e,t){throw X.doesNotExistError||(X.doesNotExistError=new Q.ErrnoError(44),X.doesNotExistError.stack=`<generic error, no stack>`),X.doesNotExistError},mknod(e,t,n,r){return X.createNode(e,t,n,r)},rename(e,t,n){var r;try{r=Q.lookupNode(t,n)}catch{}if(r){if(Q.isDir(e.mode))for(var i in r.contents)throw new Q.ErrnoError(55);Q.hashRemoveNode(r)}delete e.parent.contents[e.name],t.contents[n]=e,e.name=n,t.ctime=t.mtime=e.parent.ctime=e.parent.mtime=Date.now()},unlink(e,t){delete e.contents[t],e.ctime=e.mtime=Date.now()},rmdir(e,t){for(var n in Q.lookupNode(e,t).contents)throw new Q.ErrnoError(55);delete e.contents[t],e.ctime=e.mtime=Date.now()},readdir(e){return[`.`,`..`,...Object.keys(e.contents)]},symlink(e,t,n){var r=X.createNode(e,t,41471,0);return r.link=n,r},readlink(e){if(!Q.isLink(e.mode))throw new Q.ErrnoError(28);return e.link}},stream_ops:{read(e,t,n,r,i){var a=e.node.contents;if(i>=e.node.usedBytes)return 0;var o=Math.min(e.node.usedBytes-i,r);return t.set(a.subarray(i,i+o),n),o},write(e,t,n,r,i,a){if(t.buffer===F.buffer&&(a=!1),!r)return 0;var o=e.node;return o.mtime=o.ctime=Date.now(),a?(o.contents=t.subarray(n,n+r),o.usedBytes=r):o.usedBytes===0&&i===0?(o.contents=t.slice(n,n+r),o.usedBytes=r):(X.expandFileStorage(o,i+r),o.contents.set(t.subarray(n,n+r),i),o.usedBytes=Math.max(o.usedBytes,i+r)),r},llseek(e,t,n){var r=t;if(n===1?r+=e.position:n===2&&Q.isFile(e.node.mode)&&(r+=e.node.usedBytes),r<0)throw new Q.ErrnoError(28);return r},mmap(e,t,n,r,i){if(!Q.isFile(e.node.mode))throw new Q.ErrnoError(43);var a,o,s=e.node.contents;if(!(i&2)&&s.buffer===F.buffer)o=!1,a=s.byteOffset;else{if(o=!0,a=Y(t),!a)throw new Q.ErrnoError(48);s&&((n>0||n+t<s.length)&&(s=s.subarray?s.subarray(n,n+t):Array.prototype.slice.call(s,n,n+t)),F.set(s,a))}return{ptr:a,allocated:o}},msync(e,t,n,r,i){return X.stream_ops.write(e,t,0,r,n,!1),0}}},ge=e=>{if(typeof e!=`string`)return e;var t={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090}[e];if(t===void 0)throw Error(`Unknown file open mode: ${e}`);return t},_e=e=>(typeof e==`string`&&(e=de(e,!0)),e.subarray||(e=new Uint8Array(e)),e),ve=(e,t)=>{var n=0;return e&&(n|=365),t&&(n|=146),n},ye=async e=>{var t=await l(e);return new Uint8Array(t)},be=(...e)=>Q.createDataFile(...e),Z=e=>e,xe=0,Se=null,Ce=e=>{if(xe--,n.monitorRunDependencies?.(xe),xe==0&&Se){var t=Se;Se=null,t()}},we=e=>{xe++,n.monitorRunDependencies?.(xe)},Te=[],Ee=async(e,t)=>{typeof Browser<`u`&&Browser.init();for(var n of Te)if(n.canHandle(t))return n.handle(e,t);return e},De=async(e,t,n,r,i,a,o,s)=>{var c=t?G.resolve(W.join2(e,t)):e,l=Z(`cp ${c}`);we(l);try{var u=n;typeof n==`string`&&(u=await ye(n)),u=await Ee(u,c),s?.(),a||be(e,t,u,r,i,o)}finally{Ce(l)}},Oe=(e,t,n,r,i,a,o,s,c,l)=>{De(e,t,n,r,i,s,c,l).then(a).catch(o)},Q={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:`/`,initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,ErrnoError:class{name=`ErrnoError`;constructor(e){this.errno=e}},FSStream:class{shared={};get object(){return this.node}set object(e){this.node=e}get isRead(){return(this.flags&2097155)!=1}get isWrite(){return!!(this.flags&2097155)}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(e){this.shared.flags=e}get position(){return this.shared.position}set position(e){this.shared.position=e}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(e,t,n,r){e||=this,this.parent=e,this.mount=e.mount,this.id=Q.nextInode++,this.name=t,this.mode=n,this.rdev=r,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(e){e?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(e){e?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return Q.isDir(this.mode)}get isDevice(){return Q.isChrdev(this.mode)}},lookupPath(e,t={}){if(!e)throw new Q.ErrnoError(44);t.follow_mount??=!0,W.isAbs(e)||(e=Q.cwd()+`/`+e);linkloop:for(var n=0;n<40;n++){for(var r=e.split(`/`).filter(e=>!!e),i=Q.root,a=`/`,o=0;o<r.length;o++){var s=o===r.length-1;if(s&&t.parent)break;if(r[o]!==`.`){if(r[o]===`..`){if(a=W.dirname(a),Q.isRoot(i)){e=a+`/`+r.slice(o+1).join(`/`),n--;continue linkloop}i=i.parent;continue}a=W.join2(a,r[o]);try{i=Q.lookupNode(i,r[o])}catch(e){if(e?.errno===44&&s&&t.noent_okay)return{path:a};throw e}if(Q.isMountpoint(i)&&(!s||t.follow_mount)&&(i=i.mounted.root),Q.isLink(i.mode)&&(!s||t.follow)){if(!i.node_ops.readlink)throw new Q.ErrnoError(52);var c=i.node_ops.readlink(i);W.isAbs(c)||(c=W.dirname(a)+`/`+c),e=c+`/`+r.slice(o+1).join(`/`);continue linkloop}}}return{path:a,node:i}}throw new Q.ErrnoError(32)},getPath(e){for(var t;;){if(Q.isRoot(e)){var n=e.mount.mountpoint;return t?n[n.length-1]===`/`?n+t:`${n}/${t}`:n}t=t?`${e.name}/${t}`:e.name,e=e.parent}},hashName(e,t){for(var n=0,r=0;r<t.length;r++)n=(n<<5)-n+t.charCodeAt(r)|0;return(e+n>>>0)%Q.nameTable.length},hashAddNode(e){var t=Q.hashName(e.parent.id,e.name);e.name_next=Q.nameTable[t],Q.nameTable[t]=e},hashRemoveNode(e){var t=Q.hashName(e.parent.id,e.name);if(Q.nameTable[t]===e)Q.nameTable[t]=e.name_next;else for(var n=Q.nameTable[t];n;){if(n.name_next===e){n.name_next=e.name_next;break}n=n.name_next}},lookupNode(e,t){var n=Q.mayLookup(e);if(n)throw new Q.ErrnoError(n);for(var r=Q.hashName(e.id,t),i=Q.nameTable[r];i;i=i.name_next){var a=i.name;if(i.parent.id===e.id&&a===t)return i}return Q.lookup(e,t)},createNode(e,t,n,r){var i=new Q.FSNode(e,t,n,r);return Q.hashAddNode(i),i},destroyNode(e){Q.hashRemoveNode(e)},isRoot(e){return e===e.parent},isMountpoint(e){return!!e.mounted},isFile(e){return(e&61440)==32768},isDir(e){return(e&61440)==16384},isLink(e){return(e&61440)==40960},isChrdev(e){return(e&61440)==8192},isBlkdev(e){return(e&61440)==24576},isFIFO(e){return(e&61440)==4096},isSocket(e){return(e&49152)==49152},flagsToPermissionString(e){var t=[`r`,`w`,`rw`][e&3];return e&512&&(t+=`w`),t},nodePermissions(e,t){return Q.ignorePermissions?0:t.includes(`r`)&&!(e.mode&292)||t.includes(`w`)&&!(e.mode&146)||t.includes(`x`)&&!(e.mode&73)?2:0},mayLookup(e){return Q.isDir(e.mode)?Q.nodePermissions(e,`x`)||(e.node_ops.lookup?0:2):54},mayCreate(e,t){if(!Q.isDir(e.mode))return 54;try{return Q.lookupNode(e,t),20}catch{}return Q.nodePermissions(e,`wx`)},mayDelete(e,t,n){var r;try{r=Q.lookupNode(e,t)}catch(e){return e.errno}var i=Q.nodePermissions(e,`wx`);if(i)return i;if(n){if(!Q.isDir(r.mode))return 54;if(Q.isRoot(r)||Q.getPath(r)===Q.cwd())return 10}else if(Q.isDir(r.mode))return 31;return 0},mayOpen(e,t){if(!e)return 44;if(Q.isLink(e.mode))return 32;var n=Q.flagsToPermissionString(t);return Q.isDir(e.mode)&&(n!==`r`||t&576)?31:Q.nodePermissions(e,n)},checkOpExists(e,t){if(!e)throw new Q.ErrnoError(t);return e},MAX_OPEN_FDS:4096,nextfd(){for(var e=0;e<=Q.MAX_OPEN_FDS;e++)if(!Q.streams[e])return e;throw new Q.ErrnoError(33)},getStreamChecked(e){var t=Q.getStream(e);if(!t)throw new Q.ErrnoError(8);return t},getStream:e=>Q.streams[e],createStream(e,t=-1){return e=Object.assign(new Q.FSStream,e),t==-1&&(t=Q.nextfd()),e.fd=t,Q.streams[t]=e,e},closeStream(e){Q.streams[e]=null},dupStream(e,t=-1){var n=Q.createStream(e,t);return n.stream_ops?.dup?.(n),n},doSetAttr(e,t,n){var r=e?.stream_ops.setattr,i=r?e:t;r??=t.node_ops.setattr,Q.checkOpExists(r,63),r(i,n)},chrdev_stream_ops:{open(e){e.stream_ops=Q.getDevice(e.node.rdev).stream_ops,e.stream_ops.open?.(e)},llseek(){throw new Q.ErrnoError(70)}},major:e=>e>>8,minor:e=>e&255,makedev:(e,t)=>e<<8|t,registerDevice(e,t){Q.devices[e]={stream_ops:t}},getDevice:e=>Q.devices[e],getMounts(e){for(var t=[],n=[e];n.length;){var r=n.pop();t.push(r),n.push(...r.mounts)}return t},syncfs(e,t){typeof e==`function`&&(t=e,e=!1),Q.syncFSRequests++,Q.syncFSRequests>1&&f(`warning: ${Q.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var n=Q.getMounts(Q.root.mount),r=0;function i(e){return Q.syncFSRequests--,t(e)}function a(e){if(e)return a.errored?void 0:(a.errored=!0,i(e));++r>=n.length&&i(null)}for(var o of n)o.type.syncfs?o.type.syncfs(o,e,a):a(null)},mount(e,t,n){var r=n===`/`,i=!n,a;if(r&&Q.root)throw new Q.ErrnoError(10);if(!r&&!i){var o=Q.lookupPath(n,{follow_mount:!1});if(n=o.path,a=o.node,Q.isMountpoint(a))throw new Q.ErrnoError(10);if(!Q.isDir(a.mode))throw new Q.ErrnoError(54)}var s={type:e,opts:t,mountpoint:n,mounts:[]},c=e.mount(s);return c.mount=s,s.root=c,r?Q.root=c:a&&(a.mounted=s,a.mount&&a.mount.mounts.push(s)),c},unmount(e){var t=Q.lookupPath(e,{follow_mount:!1});if(!Q.isMountpoint(t.node))throw new Q.ErrnoError(28);var n=t.node,r=n.mounted,i=Q.getMounts(r);for(var[a,o]of Object.entries(Q.nameTable))for(;o;){var s=o.name_next;i.includes(o.mount)&&Q.destroyNode(o),o=s}n.mounted=null;var c=n.mount.mounts.indexOf(r);n.mount.mounts.splice(c,1)},lookup(e,t){return e.node_ops.lookup(e,t)},mknod(e,t,n){var r=Q.lookupPath(e,{parent:!0}).node,i=W.basename(e);if(!i)throw new Q.ErrnoError(28);if(i===`.`||i===`..`)throw new Q.ErrnoError(20);var a=Q.mayCreate(r,i);if(a)throw new Q.ErrnoError(a);if(!r.node_ops.mknod)throw new Q.ErrnoError(63);return r.node_ops.mknod(r,i,t,n)},statfs(e){return Q.statfsNode(Q.lookupPath(e,{follow:!0}).node)},statfsStream(e){return Q.statfsNode(e.node)},statfsNode(e){var t={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:Q.nextInode,ffree:Q.nextInode-1,fsid:42,flags:2,namelen:255};return e.node_ops.statfs&&Object.assign(t,e.node_ops.statfs(e.mount.opts.root)),t},create(e,t=438){return t&=4095,t|=32768,Q.mknod(e,t,0)},mkdir(e,t=511){return t&=1023,t|=16384,Q.mknod(e,t,0)},mkdirTree(e,t){var n=e.split(`/`),r=``;for(var i of n)if(i){(r||W.isAbs(e))&&(r+=`/`),r+=i;try{Q.mkdir(r,t)}catch(e){if(e.errno!=20)throw e}}},mkdev(e,t,n){return n===void 0&&(n=t,t=438),t|=8192,Q.mknod(e,t,n)},symlink(e,t){if(!G.resolve(e))throw new Q.ErrnoError(44);var n=Q.lookupPath(t,{parent:!0}).node;if(!n)throw new Q.ErrnoError(44);var r=W.basename(t),i=Q.mayCreate(n,r);if(i)throw new Q.ErrnoError(i);if(!n.node_ops.symlink)throw new Q.ErrnoError(63);return n.node_ops.symlink(n,r,e)},rename(e,t){var n=W.dirname(e),r=W.dirname(t),i=W.basename(e),a=W.basename(t),o=Q.lookupPath(e,{parent:!0}),s=o.node,c;if(o=Q.lookupPath(t,{parent:!0}),c=o.node,!s||!c)throw new Q.ErrnoError(44);if(s.mount!==c.mount)throw new Q.ErrnoError(75);var l=Q.lookupNode(s,i),u=G.relative(e,r);if(u.charAt(0)!==`.`)throw new Q.ErrnoError(28);if(u=G.relative(t,n),u.charAt(0)!==`.`)throw new Q.ErrnoError(55);var d;try{d=Q.lookupNode(c,a)}catch{}if(l!==d){var f=Q.isDir(l.mode),p=Q.mayDelete(s,i,f);if(p||(p=d?Q.mayDelete(c,a,f):Q.mayCreate(c,a),p))throw new Q.ErrnoError(p);if(!s.node_ops.rename)throw new Q.ErrnoError(63);if(Q.isMountpoint(l)||d&&Q.isMountpoint(d))throw new Q.ErrnoError(10);if(c!==s&&(p=Q.nodePermissions(s,`w`),p))throw new Q.ErrnoError(p);Q.hashRemoveNode(l);try{s.node_ops.rename(l,c,a),l.parent=c}catch(e){throw e}finally{Q.hashAddNode(l)}}},rmdir(e){var t=Q.lookupPath(e,{parent:!0}).node,n=W.basename(e),r=Q.lookupNode(t,n),i=Q.mayDelete(t,n,!0);if(i)throw new Q.ErrnoError(i);if(!t.node_ops.rmdir)throw new Q.ErrnoError(63);if(Q.isMountpoint(r))throw new Q.ErrnoError(10);t.node_ops.rmdir(t,n),Q.destroyNode(r)},readdir(e){var t=Q.lookupPath(e,{follow:!0}).node;return Q.checkOpExists(t.node_ops.readdir,54)(t)},unlink(e){var t=Q.lookupPath(e,{parent:!0}).node;if(!t)throw new Q.ErrnoError(44);var n=W.basename(e),r=Q.lookupNode(t,n),i=Q.mayDelete(t,n,!1);if(i)throw new Q.ErrnoError(i);if(!t.node_ops.unlink)throw new Q.ErrnoError(63);if(Q.isMountpoint(r))throw new Q.ErrnoError(10);t.node_ops.unlink(t,n),Q.destroyNode(r)},readlink(e){var t=Q.lookupPath(e).node;if(!t)throw new Q.ErrnoError(44);if(!t.node_ops.readlink)throw new Q.ErrnoError(28);return t.node_ops.readlink(t)},stat(e,t){var n=Q.lookupPath(e,{follow:!t}).node;return Q.checkOpExists(n.node_ops.getattr,63)(n)},fstat(e){var t=Q.getStreamChecked(e),n=t.node,r=t.stream_ops.getattr,i=r?t:n;return r??=n.node_ops.getattr,Q.checkOpExists(r,63),r(i)},lstat(e){return Q.stat(e,!0)},doChmod(e,t,n,r){Q.doSetAttr(e,t,{mode:n&4095|t.mode&-4096,ctime:Date.now(),dontFollow:r})},chmod(e,t,n){var r=typeof e==`string`?Q.lookupPath(e,{follow:!n}).node:e;Q.doChmod(null,r,t,n)},lchmod(e,t){Q.chmod(e,t,!0)},fchmod(e,t){var n=Q.getStreamChecked(e);Q.doChmod(n,n.node,t,!1)},doChown(e,t,n){Q.doSetAttr(e,t,{timestamp:Date.now(),dontFollow:n})},chown(e,t,n,r){var i=typeof e==`string`?Q.lookupPath(e,{follow:!r}).node:e;Q.doChown(null,i,r)},lchown(e,t,n){Q.chown(e,t,n,!0)},fchown(e,t,n){var r=Q.getStreamChecked(e);Q.doChown(r,r.node,!1)},doTruncate(e,t,n){if(Q.isDir(t.mode))throw new Q.ErrnoError(31);if(!Q.isFile(t.mode))throw new Q.ErrnoError(28);var r=Q.nodePermissions(t,`w`);if(r)throw new Q.ErrnoError(r);Q.doSetAttr(e,t,{size:n,timestamp:Date.now()})},truncate(e,t){if(t<0)throw new Q.ErrnoError(28);var n=typeof e==`string`?Q.lookupPath(e,{follow:!0}).node:e;Q.doTruncate(null,n,t)},ftruncate(e,t){var n=Q.getStreamChecked(e);if(t<0||!(n.flags&2097155))throw new Q.ErrnoError(28);Q.doTruncate(n,n.node,t)},utime(e,t,n){var r=Q.lookupPath(e,{follow:!0}).node;Q.checkOpExists(r.node_ops.setattr,63)(r,{atime:t,mtime:n})},open(e,t,n=438){if(e===``)throw new Q.ErrnoError(44);t=ge(t),n=t&64?n&4095|32768:0;var r,i;if(typeof e==`object`)r=e;else{i=e.endsWith(`/`);var a=Q.lookupPath(e,{follow:!(t&131072),noent_okay:!0});r=a.node,e=a.path}var o=!1;if(t&64){if(r){if(t&128)throw new Q.ErrnoError(20)}else if(i)throw new Q.ErrnoError(31);else r=Q.mknod(e,n|511,0),o=!0}if(!r)throw new Q.ErrnoError(44);if(Q.isChrdev(r.mode)&&(t&=-513),t&65536&&!Q.isDir(r.mode))throw new Q.ErrnoError(54);if(!o){var s=Q.mayOpen(r,t);if(s)throw new Q.ErrnoError(s)}t&512&&!o&&Q.truncate(r,0),t&=-131713;var c=Q.createStream({node:r,path:Q.getPath(r),flags:t,seekable:!0,position:0,stream_ops:r.stream_ops,ungotten:[],error:!1});return c.stream_ops.open&&c.stream_ops.open(c),o&&Q.chmod(r,n&511),c},close(e){if(Q.isClosed(e))throw new Q.ErrnoError(8);e.getdents&&=null;try{e.stream_ops.close&&e.stream_ops.close(e)}catch(e){throw e}finally{Q.closeStream(e.fd)}e.fd=null},isClosed(e){return e.fd===null},llseek(e,t,n){if(Q.isClosed(e))throw new Q.ErrnoError(8);if(!e.seekable||!e.stream_ops.llseek)throw new Q.ErrnoError(70);if(n!=0&&n!=1&&n!=2)throw new Q.ErrnoError(28);return e.position=e.stream_ops.llseek(e,t,n),e.ungotten=[],e.position},read(e,t,n,r,i){if(r<0||i<0)throw new Q.ErrnoError(28);if(Q.isClosed(e)||(e.flags&2097155)==1)throw new Q.ErrnoError(8);if(Q.isDir(e.node.mode))throw new Q.ErrnoError(31);if(!e.stream_ops.read)throw new Q.ErrnoError(28);var a=i!==void 0;if(!a)i=e.position;else if(!e.seekable)throw new Q.ErrnoError(70);var o=e.stream_ops.read(e,t,n,r,i);return a||(e.position+=o),o},write(e,t,n,r,i,a){if(r<0||i<0)throw new Q.ErrnoError(28);if(Q.isClosed(e)||!(e.flags&2097155))throw new Q.ErrnoError(8);if(Q.isDir(e.node.mode))throw new Q.ErrnoError(31);if(!e.stream_ops.write)throw new Q.ErrnoError(28);e.seekable&&e.flags&1024&&Q.llseek(e,0,2);var o=i!==void 0;if(!o)i=e.position;else if(!e.seekable)throw new Q.ErrnoError(70);var s=e.stream_ops.write(e,t,n,r,i,a);return o||(e.position+=s),s},mmap(e,t,n,r,i){if(r&2&&!(i&2)&&(e.flags&2097155)!=2||(e.flags&2097155)==1)throw new Q.ErrnoError(2);if(!e.stream_ops.mmap)throw new Q.ErrnoError(43);if(!t)throw new Q.ErrnoError(28);return e.stream_ops.mmap(e,t,n,r,i)},msync(e,t,n,r,i){return e.stream_ops.msync?e.stream_ops.msync(e,t,n,r,i):0},ioctl(e,t,n){if(!e.stream_ops.ioctl)throw new Q.ErrnoError(59);return e.stream_ops.ioctl(e,t,n)},readFile(e,t={}){t.flags=t.flags||0,t.encoding=t.encoding||`binary`,t.encoding!==`utf8`&&t.encoding!==`binary`&&w(`Invalid encoding type "${t.encoding}"`);var n=Q.open(e,t.flags),r=Q.stat(e).size,i=new Uint8Array(r);return Q.read(n,i,0,r,0),t.encoding===`utf8`&&(i=K(i)),Q.close(n),i},writeFile(e,t,n={}){n.flags=n.flags||577;var r=Q.open(e,n.flags,n.mode);t=_e(t),Q.write(r,t,0,t.byteLength,void 0,n.canOwn),Q.close(r)},cwd:()=>Q.currentPath,chdir(e){var t=Q.lookupPath(e,{follow:!0});if(t.node===null)throw new Q.ErrnoError(44);if(!Q.isDir(t.node.mode))throw new Q.ErrnoError(54);var n=Q.nodePermissions(t.node,`x`);if(n)throw new Q.ErrnoError(n);Q.currentPath=t.path},createDefaultDirectories(){Q.mkdir(`/tmp`),Q.mkdir(`/home`),Q.mkdir(`/home/web_user`)},createDefaultDevices(){Q.mkdir(`/dev`),Q.registerDevice(Q.makedev(1,3),{read:()=>0,write:(e,t,n,r,i)=>r,llseek:()=>0}),Q.mkdev(`/dev/null`,Q.makedev(1,3)),pe.register(Q.makedev(5,0),pe.default_tty_ops),pe.register(Q.makedev(6,0),pe.default_tty1_ops),Q.mkdev(`/dev/tty`,Q.makedev(5,0)),Q.mkdev(`/dev/tty1`,Q.makedev(6,0));var e=new Uint8Array(1024),t=0,n=()=>(t===0&&(se(e),t=e.byteLength),e[--t]);Q.createDevice(`/dev`,`random`,n),Q.createDevice(`/dev`,`urandom`,n),Q.mkdir(`/dev/shm`),Q.mkdir(`/dev/shm/tmp`)},createSpecialDirectories(){Q.mkdir(`/proc`);var e=Q.mkdir(`/proc/self`);Q.mkdir(`/proc/self/fd`),Q.mount({mount(){var t=Q.createNode(e,`fd`,16895,73);return t.stream_ops={llseek:X.stream_ops.llseek},t.node_ops={lookup(e,t){var n=+t,r=Q.getStreamChecked(n),i={parent:null,mount:{mountpoint:`fake`},node_ops:{readlink:()=>r.path},id:n+1};return i.parent=i,i},readdir(){return Array.from(Q.streams.entries()).filter(([e,t])=>t).map(([e,t])=>e.toString())}},t}},{},`/proc/self/fd`)},createStandardStreams(e,t,n){e?Q.createDevice(`/dev`,`stdin`,e):Q.symlink(`/dev/tty`,`/dev/stdin`),t?Q.createDevice(`/dev`,`stdout`,null,t):Q.symlink(`/dev/tty`,`/dev/stdout`),n?Q.createDevice(`/dev`,`stderr`,null,n):Q.symlink(`/dev/tty1`,`/dev/stderr`),Q.open(`/dev/stdin`,0),Q.open(`/dev/stdout`,1),Q.open(`/dev/stderr`,1)},staticInit(){Q.nameTable=Array(4096),Q.mount(X,{},`/`),Q.createDefaultDirectories(),Q.createDefaultDevices(),Q.createSpecialDirectories(),Q.filesystems={MEMFS:X}},init(e,t,r){Q.initialized=!0,e??=n.stdin,t??=n.stdout,r??=n.stderr,Q.createStandardStreams(e,t,r)},quit(){Q.initialized=!1;for(var e of Q.streams)e&&Q.close(e)},findObject(e,t){var n=Q.analyzePath(e,t);return n.exists?n.object:null},analyzePath(e,t){try{var n=Q.lookupPath(e,{follow:!t});e=n.path}catch{}var r={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var n=Q.lookupPath(e,{parent:!0});r.parentExists=!0,r.parentPath=n.path,r.parentObject=n.node,r.name=W.basename(e),n=Q.lookupPath(e,{follow:!t}),r.exists=!0,r.path=n.path,r.object=n.node,r.name=n.node.name,r.isRoot=n.path===`/`}catch(e){r.error=e.errno}return r},createPath(e,t,n,r){e=typeof e==`string`?e:Q.getPath(e);for(var i=t.split(`/`).reverse();i.length;){var a=i.pop();if(a){var o=W.join2(e,a);try{Q.mkdir(o)}catch(e){if(e.errno!=20)throw e}e=o}}return o},createFile(e,t,n,r,i){var a=W.join2(typeof e==`string`?e:Q.getPath(e),t),o=ve(r,i);return Q.create(a,o)},createDataFile(e,t,n,r,i,a){var o=t;e&&(e=typeof e==`string`?e:Q.getPath(e),o=t?W.join2(e,t):e);var s=ve(r,i),c=Q.create(o,s);if(n){n=_e(n),Q.chmod(c,s|146);var l=Q.open(c,577);Q.write(l,n,0,n.length,0,a),Q.close(l),Q.chmod(c,s)}},createDevice(e,t,n,r){var i=W.join2(typeof e==`string`?e:Q.getPath(e),t),a=ve(!!n,!!r);Q.createDevice.major??=64;var o=Q.makedev(Q.createDevice.major++,0);return Q.registerDevice(o,{open(e){e.seekable=!1},close(e){r?.buffer?.length&&r(10)},read(e,t,r,i,a){for(var o=0,s=0;s<i;s++){var c;try{c=n()}catch{throw new Q.ErrnoError(29)}if(c===void 0&&o===0)throw new Q.ErrnoError(6);if(c==null)break;o++,t[r+s]=c}return o&&(e.node.atime=Date.now()),o},write(e,t,n,i,a){for(var o=0;o<i;o++)try{r(t[n+o])}catch{throw new Q.ErrnoError(29)}return i&&(e.node.mtime=e.node.ctime=Date.now()),o}}),Q.mkdev(i,a,o)},forceLoadFile(e){if(e.isDevice||e.isFolder||e.link||e.contents)return!0;if(globalThis.XMLHttpRequest)w(`Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.`);else try{e.contents=u(e.url)}catch{throw new Q.ErrnoError(29)}},createLazyFile(e,t,n,r,a){class o{lengthKnown=!1;chunks=[];get(e){if(!(e>this.length-1||e<0)){var t=e%this.chunkSize,n=e/this.chunkSize|0;return this.getter(n)[t]}}setDataGetter(e){this.getter=e}cacheLength(){var e=new XMLHttpRequest;e.open(`HEAD`,n,!1),e.send(null),e.status>=200&&e.status<300||e.status===304||w(`Couldn't load `+n+`. Status: `+e.status);var t=Number(e.getResponseHeader(`Content-length`)),r,i=(r=e.getResponseHeader(`Accept-Ranges`))&&r===`bytes`,a=(r=e.getResponseHeader(`Content-Encoding`))&&r===`gzip`,o=1048576;i||(o=t);var s=(e,r)=>{e>r&&w(`invalid range (`+e+`, `+r+`) or no bytes requested!`),r>t-1&&w(`only `+t+` bytes available! programmer error!`);var i=new XMLHttpRequest;return i.open(`GET`,n,!1),t!==o&&i.setRequestHeader(`Range`,`bytes=`+e+`-`+r),i.responseType=`arraybuffer`,i.overrideMimeType&&i.overrideMimeType(`text/plain; charset=x-user-defined`),i.send(null),i.status>=200&&i.status<300||i.status===304||w(`Couldn't load `+n+`. Status: `+i.status),i.response===void 0?de(i.responseText||``,!0):new Uint8Array(i.response||[])},c=this;c.setDataGetter(e=>{var n=e*o,r=(e+1)*o-1;return r=Math.min(r,t-1),c.chunks[e]===void 0&&(c.chunks[e]=s(n,r)),c.chunks[e]===void 0&&w(`doXHR failed!`),c.chunks[e]}),(a||!t)&&(o=t=1,t=this.getter(0).length,o=t,d(`LazyFiles on gzip forces download of the whole file when length is accessed`)),this._length=t,this._chunkSize=o,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(globalThis.XMLHttpRequest){i||w(`Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc`);var s={isDevice:!1,contents:new o}}else var s={isDevice:!1,url:n};var c=Q.createFile(e,t,s,r,a);s.contents?c.contents=s.contents:s.url&&(c.contents=null,c.url=s.url),Object.defineProperties(c,{usedBytes:{get:function(){return this.contents.length}}});var l={};for(let[e,t]of Object.entries(c.stream_ops))l[e]=(...e)=>(Q.forceLoadFile(c),t(...e));function u(e,t,n,r,i){var a=e.node.contents;if(i>=a.length)return 0;var o=Math.min(a.length-i,r);if(a.slice)for(var s=0;s<o;s++)t[n+s]=a[i+s];else for(var s=0;s<o;s++)t[n+s]=a.get(i+s);return o}return l.read=(e,t,n,r,i)=>(Q.forceLoadFile(c),u(e,t,n,r,i)),l.mmap=(e,t,n,r,i)=>{Q.forceLoadFile(c);var a=Y(t);if(!a)throw new Q.ErrnoError(48);return u(e,F,a,t,n),{ptr:a,allocated:!0}},c.stream_ops=l,c}},ke=(e,t,n)=>{if(!e)return``;var r=le(R,e,t,n);return ce.decode(R.subarray(e,r))},$={calculateAt(e,t,n){if(W.isAbs(t))return t;var r=e===-100?Q.cwd():$.getStreamFromFD(e).path;if(t.length==0){if(!n)throw new Q.ErrnoError(44);return r}return r+`/`+t},writeStat(e,t){I[e>>2]=t.dev,I[e+4>>2]=t.mode,I[e+8>>2]=t.nlink,I[e+12>>2]=t.uid,I[e+16>>2]=t.gid,I[e+20>>2]=t.rdev,P[e+24>>3]=BigInt(t.size),N[e+32>>2]=4096,N[e+36>>2]=t.blocks;var n=t.atime.getTime(),r=t.mtime.getTime(),i=t.ctime.getTime();return P[e+40>>3]=BigInt(Math.floor(n/1e3)),I[e+48>>2]=n%1e3*1e3*1e3,P[e+56>>3]=BigInt(Math.floor(r/1e3)),I[e+64>>2]=r%1e3*1e3*1e3,P[e+72>>3]=BigInt(Math.floor(i/1e3)),I[e+80>>2]=i%1e3*1e3*1e3,P[e+88>>3]=BigInt(t.ino),0},writeStatFs(e,t){I[e+4>>2]=t.bsize,I[e+60>>2]=t.bsize,P[e+8>>3]=BigInt(t.blocks),P[e+16>>3]=BigInt(t.bfree),P[e+24>>3]=BigInt(t.bavail),P[e+32>>3]=BigInt(t.files),P[e+40>>3]=BigInt(t.ffree),I[e+48>>2]=t.fsid,I[e+64>>2]=t.flags,I[e+56>>2]=t.namelen},doMsync(e,t,n,r,i){if(!Q.isFile(t.node.mode))throw new Q.ErrnoError(43);if(r&2)return 0;var a=R.slice(e,e+n);Q.msync(t,a,i,n,r)},getStreamFromFD(e){return Q.getStreamChecked(e)},varargs:void 0,getStr(e){return ke(e)}};function Ae(e,t){try{return e=$.getStr(e),Q.chmod(e,t),0}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return-e.errno}}function je(e,t,n,r){try{if(t=$.getStr(t),t=$.calculateAt(e,t),n&-8)return-28;var i=Q.lookupPath(t,{follow:!0}).node;if(!i)return-44;var a=``;return n&4&&(a+=`r`),n&2&&(a+=`w`),n&1&&(a+=`x`),a&&Q.nodePermissions(i,a)?-2:0}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return-e.errno}}function Me(e,t){try{return Q.fchmod(e,t),0}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return-e.errno}}function Ne(e,t,n){try{return Q.fchown(e,t,n),0}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return-e.errno}}var Pe=()=>{var e=N[$.varargs>>2];return $.varargs+=4,e},Fe=Pe;function Ie(e,t,n){$.varargs=n;try{var r=$.getStreamFromFD(e);switch(t){case 0:var i=Pe();if(i<0)return-28;for(;Q.streams[i];)i++;return Q.dupStream(r,i).fd;case 1:case 2:return 0;case 3:return r.flags;case 4:var i=Pe();return r.flags|=i,0;case 12:var i=Fe(),a=0;return M[i+a>>1]=2,0;case 13:case 14:return 0}return-28}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return-e.errno}}function Le(e,t){try{return $.writeStat(t,Q.fstat(e))}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return-e.errno}}var Re=9007199254740992,ze=-9007199254740992,Be=e=>e<ze||e>Re?NaN:Number(e);function Ve(e,t){t=Be(t);try{return isNaN(t)?-61:(Q.ftruncate(e,t),0)}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return-e.errno}}var He=(e,t,n)=>J(e,R,t,n);function Ue(e,t){try{if(t===0)return-28;var n=Q.cwd(),r=q(n)+1;return t<r?-68:(He(n,e,t),r)}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return-e.errno}}function We(e,t,n){$.varargs=n;try{var r=$.getStreamFromFD(e);switch(t){case 21509:return r.tty?0:-59;case 21505:if(!r.tty)return-59;if(r.tty.ops.ioctl_tcgets){var i=r.tty.ops.ioctl_tcgets(r),a=Fe();N[a>>2]=i.c_iflag||0,N[a+4>>2]=i.c_oflag||0,N[a+8>>2]=i.c_cflag||0,N[a+12>>2]=i.c_lflag||0;for(var o=0;o<32;o++)F[a+o+17]=i.c_cc[o]||0;return 0}return 0;case 21510:case 21511:case 21512:return r.tty?0:-59;case 21506:case 21507:case 21508:if(!r.tty)return-59;if(r.tty.ops.ioctl_tcsets){for(var a=Fe(),s=N[a>>2],c=N[a+4>>2],l=N[a+8>>2],u=N[a+12>>2],d=[],o=0;o<32;o++)d.push(F[a+o+17]);return r.tty.ops.ioctl_tcsets(r.tty,t,{c_iflag:s,c_oflag:c,c_cflag:l,c_lflag:u,c_cc:d})}return 0;case 21519:if(!r.tty)return-59;var a=Fe();return N[a>>2]=0,0;case 21520:return r.tty?-28:-59;case 21537:case 21531:var a=Fe();return Q.ioctl(r,t,a);case 21523:if(!r.tty)return-59;if(r.tty.ops.ioctl_tiocgwinsz){var f=r.tty.ops.ioctl_tiocgwinsz(r.tty),a=Fe();M[a>>1]=f[0],M[a+2>>1]=f[1]}return 0;case 21524:return r.tty?0:-59;case 21515:return r.tty?0:-59;default:return-28}}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return-e.errno}}function Ge(e,t){try{return e=$.getStr(e),$.writeStat(t,Q.lstat(e))}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return-e.errno}}function Ke(e,t,n){try{return t=$.getStr(t),t=$.calculateAt(e,t),Q.mkdir(t,n,0),0}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return-e.errno}}function qe(e,t,n,r){try{t=$.getStr(t);var i=r&256,a=r&4096;return r&=-6401,t=$.calculateAt(e,t,a),$.writeStat(n,i?Q.lstat(t):Q.stat(t))}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return-e.errno}}function Je(e,t,n,r){$.varargs=r;try{t=$.getStr(t),t=$.calculateAt(e,t);var i=r?Pe():0;return Q.open(t,n,i).fd}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return-e.errno}}function Ye(e,t,n,r){try{if(t=$.getStr(t),t=$.calculateAt(e,t),r<=0)return-28;var i=Q.readlink(t),a=Math.min(r,q(i)),o=F[n+a];return He(i,n,r+1),F[n+a]=o,a}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return-e.errno}}function Xe(e){try{return e=$.getStr(e),Q.rmdir(e),0}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return-e.errno}}function Ze(e,t){try{return e=$.getStr(e),$.writeStat(t,Q.stat(e))}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return-e.errno}}function Qe(e,t,n){try{if(t=$.getStr(t),t=$.calculateAt(e,t),!n)Q.unlink(t);else if(n===512)Q.rmdir(t);else return-28;return 0}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return-e.errno}}var $e=e=>I[e>>2]+N[e+4>>2]*4294967296;function et(e,t,n,r){try{t=$.getStr(t),t=$.calculateAt(e,t,!0);var i=Date.now(),a,o;if(!n)a=i,o=i;else{var s=$e(n),c=N[n+8>>2];a=c==1073741823?i:c==1073741822?null:s*1e3+c/1e6,n+=16,s=$e(n),c=N[n+8>>2],o=c==1073741823?i:c==1073741822?null:s*1e3+c/1e6}return(o??a)!==null&&Q.utime(t,a,o),0}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return-e.errno}}var tt=e=>e%4==0&&(e%100!=0||e%400==0),nt=[0,31,60,91,121,152,182,213,244,274,305,335],rt=[0,31,59,90,120,151,181,212,243,273,304,334],it=e=>(tt(e.getFullYear())?nt:rt)[e.getMonth()]+e.getDate()-1;function at(e,t){e=Be(e);var n=new Date(e*1e3);N[t>>2]=n.getSeconds(),N[t+4>>2]=n.getMinutes(),N[t+8>>2]=n.getHours(),N[t+12>>2]=n.getDate(),N[t+16>>2]=n.getMonth(),N[t+20>>2]=n.getFullYear()-1900,N[t+24>>2]=n.getDay();var r=it(n)|0;N[t+28>>2]=r,N[t+36>>2]=-(n.getTimezoneOffset()*60);var i=new Date(n.getFullYear(),0,1),a=new Date(n.getFullYear(),6,1).getTimezoneOffset(),o=i.getTimezoneOffset(),s=(a!=o&&n.getTimezoneOffset()==Math.min(o,a))|0;N[t+32>>2]=s}function ot(e,t,n,r,i,a,o){i=Be(i);try{var s=$.getStreamFromFD(r),c=Q.mmap(s,e,i,t,n),l=c.ptr;return N[a>>2]=c.allocated,I[o>>2]=l,0}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return-e.errno}}function st(e,t,n,r,i,a){a=Be(a);try{var o=$.getStreamFromFD(i);n&2&&$.doMsync(e,o,t,r,a)}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return-e.errno}}var ct=(e,t,n,r)=>{var i=new Date().getFullYear(),a=new Date(i,0,1),o=new Date(i,6,1),s=a.getTimezoneOffset(),c=o.getTimezoneOffset(),l=Math.max(s,c);I[e>>2]=l*60,N[t>>2]=Number(s!=c);var u=e=>{var t=e>=0?`-`:`+`,n=Math.abs(e);return`UTC${t}${String(Math.floor(n/60)).padStart(2,`0`)}${String(n%60).padStart(2,`0`)}`},d=u(s),f=u(c);c<s?(He(d,n,17),He(f,r,17)):(He(d,r,17),He(f,n,17))},lt=()=>performance.now(),ut=()=>Date.now(),dt=1,ft=e=>e>=0&&e<=3;function pt(e,t,n){if(t=Be(t),!ft(e))return 28;var r;if(e===0)r=ut();else if(dt)r=lt();else return 52;var i=Math.round(r*1e3*1e3);return P[n>>3]=BigInt(i),0}var mt=()=>2147483648,ht=()=>mt(),gt=e=>{var t=(e-U.buffer.byteLength+65535)/65536|0;try{return U.grow(t),y(),1}catch{}},_t=e=>{var t=R.length;e>>>=0;var n=mt();if(e>n)return!1;for(var r=1;r<=4;r*=2){var i=t*(1+.2/r);if(i=Math.min(i,e+100663296),gt(Math.min(n,he(Math.max(e,i),65536))))return!0}return!1},vt={},yt=()=>a||`./this.program`,bt=()=>{if(!bt.strings){var e={USER:`web_user`,LOGNAME:`web_user`,PATH:`/`,PWD:`/`,HOME:`/home/web_user`,LANG:(globalThis.navigator?.language??`C`).replace(`-`,`_`)+`.UTF-8`,_:yt()};for(var t in vt)vt[t]===void 0?delete e[t]:e[t]=vt[t];var n=[];for(var t in e)n.push(`${t}=${e[t]}`);bt.strings=n}return bt.strings},xt=(e,t)=>{var n=0,r=0;for(var i of bt()){var a=t+n;I[e+r>>2]=a,n+=He(i,a,1/0)+1,r+=4}return 0},St=(e,t)=>{var n=bt();I[e>>2]=n.length;var r=0;for(var i of n)r+=q(i)+1;return I[t>>2]=r,0};function Ct(e){try{var t=$.getStreamFromFD(e);return Q.close(t),0}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return e.errno}}function wt(e,t){try{var n=0,r=0,i=0,a=$.getStreamFromFD(e),o=a.tty?2:Q.isDir(a.mode)?3:Q.isLink(a.mode)?7:4;return F[t]=o,M[t+2>>1]=i,P[t+8>>3]=BigInt(n),P[t+16>>3]=BigInt(r),0}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return e.errno}}var Tt=(e,t,n,r)=>{for(var i=0,a=0;a<n;a++){var o=I[t>>2],s=I[t+4>>2];t+=8;var c=Q.read(e,F,o,s,r);if(c<0)return-1;if(i+=c,c<s)break;r!==void 0&&(r+=c)}return i};function Et(e,t,n,r){try{var i=Tt($.getStreamFromFD(e),t,n);return I[r>>2]=i,0}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return e.errno}}function Dt(e,t,n,r){t=Be(t);try{if(isNaN(t))return 61;var i=$.getStreamFromFD(e);return Q.llseek(i,t,n),P[r>>3]=BigInt(i.position),i.getdents&&t===0&&n===0&&(i.getdents=null),0}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return e.errno}}function Ot(e){try{var t=$.getStreamFromFD(e);return t.stream_ops?.fsync?.(t)}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return e.errno}}var kt=(e,t,n,r)=>{for(var i=0,a=0;a<n;a++){var o=I[t>>2],s=I[t+4>>2];t+=8;var c=Q.write(e,F,o,s,r);if(c<0)return-1;if(i+=c,c<s)break;r!==void 0&&(r+=c)}return i};function At(e,t,n,r){try{var i=kt($.getStreamFromFD(e),t,n);return I[r>>2]=i,0}catch(e){if(Q===void 0||e.name!==`ErrnoError`)throw e;return e.errno}}if(Q.createPreloadedFile=Oe,Q.preloadFile=De,Q.staticInit(),b(),n.noExitRuntime&&n.noExitRuntime,n.preloadPlugins&&(Te=n.preloadPlugins),n.print&&(d=n.print),n.printErr&&(f=n.printErr),n.wasmBinary&&(p=n.wasmBinary),n.arguments&&n.arguments,n.thisProgram&&(a=n.thisProgram),n.preInit)for(typeof n.preInit==`function`&&(n.preInit=[n.preInit]);n.preInit.length>0;)n.preInit.shift()();n.wasmMemory=U;var jt;function Mt(e){n._sqlite3_status64=e.sqlite3_status64,n._sqlite3_status=e.sqlite3_status,n._sqlite3_db_status64=e.sqlite3_db_status64,n._sqlite3_msize=e.sqlite3_msize,n._sqlite3_db_status=e.sqlite3_db_status,n._sqlite3_vfs_find=e.sqlite3_vfs_find,n._sqlite3_initialize=e.sqlite3_initialize,n._sqlite3_malloc=e.sqlite3_malloc,n._sqlite3_free=e.sqlite3_free,n._sqlite3_vfs_register=e.sqlite3_vfs_register,n._sqlite3_vfs_unregister=e.sqlite3_vfs_unregister,n._sqlite3_malloc64=e.sqlite3_malloc64,n._sqlite3_realloc=e.sqlite3_realloc,n._sqlite3_realloc64=e.sqlite3_realloc64,n._sqlite3_value_text=e.sqlite3_value_text,n._sqlite3_randomness=e.sqlite3_randomness,n._sqlite3_stricmp=e.sqlite3_stricmp,n._sqlite3_strnicmp=e.sqlite3_strnicmp,n._sqlite3_uri_parameter=e.sqlite3_uri_parameter,n._sqlite3_uri_boolean=e.sqlite3_uri_boolean,n._sqlite3_serialize=e.sqlite3_serialize,n._sqlite3_prepare_v2=e.sqlite3_prepare_v2,n._sqlite3_step=e.sqlite3_step,n._sqlite3_column_int64=e.sqlite3_column_int64,n._sqlite3_reset=e.sqlite3_reset,n._sqlite3_exec=e.sqlite3_exec,n._sqlite3_column_int=e.sqlite3_column_int,n._sqlite3_finalize=e.sqlite3_finalize,n._sqlite3_file_control=e.sqlite3_file_control,n._sqlite3_column_name=e.sqlite3_column_name,n._sqlite3_column_text=e.sqlite3_column_text,n._sqlite3_column_type=e.sqlite3_column_type,n._sqlite3_errmsg=e.sqlite3_errmsg,n._sqlite3_deserialize=e.sqlite3_deserialize,n._sqlite3_clear_bindings=e.sqlite3_clear_bindings,n._sqlite3_value_blob=e.sqlite3_value_blob,n._sqlite3_value_bytes=e.sqlite3_value_bytes,n._sqlite3_value_double=e.sqlite3_value_double,n._sqlite3_value_int=e.sqlite3_value_int,n._sqlite3_value_int64=e.sqlite3_value_int64,n._sqlite3_value_subtype=e.sqlite3_value_subtype,n._sqlite3_value_pointer=e.sqlite3_value_pointer,n._sqlite3_value_type=e.sqlite3_value_type,n._sqlite3_value_nochange=e.sqlite3_value_nochange,n._sqlite3_value_frombind=e.sqlite3_value_frombind,n._sqlite3_value_dup=e.sqlite3_value_dup,n._sqlite3_value_free=e.sqlite3_value_free,n._sqlite3_result_blob=e.sqlite3_result_blob,n._sqlite3_result_error_toobig=e.sqlite3_result_error_toobig,n._sqlite3_result_error_nomem=e.sqlite3_result_error_nomem,n._sqlite3_result_double=e.sqlite3_result_double,n._sqlite3_result_error=e.sqlite3_result_error,n._sqlite3_result_int=e.sqlite3_result_int,n._sqlite3_result_int64=e.sqlite3_result_int64,n._sqlite3_result_null=e.sqlite3_result_null,n._sqlite3_result_pointer=e.sqlite3_result_pointer,n._sqlite3_result_subtype=e.sqlite3_result_subtype,n._sqlite3_result_text=e.sqlite3_result_text,n._sqlite3_result_zeroblob=e.sqlite3_result_zeroblob,n._sqlite3_result_zeroblob64=e.sqlite3_result_zeroblob64,n._sqlite3_result_error_code=e.sqlite3_result_error_code,n._sqlite3_user_data=e.sqlite3_user_data,n._sqlite3_context_db_handle=e.sqlite3_context_db_handle,n._sqlite3_vtab_nochange=e.sqlite3_vtab_nochange,n._sqlite3_vtab_in_first=e.sqlite3_vtab_in_first,n._sqlite3_vtab_in_next=e.sqlite3_vtab_in_next,n._sqlite3_aggregate_context=e.sqlite3_aggregate_context,n._sqlite3_get_auxdata=e.sqlite3_get_auxdata,n._sqlite3_set_auxdata=e.sqlite3_set_auxdata,n._sqlite3_column_count=e.sqlite3_column_count,n._sqlite3_data_count=e.sqlite3_data_count,n._sqlite3_column_blob=e.sqlite3_column_blob,n._sqlite3_column_bytes=e.sqlite3_column_bytes,n._sqlite3_column_double=e.sqlite3_column_double,n._sqlite3_column_value=e.sqlite3_column_value,n._sqlite3_column_decltype=e.sqlite3_column_decltype,n._sqlite3_column_database_name=e.sqlite3_column_database_name,n._sqlite3_column_table_name=e.sqlite3_column_table_name,n._sqlite3_column_origin_name=e.sqlite3_column_origin_name,n._sqlite3_bind_blob=e.sqlite3_bind_blob,n._sqlite3_bind_double=e.sqlite3_bind_double,n._sqlite3_bind_int=e.sqlite3_bind_int,n._sqlite3_bind_int64=e.sqlite3_bind_int64,n._sqlite3_bind_null=e.sqlite3_bind_null,n._sqlite3_bind_pointer=e.sqlite3_bind_pointer,n._sqlite3_bind_text=e.sqlite3_bind_text,n._sqlite3_bind_zeroblob=e.sqlite3_bind_zeroblob,n._sqlite3_bind_parameter_count=e.sqlite3_bind_parameter_count,n._sqlite3_bind_parameter_name=e.sqlite3_bind_parameter_name,n._sqlite3_bind_parameter_index=e.sqlite3_bind_parameter_index,n._sqlite3_db_handle=e.sqlite3_db_handle,n._sqlite3_stmt_readonly=e.sqlite3_stmt_readonly,n._sqlite3_stmt_isexplain=e.sqlite3_stmt_isexplain,n._sqlite3_stmt_explain=e.sqlite3_stmt_explain,n._sqlite3_stmt_busy=e.sqlite3_stmt_busy,n._sqlite3_next_stmt=e.sqlite3_next_stmt,n._sqlite3_stmt_status=e.sqlite3_stmt_status,n._sqlite3_sql=e.sqlite3_sql,n._sqlite3_expanded_sql=e.sqlite3_expanded_sql,n._sqlite3_preupdate_old=e.sqlite3_preupdate_old,n._sqlite3_preupdate_count=e.sqlite3_preupdate_count,n._sqlite3_preupdate_depth=e.sqlite3_preupdate_depth,n._sqlite3_preupdate_blobwrite=e.sqlite3_preupdate_blobwrite,n._sqlite3_preupdate_new=e.sqlite3_preupdate_new,n._sqlite3_value_numeric_type=e.sqlite3_value_numeric_type,n._sqlite3_set_authorizer=e.sqlite3_set_authorizer,n._sqlite3_strglob=e.sqlite3_strglob,n._sqlite3_strlike=e.sqlite3_strlike,n._sqlite3_auto_extension=e.sqlite3_auto_extension,n._sqlite3_cancel_auto_extension=e.sqlite3_cancel_auto_extension,n._sqlite3_reset_auto_extension=e.sqlite3_reset_auto_extension,n._sqlite3_prepare_v3=e.sqlite3_prepare_v3,n._sqlite3_create_module=e.sqlite3_create_module,n._sqlite3_create_module_v2=e.sqlite3_create_module_v2,n._sqlite3_drop_modules=e.sqlite3_drop_modules,n._sqlite3_declare_vtab=e.sqlite3_declare_vtab,n._sqlite3_vtab_on_conflict=e.sqlite3_vtab_on_conflict,n._sqlite3_vtab_collation=e.sqlite3_vtab_collation,n._sqlite3_vtab_in=e.sqlite3_vtab_in,n._sqlite3_vtab_rhs_value=e.sqlite3_vtab_rhs_value,n._sqlite3_vtab_distinct=e.sqlite3_vtab_distinct,n._sqlite3_keyword_name=e.sqlite3_keyword_name,n._sqlite3_keyword_count=e.sqlite3_keyword_count,n._sqlite3_keyword_check=e.sqlite3_keyword_check,n._sqlite3_complete=e.sqlite3_complete,n._sqlite3_libversion=e.sqlite3_libversion,n._sqlite3_libversion_number=e.sqlite3_libversion_number,n._sqlite3_shutdown=e.sqlite3_shutdown,n._sqlite3_last_insert_rowid=e.sqlite3_last_insert_rowid,n._sqlite3_set_last_insert_rowid=e.sqlite3_set_last_insert_rowid,n._sqlite3_changes64=e.sqlite3_changes64,n._sqlite3_changes=e.sqlite3_changes,n._sqlite3_total_changes64=e.sqlite3_total_changes64,n._sqlite3_total_changes=e.sqlite3_total_changes,n._sqlite3_txn_state=e.sqlite3_txn_state,n._sqlite3_close_v2=e.sqlite3_close_v2,n._sqlite3_busy_handler=e.sqlite3_busy_handler,n._sqlite3_progress_handler=e.sqlite3_progress_handler,n._sqlite3_busy_timeout=e.sqlite3_busy_timeout,n._sqlite3_interrupt=e.sqlite3_interrupt,n._sqlite3_is_interrupted=e.sqlite3_is_interrupted,n._sqlite3_create_function=e.sqlite3_create_function,n._sqlite3_create_function_v2=e.sqlite3_create_function_v2,n._sqlite3_create_window_function=e.sqlite3_create_window_function,n._sqlite3_overload_function=e.sqlite3_overload_function,n._sqlite3_trace_v2=e.sqlite3_trace_v2,n._sqlite3_commit_hook=e.sqlite3_commit_hook,n._sqlite3_update_hook=e.sqlite3_update_hook,n._sqlite3_rollback_hook=e.sqlite3_rollback_hook,n._sqlite3_preupdate_hook=e.sqlite3_preupdate_hook,n._sqlite3_set_errmsg=e.sqlite3_set_errmsg,n._sqlite3_error_offset=e.sqlite3_error_offset,n._sqlite3_errcode=e.sqlite3_errcode,n._sqlite3_extended_errcode=e.sqlite3_extended_errcode,n._sqlite3_errstr=e.sqlite3_errstr,n._sqlite3_limit=e.sqlite3_limit,n._sqlite3_open=e.sqlite3_open,n._sqlite3_open_v2=e.sqlite3_open_v2,n._sqlite3_create_collation=e.sqlite3_create_collation,n._sqlite3_create_collation_v2=e.sqlite3_create_collation_v2,n._sqlite3_collation_needed=e.sqlite3_collation_needed,n._sqlite3_get_autocommit=e.sqlite3_get_autocommit,n._sqlite3_table_column_metadata=e.sqlite3_table_column_metadata,n._sqlite3_extended_result_codes=e.sqlite3_extended_result_codes,n._sqlite3_uri_key=e.sqlite3_uri_key,n._sqlite3_uri_int64=e.sqlite3_uri_int64,n._sqlite3_db_name=e.sqlite3_db_name,n._sqlite3_db_filename=e.sqlite3_db_filename,n._sqlite3_db_readonly=e.sqlite3_db_readonly,n._sqlite3_compileoption_used=e.sqlite3_compileoption_used,n._sqlite3_compileoption_get=e.sqlite3_compileoption_get,n._sqlite3session_diff=e.sqlite3session_diff,n._sqlite3session_attach=e.sqlite3session_attach,n._sqlite3session_create=e.sqlite3session_create,n._sqlite3session_delete=e.sqlite3session_delete,n._sqlite3session_table_filter=e.sqlite3session_table_filter,n._sqlite3session_changeset=e.sqlite3session_changeset,n._sqlite3session_changeset_strm=e.sqlite3session_changeset_strm,n._sqlite3session_patchset_strm=e.sqlite3session_patchset_strm,n._sqlite3session_patchset=e.sqlite3session_patchset,n._sqlite3session_enable=e.sqlite3session_enable,n._sqlite3session_indirect=e.sqlite3session_indirect,n._sqlite3session_isempty=e.sqlite3session_isempty,n._sqlite3session_memory_used=e.sqlite3session_memory_used,n._sqlite3session_object_config=e.sqlite3session_object_config,n._sqlite3session_changeset_size=e.sqlite3session_changeset_size,n._sqlite3changeset_start=e.sqlite3changeset_start,n._sqlite3changeset_start_v2=e.sqlite3changeset_start_v2,n._sqlite3changeset_start_strm=e.sqlite3changeset_start_strm,n._sqlite3changeset_start_v2_strm=e.sqlite3changeset_start_v2_strm,n._sqlite3changeset_next=e.sqlite3changeset_next,n._sqlite3changeset_op=e.sqlite3changeset_op,n._sqlite3changeset_pk=e.sqlite3changeset_pk,n._sqlite3changeset_old=e.sqlite3changeset_old,n._sqlite3changeset_new=e.sqlite3changeset_new,n._sqlite3changeset_conflict=e.sqlite3changeset_conflict,n._sqlite3changeset_fk_conflicts=e.sqlite3changeset_fk_conflicts,n._sqlite3changeset_finalize=e.sqlite3changeset_finalize,n._sqlite3changeset_invert=e.sqlite3changeset_invert,n._sqlite3changeset_invert_strm=e.sqlite3changeset_invert_strm,n._sqlite3changeset_apply_v2=e.sqlite3changeset_apply_v2,n._sqlite3changeset_apply_v3=e.sqlite3changeset_apply_v3,n._sqlite3changeset_apply=e.sqlite3changeset_apply,n._sqlite3changeset_apply_v3_strm=e.sqlite3changeset_apply_v3_strm,n._sqlite3changeset_apply_v2_strm=e.sqlite3changeset_apply_v2_strm,n._sqlite3changeset_apply_strm=e.sqlite3changeset_apply_strm,n._sqlite3changegroup_new=e.sqlite3changegroup_new,n._sqlite3changegroup_add=e.sqlite3changegroup_add,n._sqlite3changegroup_output=e.sqlite3changegroup_output,n._sqlite3changegroup_add_strm=e.sqlite3changegroup_add_strm,n._sqlite3changegroup_output_strm=e.sqlite3changegroup_output_strm,n._sqlite3changegroup_delete=e.sqlite3changegroup_delete,n._sqlite3changeset_concat=e.sqlite3changeset_concat,n._sqlite3changeset_concat_strm=e.sqlite3changeset_concat_strm,n._sqlite3session_config=e.sqlite3session_config,n._sqlite3_sourceid=e.sqlite3_sourceid,n._sqlite3__wasm_pstack_ptr=e.sqlite3__wasm_pstack_ptr,n._sqlite3__wasm_pstack_restore=e.sqlite3__wasm_pstack_restore,n._sqlite3__wasm_pstack_alloc=e.sqlite3__wasm_pstack_alloc,n._sqlite3__wasm_pstack_remaining=e.sqlite3__wasm_pstack_remaining,n._sqlite3__wasm_pstack_quota=e.sqlite3__wasm_pstack_quota,n._sqlite3__wasm_test_struct=e.sqlite3__wasm_test_struct,n._sqlite3__wasm_enum_json=e.sqlite3__wasm_enum_json,n._sqlite3__wasm_vfs_unlink=e.sqlite3__wasm_vfs_unlink,n._sqlite3__wasm_db_vfs=e.sqlite3__wasm_db_vfs,n._sqlite3__wasm_db_reset=e.sqlite3__wasm_db_reset,n._sqlite3__wasm_db_export_chunked=e.sqlite3__wasm_db_export_chunked,n._sqlite3__wasm_db_serialize=e.sqlite3__wasm_db_serialize,n._sqlite3__wasm_vfs_create_file=e.sqlite3__wasm_vfs_create_file,n._sqlite3__wasm_posix_create_file=e.sqlite3__wasm_posix_create_file,n._sqlite3__wasm_kvvfsMakeKey=e.sqlite3__wasm_kvvfsMakeKey,n._sqlite3__wasm_kvvfs_methods=e.sqlite3__wasm_kvvfs_methods,n._sqlite3__wasm_vtab_config=e.sqlite3__wasm_vtab_config,n._sqlite3__wasm_db_config_ip=e.sqlite3__wasm_db_config_ip,n._sqlite3__wasm_db_config_pii=e.sqlite3__wasm_db_config_pii,n._sqlite3__wasm_db_config_s=e.sqlite3__wasm_db_config_s,n._sqlite3__wasm_config_i=e.sqlite3__wasm_config_i,n._sqlite3__wasm_config_ii=e.sqlite3__wasm_config_ii,n._sqlite3__wasm_config_j=e.sqlite3__wasm_config_j,n._sqlite3__wasm_qfmt_token=e.sqlite3__wasm_qfmt_token,n._sqlite3__wasm_kvvfs_decode=e.sqlite3__wasm_kvvfs_decode,n._sqlite3__wasm_kvvfs_encode=e.sqlite3__wasm_kvvfs_encode,n._sqlite3__wasm_init_wasmfs=e.sqlite3__wasm_init_wasmfs,n._sqlite3__wasm_test_intptr=e.sqlite3__wasm_test_intptr,n._sqlite3__wasm_test_voidptr=e.sqlite3__wasm_test_voidptr,n._sqlite3__wasm_test_int64_max=e.sqlite3__wasm_test_int64_max,n._sqlite3__wasm_test_int64_min=e.sqlite3__wasm_test_int64_min,n._sqlite3__wasm_test_int64_times2=e.sqlite3__wasm_test_int64_times2,n._sqlite3__wasm_test_int64_minmax=e.sqlite3__wasm_test_int64_minmax,n._sqlite3__wasm_test_int64ptr=e.sqlite3__wasm_test_int64ptr,n._sqlite3__wasm_test_stack_overflow=e.sqlite3__wasm_test_stack_overflow,n._sqlite3__wasm_test_str_hello=e.sqlite3__wasm_test_str_hello,n._sqlite3__wasm_SQLTester_strglob=e.sqlite3__wasm_SQLTester_strglob,n._malloc=e.malloc,n._free=e.free,n._realloc=e.realloc,jt=e.emscripten_builtin_memalign,e._emscripten_stack_restore,e._emscripten_stack_alloc,e.emscripten_stack_get_current,e.__indirect_function_table}var Nt={__syscall_chmod:Ae,__syscall_faccessat:je,__syscall_fchmod:Me,__syscall_fchown32:Ne,__syscall_fcntl64:Ie,__syscall_fstat64:Le,__syscall_ftruncate64:Ve,__syscall_getcwd:Ue,__syscall_ioctl:We,__syscall_lstat64:Ge,__syscall_mkdirat:Ke,__syscall_newfstatat:qe,__syscall_openat:Je,__syscall_readlinkat:Ye,__syscall_rmdir:Xe,__syscall_stat64:Ze,__syscall_unlinkat:Qe,__syscall_utimensat:et,_localtime_js:at,_mmap_js:ot,_munmap_js:st,_tzset_js:ct,clock_time_get:pt,emscripten_date_now:ut,emscripten_get_heap_max:ht,emscripten_get_now:lt,emscripten_resize_heap:_t,environ_get:xt,environ_sizes_get:St,fd_close:Ct,fd_fdstat_get:wt,fd_read:Et,fd_seek:Dt,fd_sync:Ot,fd_write:At,memory:U};function Pt(){if(xe>0){Se=Pt;return}if(x(),xe>0){Se=Pt;return}function e(){n.calledRun=!0,!m&&(S(),h?.(n),n.onRuntimeInitialized?.(),C())}n.setStatus?(n.setStatus(`Running...`),setTimeout(()=>{setTimeout(()=>n.setStatus(``),1),e()},1)):e()}var Ft=await j()
//! Documented elsewhere in this file.
//! Impl for importDb() when its 2nd arg is a function.
//! Documented elsewhere in this file.
;return Pt(),n.runSQLite3PostLoadInit=async function(e,t,n){delete t.runSQLite3PostLoadInit,globalThis.sqlite3ApiBootstrap=async function r(i=globalThis.sqlite3ApiConfig||r.defaultConfig){if(r.sqlite3)return(r.sqlite3.config||console).warn(`sqlite3ApiBootstrap() called multiple times.`,`Config and external initializers are ignored on calls after the first.`),r.sqlite3;let a=(...e)=>Object.assign(Object.create(null),...e),o=a({exports:void 0,memory:void 0,bigIntEnabled:!!globalThis.BigInt64Array,debug:console.debug.bind(console),warn:console.warn.bind(console),error:console.error.bind(console),log:console.log.bind(console),wasmfsOpfsDir:`/opfs`,useStdAlloc:!1},i);Object.assign(o,{allocExportName:o.useStdAlloc?`malloc`:`sqlite3_malloc`,deallocExportName:o.useStdAlloc?`free`:`sqlite3_free`,reallocExportName:o.useStdAlloc?`realloc`:`sqlite3_realloc`}),[`exports`,`memory`,`functionTable`,`wasmfsOpfsDir`].forEach(e=>{typeof o[e]==`function`&&(o[e]=o[e]())});let s=a(),c=a(),l=e=>s.sqlite3_js_rc_str&&s.sqlite3_js_rc_str(e)||`Unknown result code #`+e,u=e=>typeof e==`number`&&e===(e|0)&&e<=2147483647&&e>=-2147483648;class d extends Error{constructor(...e){let t;if(e.length){if(u(e[0])){if(t=e[0],e.length===1)super(l(e[0]));else{let n=l(t);typeof e[1]==`object`?super(n,e[1]):(e[0]=n+`:`,super(e.join(` `)))}}else e.length===2&&typeof e[1]==`object`?super(...e):super(e.join(` `))}this.resultCode=t||s.SQLITE_ERROR,this.name=`SQLite3Error`}}d.toss=(...e)=>{throw new d(...e)};let f=d.toss;o.wasmfsOpfsDir&&!/^\/[^/]+$/.test(o.wasmfsOpfsDir)&&f(`config.wasmfsOpfsDir must be falsy or in the form '/dir-name'.`);let p=function e(t){return e._max||(e._max=BigInt(`0x7fffffffffffffff`),e._min=~e._max),t>=e._min&&t<=e._max},m=e=>e>=-2147483647n-1n&&e<=2147483647n,h=function e(t){return e._min||(e._min=-(2**53-1),e._max=2**53-1),t>=e._min&&t<=e._max},g=e=>e&&e.constructor&&u(e.constructor.BYTES_PER_ELEMENT)?e:!1,_=e=>e&&(e instanceof Uint8Array||e instanceof Int8Array||e instanceof ArrayBuffer),y=e=>e&&(e instanceof Uint8Array||e instanceof Int8Array||e instanceof ArrayBuffer),b=e=>_(e)||f(`Value is not of a supported TypedArray type.`),x=function(e){return y(e)?c.typedArrayToString(e instanceof ArrayBuffer?new Uint8Array(e):e,0,e.length):Array.isArray(e)?e.join(``):(c.isPtr(e)&&(e=c.cstrToJs(e)),e)};class S extends Error{constructor(...e){e.length===2&&typeof e[1]==`object`?super(...e):e.length?super(e.join(` `)):super(`Allocation failed.`),this.resultCode=s.SQLITE_NOMEM,this.name=`WasmAllocError`}}S.toss=(...e)=>{throw new S(...e)},Object.assign(s,{sqlite3_bind_blob:void 0,sqlite3_bind_text:void 0,sqlite3_create_function_v2:(e,t,n,r,i,a,o,s,c)=>{},sqlite3_create_function:(e,t,n,r,i,a,o,s)=>{},sqlite3_create_window_function:(e,t,n,r,i,a,o,s,c,l)=>{},sqlite3_prepare_v3:(e,t,n,r,i,a)=>{},sqlite3_prepare_v2:(e,t,n,r,i)=>{},sqlite3_exec:(e,t,n,r,i)=>{},sqlite3_randomness:(e,t)=>{}});let C={affirmBindableTypedArray:b,flexibleString:x,bigIntFits32:m,bigIntFits64:p,bigIntFitsDouble:h,isBindableTypedArray:_,isInt32:u,isSQLableTypedArray:y,isTypedArray:g,isUIThread:()=>globalThis.window===globalThis&&!!globalThis.document,toss:function(...e){throw Error(e.join(` `))},toss3:f,typedArrayPart:c.typedArrayPart,nu:a,assert:function(e,t){e||C.toss(`Assertion failed:`,t)},affirmDbHeader:function(e){e instanceof ArrayBuffer&&(e=new Uint8Array(e)),15>e.byteLength&&f(`Input does not contain an SQLite3 database header.`);for(let t=0;t<15;++t)`SQLite format 3`.charCodeAt(t)!==e[t]&&f(`Input does not contain an SQLite3 database header.`)},affirmIsDb:function(e){e instanceof ArrayBuffer&&(e=new Uint8Array(e));let t=e.byteLength;(t<512||t%512!=0)&&f(`Byte array size`,t,`is invalid for an SQLite3 db.`),C.affirmDbHeader(e)}};Object.assign(c,{exports:o.exports||f(`Missing API config.exports (WASM module exports).`),memory:o.memory||o.exports.memory||f(`API config object requires a WebAssembly.Memory object`,`in either config.exports.memory (exported)`,`or config.memory (imported).`),pointerSize:typeof o.exports.sqlite3_libversion()==`number`?4:8,bigIntEnabled:!!o.bigIntEnabled,functionTable:o.functionTable,alloc:void 0,realloc:void 0,dealloc:void 0}),c.allocFromTypedArray=function(e){e instanceof ArrayBuffer&&(e=new Uint8Array(e)),b(e);let t=c.alloc(e.byteLength||1);return c.heapForSize(e.constructor).set(e.byteLength?e:[0],Number(t)),t};{let e=o.allocExportName,t=o.deallocExportName,n=o.reallocExportName;for(let r of[e,t,n])c.exports[r]instanceof Function||f(`Missing required exports[`,r,`] function.`);c.alloc=function e(t){return e.impl(t)||S.toss(`Failed to allocate`,t,` bytes.`)},c.alloc.impl=c.exports[e],c.realloc=function e(t,n){let r=e.impl(c.ptr.coerce(t),n);return n?r||S.toss(`Failed to reallocate`,n,` bytes.`):c.ptr.null},c.realloc.impl=c.exports[n],c.dealloc=function e(t){e.impl(c.ptr.coerce(t))},c.dealloc.impl=c.exports[t]}c.compileOptionUsed=function e(t){if(!arguments.length){if(e._result)return e._result;e._opt||=(e._rx=/^([^=]+)=(.+)/,e._rxInt=/^-?\d+$/,function(t,n){let r=e._rx.exec(t);n[0]=r?r[1]:t,n[1]=r?e._rxInt.test(r[2])?+r[2]:r[2]:!0});let t=a(),n=[0,0],r=0,i;for(;i=s.sqlite3_compileoption_get(r++);)e._opt(i,n),t[n[0]]=n[1];return e._result=t}if(Array.isArray(t)){let e=a();return t.forEach(t=>{e[t]=s.sqlite3_compileoption_used(t)}),e}return typeof t==`object`?(Object.keys(t).forEach(e=>{t[e]=s.sqlite3_compileoption_used(e)}),t):typeof t==`string`&&!!s.sqlite3_compileoption_used(t)},c.pstack=a({restore:c.exports.sqlite3__wasm_pstack_restore,alloc:function(e){return typeof e==`string`&&!(e=c.sizeofIR(e))&&S.toss(`Invalid value for pstack.alloc(`,arguments[0],`)`),c.exports.sqlite3__wasm_pstack_alloc(e)||S.toss(`Could not allocate`,e,`bytes from the pstack.`)},allocChunks:function(e,t){typeof t==`string`&&!(t=c.sizeofIR(t))&&S.toss(`Invalid size value for allocChunks(`,arguments[1],`)`);let n=c.pstack.alloc(e*t),r=[n],i=1,a=t;for(;i<e;++i,a+=t)r.push(c.ptr.add(n,a));return r},allocPtr:(e=1,t=!0)=>e===1?c.pstack.alloc(t?8:c.ptr.size):c.pstack.allocChunks(e,t?8:c.ptr.size),call:function(e){let t=c.pstack.pointer;try{return e(w)}finally{c.pstack.restore(t)}}}),Object.defineProperties(c.pstack,{pointer:{configurable:!1,iterable:!0,writeable:!1,get:c.exports.sqlite3__wasm_pstack_ptr},quota:{configurable:!1,iterable:!0,writeable:!1,get:c.exports.sqlite3__wasm_pstack_quota},remaining:{configurable:!1,iterable:!0,writeable:!1,get:c.exports.sqlite3__wasm_pstack_remaining}}),s.sqlite3_randomness=(...e)=>{if(e.length===1&&C.isTypedArray(e[0])&&e[0].BYTES_PER_ELEMENT===1){let t=e[0];if(t.byteLength===0)return c.exports.sqlite3_randomness(0,c.ptr.null),t;let n=c.pstack.pointer;try{let e=t.byteLength,n=0,r=c.exports.sqlite3_randomness,i=c.heap8u(),a=e<512?e:512,o=c.pstack.alloc(a);do{let s=e>a?a:e;r(s,o),t.set(c.typedArrayPart(i,o,c.ptr.add(o,s)),n),e-=s,n+=s}while(e>0)}catch(e){o.error(`Highly unexpected (and ignored!) exception in sqlite3_randomness():`,e)}finally{c.pstack.restore(n)}return t}c.exports.sqlite3_randomness(...e)},s.sqlite3_wasmfs_opfs_dir=function(){if(this.dir!==void 0)return this.dir;let e=o.wasmfsOpfsDir;if(!e||!globalThis.FileSystemHandle||!globalThis.FileSystemDirectoryHandle||!globalThis.FileSystemFileHandle||!c.exports.sqlite3__wasm_init_wasmfs)return this.dir=``;try{return this.dir=e&&c.xCallWrapped(`sqlite3__wasm_init_wasmfs`,`i32`,[`string`],e)===0?e:``}catch{return this.dir=``}}.bind(a()),s.sqlite3_wasmfs_filename_is_persistent=function(e){let t=s.sqlite3_wasmfs_opfs_dir();return t&&e?e.startsWith(t+`/`):!1},s.sqlite3_js_db_uses_vfs=function(e,t,n=0){try{let r=s.sqlite3_vfs_find(t);return r?e?r===s.sqlite3_js_db_vfs(e,n)&&r:r===s.sqlite3_vfs_find(0)&&r:!1}catch{return!1}},s.sqlite3_js_vfs_list=function(){let e=[],t=s.sqlite3_vfs_find(c.ptr.null);for(;t;){let n=new s.sqlite3_vfs(t);e.push(c.cstrToJs(n.$zName)),t=n.$pNext,n.dispose()}return e},s.sqlite3_js_db_export=function(e,t=0){e=c.xWrap.testConvertArg(`sqlite3*`,e),e||f(`Invalid sqlite3* argument.`),c.bigIntEnabled||f(`BigInt support is not enabled.`);let n=c.scopedAllocPush(),r;try{let n=c.scopedAlloc(8+c.ptr.size),i=c.ptr.add(n,8),a=t?c.isPtr(t)?t:c.scopedAllocCString(``+t):c.ptr.null,o=c.exports.sqlite3__wasm_db_serialize(e,a,i,n,0);o&&f(`Database serialization failed with code`,w.capi.sqlite3_js_rc_str(o)),r=c.peekPtr(i);let s=c.peek(n,`i64`);return o=s?c.heap8u().slice(Number(r),Number(r)+Number(s)):new Uint8Array,o}finally{r&&c.exports.sqlite3_free(r),c.scopedAllocPop(n)}},s.sqlite3_js_db_vfs=(e,t=c.ptr.null)=>C.sqlite3__wasm_db_vfs(e,t),s.sqlite3_js_aggregate_context=(e,t)=>s.sqlite3_aggregate_context(e,t)||(t?S.toss(`Cannot allocate`,t,`bytes for sqlite3_aggregate_context()`):0),s.sqlite3_js_posix_create_file=function(e,t,n){let r;t&&c.isPtr(t)?r=t:t instanceof ArrayBuffer||t instanceof Uint8Array?(r=c.allocFromTypedArray(t),(arguments.length<3||!C.isInt32(n)||n<0)&&(n=t.byteLength)):d.toss(`Invalid 2nd argument for sqlite3_js_posix_create_file().`);try{(!C.isInt32(n)||n<0)&&d.toss(`Invalid 3rd argument for sqlite3_js_posix_create_file().`);let t=C.sqlite3__wasm_posix_create_file(e,r,n);t&&d.toss(`Creation of file failed with sqlite3 result code`,s.sqlite3_js_rc_str(t))}finally{r&&r!==t&&c.dealloc(r)}},s.sqlite3_js_vfs_create_file=function(e,t,n,r){o.warn(`sqlite3_js_vfs_create_file() is deprecated and`,`should be avoided because it can lead to C-level crashes.`,`See its documentation for alternatives.`);let i;n?c.isPtr(n)?i=n:(n instanceof ArrayBuffer&&(n=new Uint8Array(n)),n instanceof Uint8Array?(i=c.allocFromTypedArray(n),(arguments.length<4||!C.isInt32(r)||r<0)&&(r=n.byteLength)):d.toss(`Invalid 3rd argument type for sqlite3_js_vfs_create_file().`)):i=0,(!C.isInt32(r)||r<0)&&(i&&i!==n&&c.dealloc(i),d.toss(`Invalid 4th argument for sqlite3_js_vfs_create_file().`));try{let n=C.sqlite3__wasm_vfs_create_file(e,t,i,r);n&&d.toss(`Creation of file failed with sqlite3 result code`,s.sqlite3_js_rc_str(n))}finally{i&&i!==n&&c.dealloc(i)}},s.sqlite3_js_sql_to_string=e=>{if(typeof e==`string`)return e;let t=x(v);return t===v?void 0:t},s.sqlite3_db_config=function(e,t,...n){switch(t){case s.SQLITE_DBCONFIG_ENABLE_FKEY:case s.SQLITE_DBCONFIG_ENABLE_TRIGGER:case s.SQLITE_DBCONFIG_ENABLE_FTS3_TOKENIZER:case s.SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION:case s.SQLITE_DBCONFIG_NO_CKPT_ON_CLOSE:case s.SQLITE_DBCONFIG_ENABLE_QPSG:case s.SQLITE_DBCONFIG_TRIGGER_EQP:case s.SQLITE_DBCONFIG_RESET_DATABASE:case s.SQLITE_DBCONFIG_DEFENSIVE:case s.SQLITE_DBCONFIG_WRITABLE_SCHEMA:case s.SQLITE_DBCONFIG_LEGACY_ALTER_TABLE:case s.SQLITE_DBCONFIG_DQS_DML:case s.SQLITE_DBCONFIG_DQS_DDL:case s.SQLITE_DBCONFIG_ENABLE_VIEW:case s.SQLITE_DBCONFIG_LEGACY_FILE_FORMAT:case s.SQLITE_DBCONFIG_TRUSTED_SCHEMA:case s.SQLITE_DBCONFIG_STMT_SCANSTATUS:case s.SQLITE_DBCONFIG_REVERSE_SCANORDER:case s.SQLITE_DBCONFIG_ENABLE_ATTACH_CREATE:case s.SQLITE_DBCONFIG_ENABLE_ATTACH_WRITE:case s.SQLITE_DBCONFIG_ENABLE_COMMENTS:case s.SQLITE_DBCONFIG_FP_DIGITS:return this.ip||=c.xWrap(`sqlite3__wasm_db_config_ip`,`int`,[`sqlite3*`,`int`,`int`,`*`]),this.ip(e,t,n[0],n[1]||0);case s.SQLITE_DBCONFIG_LOOKASIDE:return this.pii||=c.xWrap(`sqlite3__wasm_db_config_pii`,`int`,[`sqlite3*`,`int`,`*`,`int`,`int`]),this.pii(e,t,n[0],n[1],n[2]);case s.SQLITE_DBCONFIG_MAINDBNAME:return this.s||=c.xWrap(`sqlite3__wasm_db_config_s`,`int`,[`sqlite3*`,`int`,`string:static`]),this.s(e,t,n[0]);default:return s.SQLITE_MISUSE}}.bind(a()),s.sqlite3_value_to_js=function(e,t=!0){let n,r=s.sqlite3_value_type(e);switch(r){case s.SQLITE_INTEGER:c.bigIntEnabled?(n=s.sqlite3_value_int64(e),C.bigIntFitsDouble(n)&&(n=Number(n))):n=s.sqlite3_value_double(e);break;case s.SQLITE_FLOAT:n=s.sqlite3_value_double(e);break;case s.SQLITE_TEXT:n=s.sqlite3_value_text(e);break;case s.SQLITE_BLOB:{let t=s.sqlite3_value_bytes(e),r=s.sqlite3_value_blob(e);t&&!r&&w.WasmAllocError.toss(`Cannot allocate memory for blob argument of`,t,`byte(s)`),n=t?c.heap8u().slice(Number(r),Number(r)+Number(t)):null;break}case s.SQLITE_NULL:n=null;break;default:t&&f(s.SQLITE_MISMATCH,`Unhandled sqlite3_value_type():`,r),n=void 0}return n},s.sqlite3_values_to_js=function(e,t,n=!0){let r,i=[];for(r=0;r<e;++r)i.push(s.sqlite3_value_to_js(c.peekPtr(c.ptr.add(t,c.ptr.size*r)),n));return i},s.sqlite3_result_error_js=function(e,t){t instanceof S?s.sqlite3_result_error_nomem(e):s.sqlite3_result_error(e,``+t,-1)},s.sqlite3_result_js=function(e,t){if(t instanceof Error){s.sqlite3_result_error_js(e,t);return}try{switch(typeof t){case`undefined`:break;case`boolean`:s.sqlite3_result_int(e,+!!t);break;case`bigint`:C.bigIntFits32(t)?s.sqlite3_result_int(e,Number(t)):C.bigIntFitsDouble(t)?s.sqlite3_result_double(e,Number(t)):c.bigIntEnabled?C.bigIntFits64(t)?s.sqlite3_result_int64(e,t):f(`BigInt value`,t.toString(),`is too BigInt for int64.`):f(`BigInt value`,t.toString(),`is too BigInt.`);break;case`number`:{let n;n=C.isInt32(t)?s.sqlite3_result_int:c.bigIntEnabled&&Number.isInteger(t)&&C.bigIntFits64(BigInt(t))?s.sqlite3_result_int64:s.sqlite3_result_double,n(e,t);break}case`string`:{let[n,r]=c.allocCString(t,!0);s.sqlite3_result_text(e,n,r,s.SQLITE_WASM_DEALLOC);break}case`object`:if(t===null){s.sqlite3_result_null(e);break}if(C.isBindableTypedArray(t)){let n=c.allocFromTypedArray(t);s.sqlite3_result_blob(e,n,t.byteLength,s.SQLITE_WASM_DEALLOC);break}default:f(`Don't not how to handle this UDF result value:`,typeof t,t)}}catch(t){s.sqlite3_result_error_js(e,t)}},s.sqlite3_column_js=function(e,t,n=!0){let r=s.sqlite3_column_value(e,t);return r===0?void 0:s.sqlite3_value_to_js(r,n)};{let e=function(e,t,n){n=s[n],this.ptr?c.pokePtr(this.ptr,0):this.ptr=c.allocPtr();let r=n(e,t,this.ptr);if(r)return d.toss(r,arguments[2]+`() failed with code `+r);let i=c.peekPtr(this.ptr);return i?s.sqlite3_value_to_js(i,!0):void 0}.bind(a());s.sqlite3_preupdate_new_js=(t,n)=>e(t,n,`sqlite3_preupdate_new`),s.sqlite3_preupdate_old_js=(t,n)=>e(t,n,`sqlite3_preupdate_old`),s.sqlite3changeset_new_js=(t,n)=>e(t,n,`sqlite3changeset_new`),s.sqlite3changeset_old_js=(t,n)=>e(t,n,`sqlite3changeset_old`)}s.sqlite3_js_retry_busy=function(e,t,n){for(let r=1;r<=e;++r)try{n&&r>1&&n(r);let i=t();if(s.SQLITE_BUSY===i){if(r===e)throw new d(i,[`sqlite3_js_retry_busy() max retry attempts (`,e,`) reached.`].join(``));continue}return i}catch(t){if(r<e&&t instanceof d&&t.resultCode===s.SQLITE_BUSY)continue;throw t}};let w={WasmAllocError:S,SQLite3Error:d,capi:s,util:C,wasm:c,config:o,version:a(),client:void 0,asyncPostInit:async function e(){if(e.isReady instanceof Promise)return e.isReady;let t=this.initializersAsync;delete this.initializersAsync;let n=async()=>(w.__isUnderTest||(delete w.util,delete w.StructBinder,delete w.opfs),w),r=e=>{throw o.error(`an async sqlite3 initializer failed:`,e),e};if(!t||!t.length)return e.isReady=n().catch(r);t=t.map(e=>e instanceof Function?async t=>e(w):e),t.push(n);let i=Promise.resolve(w);for(;t.length;)i=i.then(t.shift());return e.isReady=i.catch(r)}.bind(r),scriptInfo:void 0};n!==void 0&&(w.__isUnderTest=!!n);try{r.initializers.forEach(e=>{e(w)})}catch(e){throw console.error(`sqlite3 bootstrap initializer threw:`,e),e}if(delete r.initializers,r.sqlite3=w,e!==void 0&&(e.debugModule(`sqlite3ApiBootstrap() complete`,w),w.scriptInfo=e),w.__isUnderTest){t!==void 0&&(w.config.emscripten=t);let e=w.scriptInfo?.instantiateWasm;e&&(w.wasm.module=e.module,w.wasm.instance=e.instance,w.wasm.imports=e.imports)}return delete globalThis.sqlite3ApiConfig,delete globalThis.sqlite3ApiBootstrap,delete r.defaultConfig,w.asyncPostInit().then(t=>(e!==void 0&&e.debugModule(`sqlite3.asyncPostInit() complete`,t),delete t.asyncPostInit,delete t.scriptInfo,delete t.emscripten,t))},globalThis.sqlite3ApiBootstrap.initializers=[],globalThis.sqlite3ApiBootstrap.initializersAsync=[],globalThis.sqlite3ApiBootstrap.defaultConfig=Object.create(null),globalThis.sqlite3ApiBootstrap.sqlite3=void 0,globalThis.sqlite3ApiBootstrap.initializers.push(function(e){e.version={libVersion:`3.53.0`,libVersionNumber:3053e3,sourceId:`2026-04-09 11:41:38 4525003a53a7fc63ca75c59b22c79608659ca12f0131f52c18637f829977f20b`,downloadVersion:353e4,scm:{"sha3-256":`4525003a53a7fc63ca75c59b22c79608659ca12f0131f52c18637f829977f20b`,branch:`trunk`,tags:`release major-release version-3.53.0`,datetime:`2026-04-09T11:41:38.498Z`}}}),globalThis.WhWasmUtilInstaller=function(e){e.bigIntEnabled===void 0&&(e.bigIntEnabled=!!globalThis.BigInt64Array);let t=(...e)=>{throw Error(e.join(` `))};if(!e.pointerSize&&!e.pointerIR&&e.alloc&&e.dealloc){let t=e.alloc(1);e.pointerSize=typeof t==`bigint`?8:4,e.dealloc(t)}e.pointerSize&&!e.pointerIR&&(e.pointerIR=e.pointerSize===4?`i32`:`i64`);let n=e.pointerIR??=`i32`,r=e.pointerSize??=n===`i32`?4:n===`i64`?8:0;delete e.pointerSize,delete e.pointerIR,n!==`i32`&&n!==`i64`?t(`Invalid pointerIR:`,n):r!==8&&r!==4&&t(`Invalid pointerSize:`,r);let i=e.bigIntEnabled?e=>BigInt(e||0):e=>t(`BigInt support is disabled in this build.`),a=r===4?e=>Number(e||0):i,o=a(0),s=function(...e){let t=a(0);for(let n of e)t+=a(n);return t};{let i=Object.create(null);Object.defineProperty(e,"ptr",{enumerable:!0,get:()=>i,set:()=>t(`The ptr property is read-only.`)}),(function e(n,r){return Object.defineProperty(i,n,{enumerable:!0,get:()=>r,set:()=>t(`ptr[`+n+`] is read-only.`)}),e})(`null`,o)(`size`,r)(`ir`,n)(`coerce`,a)(`add`,s)(`addn`,n===4?s:(...e)=>Number(s(...e)))}e.exports||Object.defineProperty(e,"exports",{enumerable:!0,configurable:!0,get:()=>e.instance?.exports});let c=Object.create(null);c.heapSize=0,c.memory=null,c.freeFuncIndexes=[],c.scopedAlloc=[],c.scopedAlloc.pushPtr=e=>(c.scopedAlloc[c.scopedAlloc.length-1].push(e),e),c.utf8Decoder=new TextDecoder,c.utf8Encoder=new TextEncoder(`utf-8`),e.sizeofIR=e=>{switch(e){case`i8`:return 1;case`i16`:return 2;case`i32`:case`f32`:case`float`:return 4;case`i64`:case`f64`:case`double`:return 8;case`*`:return r;default:return(``+e).endsWith(`*`)?r:void 0}};let l=function(){if(!c.memory)c.memory=e.memory instanceof WebAssembly.Memory?e.memory:e.exports.memory;else if(c.heapSize===c.memory.buffer.byteLength)return c;let n=c.memory.buffer;return c.HEAP8=new Int8Array(n),c.HEAP8U=new Uint8Array(n),c.HEAP16=new Int16Array(n),c.HEAP16U=new Uint16Array(n),c.HEAP32=new Int32Array(n),c.HEAP32U=new Uint32Array(n),c.HEAP32F=new Float32Array(n),c.HEAP64F=new Float64Array(n),e.bigIntEnabled&&(typeof BigInt64Array<`u`?(c.HEAP64=new BigInt64Array(n),c.HEAP64U=new BigUint64Array(n)):t(`BigInt support is enabled, but the BigInt64Array type is missing.`)),c.heapSize=n.byteLength,c};e.heap8=()=>l().HEAP8,e.heap8u=()=>l().HEAP8U,e.heap16=()=>l().HEAP16,e.heap16u=()=>l().HEAP16U,e.heap32=()=>l().HEAP32,e.heap32u=()=>l().HEAP32U,e.heapForSize=function(n,r=!0){let i=c.memory&&c.heapSize===c.memory.buffer.byteLength?c:l();switch(n){case Int8Array:return i.HEAP8;case Uint8Array:return i.HEAP8U;case Int16Array:return i.HEAP16;case Uint16Array:return i.HEAP16U;case Int32Array:return i.HEAP32;case Uint32Array:return i.HEAP32U;case 8:return r?i.HEAP8U:i.HEAP8;case 16:return r?i.HEAP16U:i.HEAP16;case 32:return r?i.HEAP32U:i.HEAP32;case 64:if(i.HEAP64)return r?i.HEAP64U:i.HEAP64;break;default:if(e.bigIntEnabled){if(n===globalThis.BigUint64Array)return i.HEAP64U;if(n===globalThis.BigInt64Array)return i.HEAP64;break}}t(`Invalid heapForSize() size: expecting 8, 16, 32,`,`or (if BigInt is enabled) 64.`)};let u=e.functionTable;delete e.functionTable,e.functionTable=u?()=>u:()=>e.exports.__indirect_function_table,e.functionEntry=function(t){let n=e.functionTable();return t<n.length?n.get(a(t)):void 0},e.jsFuncToWasm=function e(r,i){if(e._||={sigTypes:Object.assign(Object.create(null),{i:`i32`,p:n,P:n,s:n,j:`i64`,f:`f32`,d:`f64`}),typeCodes:Object.assign(Object.create(null),{f64:124,f32:125,i64:126,i32:127}),uleb128Encode:(e,t,n)=>{n<128?e[t](n):e[t](n%128|128,n>>7)},rxJSig:/^(\w)\((\w*)\)$/,sigParams:t=>{let n=e._.rxJSig.exec(t);return n?n[2]:t.substr(1)},letterType:n=>e._.sigTypes[n]||t(`Invalid signature letter:`,n),pushSigType:(t,n)=>t.push(e._.typeCodes[e._.letterType(n)])},typeof r==`string`){let e=i;i=r,r=e}let a=e._,o=a.sigParams(i),s=[1,96];a.uleb128Encode(s,`push`,o.length);for(let e of o)a.pushSigType(s,e);return i[0]===`v`?s.push(0):(s.push(1),a.pushSigType(s,i[0])),a.uleb128Encode(s,`unshift`,s.length),s.unshift(0,97,115,109,1,0,0,0,1),s.push(2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array(s)),{e:{f:r}}).exports.f};let d=function(n,r,i){if(i&&!c.scopedAlloc.length&&t(`No scopedAllocPush() scope is active.`),typeof n==`string`){let e=r;r=n,n=e}(typeof r!=`string`||!(n instanceof Function))&&t(`Invalid arguments: expecting (function,signature) or (signature,function).`);let o=e.functionTable(),s=a(o.length),l;for(;(l=c.freeFuncIndexes.pop())&&o.get(l);)l=null;l||(l=a(s),o.grow(a(1)));try{return o.set(l,n),i&&c.scopedAlloc.pushPtr(l),l}catch(e){if(!(e instanceof TypeError))throw l===s&&c.freeFuncIndexes.push(s),e}try{let t=e.jsFuncToWasm(n,r);o.set(l,t),i&&c.scopedAlloc.pushPtr(l)}catch(e){throw l===s&&c.freeFuncIndexes.push(s),e}return l};e.installFunction=(e,t)=>d(e,t,!1),e.scopedInstallFunction=(e,t)=>d(e,t,!0),e.uninstallFunction=function(t){if(!t&&o!==t)return;let n=e.functionTable();c.freeFuncIndexes.push(t);let r=n.get(t);return n.set(t,null),r},e.peek=function(e,r=`i8`){r.endsWith(`*`)&&(r=n);let a=c.memory&&c.heapSize===c.memory.buffer.byteLength?c:l(),o=Array.isArray(e)?[]:void 0,s;do{switch(o&&(e=arguments[0].shift()),r){case`i1`:case`i8`:s=a.HEAP8[Number(e)>>0];break;case`i16`:s=a.HEAP16[Number(e)>>1];break;case`i32`:s=a.HEAP32[Number(e)>>2];break;case`float`:case`f32`:s=a.HEAP32F[Number(e)>>2];break;case`double`:case`f64`:s=Number(a.HEAP64F[Number(e)>>3]);break;case`i64`:if(a.HEAP64){s=i(a.HEAP64[Number(e)>>3]);break}default:t(`Invalid type for peek():`,r)}o&&o.push(s)}while(o&&arguments[0].length);return o||s},e.poke=function(e,r,a=`i8`){a.endsWith(`*`)&&(a=n);let o=c.memory&&c.heapSize===c.memory.buffer.byteLength?c:l();for(let n of Array.isArray(e)?e:[e])switch(a){case`i1`:case`i8`:o.HEAP8[Number(n)>>0]=r;continue;case`i16`:o.HEAP16[Number(n)>>1]=r;continue;case`i32`:o.HEAP32[Number(n)>>2]=r;continue;case`float`:case`f32`:o.HEAP32F[Number(n)>>2]=r;continue;case`double`:case`f64`:o.HEAP64F[Number(n)>>3]=r;continue;case`i64`:if(o.HEAP64){o.HEAP64[Number(n)>>3]=i(r);continue}default:t(`Invalid type for poke(): `+a)}return this},e.peekPtr=(...t)=>e.peek(t.length===1?t[0]:t,n),e.pokePtr=(t,r=0)=>e.poke(t,r,n),e.peek8=(...t)=>e.peek(t.length===1?t[0]:t,`i8`),e.poke8=(t,n)=>e.poke(t,n,`i8`),e.peek16=(...t)=>e.peek(t.length===1?t[0]:t,`i16`),e.poke16=(t,n)=>e.poke(t,n,`i16`),e.peek32=(...t)=>e.peek(t.length===1?t[0]:t,`i32`),e.poke32=(t,n)=>e.poke(t,n,`i32`),e.peek64=(...t)=>e.peek(t.length===1?t[0]:t,`i64`),e.poke64=(t,n)=>e.poke(t,n,`i64`),e.peek32f=(...t)=>e.peek(t.length===1?t[0]:t,`f32`),e.poke32f=(t,n)=>e.poke(t,n,`f32`),e.peek64f=(...t)=>e.peek(t.length===1?t[0]:t,`f64`),e.poke64f=(t,n)=>e.poke(t,n,`f64`),e.getMemValue=e.peek,e.getPtrValue=e.peekPtr,e.setMemValue=e.poke,e.setPtrValue=e.pokePtr,e.isPtr32=e=>typeof e==`number`&&e>=0&&e===(e|0),e.isPtr64=t=>typeof t==`bigint`?t>=0:e.isPtr32(t),e.isPtr=r===4?e.isPtr32:e.isPtr64,e.cstrlen=function(t){if(!t||!e.isPtr(t))return null;t=Number(t);let n=l().HEAP8U,r=t;for(;n[r]!==0;++r);return r-t};let f=typeof SharedArrayBuffer>`u`?function(){}:SharedArrayBuffer,p=e=>e.buffer instanceof f;e.isSharedTypedArray=p;let m=(e,t,n)=>(r===8&&(typeof t==`bigint`&&(t=Number(t)),typeof n==`bigint`&&(n=Number(n))),p(e)?e.slice(t,n):e.subarray(t,n));e.typedArrayPart=m;let h=(e,t,n)=>c.utf8Decoder.decode(m(e,t,n));e.typedArrayToString=h,e.cstrToJs=function(t){let n=e.cstrlen(t);return n?h(l().HEAP8U,Number(t),Number(t)+n):n===null?n:``},e.jstrlen=function(e){if(typeof e!=`string`)return null;let t=e.length,n=0;for(let r=0;r<t;++r){let t=e.charCodeAt(r);t>=55296&&t<=57343&&(t=65536+((t&1023)<<10)|e.charCodeAt(++r)&1023),t<=127?++n:n+=t<=2047?2:t<=65535?3:4}return n},e.jstrcpy=function(e,n,r=0,i=-1,a=!0){if((!n||!(n instanceof Int8Array)&&!(n instanceof Uint8Array))&&t(`jstrcpy() target must be an Int8Array or Uint8Array.`),i=Number(i),r=Number(r),i<0&&(i=n.length-r),!(i>0)||!(r>=0))return 0;let o=0,s=e.length,c=r,l=r+i-+!!a;for(;o<s&&r<l;++o){let t=e.charCodeAt(o);if(t>=55296&&t<=57343&&(t=65536+((t&1023)<<10)|e.charCodeAt(++o)&1023),t<=127){if(r>=l)break;n[r++]=t}else if(t<=2047){if(r+1>=l)break;n[r++]=192|t>>6,n[r++]=128|t&63}else if(t<=65535){if(r+2>=l)break;n[r++]=224|t>>12,n[r++]=128|t>>6&63,n[r++]=128|t&63}else{if(r+3>=l)break;n[r++]=240|t>>18,n[r++]=128|t>>12&63,n[r++]=128|t>>6&63,n[r++]=128|t&63}}return a&&(n[r++]=0),r-c},e.cstrncpy=function(n,r,i){if((!n||!r)&&t(`cstrncpy() does not accept NULL strings.`),i<0)i=e.cstrlen(strPtr)+1;else if(!(i>0))return 0;let a=e.heap8u(),o=0,s,c=Number(n),l=Number(r);for(;o<i&&(s=a[l+o]);++o)a[c+o]=s;return o<i&&(a[c+o++]=0),o},e.jstrToUintArray=(e,t=!1)=>c.utf8Encoder.encode(t?e+`\0`:e);let g=(e,n)=>{(!(e.alloc instanceof Function)||!(e.dealloc instanceof Function))&&t(`Object is missing alloc() and/or dealloc() function(s)`,`required by`,n+`().`)},_=function(t,n,r,i){if(g(e,i),typeof t!=`string`)return null;let a=c.utf8Encoder.encode(t),u=r(a.length+1),d=u;try{let e=l().HEAP8U;return e.set(a,Number(u)),e[s(u,a.length)]=0,d=o,n?[u,a.length]:u}finally{d&&e.dealloc(d)}};e.allocCString=(t,n=!1)=>_(t,n,e.alloc,`allocCString()`),e.scopedAllocPush=function(){g(e,`scopedAllocPush`);let t=[];return c.scopedAlloc.push(t),t},e.scopedAllocPop=function(n){g(e,`scopedAllocPop`);let r=arguments.length?c.scopedAlloc.indexOf(n):c.scopedAlloc.length-1;r<0&&t(`Invalid state object for scopedAllocPop().`),arguments.length===0&&(n=c.scopedAlloc[r]),c.scopedAlloc.splice(r,1);for(let t;t=n.pop();)e.functionEntry(t)?e.uninstallFunction(t):e.dealloc(t)},e.scopedAlloc=function(n){c.scopedAlloc.length||t(`No scopedAllocPush() scope is active.`);let r=a(e.alloc(n));return c.scopedAlloc.pushPtr(r)},Object.defineProperty(e.scopedAlloc,"level",{configurable:!1,enumerable:!1,get:()=>c.scopedAlloc.length,set:()=>t(`The 'active' property is read-only.`)}),e.scopedAllocCString=(t,n=!1)=>_(t,n,e.scopedAlloc,`scopedAllocCString()`);let y=function(t,n){let r=e[t?`scopedAlloc`:`alloc`]((n.length+1)*e.ptr.size),i=0;return n.forEach(n=>{e.pokePtr(s(r,e.ptr.size*i++),e[t?`scopedAllocCString`:`allocCString`](``+n))}),e.pokePtr(s(r,e.ptr.size*i),0),r};e.scopedAllocMainArgv=e=>y(!0,e),e.allocMainArgv=e=>y(!1,e),e.cArgvToJs=(t,n)=>{let r=[];for(let i=0;i<t;++i){let t=e.peekPtr(s(n,e.ptr.size*i));r.push(t?e.cstrToJs(t):null)}return r},e.scopedAllocCall=function(t){e.scopedAllocPush();try{return t()}finally{e.scopedAllocPop()}};let b=function(t,i,a){g(e,a);let o=i?`i64`:n,c=e[a](t*(i?8:r));if(e.poke(c,0,o),t===1)return c;let l=[c];for(let n=1;n<t;++n)c=s(c,i?8:r),l[n]=c,e.poke(c,0,o);return l};e.allocPtr=(e=1,t=!0)=>b(e,t,`alloc`),e.scopedAllocPtr=(e=1,t=!0)=>b(e,t,`scopedAlloc`),e.xGet=function(n){return e.exports[n]||t(`Cannot find exported symbol:`,n)};let x=(e,n)=>t(e+`() requires`,n,`argument(s).`);e.xCall=function(n,...r){let i=n instanceof Function?n:e.xGet(n);return i instanceof Function||t(`Exported symbol`,n,`is not a function.`),i.length!==r.length&&x(i===n?i.name:n,i.length),arguments.length===2&&Array.isArray(arguments[1])?i.apply(null,arguments[1]):i.apply(null,r)},c.xWrap=Object.create(null),c.xWrap.convert=Object.create(null),c.xWrap.convert.arg=new Map,c.xWrap.convert.result=new Map;let S=c.xWrap.convert.arg,C=c.xWrap.convert.result,w=a;S.set(`i64`,i).set(`i32`,e=>e|0).set(`i16`,e=>(e|0)&65535).set(`i8`,e=>(e|0)&255).set(`f32`,e=>Number(e).valueOf()).set(`float`,S.get(`f32`)).set(`f64`,S.get(`f32`)).set(`double`,S.get(`f64`)).set(`int`,S.get(`i32`)).set(`null`,e=>e).set(null,S.get(`null`)).set(`**`,w).set(`*`,w),C.set(`*`,w).set(`pointer`,w).set(`number`,e=>Number(e)).set(`void`,e=>void 0).set(void 0,C.get(`void`)).set(`null`,e=>e).set(null,C.get(`null`));for(let e of[`i8`,`i16`,`i32`,`i64`,`int`,`f32`,`float`,`f64`,`double`])S.set(e+`*`,w),C.set(e+`*`,w),C.set(e,S.get(e)||t(`Maintenance required: missing arg converter for`,e));let T=t=>typeof t==`string`?e.scopedAllocCString(t):a(t);S.set(`string`,T).set(`utf8`,T),C.set(`string`,t=>e.cstrToJs(t)).set(`utf8`,C.get(`string`)).set(`string:dealloc`,t=>{try{return t?e.cstrToJs(t):null}finally{e.dealloc(t)}}).set(`utf8:dealloc`,C.get(`string:dealloc`)).set(`json`,t=>JSON.parse(e.cstrToJs(t))).set(`json:dealloc`,t=>{try{return t?JSON.parse(e.cstrToJs(t)):null}finally{e.dealloc(t)}});let E=class{constructor(e){this.name=e.name||`unnamed adapter`}convertArg(e,n,r){t(`AbstractArgAdapter must be subclassed.`)}};S.FuncPtrAdapter=class n extends E{constructor(e){super(e),S.FuncPtrAdapter.warnOnUse&&console.warn(`xArg.FuncPtrAdapter is an internal-only API`,`and is not intended to be invoked from`,`client-level code. Invoked with:`,e),this.name=e.name||`unnamed`,this.signature=e.signature,e.contextKey instanceof Function&&(this.contextKey=e.contextKey,e.bindScope||=`context`),this.bindScope=e.bindScope||t(`FuncPtrAdapter options requires a bindScope (explicit or implied).`),n.bindScopes.indexOf(e.bindScope)<0&&t(`Invalid options.bindScope (`+e.bindMod+`) for FuncPtrAdapter. Expecting one of: (`+n.bindScopes.join(`, `)+`)`),this.isTransient=this.bindScope===`transient`,this.isContext=this.bindScope===`context`,this.isPermanent=this.bindScope===`permanent`,this.singleton=this.bindScope===`singleton`?[]:void 0,this.callProxy=e.callProxy instanceof Function?e.callProxy:void 0}contextKey(e,t){return this}contextMap(e){let t=this.__cmap||=new Map,n=t.get(e);return n===void 0&&t.set(e,n=[]),n}convertArg(t,r,i){let a=this.singleton;if(!a&&this.isContext&&(a=this.contextMap(this.contextKey(r,i))),a&&a.length===2&&a[0]===t)return a[1];if(t instanceof Function){this.callProxy&&(t=this.callProxy(t));let e=d(t,this.signature,this.isTransient);if(n.debugFuncInstall&&n.debugOut(`FuncPtrAdapter installed`,this,this.contextKey(r,i),`@`+e,t),a){if(a[1]){n.debugFuncInstall&&n.debugOut(`FuncPtrAdapter uninstalling`,this,this.contextKey(r,i),`@`+a[1],t);try{c.scopedAlloc.pushPtr(a[1])}catch{}}a[0]=arguments[0]||o,a[1]=e}return e}if(e.isPtr(t)||t==null){if(a&&a[1]&&a[1]!==t){n.debugFuncInstall&&n.debugOut(`FuncPtrAdapter uninstalling`,this,this.contextKey(r,i),`@`+a[1],t);try{c.scopedAlloc.pushPtr(a[1])}catch{}a[0]=a[1]=t||o}return t||o}throw TypeError(`Invalid FuncPtrAdapter argument type. Expecting a function pointer or a `+(this.name?this.name+` `:``)+`function matching signature `+this.signature+`.`)}},S.FuncPtrAdapter.warnOnUse=!1,S.FuncPtrAdapter.debugFuncInstall=!1,S.FuncPtrAdapter.debugOut=console.debug.bind(console),S.FuncPtrAdapter.bindScopes=[`transient`,`context`,`singleton`,`permanent`];let D=e=>S.get(e)||t(`Argument adapter not found:`,e),O=e=>C.get(e)||t(`Result adapter not found:`,e);c.xWrap.convertArg=(e,...t)=>D(e)(...t),c.xWrap.convertArgNoCheck=(e,...t)=>S.get(e)(...t),c.xWrap.convertResult=(e,t)=>e===null?t:e?O(e)(t):void 0,c.xWrap.convertResultNoCheck=(e,t)=>e===null?t:e?C.get(e)(t):void 0,e.xWrap=function n(r,i,...a){arguments.length===3&&Array.isArray(arguments[2])&&(a=arguments[2]),e.isPtr(r)&&(r=e.functionEntry(r)||t(`Function pointer not found in WASM function table.`));let o=r instanceof Function,s=o?r:e.xGet(r);if(o&&(r=s.name||`unnamed function`),a.length!==s.length&&x(r,s.length),s.length===0&&(i===null||i===`null`))return s;O(i);for(let e of a)e instanceof E?S.set(e,(...t)=>e.convertArg(...t)):D(e);let l=c.xWrap;return s.length===0?(...e)=>e.length?x(r,s.length):l.convertResult(i,s.call(null)):function(...t){t.length!==s.length&&x(r,s.length);let o=e.scopedAllocPush();try{let e=0;for(n.debug&&console.debug(`xWrap() preparing: resultType `,i,`xf`,s,`argTypes`,a,`args`,t);e<t.length;++e)t[e]=l.convertArgNoCheck(a[e],t[e],t,e);return n.debug&&console.debug(`xWrap() calling: resultType `,i,`xf`,s,`argTypes`,a,`args`,t),l.convertResultNoCheck(i,s.apply(null,t))}finally{e.scopedAllocPop(o)}}};let A=function(e,n,r,i,a,o){if(typeof r==`string`){if(n===1)return o.get(r);if(n===2){if(i)i instanceof Function||t(a,`requires a function argument.`);else return o.delete(r),e;return o.set(r,i),e}}t(`Invalid arguments to`,a)};return e.xWrap.resultAdapter=function e(t,n){return A(e,arguments.length,t,n,`resultAdapter()`,C)},e.xWrap.argAdapter=function e(t,n){return A(e,arguments.length,t,n,`argAdapter()`,S)},e.xWrap.FuncPtrAdapter=S.FuncPtrAdapter,e.xCallWrapped=function(t,n,r,...i){return Array.isArray(arguments[3])&&(i=arguments[3]),e.xWrap(t,n,r||[]).apply(null,i||[])},e.xWrap.testConvertArg=c.xWrap.convertArg,e.xWrap.testConvertResult=c.xWrap.convertResult,e},globalThis.WhWasmUtilInstaller.yawl=function(e){let t=()=>fetch(e.uri,{credentials:`same-origin`}),n=this,r=function(t){if(e.wasmUtilTarget){let r=(...e)=>{throw Error(e.join(` `))},i=e.wasmUtilTarget;if(i.module=t.module,i.instance=t.instance,i.instance.exports.memory||(i.memory=e?.imports?.env?.memory||r(`Missing 'memory' object!`)),!i.alloc&&t.instance.exports.malloc){let e=t.instance.exports;i.alloc=function(t){return e.malloc(t)||r(`Allocation of`,t,`bytes failed.`)},i.dealloc=function(t){t&&e.free(t)}}n(i)}return t.config=e,e.onload&&e.onload(t),t};return WebAssembly.instantiateStreaming?()=>WebAssembly.instantiateStreaming(t(),e.imports||{}).then(r):()=>t().then(e=>e.arrayBuffer()).then(t=>WebAssembly.instantiate(t,e.imports||{})).then(r)}.bind(globalThis.WhWasmUtilInstaller),globalThis.Jaccwabyt=function e(t){let n=(...e)=>{throw Error(e.join(` `))};{let e=t.heap;e instanceof WebAssembly.Memory?e=function(){return new Uint8Array(this.buffer)}.bind(e):e instanceof Function||n(`config.heap must be WebAssembly.Memory instance or`,`a function which returns one.`),t.heap=e}[`alloc`,`dealloc`].forEach(function(e){t[e]instanceof Function||n(`Config option '`+e+`' must be a function.`)});let r=e,i=t.heap,a=t.alloc,o=t.dealloc;t.realloc;let s=t.log||console.debug.bind(console),c=t.memberPrefix||``,l=t.memberSuffix||``,u=globalThis.BigInt,d=globalThis.BigInt64Array,f=t.bigIntEnabled??!!d,p,m=t.pointerSize||t.ptrSize||(typeof(p=a(1))==`bigint`?8:4),h=t.pointerIR||t.ptrIR||(m===4?`i32`:`i64`);p&&=(o(p),void 0),m!==4&&m!==8&&n(`Invalid pointer size:`,m),h!==`i32`&&h!==`i64`&&n(`Invalid pointer representation:`,h);let g=f&&u?e=>u(e||0):e=>n(`BigInt support is disabled in this build.`),_=h==`i32`?Number:g,y=_(0),b=function(...e){let t=y;for(let n=0;n<e.length;++n)t+=_(e[n]);return t},x=function(...e){return b(this.pointer,...e)};r.debugFlags||=(r.__makeDebugFlags=function(e=null){e&&e.__flags&&(e=e.__flags);let t=function e(t){return arguments.length===0?e.__flags:(t<0?(delete e.__flags.getter,delete e.__flags.setter,delete e.__flags.alloc,delete e.__flags.dealloc):(e.__flags.getter=!!(1&t),e.__flags.setter=!!(2&t),e.__flags.alloc=!!(4&t),e.__flags.dealloc=!!(8&t)),e._flags)};return Object.defineProperty(t,"__flags",{iterable:!1,writable:!1,value:Object.create(e)}),e||t(0),t},r.__makeDebugFlags());let S=e=>e[1]===`(`,C=e=>e===`p`||e===`P`||e===`s`,w=e=>e===`P`,T=e=>e?S(e)?`p`:e[0]:void 0,E=function(e){switch(T(e)){case`c`:case`C`:return`i8`;case`i`:return`i32`;case`p`:case`P`:case`s`:return h;case`j`:return`i64`;case`f`:return`float`;case`d`:return`double`}n(`Unhandled signature IR:`,e)},D=function(e){switch(T(e)){case`c`:case`C`:return 1;case`i`:return 4;case`p`:case`P`:case`s`:return m;case`j`:return 8;case`f`:return 4;case`d`:return 8}n(`Unhandled signature sizeof:`,e)},O=d?()=>!0:()=>n(`BigInt64Array is not available.`),A=function(e){switch(T(e)){case`p`:case`P`:case`s`:switch(m){case 4:return`getInt32`;case 8:return O()&&`getBigInt64`}break;case`i`:return`getInt32`;case`c`:return`getInt8`;case`C`:return`getUint8`;case`j`:return O()&&`getBigInt64`;case`f`:return`getFloat32`;case`d`:return`getFloat64`}n(`Unhandled DataView getter for signature:`,e)},ee=function(e){switch(T(e)){case`p`:case`P`:case`s`:switch(m){case 4:return`setInt32`;case 8:return O()&&`setBigInt64`}break;case`i`:return`setInt32`;case`c`:return`setInt8`;case`C`:return`setUint8`;case`j`:return O()&&`setBigInt64`;case`f`:return`setFloat32`;case`d`:return`setFloat64`}n(`Unhandled DataView setter for signature:`,e)},te=function(e){switch(T(e)){case`i`:case`f`:case`c`:case`C`:case`d`:return Number;case`j`:return g;case`p`:case`P`:case`s`:switch(m){case 4:return Number;case 8:return g}}n(`Unhandled DataView set wrapper for signature:`,e)},j=(e,t)=>e+`::`+t,M=function(e,t){return()=>n(j(e,t),`is read-only.`)},N=function e(t,n=!0){let r=e.map.get(t);return!r&&n&&e.map.set(t,r=e.create(t)),r};N.map=new WeakMap,N.create=e=>Object.assign(Object.create(null),{o:e,p:void 0,ownsPointer:!1,zod:!1,xb:0});let P=e=>N.map.delete(e),F=e=>typeof e==`number`&&e===(e|0)&&e>=0,ne=m===4?F:e=>typeof e==`bigint`&&e>=0||F(e),re=e=>ne(e)&&e>0,ie=function(e,t,n){let r=N(t,!1);if(r){if(P(t),!n&&!(n=r.p)){console.warn(`Cannot(?) happen: __freeStruct() found no instanceInfo`);return}if(Array.isArray(t.ondispose)){let r;for(;r=t.ondispose.pop();)try{r instanceof Function?r.call(t):r instanceof X?r.dispose():ne(r)&&o(r)}catch(t){console.warn(`ondispose() for`,e.structName,`@`,n,`threw. NOT propagating it.`,t)}}else if(t.ondispose instanceof Function)try{t.ondispose()}catch(t){console.warn(`ondispose() for`,e.structName,`@`,n,`threw. NOT propagating it.`,t)}delete t.ondispose,e.debugFlags.__flags.dealloc&&s(`debug.dealloc:`,r.ownsPointer?``:`EXTERNAL`,e.structName,`instance:`,e.structInfo.sizeof,`bytes @`+n),r.ownsPointer&&((r.zod||e.structInfo.zeroOnDispose)&&i().fill(0,Number(n),Number(n)+e.structInfo.sizeof+r.xb),o(n))}},I=()=>({configurable:!1,writable:!1,iterable:!1}),L=e=>({...I(),value:e}),R=function(e,t,r){let o,c=t=>{re(t)||n(`Invalid pointer value`,arguments[0],`for`,e.structName,`constructor.`)};arguments.length>=3?r&&typeof r==`object`?(o=r,r=o?.wrap):(c(r),o={wrap:r}):o={};let l=!r,u=0,d=!1;if(r)c(r),d=!!o?.takeOwnership;else{let t=o?.extraBytes??0;(t<0||t!==(t|0))&&n(`Invalid extraBytes value:`,o?.extraBytes),u=e.structInfo.sizeof+t,r=a(u)||n(`Allocation of`,e.structName,`structure failed.`),d=!0}try{o?.debugFlags&&t.debugFlags(o.debugFlags),e.debugFlags.__flags.alloc&&s(`debug.alloc:`,l?``:`EXTERNAL`,e.structName,`instance:`,e.structInfo.sizeof,`bytes @`+r),l&&i().fill(0,Number(r),Number(r)+u);let n=N(t);n.p=r,n.ownsPointer=d,n.xb=u?u-e.structInfo.sizeof:0,n.zod=!!o?.zeroOnDispose,o?.ondispose&&o.ondispose!==r&&t.addOnDispose(o.ondispose)}catch(n){throw ie(e,t,r),n}},z=function e(t){return e.rxSig1??=/^[ipPsjfdcC]$/,e.rxSig2??=/^[vipPsjfdcC]\([ipPsjfdcC]*\)$/,e.rxSig1.test(t)||e.rxSig2.test(t)},B=function(e){let t=this.get(e);return t||(t=[Object.create(null),Object.create(null),Object.create(null)],this.set(e,t)),t}.bind(new WeakMap),ae=function(e,t,n,r){let i=B(e)[t];return arguments.length===3?i[n]:r?i[n]=r:delete i[n]},V=function(e,...t){return ae(this,0,e,...t)},H=function(e,t){z(t)&&n(e,`(`,t,`) collides with a data type signature.`)},U=function(e,...t){return H(`Setter adaptor`,e),ae(this,1,e,...t)},W=function(e,...t){return H(`Struct adaptor`,e),ae(this,2,e,...t)},oe=function(e,t){let r=typeof t==`string`?ae(e,2,t):t;return typeof r!=`object`&&n(`Invalid struct mapping object. Arg =`,t,JSON.stringify(r)),r},se=L(e=>c+e+l),G=function(e,t,r=!0){let i=e.members[t];if(!i&&(c||l)){for(let n of Object.values(e.members))if(n.key===t){i=n;break}!i&&r&&n(j(e.name||e.structName,t),`is not a mapped struct member.`)}return i},ce=function e(t,n,r=!1){e._||=e=>e.replace(/[^vipPsjrdcC]/g,``).replace(/[pPscC]/g,`i`);let i=G(t.structInfo,n,!0);return r?e._(i.signature):i.signature},le=L(function(){let e=[];for(let t of Object.keys(this.structInfo.members))e.push(this.memberKey(t));return e}),K=new TextDecoder(`utf-8`),ue=new TextEncoder,q=typeof SharedArrayBuffer>`u`?function(){}:SharedArrayBuffer,J=function(e,t,n){return m===8&&(t=Number(t),n=Number(n)),K.decode(e.buffer instanceof q?e.slice(t,n):e.subarray(t,n))},de=function(e,t,n=!1){let r=G(e.structInfo,t,n);return r&&r.signature.length===1&&r.signature[0]===`s`?r:!1},fe=function(e){e.signature!==`s`&&n(`Invalid member type signature for C-string value:`,JSON.stringify(e))},pe=function(e,t){let n=G(e.structInfo,t,!0);fe(n);let r=e[n.key];if(!r)return null;let a=r,o=i();for(;o[a]!==0;++a);return r===a?``:J(o,r,a)},me=function(e,...t){e.ondispose?Array.isArray(e.ondispose)||(e.ondispose=[e.ondispose]):e.ondispose=[],e.ondispose.push(...t)},he=function(e){let t=ue.encode(e),r=a(t.length+1);r||n(`Allocation error while duplicating string:`,e);let o=i();return o.set(t,Number(r)),o[b(r,t.length)]=0,r},Y=function(e,t,n){let r=G(e.structInfo,t,!0);fe(r);let i=he(n);return e[r.key]=i,me(e,i),e},X=function(e,t){arguments[2]!==L&&n(`Do not call the StructType constructor`,`from client-level code.`),Object.defineProperties(this,{structName:L(e),structInfo:L(t)})};X.prototype=Object.create(null,{dispose:L(function(){ie(this.constructor,this)}),lookupMember:L(function(e,t=!0){return G(this.structInfo,e,t)}),memberToJsString:L(function(e){return pe(this,e)}),memberIsString:L(function(e,t=!0){return de(this,e,t)}),memberKey:se,memberKeys:le,memberSignature:L(function(e,t=!1){return ce(this,e,t)}),memoryDump:L(function(){let e=this.pointer;return e?new Uint8Array(i().slice(Number(e),Number(e)+this.structInfo.sizeof)):null}),extraBytes:{configurable:!1,enumerable:!1,get:function(){return N(this,!1)?.xb??0}},zeroOnDispose:{configurable:!1,enumerable:!1,get:function(){return N(this,!1)?.zod??!!this.structInfo.zeroOnDispose}},pointer:{configurable:!1,enumerable:!1,get:function(){return N(this,!1)?.p},set:()=>n(`Cannot assign the 'pointer' property of a struct.`)},setMemberCString:L(function(e,t){return Y(this,e,t)})}),Object.assign(X.prototype,{addOnDispose:function(...e){return me(this,...e),this}}),Object.defineProperties(X,{allocCString:L(he),isA:L(e=>e instanceof X),hasExternalPointer:L(e=>{let t=N(e,!1);return!!(t?.p&&!t?.ownsPointer)}),memberKey:se});let ge=function(e){return e.get||(e.adaptGet?Z.adaptGet(e.adaptGet):void 0)},_e=function(e){return e.set||(e.adaptSet?Z.adaptSet(e.adaptSet):void 0)},ve=function e(t,r,i){let a=e.innerStructs??=new Map,o=t.memberKey(r);i.signature!==void 0&&n(`'signature' cannot be used on an embedded struct (`,t.structName,`.`,o,`).`),_e(i)&&n(`'set' and 'adaptSet' are not permitted for nested struct members.`),i.structName??=t.structName+`::`+r,i.key=o,i.name=r,i.constructor=this.call(this,i.structName,i);let c=ge(i),l=Object.assign(Object.create(null),{configurable:!1,enumerable:!1,set:M(t.structName,o),get:function(){let e=this.debugFlags.__flags,t=this.pointer,n=t+`.`+o,r=a.get(n);return e.getter&&s(`debug.getter: k =`,n),r||(r=new i.constructor(b(t,i.offset)),a.set(n,r),this.addOnDispose(()=>r.dispose()),r.addOnDispose(()=>a.delete(n))),c&&(r=c.apply(this,[r,o])),e.getter&&s(`debug.getter: result =`,r),r}});Object.defineProperty(t.prototype,o,l)},ye=function e(t,r,a){if(a=oe(this,a),a.members)return ve.call(this,t,r,a);if(!e.cache){e.cache={getters:{},setters:{},sw:{}};let t=[`i`,`c`,`C`,`p`,`P`,`s`,`f`,`d`,`v()`];f&&t.push(`j`),t.forEach(function(t){e.cache.getters[t]=A(t),e.cache.setters[t]=ee(t),e.cache.sw[t]=te(t)}),e.sigCheck=function(e,t,r,i){Object.prototype.hasOwnProperty.call(e,r)&&n(e.structName,`already has a property named`,r+`.`),z(i)||n(`Malformed signature for`,j(e.structName,t)+`:`,i)}}let o=t.memberKey(r);e.sigCheck(t.prototype,r,o,a.signature),a.key=o,a.name=r;let c=T(a.signature),l=j(t.structName,o),u=t.debugFlags.__flags,d=ge(a),p=Object.create(null);if(p.configurable=!1,p.enumerable=!1,p.get=function(){u.getter&&s(`debug.getter:`,e.cache.getters[c],`for`,E(c),l,`@`,this.pointer,`+`,a.offset,`sz`,a.sizeof);let t=new DataView(i().buffer,Number(this.pointer)+a.offset,a.sizeof)[e.cache.getters[c]](0,!0);return d&&(t=d.apply(this,[o,t])),u.getter&&s(`debug.getter:`,l,`result =`,t),t},a.readOnly)p.set=M(t.prototype.structName,o);else{let t=_e(a);p.set=function(r){u.setter&&s(`debug.setter:`,e.cache.setters[c],`for`,E(c),l,`@`,this.pointer,`+`,a.offset,`sz`,a.sizeof,r),this.pointer||n(`Cannot set native property on a disposed`,this.structName,`instance.`),t&&(r=t.apply(this,[o,r])),r==null?r=y:C(a.signature)&&!ne(r)&&(w(a.signature)&&r instanceof X?(r=r.pointer||y,u.setter&&s(`debug.setter:`,l,`resolved to`,r)):n(`Invalid value for pointer-type`,l+`.`)),new DataView(i().buffer,Number(this.pointer)+a.offset,a.sizeof)[e.cache.setters[c]](0,e.cache.sw[c](r),!0)}}Object.defineProperty(t.prototype,o,p)},be=function e(t,i,a=Object.create(null)){let o=function e(r){this instanceof e||n(`The`,t,`constructor may only be called via 'new'.`),R(e,this,...arguments)},s=this,c=e=>typeof e==`string`&&z(e)?{signature:e}:oe(s,e);arguments.length===1?(i=c(t),t=i.structName||i.name):arguments.length===2?(i=c(i),i.name??=t):i=c(i),t??=i.structName,t??=a.structName,t||n(`One of 'name' or 'structName' are required.`),i.adapt&&(Object.keys(i.adapt.struct||{}).forEach(t=>{W.call(e,t,i.adapt.struct[t])}),Object.keys(i.adapt.set||{}).forEach(t=>{U.call(e,t,i.adapt.set[t])}),Object.keys(i.adapt.get||{}).forEach(t=>{V.call(e,t,i.adapt.get[t])})),!i.members&&!i.sizeof&&(i.sizeof=D(i.signature));let l=L(r.__makeDebugFlags(Z.debugFlags));Object.defineProperties(o,{debugFlags:l,isA:L(e=>e instanceof o),memberKey:se,memberKeys:le,structInfo:L(i),structName:L(t),ptrAdd:L(b)}),o.prototype=new X(t,i,L),Object.defineProperties(o.prototype,{debugFlags:l,constructor:L(o),ptrAdd:L(x)});let u=!1,d=0,f=!!i.autoCalcSizeOffset;return f||i.sizeof||n(t,`description is missing its sizeof property.`),i.offset??=0,Object.keys(i.members||{}).forEach(e=>{let r=c(i.members[e]);!r.members&&!r.sizeof&&(r.sizeof=D(r.signature),r.sizeof||n(j(t,e),`is missing a sizeof property.`,r)),r.offset===void 0&&(f?r.offset=d:n(j(t,e),`is missing its offset.`,JSON.stringify(r))),i.members[e]=r,(!u||u.offset<r.offset)&&(u=r);let a=!!r.autoCalc;f&&(r.autoCalcSizeOffset=!0),ye.call(s,o,e,r),a?r.autoCalcSizeOffset=!0:delete r.autoCalcSizeOffset,d+=r.sizeof}),u||n(`No member property descriptions found.`),i.sizeof||(i.sizeof=d),i.sizeof===1?i.signature===`c`||i.signature===`C`||n(`Unexpected sizeof==1 member`,j(t,k),`with signature`,i.signature):(i.sizeof%4!=0&&(console.warn(`Invalid struct member description`,i),n(t,`sizeof is not aligned. sizeof=`+i.sizeof)),i.offset%4!=0&&(console.warn(`Invalid struct member description`,i),n(t,`offset is not aligned. offset=`+i.offset))),i.sizeof<d&&(console.warn(`Suspect struct description:`,i,`offset =`,d),n(`Mismatch in the calculated vs. the provided sizeof/offset info.`,`Expected sizeof`,d,`but got`,i.sizeof,`for`,i)),delete i.autoCalcSizeOffset,o},Z=function e(t,n){return arguments.length==1?be.call(e,t):be.call(e,t,n)};return Z.StructType=X,Z.config=t,Z.allocCString=he,Z.adaptGet=V,Z.adaptSet=U,Z.adaptStruct=W,Z.ptrAdd=b,Z.debugFlags||=r.__makeDebugFlags(r.debugFlags),Z},globalThis.sqlite3ApiBootstrap.initializers.push(function(e){let t=(...e)=>{throw Error(e.join(` `))},n=e.capi,r=e.wasm,i=e.util;globalThis.WhWasmUtilInstaller(r),delete globalThis.WhWasmUtilInstaller;let a={core:[[`sqlite3_aggregate_context`,`void*`,`sqlite3_context*`,`int`],[`sqlite3_bind_double`,`int`,`sqlite3_stmt*`,`int`,`f64`],[`sqlite3_bind_int`,`int`,`sqlite3_stmt*`,`int`,`int`],[`sqlite3_bind_null`,void 0,`sqlite3_stmt*`,`int`],[`sqlite3_bind_parameter_count`,`int`,`sqlite3_stmt*`],[`sqlite3_bind_parameter_index`,`int`,`sqlite3_stmt*`,`string`],[`sqlite3_bind_parameter_name`,`string`,`sqlite3_stmt*`,`int`],[`sqlite3_bind_pointer`,`int`,`sqlite3_stmt*`,`int`,`*`,`string:static`,`*`],[`sqlite3_bind_zeroblob`,`int`,`sqlite3_stmt*`,`int`,`int`],[`sqlite3_busy_handler`,`int`,[`sqlite3*`,new r.xWrap.FuncPtrAdapter({signature:`i(pi)`,contextKey:(e,t)=>e[0]}),`*`]],[`sqlite3_busy_timeout`,`int`,`sqlite3*`,`int`],[`sqlite3_changes`,`int`,`sqlite3*`],[`sqlite3_clear_bindings`,`int`,`sqlite3_stmt*`],[`sqlite3_collation_needed`,`int`,`sqlite3*`,`*`,`*`],[`sqlite3_column_blob`,`*`,`sqlite3_stmt*`,`int`],[`sqlite3_column_bytes`,`int`,`sqlite3_stmt*`,`int`],[`sqlite3_column_count`,`int`,`sqlite3_stmt*`],[`sqlite3_column_decltype`,`string`,`sqlite3_stmt*`,`int`],[`sqlite3_column_double`,`f64`,`sqlite3_stmt*`,`int`],[`sqlite3_column_int`,`int`,`sqlite3_stmt*`,`int`],[`sqlite3_column_name`,`string`,`sqlite3_stmt*`,`int`],[`sqlite3_column_type`,`int`,`sqlite3_stmt*`,`int`],[`sqlite3_column_value`,`sqlite3_value*`,`sqlite3_stmt*`,`int`],[`sqlite3_commit_hook`,`void*`,[`sqlite3*`,new r.xWrap.FuncPtrAdapter({name:`sqlite3_commit_hook`,signature:`i(p)`,contextKey:e=>e[0]}),`*`]],[`sqlite3_compileoption_get`,`string`,`int`],[`sqlite3_compileoption_used`,`int`,`string`],[`sqlite3_complete`,`int`,`string:flexible`],[`sqlite3_context_db_handle`,`sqlite3*`,`sqlite3_context*`],[`sqlite3_data_count`,`int`,`sqlite3_stmt*`],[`sqlite3_db_filename`,`string`,`sqlite3*`,`string`],[`sqlite3_db_handle`,`sqlite3*`,`sqlite3_stmt*`],[`sqlite3_db_name`,`string`,`sqlite3*`,`int`],[`sqlite3_db_readonly`,`int`,`sqlite3*`,`string`],[`sqlite3_db_status`,`int`,`sqlite3*`,`int`,`*`,`*`,`int`],[`sqlite3_errcode`,`int`,`sqlite3*`],[`sqlite3_errmsg`,`string`,`sqlite3*`],[`sqlite3_error_offset`,`int`,`sqlite3*`],[`sqlite3_errstr`,`string`,`int`],[`sqlite3_exec`,`int`,[`sqlite3*`,`string:flexible`,new r.xWrap.FuncPtrAdapter({signature:`i(pipp)`,bindScope:`transient`,callProxy:e=>{let t;return(i,a,o,s)=>{try{let n=r.cArgvToJs(a,o);return t||=r.cArgvToJs(a,s),e(n,t)|0}catch(e){return e.resultCode||n.SQLITE_ERROR}}}}),`*`,`**`]],[`sqlite3_expanded_sql`,`string`,`sqlite3_stmt*`],[`sqlite3_extended_errcode`,`int`,`sqlite3*`],[`sqlite3_extended_result_codes`,`int`,`sqlite3*`,`int`],[`sqlite3_file_control`,`int`,`sqlite3*`,`string`,`int`,`*`],[`sqlite3_finalize`,`int`,`sqlite3_stmt*`],[`sqlite3_free`,void 0,`*`],[`sqlite3_get_autocommit`,`int`,`sqlite3*`],[`sqlite3_get_auxdata`,`*`,`sqlite3_context*`,`int`],[`sqlite3_initialize`,void 0],[`sqlite3_interrupt`,void 0,`sqlite3*`],[`sqlite3_is_interrupted`,`int`,`sqlite3*`],[`sqlite3_keyword_count`,`int`],[`sqlite3_keyword_name`,`int`,[`int`,`**`,`*`]],[`sqlite3_keyword_check`,`int`,[`string`,`int`]],[`sqlite3_libversion`,`string`],[`sqlite3_libversion_number`,`int`],[`sqlite3_limit`,`int`,[`sqlite3*`,`int`,`int`]],[`sqlite3_malloc`,`*`,`int`],[`sqlite3_next_stmt`,`sqlite3_stmt*`,[`sqlite3*`,`sqlite3_stmt*`]],[`sqlite3_open`,`int`,`string`,`*`],[`sqlite3_open_v2`,`int`,`string`,`*`,`int`,`string`],[`sqlite3_realloc`,`*`,`*`,`int`],[`sqlite3_reset`,`int`,`sqlite3_stmt*`],[`sqlite3_result_blob`,void 0,`sqlite3_context*`,`*`,`int`,`*`],[`sqlite3_result_double`,void 0,`sqlite3_context*`,`f64`],[`sqlite3_result_error`,void 0,`sqlite3_context*`,`string`,`int`],[`sqlite3_result_error_code`,void 0,`sqlite3_context*`,`int`],[`sqlite3_result_error_nomem`,void 0,`sqlite3_context*`],[`sqlite3_result_error_toobig`,void 0,`sqlite3_context*`],[`sqlite3_result_int`,void 0,`sqlite3_context*`,`int`],[`sqlite3_result_null`,void 0,`sqlite3_context*`],[`sqlite3_result_pointer`,void 0,`sqlite3_context*`,`*`,`string:static`,`*`],[`sqlite3_result_subtype`,void 0,`sqlite3_value*`,`int`],[`sqlite3_result_text`,void 0,`sqlite3_context*`,`string`,`int`,`*`],[`sqlite3_result_zeroblob`,void 0,`sqlite3_context*`,`int`],[`sqlite3_rollback_hook`,`void*`,[`sqlite3*`,new r.xWrap.FuncPtrAdapter({name:`sqlite3_rollback_hook`,signature:`v(p)`,contextKey:e=>e[0]}),`*`]],[`sqlite3_set_auxdata`,void 0,[`sqlite3_context*`,`int`,`*`,`*`]],[`sqlite3_set_errmsg`,`int`,`sqlite3*`,`int`,`string`],[`sqlite3_shutdown`,void 0],[`sqlite3_sourceid`,`string`],[`sqlite3_sql`,`string`,`sqlite3_stmt*`],[`sqlite3_status`,`int`,`int`,`*`,`*`,`int`],[`sqlite3_step`,`int`,`sqlite3_stmt*`],[`sqlite3_stmt_busy`,`int`,`sqlite3_stmt*`],[`sqlite3_stmt_readonly`,`int`,`sqlite3_stmt*`],[`sqlite3_stmt_status`,`int`,`sqlite3_stmt*`,`int`,`int`],[`sqlite3_strglob`,`int`,`string`,`string`],[`sqlite3_stricmp`,`int`,`string`,`string`],[`sqlite3_strlike`,`int`,`string`,`string`,`int`],[`sqlite3_strnicmp`,`int`,`string`,`string`,`int`],[`sqlite3_table_column_metadata`,`int`,`sqlite3*`,`string`,`string`,`string`,`**`,`**`,`*`,`*`,`*`],[`sqlite3_total_changes`,`int`,`sqlite3*`],[`sqlite3_trace_v2`,`int`,[`sqlite3*`,`int`,new r.xWrap.FuncPtrAdapter({name:`sqlite3_trace_v2::callback`,signature:`i(ippp)`,contextKey:(e,t)=>e[0]}),`*`]],[`sqlite3_txn_state`,`int`,[`sqlite3*`,`string`]],[`sqlite3_uri_boolean`,`int`,`sqlite3_filename`,`string`,`int`],[`sqlite3_uri_key`,`string`,`sqlite3_filename`,`int`],[`sqlite3_uri_parameter`,`string`,`sqlite3_filename`,`string`],[`sqlite3_user_data`,`void*`,`sqlite3_context*`],[`sqlite3_value_blob`,`*`,`sqlite3_value*`],[`sqlite3_value_bytes`,`int`,`sqlite3_value*`],[`sqlite3_value_double`,`f64`,`sqlite3_value*`],[`sqlite3_value_dup`,`sqlite3_value*`,`sqlite3_value*`],[`sqlite3_value_free`,void 0,`sqlite3_value*`],[`sqlite3_value_frombind`,`int`,`sqlite3_value*`],[`sqlite3_value_int`,`int`,`sqlite3_value*`],[`sqlite3_value_nochange`,`int`,`sqlite3_value*`],[`sqlite3_value_numeric_type`,`int`,`sqlite3_value*`],[`sqlite3_value_pointer`,`*`,`sqlite3_value*`,`string:static`],[`sqlite3_value_subtype`,`int`,`sqlite3_value*`],[`sqlite3_value_type`,`int`,`sqlite3_value*`],[`sqlite3_vfs_find`,`*`,`string`],[`sqlite3_vfs_register`,`int`,`sqlite3_vfs*`,`int`],[`sqlite3_vfs_unregister`,`int`,`sqlite3_vfs*`]],int64:[[`sqlite3_bind_int64`,`int`,[`sqlite3_stmt*`,`int`,`i64`]],[`sqlite3_changes64`,`i64`,[`sqlite3*`]],[`sqlite3_column_int64`,`i64`,[`sqlite3_stmt*`,`int`]],[`sqlite3_deserialize`,`int`,`sqlite3*`,`string`,`*`,`i64`,`i64`,`int`],[`sqlite3_last_insert_rowid`,`i64`,[`sqlite3*`]],[`sqlite3_malloc64`,`*`,`i64`],[`sqlite3_msize`,`i64`,`*`],[`sqlite3_overload_function`,`int`,[`sqlite3*`,`string`,`int`]],[`sqlite3_realloc64`,`*`,`*`,`i64`],[`sqlite3_result_int64`,void 0,`*`,`i64`],[`sqlite3_result_zeroblob64`,`int`,`*`,`i64`],[`sqlite3_serialize`,`*`,`sqlite3*`,`string`,`*`,`int`],[`sqlite3_set_last_insert_rowid`,void 0,[`sqlite3*`,`i64`]],[`sqlite3_status64`,`int`,`int`,`*`,`*`,`int`],[`sqlite3_db_status64`,`int`,`sqlite3*`,`int`,`*`,`*`,`int`],[`sqlite3_total_changes64`,`i64`,[`sqlite3*`]],[`sqlite3_update_hook`,`*`,[`sqlite3*`,new r.xWrap.FuncPtrAdapter({name:`sqlite3_update_hook::callback`,signature:`v(pippj)`,contextKey:e=>e[0],callProxy:e=>(t,n,i,a,o)=>{e(t,n,r.cstrToJs(i),r.cstrToJs(a),o)}}),`*`]],[`sqlite3_uri_int64`,`i64`,[`sqlite3_filename`,`string`,`i64`]],[`sqlite3_value_int64`,`i64`,`sqlite3_value*`]],wasmInternal:[[`sqlite3__wasm_db_reset`,`int`,`sqlite3*`],[`sqlite3__wasm_db_vfs`,`sqlite3_vfs*`,`sqlite3*`,`string`],[`sqlite3__wasm_vfs_create_file`,`int`,`sqlite3_vfs*`,`string`,`*`,`int`],[`sqlite3__wasm_posix_create_file`,`int`,`string`,`*`,`int`],[`sqlite3__wasm_vfs_unlink`,`int`,`sqlite3_vfs*`,`string`],[`sqlite3__wasm_qfmt_token`,`string:dealloc`,`string`,`int`]]};if(r.exports.sqlite3_progress_handler&&a.core.push([`sqlite3_progress_handler`,void 0,[`sqlite3*`,`int`,new r.xWrap.FuncPtrAdapter({name:`xProgressHandler`,signature:`i(p)`,bindScope:`context`,contextKey:(e,t)=>e[0]}),`*`]]),r.exports.sqlite3_stmt_explain&&a.core.push([`sqlite3_stmt_explain`,`int`,`sqlite3_stmt*`,`int`],[`sqlite3_stmt_isexplain`,`int`,`sqlite3_stmt*`]),r.exports.sqlite3_set_authorizer&&a.core.push([`sqlite3_set_authorizer`,`int`,[`sqlite3*`,new r.xWrap.FuncPtrAdapter({name:`sqlite3_set_authorizer::xAuth`,signature:`i(pissss)`,contextKey:(e,t)=>e[0],callProxy:e=>(t,i,a,o,s,c)=>{try{return a&&=r.cstrToJs(a),o&&=r.cstrToJs(o),s&&=r.cstrToJs(s),c&&=r.cstrToJs(c),e(t,i,a,o,s,c)|0}catch(e){return e.resultCode||n.SQLITE_ERROR}}}),`*`]]),r.exports.sqlite3_column_origin_name&&a.core.push([`sqlite3_column_database_name`,`string`,`sqlite3_stmt*`,`int`],[`sqlite3_column_origin_name`,`string`,`sqlite3_stmt*`,`int`],[`sqlite3_column_table_name`,`string`,`sqlite3_stmt*`,`int`]),r.bigIntEnabled&&r.exports.sqlite3_declare_vtab&&a.int64.push([`sqlite3_create_module`,`int`,[`sqlite3*`,`string`,`sqlite3_module*`,`*`]],[`sqlite3_create_module_v2`,`int`,[`sqlite3*`,`string`,`sqlite3_module*`,`*`,`*`]],[`sqlite3_declare_vtab`,`int`,[`sqlite3*`,`string:flexible`]],[`sqlite3_drop_modules`,`int`,[`sqlite3*`,`**`]],[`sqlite3_vtab_collation`,`string`,`sqlite3_index_info*`,`int`],[`sqlite3_vtab_distinct`,`int`,`sqlite3_index_info*`],[`sqlite3_vtab_in`,`int`,`sqlite3_index_info*`,`int`,`int`],[`sqlite3_vtab_in_first`,`int`,`sqlite3_value*`,`**`],[`sqlite3_vtab_in_next`,`int`,`sqlite3_value*`,`**`],[`sqlite3_vtab_nochange`,`int`,`sqlite3_context*`],[`sqlite3_vtab_on_conflict`,`int`,`sqlite3*`],[`sqlite3_vtab_rhs_value`,`int`,`sqlite3_index_info*`,`int`,`**`]),r.bigIntEnabled&&r.exports.sqlite3_preupdate_hook&&a.int64.push([`sqlite3_preupdate_blobwrite`,`int`,`sqlite3*`],[`sqlite3_preupdate_count`,`int`,`sqlite3*`],[`sqlite3_preupdate_depth`,`int`,`sqlite3*`],[`sqlite3_preupdate_hook`,`*`,[`sqlite3*`,new r.xWrap.FuncPtrAdapter({name:`sqlite3_preupdate_hook`,signature:`v(ppippjj)`,contextKey:e=>e[0],callProxy:e=>(t,n,i,a,o,s,c)=>{e(t,n,i,r.cstrToJs(a),r.cstrToJs(o),s,c)}}),`*`]],[`sqlite3_preupdate_new`,`int`,[`sqlite3*`,`int`,`**`]],[`sqlite3_preupdate_old`,`int`,[`sqlite3*`,`int`,`**`]]),r.bigIntEnabled&&r.exports.sqlite3changegroup_add&&r.exports.sqlite3session_create&&r.exports.sqlite3_preupdate_hook){let e={signature:`i(ps)`,callProxy:e=>(t,i)=>{try{return e(t,r.cstrToJs(i))|0}catch(e){return e.resultCode||n.SQLITE_ERROR}}};a.int64.push([`sqlite3changegroup_add`,`int`,[`sqlite3_changegroup*`,`int`,`void*`]],[`sqlite3changegroup_add_strm`,`int`,[`sqlite3_changegroup*`,new r.xWrap.FuncPtrAdapter({name:`xInput`,signature:`i(ppp)`,bindScope:`transient`}),`void*`]],[`sqlite3changegroup_delete`,void 0,[`sqlite3_changegroup*`]],[`sqlite3changegroup_new`,`int`,[`**`]],[`sqlite3changegroup_output`,`int`,[`sqlite3_changegroup*`,`int*`,`**`]],[`sqlite3changegroup_output_strm`,`int`,[`sqlite3_changegroup*`,new r.xWrap.FuncPtrAdapter({name:`xOutput`,signature:`i(ppi)`,bindScope:`transient`}),`void*`]],[`sqlite3changeset_apply`,`int`,[`sqlite3*`,`int`,`void*`,new r.xWrap.FuncPtrAdapter({name:`xFilter`,bindScope:`transient`,...e}),new r.xWrap.FuncPtrAdapter({name:`xConflict`,signature:`i(pip)`,bindScope:`transient`}),`void*`]],[`sqlite3changeset_apply_strm`,`int`,[`sqlite3*`,new r.xWrap.FuncPtrAdapter({name:`xInput`,signature:`i(ppp)`,bindScope:`transient`}),`void*`,new r.xWrap.FuncPtrAdapter({name:`xFilter`,bindScope:`transient`,...e}),new r.xWrap.FuncPtrAdapter({name:`xConflict`,signature:`i(pip)`,bindScope:`transient`}),`void*`]],[`sqlite3changeset_apply_v2`,`int`,[`sqlite3*`,`int`,`void*`,new r.xWrap.FuncPtrAdapter({name:`xFilter`,bindScope:`transient`,...e}),new r.xWrap.FuncPtrAdapter({name:`xConflict`,signature:`i(pip)`,bindScope:`transient`}),`void*`,`**`,`int*`,`int`]],[`sqlite3changeset_apply_v2_strm`,`int`,[`sqlite3*`,new r.xWrap.FuncPtrAdapter({name:`xInput`,signature:`i(ppp)`,bindScope:`transient`}),`void*`,new r.xWrap.FuncPtrAdapter({name:`xFilter`,bindScope:`transient`,...e}),new r.xWrap.FuncPtrAdapter({name:`xConflict`,signature:`i(pip)`,bindScope:`transient`}),`void*`,`**`,`int*`,`int`]],[`sqlite3changeset_apply_v3`,`int`,[`sqlite3*`,`int`,`void*`,new r.xWrap.FuncPtrAdapter({name:`xFilter`,signature:`i(pp)`,bindScope:`transient`}),new r.xWrap.FuncPtrAdapter({name:`xConflict`,signature:`i(pip)`,bindScope:`transient`}),`void*`,`**`,`int*`,`int`]],[`sqlite3changeset_apply_v3_strm`,`int`,[`sqlite3*`,new r.xWrap.FuncPtrAdapter({name:`xInput`,signature:`i(ppp)`,bindScope:`transient`}),`void*`,new r.xWrap.FuncPtrAdapter({name:`xFilter`,signature:`i(pp)`,bindScope:`transient`}),new r.xWrap.FuncPtrAdapter({name:`xConflict`,signature:`i(pip)`,bindScope:`transient`}),`void*`,`**`,`int*`,`int`]],[`sqlite3changeset_concat`,`int`,[`int`,`void*`,`int`,`void*`,`int*`,`**`]],[`sqlite3changeset_concat_strm`,`int`,[new r.xWrap.FuncPtrAdapter({name:`xInputA`,signature:`i(ppp)`,bindScope:`transient`}),`void*`,new r.xWrap.FuncPtrAdapter({name:`xInputB`,signature:`i(ppp)`,bindScope:`transient`}),`void*`,new r.xWrap.FuncPtrAdapter({name:`xOutput`,signature:`i(ppi)`,bindScope:`transient`}),`void*`]],[`sqlite3changeset_conflict`,`int`,[`sqlite3_changeset_iter*`,`int`,`**`]],[`sqlite3changeset_finalize`,`int`,[`sqlite3_changeset_iter*`]],[`sqlite3changeset_fk_conflicts`,`int`,[`sqlite3_changeset_iter*`,`int*`]],[`sqlite3changeset_invert`,`int`,[`int`,`void*`,`int*`,`**`]],[`sqlite3changeset_invert_strm`,`int`,[new r.xWrap.FuncPtrAdapter({name:`xInput`,signature:`i(ppp)`,bindScope:`transient`}),`void*`,new r.xWrap.FuncPtrAdapter({name:`xOutput`,signature:`i(ppi)`,bindScope:`transient`}),`void*`]],[`sqlite3changeset_new`,`int`,[`sqlite3_changeset_iter*`,`int`,`**`]],[`sqlite3changeset_next`,`int`,[`sqlite3_changeset_iter*`]],[`sqlite3changeset_old`,`int`,[`sqlite3_changeset_iter*`,`int`,`**`]],[`sqlite3changeset_op`,`int`,[`sqlite3_changeset_iter*`,`**`,`int*`,`int*`,`int*`]],[`sqlite3changeset_pk`,`int`,[`sqlite3_changeset_iter*`,`**`,`int*`]],[`sqlite3changeset_start`,`int`,[`**`,`int`,`*`]],[`sqlite3changeset_start_strm`,`int`,[`**`,new r.xWrap.FuncPtrAdapter({name:`xInput`,signature:`i(ppp)`,bindScope:`transient`}),`void*`]],[`sqlite3changeset_start_v2`,`int`,[`**`,`int`,`*`,`int`]],[`sqlite3changeset_start_v2_strm`,`int`,[`**`,new r.xWrap.FuncPtrAdapter({name:`xInput`,signature:`i(ppp)`,bindScope:`transient`}),`void*`,`int`]],[`sqlite3session_attach`,`int`,[`sqlite3_session*`,`string`]],[`sqlite3session_changeset`,`int`,[`sqlite3_session*`,`int*`,`**`]],[`sqlite3session_changeset_size`,`i64`,[`sqlite3_session*`]],[`sqlite3session_changeset_strm`,`int`,[`sqlite3_session*`,new r.xWrap.FuncPtrAdapter({name:`xOutput`,signature:`i(ppp)`,bindScope:`transient`}),`void*`]],[`sqlite3session_config`,`int`,[`int`,`void*`]],[`sqlite3session_create`,`int`,[`sqlite3*`,`string`,`**`]],[`sqlite3session_diff`,`int`,[`sqlite3_session*`,`string`,`string`,`**`]],[`sqlite3session_enable`,`int`,[`sqlite3_session*`,`int`]],[`sqlite3session_indirect`,`int`,[`sqlite3_session*`,`int`]],[`sqlite3session_isempty`,`int`,[`sqlite3_session*`]],[`sqlite3session_memory_used`,`i64`,[`sqlite3_session*`]],[`sqlite3session_object_config`,`int`,[`sqlite3_session*`,`int`,`void*`]],[`sqlite3session_patchset`,`int`,[`sqlite3_session*`,`*`,`**`]],[`sqlite3session_patchset_strm`,`int`,[`sqlite3_session*`,new r.xWrap.FuncPtrAdapter({name:`xOutput`,signature:`i(ppp)`,bindScope:`transient`}),`void*`]],[`sqlite3session_table_filter`,void 0,[`sqlite3_session*`,new r.xWrap.FuncPtrAdapter({name:`xFilter`,...e,contextKey:(e,t)=>e[0]}),`*`]])}e.StructBinder=globalThis.Jaccwabyt({heap:r.heap8u,alloc:r.alloc,dealloc:r.dealloc,bigIntEnabled:r.bigIntEnabled,pointerIR:r.ptr.ir,memberPrefix:`$`}),delete globalThis.Jaccwabyt;{let o=r.xWrap.argAdapter(`string`);r.xWrap.argAdapter(`string:flexible`,e=>o(i.flexibleString(e))),r.xWrap.argAdapter(`string:static`,function(e){return r.isPtr(e)?e:(e=``+e,this[e]||(this[e]=r.allocCString(e)))}.bind(Object.create(null)));let s=r.xWrap.argAdapter(`*`),c=function(){};r.xWrap.argAdapter(`sqlite3_filename`,s)(`sqlite3_context*`,s)(`sqlite3_value*`,s)(`void*`,s)(`sqlite3_changegroup*`,s)(`sqlite3_changeset_iter*`,s)(`sqlite3_session*`,s)(`sqlite3_stmt*`,t=>s(t instanceof(e?.oo1?.Stmt||c)?t.pointer:t))(`sqlite3*`,t=>s(t instanceof(e?.oo1?.DB||c)?t.pointer:t))(`sqlite3_vfs*`,t=>typeof t==`string`?n.sqlite3_vfs_find(t)||e.SQLite3Error.toss(n.SQLITE_NOTFOUND,`Unknown sqlite3_vfs name:`,t):s(t instanceof(n.sqlite3_vfs||c)?t.pointer:t)),r.exports.sqlite3_declare_vtab&&r.xWrap.argAdapter(`sqlite3_index_info*`,e=>s(e instanceof(n.sqlite3_index_info||c)?e.pointer:e))(`sqlite3_module*`,e=>s(e instanceof(n.sqlite3_module||c)?e.pointer:e));let l=r.xWrap.resultAdapter(`*`);r.xWrap.resultAdapter(`sqlite3*`,l)(`sqlite3_context*`,l)(`sqlite3_stmt*`,l)(`sqlite3_value*`,l)(`sqlite3_vfs*`,l)(`void*`,l);for(let e of a.core)n[e[0]]=r.xWrap.apply(null,e);for(let e of a.wasmInternal)i[e[0]]=r.xWrap.apply(null,e);for(let e of a.int64)n[e[0]]=r.bigIntEnabled?r.xWrap.apply(null,e):()=>t(e[0]+`() is unavailable due to lack`,`of BigInt support in this build.`);delete a.core,delete a.int64,delete a.wasmInternal,i.sqlite3__wasm_db_error=function(t,r,i){return t?(r instanceof e.WasmAllocError?(r=n.SQLITE_NOMEM,i=0):r instanceof Error&&(i||=``+r,r=r.resultCode||n.SQLITE_ERROR),n.sqlite3_set_errmsg(t,r,i)||r):n.SQLITE_MISUSE}}{let i=r.xCall(`sqlite3__wasm_enum_json`);i||t(`Maintenance required: increase sqlite3__wasm_enum_json()'s`,`static buffer size!`),r.ctype=JSON.parse(r.cstrToJs(i));let a=[`access`,`authorizer`,`blobFinalizers`,`changeset`,`config`,`dataTypes`,`dbConfig`,`dbStatus`,`encodings`,`fcntl`,`flock`,`ioCap`,`limits`,`openFlags`,`prepareFlags`,`resultCodes`,`sqlite3Status`,`stmtStatus`,`syncFlags`,`trace`,`txnState`,`udfFlags`,`version`];r.bigIntEnabled&&a.push(`serialize`,`session`,`vtab`);for(let e of a)for(let t of Object.entries(r.ctype[e]))n[t[0]]=t[1];r.functionEntry(n.SQLITE_WASM_DEALLOC)||t(`Internal error: cannot resolve exported function`,`entry SQLITE_WASM_DEALLOC (==`+n.SQLITE_WASM_DEALLOC+`).`);let o=Object.create(null);for(let e of Object.entries(r.ctype.resultCodes))o[e[1]]=e[0];n.sqlite3_js_rc_str=e=>o[e];let s=Object.assign(Object.create(null),{WasmTestStruct:!0,sqlite3_index_info:!r.bigIntEnabled,sqlite3_index_constraint:!r.bigIntEnabled,sqlite3_index_orderby:!r.bigIntEnabled,sqlite3_index_constraint_usage:!r.bigIntEnabled});for(let t of r.ctype.structs)s[t.name]||(n[t.name]=e.StructBinder(t));if(n.sqlite3_index_info){for(let e of[`sqlite3_index_constraint`,`sqlite3_index_orderby`,`sqlite3_index_constraint_usage`])n.sqlite3_index_info[e]=n[e],delete n[e];n.sqlite3_vtab_config=r.xWrap(`sqlite3__wasm_vtab_config`,`int`,[`sqlite3*`,`int`,`int`])}}let o=(e,t,r)=>i.sqlite3__wasm_db_error(e,n.SQLITE_MISUSE,t+`() requires `+r+` argument`+(r===1?``:`s`)+`.`),s=e=>i.sqlite3__wasm_db_error(e,n.SQLITE_FORMAT,`SQLITE_UTF8 is the only supported encoding.`),c=e=>r.xWrap.argAdapter(`sqlite3*`)(e),l=e=>r.isPtr(e)?r.cstrToJs(e):e,u=function(e,t){e=c(e);let n=this.dbMap.get(e);if(t)!n&&t>0&&this.dbMap.set(e,n=Object.create(null));else return this.dbMap.delete(e),n;return n}.bind(Object.assign(Object.create(null),{dbMap:new Map}));u.addCollation=function(e,t){let n=u(e,1);n.collation||=new Set,n.collation.add(l(t).toLowerCase())},u._addUDF=function(e,t,n,r){t=l(t).toLowerCase();let i=r.get(t);i||r.set(t,i=new Set),i.add(n<0?-1:n)},u.addFunction=function(e,t,n){let r=u(e,1);r.udf||=new Map,this._addUDF(e,t,n,r.udf)},r.exports.sqlite3_create_window_function&&(u.addWindowFunc=function(e,t,n){let r=u(e,1);r.wudf||=new Map,this._addUDF(e,t,n,r.wudf)}),u.cleanup=function(t){t=c(t);for(let i of[[`sqlite3_busy_handler`,3],[`sqlite3_commit_hook`,3],[`sqlite3_preupdate_hook`,3],[`sqlite3_progress_handler`,4],[`sqlite3_rollback_hook`,3],[`sqlite3_set_authorizer`,3],[`sqlite3_trace_v2`,4],[`sqlite3_update_hook`,3]]){let[a,o]=i;if(!r.exports[a])continue;let s=[t];s.length=o;try{n[a](...s)}catch(t){e.config.warn(`close-time call of`,a+`(`,s,`) threw:`,t)}}let i=u(t,0);if(!i)return;if(i.collation){for(let e of i.collation)try{n.sqlite3_create_collation_v2(t,e,n.SQLITE_UTF8,0,0,0)}catch{}delete i.collation}let a;for(a=0;a<2;++a){let e=a?i.wudf:i.udf;if(!e)continue;let r=a?n.sqlite3_create_window_function:n.sqlite3_create_function_v2;for(let i of e){let e=i[0],o=i[1],s=[t,e,0,n.SQLITE_UTF8,0,0,0,0,0];a&&s.push(0);for(let e of o)try{s[2]=e,r.apply(null,s)}catch{}o.clear()}e.clear()}delete i.udf,delete i.wudf};{let e=r.xWrap(`sqlite3_close_v2`,`int`,`sqlite3*`);n.sqlite3_close_v2=function(t){if(arguments.length!==1)return o(t,`sqlite3_close_v2`,1);if(t)try{u.cleanup(t)}catch{}return e(t)}}if(n.sqlite3session_create){let e=r.xWrap(`sqlite3session_delete`,void 0,[`sqlite3_session*`]);n.sqlite3session_delete=function(t){if(arguments.length!==1)return o(pDb,`sqlite3session_delete`,1);t&&n.sqlite3session_table_filter(t,0,0),e(t)}}{let e=(e,t)=>`argv[`+t+`]:`+e[0]+`:`+r.cstrToJs(e[1]).toLowerCase(),t=r.xWrap(`sqlite3_create_collation_v2`,`int`,[`sqlite3*`,`string`,`int`,`*`,new r.xWrap.FuncPtrAdapter({name:`xCompare`,signature:`i(pipip)`,contextKey:e}),new r.xWrap.FuncPtrAdapter({name:`xDestroy`,signature:`v(p)`,contextKey:e})]);n.sqlite3_create_collation_v2=function(e,r,a,c,l,d){if(arguments.length!==6)return o(e,`sqlite3_create_collation_v2`,6);if(!(a&15))a|=n.SQLITE_UTF8;else if(n.SQLITE_UTF8!==(a&15))return s(e);try{let n=t(e,r,a,c,l,d);return n===0&&l instanceof Function&&u.addCollation(e,r),n}catch(t){return i.sqlite3__wasm_db_error(e,t)}},n.sqlite3_create_collation=(e,t,r,i,a)=>arguments.length===5?n.sqlite3_create_collation_v2(e,t,r,i,a,0):o(e,`sqlite3_create_collation`,5)}{let e=function(e,t){return e[0]+`:`+(e[2]<0?-1:e[2])+`:`+t+`:`+r.cstrToJs(e[1]).toLowerCase()},t=Object.assign(Object.create(null),{xInverseAndStep:{signature:`v(pip)`,contextKey:e,callProxy:e=>(t,r,i)=>{try{e(t,...n.sqlite3_values_to_js(r,i))}catch(e){n.sqlite3_result_error_js(t,e)}}},xFinalAndValue:{signature:`v(p)`,contextKey:e,callProxy:e=>t=>{try{n.sqlite3_result_js(t,e(t))}catch(e){n.sqlite3_result_error_js(t,e)}}},xFunc:{signature:`v(pip)`,contextKey:e,callProxy:e=>(t,r,i)=>{try{n.sqlite3_result_js(t,e(t,...n.sqlite3_values_to_js(r,i)))}catch(e){n.sqlite3_result_error_js(t,e)}}},xDestroy:{signature:`v(p)`,contextKey:e,callProxy:e=>t=>{try{e(t)}catch(e){console.error(`UDF xDestroy method threw:`,e)}}}}),a=r.xWrap(`sqlite3_create_function_v2`,`int`,[`sqlite3*`,`string`,`int`,`int`,`*`,new r.xWrap.FuncPtrAdapter({name:`xFunc`,...t.xFunc}),new r.xWrap.FuncPtrAdapter({name:`xStep`,...t.xInverseAndStep}),new r.xWrap.FuncPtrAdapter({name:`xFinal`,...t.xFinalAndValue}),new r.xWrap.FuncPtrAdapter({name:`xDestroy`,...t.xDestroy})]),c=r.exports.sqlite3_create_window_function?r.xWrap(`sqlite3_create_window_function`,`int`,[`sqlite3*`,`string`,`int`,`int`,`*`,new r.xWrap.FuncPtrAdapter({name:`xStep`,...t.xInverseAndStep}),new r.xWrap.FuncPtrAdapter({name:`xFinal`,...t.xFinalAndValue}),new r.xWrap.FuncPtrAdapter({name:`xValue`,...t.xFinalAndValue}),new r.xWrap.FuncPtrAdapter({name:`xInverse`,...t.xInverseAndStep}),new r.xWrap.FuncPtrAdapter({name:`xDestroy`,...t.xDestroy})]):void 0;n.sqlite3_create_function_v2=function e(t,r,c,l,d,f,p,m,h){if(e.length!==arguments.length)return o(t,`sqlite3_create_function_v2`,e.length);if(!(l&15))l|=n.SQLITE_UTF8;else if(n.SQLITE_UTF8!==(l&15))return s(t);try{let e=a(t,r,c,l,d,f,p,m,h);return e===0&&(f instanceof Function||p instanceof Function||m instanceof Function||h instanceof Function)&&u.addFunction(t,r,c),e}catch(e){return console.error(`sqlite3_create_function_v2() setup threw:`,e),i.sqlite3__wasm_db_error(t,e,`Creation of UDF threw: `+e)}},n.sqlite3_create_function=function e(t,r,i,a,s,c,l,u){return e.length===arguments.length?n.sqlite3_create_function_v2(t,r,i,a,s,c,l,u,0):o(t,`sqlite3_create_function`,e.length)},c?n.sqlite3_create_window_function=function e(t,r,a,l,d,f,p,m,h,g){if(e.length!==arguments.length)return o(t,`sqlite3_create_window_function`,e.length);if(!(l&15))l|=n.SQLITE_UTF8;else if(n.SQLITE_UTF8!==(l&15))return s(t);try{let e=c(t,r,a,l,d,f,p,m,h,g);return e===0&&(f instanceof Function||p instanceof Function||m instanceof Function||h instanceof Function||g instanceof Function)&&u.addWindowFunc(t,r,a),e}catch(e){return console.error(`sqlite3_create_window_function() setup threw:`,e),i.sqlite3__wasm_db_error(t,e,`Creation of UDF threw: `+e)}}:delete n.sqlite3_create_window_function,n.sqlite3_create_function_v2.udfSetResult=n.sqlite3_create_function.udfSetResult=n.sqlite3_result_js,n.sqlite3_create_window_function&&(n.sqlite3_create_window_function.udfSetResult=n.sqlite3_result_js),n.sqlite3_create_function_v2.udfConvertArgs=n.sqlite3_create_function.udfConvertArgs=n.sqlite3_values_to_js,n.sqlite3_create_window_function&&(n.sqlite3_create_window_function.udfConvertArgs=n.sqlite3_values_to_js),n.sqlite3_create_function_v2.udfSetError=n.sqlite3_create_function.udfSetError=n.sqlite3_result_error_js,n.sqlite3_create_window_function&&(n.sqlite3_create_window_function.udfSetError=n.sqlite3_result_error_js)}{let e=(e,t)=>(typeof e==`string`?t=-1:i.isSQLableTypedArray(e)?(t=e.byteLength,e=r.typedArrayToString(e instanceof ArrayBuffer?new Uint8Array(e):e)):Array.isArray(e)&&(e=e.join(``),t=-1),[e,t]),t={basic:r.xWrap(`sqlite3_prepare_v3`,`int`,[`sqlite3*`,`string`,`int`,`int`,`**`,`**`]),full:r.xWrap(`sqlite3_prepare_v3`,`int`,[`sqlite3*`,`*`,`int`,`int`,`**`,`**`])};n.sqlite3_prepare_v3=function a(s,c,l,u,d,f){if(a.length!==arguments.length)return o(s,`sqlite3_prepare_v3`,a.length);let[p,m]=e(c,Number(l));switch(typeof p){case`string`:return t.basic(s,p,m,u,d,null);case typeof r.ptr.null:return t.full(s,r.ptr.coerce(p),m,u,d,f);default:return i.sqlite3__wasm_db_error(s,n.SQLITE_MISUSE,`Invalid SQL argument type for sqlite3_prepare_v2/v3(). typeof=`+typeof p)}},n.sqlite3_prepare_v2=function e(t,r,i,a,s){return e.length===arguments.length?n.sqlite3_prepare_v3(t,r,i,0,a,s):o(t,`sqlite3_prepare_v2`,e.length)}}{let e=r.xWrap(`sqlite3_bind_text`,`int`,[`sqlite3_stmt*`,`int`,`string`,`int`,`*`]),t=r.xWrap(`sqlite3_bind_blob`,`int`,[`sqlite3_stmt*`,`int`,`*`,`int`,`*`]);n.sqlite3_bind_text=function t(a,s,c,l,u){if(t.length!==arguments.length)return o(n.sqlite3_db_handle(a),`sqlite3_bind_text`,t.length);if(r.isPtr(c)||c===null)return e(a,s,c,l,u);c instanceof ArrayBuffer?c=new Uint8Array(c):Array.isArray(pMem)&&(c=pMem.join(``));let d,f;try{if(i.isSQLableTypedArray(c))d=r.allocFromTypedArray(c),f=c.byteLength;else if(typeof c==`string`)[d,f]=r.allocCString(c);else return i.sqlite3__wasm_db_error(n.sqlite3_db_handle(a),n.SQLITE_MISUSE,`Invalid 3rd argument type for sqlite3_bind_text().`);return e(a,s,d,f,n.SQLITE_WASM_DEALLOC)}catch(e){return r.dealloc(d),i.sqlite3__wasm_db_error(n.sqlite3_db_handle(a),e)}},n.sqlite3_bind_blob=function e(a,s,c,l,u){if(e.length!==arguments.length)return o(n.sqlite3_db_handle(a),`sqlite3_bind_blob`,e.length);if(r.isPtr(c)||c===null)return t(a,s,c,l,u);c instanceof ArrayBuffer?c=new Uint8Array(c):Array.isArray(c)&&(c=c.join(``));let d,f;try{if(i.isBindableTypedArray(c))d=r.allocFromTypedArray(c),f=l>=0?l:c.byteLength;else if(typeof c==`string`)[d,f]=r.allocCString(c);else return i.sqlite3__wasm_db_error(n.sqlite3_db_handle(a),n.SQLITE_MISUSE,`Invalid 3rd argument type for sqlite3_bind_blob().`);return t(a,s,d,f,n.SQLITE_WASM_DEALLOC)}catch(e){return r.dealloc(d),i.sqlite3__wasm_db_error(n.sqlite3_db_handle(a),e)}}}if(!n.sqlite3_column_text){let e=r.xWrap.argAdapter(`sqlite3_stmt*`),t=r.xWrap.argAdapter(`int`),i=r.xWrap.argAdapter(`sqlite3_value*`),a=(e,t)=>r.typedArrayToString(r.heap8u(),Number(e),Number(e)+t);n.sqlite3_column_text=function(n,i){let o=e(n),s=t(i),c=r.exports.sqlite3_column_text(o,s);return c?a(c,r.exports.sqlite3_column_bytes(o,s)):null},n.sqlite3_value_text=function(e){let t=i(e),n=r.exports.sqlite3_value_text(t);return n?a(n,r.exports.sqlite3_value_bytes(t)):null}}n.sqlite3_config=function(e,...t){if(arguments.length<2)return n.SQLITE_MISUSE;switch(e){case n.SQLITE_CONFIG_COVERING_INDEX_SCAN:case n.SQLITE_CONFIG_MEMSTATUS:case n.SQLITE_CONFIG_SMALL_MALLOC:case n.SQLITE_CONFIG_SORTERREF_SIZE:case n.SQLITE_CONFIG_STMTJRNL_SPILL:case n.SQLITE_CONFIG_URI:return r.exports.sqlite3__wasm_config_i(e,t[0]);case n.SQLITE_CONFIG_LOOKASIDE:return r.exports.sqlite3__wasm_config_ii(e,t[0],t[1]);case n.SQLITE_CONFIG_MEMDB_MAXSIZE:return r.exports.sqlite3__wasm_config_j(e,t[0]);case n.SQLITE_CONFIG_GETMALLOC:case n.SQLITE_CONFIG_GETMUTEX:case n.SQLITE_CONFIG_GETPCACHE2:case n.SQLITE_CONFIG_GETPCACHE:case n.SQLITE_CONFIG_HEAP:case n.SQLITE_CONFIG_LOG:case n.SQLITE_CONFIG_MALLOC:case n.SQLITE_CONFIG_MMAP_SIZE:case n.SQLITE_CONFIG_MULTITHREAD:case n.SQLITE_CONFIG_MUTEX:case n.SQLITE_CONFIG_PAGECACHE:case n.SQLITE_CONFIG_PCACHE2:case n.SQLITE_CONFIG_PCACHE:case n.SQLITE_CONFIG_PCACHE_HDRSZ:case n.SQLITE_CONFIG_PMASZ:case n.SQLITE_CONFIG_SERIALIZED:case n.SQLITE_CONFIG_SINGLETHREAD:case n.SQLITE_CONFIG_SQLLOG:case n.SQLITE_CONFIG_WIN32_HEAPSIZE:default:return n.SQLITE_NOTFOUND}};{let e=new Set;n.sqlite3_auto_extension=function(t){if(t instanceof Function)t=r.installFunction(`i(ppp)`,t);else if(arguments.length!==1||!r.isPtr(t))return n.SQLITE_MISUSE;let i=r.exports.sqlite3_auto_extension(t);return t!==arguments[0]&&(i===0?e.add(t):r.uninstallFunction(t)),i},n.sqlite3_cancel_auto_extension=function(e){return!e||arguments.length!==1||!r.isPtr(e)?0:r.exports.sqlite3_cancel_auto_extension(e)},n.sqlite3_reset_auto_extension=function(){r.exports.sqlite3_reset_auto_extension();for(let t of e)r.uninstallFunction(t);e.clear()}}r.xWrap.FuncPtrAdapter.warnOnUse=!0;let d=e.StructBinder,f=function e(n,i,a,o=e.installMethodArgcCheck){if(n instanceof d.StructType?!(a instanceof Function)&&!r.isPtr(a)&&t(`Usage error: expecting a Function or WASM pointer to one.`):t(`Usage error: target object is-not-a StructType.`),arguments.length===1)return(t,r)=>e(n,t,r,o);e.argcProxy||(e.argcProxy=function(e,n,r,i){return function(...a){return r.length!==arguments.length&&t(`Argument mismatch for`,e.structInfo.name+`::`+n+`: Native signature is:`,i),r.apply(this,a)}},e.removeFuncList=function(){this.ondispose.__removeFuncList&&(this.ondispose.__removeFuncList.forEach((e,t)=>{if(r.isPtr(e))try{r.uninstallFunction(e)}catch{}}),delete this.ondispose.__removeFuncList)});let s=n.memberSignature(i);s.length<2&&t(`Member`,i,`does not have a function pointer signature:`,s);let c=n.memberKey(i),l=o&&!r.isPtr(a)?e.argcProxy(n,c,a,s):a;if(r.isPtr(l))l&&!r.functionEntry(l)&&t(`Pointer`,l,`is not a WASM function table entry.`),n[c]=l;else{let t=r.installFunction(l,s);n[c]=t,(!n.ondispose||!n.ondispose.__removeFuncList)&&(n.addOnDispose(`ondispose.__removeFuncList handler`,e.removeFuncList),n.ondispose.__removeFuncList=[]),n.ondispose.__removeFuncList.push(c,t)}return(t,r)=>e(n,t,r,o)};f.installMethodArgcCheck=!1;let p=function(e,t,n=f.installMethodArgcCheck){let r=new Map;for(let i of Object.keys(t)){let a=t[i],o=r.get(a);if(o){let t=e.memberKey(i);e[t]=e[e.memberKey(o)]}else f(e,i,a,n),r.set(a,i)}return e};d.StructType.prototype.installMethod=function(e,t,n=f.installMethodArgcCheck){return arguments.length<3&&e&&typeof e==`object`?p(this,...arguments):f(this,...arguments)},d.StructType.prototype.installMethods=function(e,t=f.installMethodArgcCheck){return p(this,e,t)}}),globalThis.sqlite3ApiBootstrap.initializers.push(function(e){let t=(...t)=>{throw new e.SQLite3Error(...t)},n=e.capi,r=e.wasm,i=e.util;e.__isUnderTest?console.debug.bind(console):e.config.debug,e.__isUnderTest?console.warn.bind(console):e.config.warn,e.__isUnderTest?console.error.bind(console):e.config.error;let a=new WeakMap,o=new Set,s=new WeakMap,c=(e,t,n)=>{let r=Object.getOwnPropertyDescriptor(e,t);return r?r.value:n},l=function(e,r){return r&&(e instanceof p&&(e=e.pointer),t(r,`sqlite3 result code`,r+`:`,e?n.sqlite3_errmsg(e):n.sqlite3_errstr(r))),arguments[0]},u=r.installFunction(`i(ippp)`,function(e,t,i,a){n.SQLITE_TRACE_STMT===e&&console.log(`SQL TRACE #`+ ++this.counter,`via sqlite3@`+t+`[`+n.sqlite3_db_filename(t,null)+`]`,r.cstrToJs(a))}.bind({counter:0})),d=Object.create(null),f=function i(...c){let f=i.normalizeArgs(...c),p;if(p=f[`sqlite3*`])f[`sqlite3*:takeOwnership`]||o.add(this),this.filename=n.sqlite3_db_filename(p,`main`);else{let i=f.filename,a=f.vfs,o=f.flags;(typeof i!=`string`&&!r.isPtr(i)||typeof o!=`string`||a&&typeof a!=`string`&&!r.isPtr(a))&&(e.config.error(`Invalid DB ctor args`,f,arguments),t(`Invalid arguments for DB constructor:`,arguments,`opts:`,f));let s=0;o.indexOf(`c`)>=0&&(s|=n.SQLITE_OPEN_CREATE|n.SQLITE_OPEN_READWRITE),o.indexOf(`w`)>=0&&(s|=n.SQLITE_OPEN_READWRITE),s===0&&(s|=n.SQLITE_OPEN_READONLY),s|=n.SQLITE_OPEN_EXRESCODE;let c=r.pstack.pointer;try{let e=r.pstack.allocPtr(),t=n.sqlite3_open_v2(i,e,s,a||r.ptr.null);p=r.peekPtr(e),l(p,t),n.sqlite3_extended_result_codes(p,1),o.indexOf(`t`)>=0&&n.sqlite3_trace_v2(p,n.SQLITE_TRACE_STMT,u,p)}catch(e){throw p&&n.sqlite3_close_v2(p),e}finally{r.pstack.restore(c)}this.filename=r.isPtr(i)?r.cstrToJs(i):i}if(a.set(this,p),s.set(this,Object.create(null)),!f[`sqlite3*`])try{let r=d[n.sqlite3_js_db_vfs(p)||t(`Internal error: cannot get VFS for new db handle.`)];r&&(r instanceof Function?r(this,e):l(p,n.sqlite3_exec(p,r,0,0,0)))}catch(e){throw this.close(),e}};f.setVfsPostOpenCallback=function(e,n){n instanceof Function||t(`dbCtorHelper.setVfsPostOpenCallback() should not be used with a non-function argument.`,arguments),d[e]=n},f.normalizeArgs=function(e=`:memory:`,t=`c`,n=null){let r={};return arguments.length===1&&arguments[0]&&typeof arguments[0]==`object`?(Object.assign(r,arguments[0]),r.flags===void 0&&(r.flags=`c`),r.vfs===void 0&&(r.vfs=null),r.filename===void 0&&(r.filename=`:memory:`)):(r.filename=e,r.flags=t,r.vfs=n),r};let p=function(...e){f.apply(this,e)};p.dbCtorHelper=f;let m={null:1,number:2,string:3,boolean:4,blob:5};r.bigIntEnabled&&(m.bigint=m.number);let h=function(){m!==arguments[2]&&t(n.SQLITE_MISUSE,`Do not call the Stmt constructor directly. Use DB.prepare().`),this.db=arguments[0],a.set(this,arguments[1]),arguments.length>3&&!arguments[3]&&o.add(this)},g=function(e){return e.pointer||t(`DB has been closed.`),e},_=function(e,n){return(n!==(n|0)||n<0||n>=e.columnCount)&&t(`Column index`,n,`is out of range.`),e},y=function(e,r){let a=Object.create(null);switch(a.opt=Object.create(null),r.length){case 1:typeof r[0]==`string`||i.isSQLableTypedArray(r[0])||Array.isArray(r[0])?a.sql=r[0]:r[0]&&typeof r[0]==`object`&&(a.opt=r[0],a.sql=a.opt.sql);break;case 2:a.sql=r[0],a.opt=r[1];break;default:t(`Invalid argument count for exec().`)}a.sql=i.flexibleString(a.sql),typeof a.sql!=`string`&&t(`Missing SQL argument or unsupported SQL value type.`);let o=a.opt;switch(o.returnValue){case`resultRows`:o.resultRows||=[],a.returnVal=()=>o.resultRows;break;case`saveSql`:o.saveSql||=[],a.returnVal=()=>o.saveSql;break;case void 0:case`this`:a.returnVal=()=>e;break;default:t(`Invalid returnValue value:`,o.returnValue)}if(!o.callback&&!o.returnValue&&o.rowMode!==void 0&&(o.resultRows||=[],a.returnVal=()=>o.resultRows),o.callback||o.resultRows)switch(o.rowMode===void 0?`array`:o.rowMode){case`object`:a.cbArg=(e,t)=>{t.columnNames||=e.getColumnNames([]);let n=e.get([]),r=Object.create(null);for(let e in t.columnNames)r[t.columnNames[e]]=n[e];return r};break;case`array`:a.cbArg=e=>e.get([]);break;case`stmt`:Array.isArray(o.resultRows)&&t(`exec(): invalid rowMode for a resultRows array: must`,`be one of 'array', 'object',`,`a result column number, or column name reference.`),a.cbArg=e=>e;break;default:if(i.isInt32(o.rowMode)){a.cbArg=e=>e.get(o.rowMode);break}if(typeof o.rowMode==`string`&&o.rowMode.length>1&&o.rowMode[0]===`$`){let e=o.rowMode.substr(1);a.cbArg=r=>{let i=r.get(Object.create(null))[e];return i===void 0?t(n.SQLITE_NOTFOUND,`exec(): unknown result column:`,e):i};break}t(`Invalid rowMode:`,o.rowMode)}return a},b=(e,t,n,...r)=>{let i=e.prepare(t);try{let e=i.bind(n).step()?i.get(...r):void 0;return i.reset(),e}finally{i.finalize()}},x=(e,t,n,r)=>e.exec({sql:t,bind:n,rowMode:r,returnValue:`resultRows`});p.checkRc=(e,t)=>l(e,t),p.prototype={isOpen:function(){return!!this.pointer},affirmOpen:function(){return g(this)},close:function(){let e=this.pointer;if(e){if(this.onclose&&this.onclose.before instanceof Function)try{this.onclose.before(this)}catch{}if(Object.keys(s.get(this)).forEach((e,t)=>{if(t&&t.pointer)try{t.finalize()}catch{}}),a.delete(this),s.delete(this),o.delete(this)||n.sqlite3_close_v2(e),this.onclose&&this.onclose.after instanceof Function)try{this.onclose.after(this)}catch{}delete this.filename}},changes:function(e=!1,t=!1){let r=g(this).pointer;return e?t?n.sqlite3_total_changes64(r):n.sqlite3_total_changes(r):t?n.sqlite3_changes64(r):n.sqlite3_changes(r)},dbFilename:function(e=`main`){return n.sqlite3_db_filename(g(this).pointer,e)},dbName:function(e=0){return n.sqlite3_db_name(g(this).pointer,e)},dbVfsName:function(e=0){let t,i=n.sqlite3_js_db_vfs(g(this).pointer,e);if(i){let e=new n.sqlite3_vfs(i);try{t=r.cstrToJs(e.$zName)}finally{e.dispose()}}return t},prepare:function(e){g(this);let i=r.pstack.pointer,a,o;try{a=r.pstack.alloc(8),p.checkRc(this,n.sqlite3_prepare_v2(this.pointer,e,-1,a,null)),o=r.peekPtr(a)}finally{r.pstack.restore(i)}o||t(`Cannot prepare empty SQL.`);let c=new h(this,o,m);return s.get(this)[o]=c,c},exec:function(){g(this);let e=y(this,arguments);if(!e.sql)return t(`exec() requires an SQL string.`);let a=e.opt,o=a.callback,s=Array.isArray(a.resultRows)?a.resultRows:void 0,c,l=a.bind,u=!!(e.cbArg||a.columnNames||s),d=r.scopedAllocPush(),f=Array.isArray(a.saveSql)?a.saveSql:void 0;try{let t=i.isSQLableTypedArray(e.sql),d=t?e.sql.byteLength:r.jstrlen(e.sql),g=r.scopedAlloc(2*r.ptr.size+(d+1)),_=r.ptr.add(g,r.ptr.size),y=r.ptr.add(_,r.ptr.size),b=r.ptr.add(y,d);for(t?r.heap8().set(e.sql,y):r.jstrcpy(e.sql,r.heap8(),y,d,!1),r.poke8(r.ptr.add(y,d),0);y&&r.peek8(y);){r.pokePtr([g,_],0),p.checkRc(this,n.sqlite3_prepare_v3(this.pointer,y,d,0,g,_));let t=r.peekPtr(g);if(y=r.peekPtr(_),d=Number(r.ptr.add(b,-y)),t){if(f&&f.push(n.sqlite3_sql(t).trim()),c=new h(this,t,m),l&&c.parameterCount&&(c.bind(l),l=null),u&&c.columnCount){let t=+!Array.isArray(a.columnNames);if(u=!1,e.cbArg||s){let n=Object.create(null);for(;c.step();E.delete(c)){t++===0&&c.getColumnNames(n.columnNames=a.columnNames||[]),E.add(c);let r=e.cbArg(c,n);if(s&&s.push(r),o&&!1===o.call(a,r,c))break}E.delete(c)}t===0&&c.getColumnNames(a.columnNames)}else c.step();c.reset().finalize(),c=null}}}finally{c&&(E.delete(c),c.finalize()),r.scopedAllocPop(d)}return e.returnVal()},createFunction:function(e,i,a){let o=e=>e instanceof Function;switch(arguments.length){case 1:a=e,e=a.name,i=a.xFunc||0;break;case 2:o(i)||(a=i,i=a.xFunc||0)}a||={},typeof e!=`string`&&t(`Invalid arguments: missing function name.`);let s=a.xStep||0,l=a.xFinal||0,u=a.xValue||0,d=a.xInverse||0,f;o(i)?(f=!1,(o(s)||o(l))&&t(`Ambiguous arguments: scalar or aggregate?`),s=l=null):o(s)?(o(l)||t(`Missing xFinal() callback for aggregate or window UDF.`),i=null):o(l)?t(`Missing xStep() callback for aggregate or window UDF.`):t(`Missing function-type properties.`),!1===f?(o(u)||o(d))&&t(`xValue and xInverse are not permitted for non-window UDFs.`):o(u)?(o(d)||t(`xInverse must be provided if xValue is.`),f=!0):o(d)&&t(`xValue must be provided if xInverse is.`);let m=a.pApp;m!=null&&!r.isPtr(m)&&t(`Invalid value for pApp property. Must be a legal WASM pointer value.`);let h=a.xDestroy||0;h&&!o(h)&&t(`xDestroy property must be a function.`);let g=0;c(a,`deterministic`)&&(g|=n.SQLITE_DETERMINISTIC),c(a,`directOnly`)&&(g|=n.SQLITE_DIRECTONLY),c(a,`innocuous`)&&(g|=n.SQLITE_INNOCUOUS),e=e.toLowerCase();let _=i||s,y=c(a,`arity`),b=typeof y==`number`?y:_.length?_.length-1:0,x;return x=f?n.sqlite3_create_window_function(this.pointer,e,b,n.SQLITE_UTF8|g,m||0,s,l,u,d,h):n.sqlite3_create_function_v2(this.pointer,e,b,n.SQLITE_UTF8|g,m||0,i,s,l,h),p.checkRc(this,x),this},selectValue:function(e,t,n){return b(this,e,t,0,n)},selectValues:function(e,t,n){let r=this.prepare(e),i=[];try{for(r.bind(t);r.step();)i.push(r.get(0,n));r.reset()}finally{r.finalize()}return i},selectArray:function(e,t){return b(this,e,t,[])},selectObject:function(e,t){return b(this,e,t,{})},selectArrays:function(e,t){return x(this,e,t,`array`)},selectObjects:function(e,t){return x(this,e,t,`object`)},openStatementCount:function(){return this.pointer?Object.keys(s.get(this)).length:0},transaction:function(e){let r=`BEGIN`;arguments.length>1&&(/[^a-zA-Z]/.test(arguments[0])&&t(n.SQLITE_MISUSE,`Invalid argument for BEGIN qualifier.`),r+=` `+arguments[0],e=arguments[1]),g(this).exec(r);try{let t=e(this);return this.exec(`COMMIT`),t}catch(e){throw this.exec(`ROLLBACK`),e}},savepoint:function(e){g(this).exec(`SAVEPOINT oo1`);try{let t=e(this);return this.exec(`RELEASE oo1`),t}catch(e){throw this.exec(`ROLLBACK to SAVEPOINT oo1; RELEASE SAVEPOINT oo1`),e}},checkRc:function(e){return l(this,e)}},p.wrapHandle=function(t,i=!1){if(!t||!r.isPtr(t))throw new e.SQLite3Error(n.SQLITE_MISUSE,`Argument must be a WASM sqlite3 pointer`);return new p({"sqlite3*":t,"sqlite3*:takeOwnership":!!i})};let S=function(e){return e.pointer||t(`Stmt has been closed.`),e},C=function(e){let t=m[e==null?`null`:typeof e];switch(t){case m.boolean:case m.null:case m.number:case m.string:return t;case m.bigint:return r.bigIntEnabled?t:void 0;default:return i.isBindableTypedArray(e)?m.blob:void 0}},w=function(e){return C(e)||t(`Unsupported bind() argument type:`,typeof e)},T=function(e,r){let a=typeof r==`number`?r:n.sqlite3_bind_parameter_index(e.pointer,r);return a===0||!i.isInt32(a)?t(`Invalid bind() parameter name: `+r):(a<1||a>e.parameterCount)&&t(`Bind index`,r,`is out of range.`),a},E=new Set,D=new Set,O=function(e,n){return E.has(e)&&t(`Operation is illegal when statement is locked:`,n),e},A=function a(o,s,c,l){O(S(o),`bind()`),a._||=(a._tooBigInt=e=>t(`BigInt value is too big to store without precision loss:`,e),{string:function(e,t,i,a){let[o,s]=r.allocCString(i,!0);return(a?n.sqlite3_bind_blob:n.sqlite3_bind_text)(e.pointer,t,o,s,n.SQLITE_WASM_DEALLOC)}}),w(l),s=T(o,s);let u=0;switch(l==null?m.null:c){case m.null:u=n.sqlite3_bind_null(o.pointer,s);break;case m.string:u=a._.string(o,s,l,!1);break;case m.number:{let e;i.isInt32(l)?e=n.sqlite3_bind_int:typeof l==`bigint`?i.bigIntFits64(l)?r.bigIntEnabled?e=n.sqlite3_bind_int64:i.bigIntFitsDouble(l)?(l=Number(l),e=n.sqlite3_bind_double):a._tooBigInt(l):a._tooBigInt(l):(l=Number(l),e=r.bigIntEnabled&&Number.isInteger(l)?n.sqlite3_bind_int64:n.sqlite3_bind_double),u=e(o.pointer,s,l);break}case m.boolean:u=n.sqlite3_bind_int(o.pointer,s,+!!l);break;case m.blob:{if(typeof l==`string`){u=a._.string(o,s,l,!0);break}l instanceof ArrayBuffer?l=new Uint8Array(l):i.isBindableTypedArray(l)||t(`Binding a value as a blob requires`,`that it be a string, Uint8Array, Int8Array, or ArrayBuffer.`);let e=r.alloc(l.byteLength||1);r.heap8().set(l.byteLength?l:[0],Number(e)),u=n.sqlite3_bind_blob(o.pointer,s,e,l.byteLength,n.SQLITE_WASM_DEALLOC);break}default:e.config.warn(`Unsupported bind() argument type:`,l),t(`Unsupported bind() argument type: `+typeof l)}return u&&p.checkRc(o.db.pointer,u),o};h.prototype={finalize:function(){let e=this.pointer;if(e){O(this,`finalize()`);let t=o.delete(this)?0:n.sqlite3_finalize(e);return delete s.get(this.db)[e],a.delete(this),E.delete(this),D.delete(this),delete this.parameterCount,delete this.db,t}},clearBindings:function(){return O(S(this),`clearBindings()`),n.sqlite3_clear_bindings(this.pointer),D.delete(this),this},reset:function(e){O(this,`reset()`),e&&this.clearBindings();let t=n.sqlite3_reset(S(this).pointer);return D.delete(this),l(this.db,t),this},bind:function(){S(this);let e,n;switch(arguments.length){case 1:e=1,n=arguments[0];break;case 2:e=arguments[0],n=arguments[1];break;default:t(`Invalid bind() arguments.`)}return n===void 0?this:(this.parameterCount||t(`This statement has no bindable parameters.`),D.delete(this),n===null?A(this,e,m.null,n):Array.isArray(n)?(arguments.length!==1&&t(`When binding an array, an index argument is not permitted.`),n.forEach((e,t)=>A(this,t+1,w(e),e)),this):(n instanceof ArrayBuffer&&(n=new Uint8Array(n)),typeof n==`object`&&!i.isBindableTypedArray(n)?(arguments.length!==1&&t(`When binding an object, an index argument is not permitted.`),Object.keys(n).forEach(e=>A(this,e,w(n[e]),n[e])),this):A(this,e,w(n),n)))},bindAsBlob:function(e,n){S(this),arguments.length===1&&(n=e,e=1);let r=w(n);return m.string!==r&&m.blob!==r&&m.null!==r&&t(`Invalid value type for bindAsBlob()`),A(this,e,m.blob,n)},step:function(){O(this,`step()`);let t=n.sqlite3_step(S(this).pointer);switch(t){case n.SQLITE_DONE:return D.delete(this),!1;case n.SQLITE_ROW:return D.add(this),!0;default:D.delete(this),e.config.warn(`sqlite3_step() rc=`,t,n.sqlite3_js_rc_str(t),`SQL =`,n.sqlite3_sql(this.pointer)),p.checkRc(this.db.pointer,t)}},stepReset:function(){return this.step(),this.reset()},stepFinalize:function(){try{let e=this.step();return this.reset(),e}finally{try{this.finalize()}catch{}}},get:function(e,a){if(D.has(S(this))||t(`Stmt.step() has not (recently) returned true.`),Array.isArray(e)){let t=0,n=this.columnCount;for(;t<n;)e[t]=this.get(t++);return e}if(e&&typeof e==`object`){let t=0,r=this.columnCount;for(;t<r;)e[n.sqlite3_column_name(this.pointer,t)]=this.get(t++);return e}switch(_(this,e),a===void 0?n.sqlite3_column_type(this.pointer,e):a){case n.SQLITE_NULL:return null;case n.SQLITE_INTEGER:if(r.bigIntEnabled){let t=n.sqlite3_column_int64(this.pointer,e);return t>=-(2**53-1)&&t<=2**53-1?Number(t).valueOf():t}{let r=n.sqlite3_column_double(this.pointer,e);return(r>2**53-1||r<-(2**53-1))&&t(`Integer is out of range for JS integer range: `+r),i.isInt32(r)?r|0:r}case n.SQLITE_FLOAT:return n.sqlite3_column_double(this.pointer,e);case n.SQLITE_TEXT:return n.sqlite3_column_text(this.pointer,e);case n.SQLITE_BLOB:{let t=n.sqlite3_column_bytes(this.pointer,e),i=n.sqlite3_column_blob(this.pointer,e),a=new Uint8Array(t);return t&&(a.set(r.heap8u().slice(Number(i),Number(i)+t),0),this.db._blobXfer instanceof Array&&this.db._blobXfer.push(a.buffer)),a}default:t(`Don't know how to translate`,`type of result column #`+e+`.`)}t(`Not reached.`)},getInt:function(e){return this.get(e,n.SQLITE_INTEGER)},getFloat:function(e){return this.get(e,n.SQLITE_FLOAT)},getString:function(e){return this.get(e,n.SQLITE_TEXT)},getBlob:function(e){return this.get(e,n.SQLITE_BLOB)},getJSON:function(e){let t=this.get(e,n.SQLITE_STRING);return t===null?t:JSON.parse(t)},getColumnName:function(e){return n.sqlite3_column_name(_(S(this),e).pointer,e)},getColumnNames:function(e=[]){_(S(this),0);let t=this.columnCount;for(let r=0;r<t;++r)e.push(n.sqlite3_column_name(this.pointer,r));return e},getParamIndex:function(e){return S(this).parameterCount?n.sqlite3_bind_parameter_index(this.pointer,e):void 0},getParamName:function(e){return S(this).parameterCount?n.sqlite3_bind_parameter_name(this.pointer,e):void 0},isBusy:function(){return n.sqlite3_stmt_busy(S(this))!==0},isReadOnly:function(){return n.sqlite3_stmt_readonly(S(this))!==0}};{let e={enumerable:!0,get:function(){return a.get(this)},set:()=>t(`The pointer property is read-only.`)};Object.defineProperty(h.prototype,"pointer",e),Object.defineProperty(p.prototype,"pointer",e)}Object.defineProperty(h.prototype,"columnCount",{enumerable:!1,get:function(){return n.sqlite3_column_count(this.pointer)},set:()=>t(`The columnCount property is read-only.`)}),Object.defineProperty(h.prototype,"parameterCount",{enumerable:!1,get:function(){return n.sqlite3_bind_parameter_count(this.pointer)},set:()=>t(`The parameterCount property is read-only.`)}),h.wrapHandle=function(t,n,i=!1){if(!(t instanceof p)||!t.pointer)throw new e.SQLite3Error(e.SQLITE_MISUSE,`First argument must be an opened sqlite3.oo1.DB instance`);if(!n||!r.isPtr(n))throw new e.SQLite3Error(e.SQLITE_MISUSE,`Second argument must be a WASM sqlite3_stmt pointer`);return new h(t,n,m,!!i)},e.oo1={DB:p,Stmt:h}}),globalThis.sqlite3ApiBootstrap.initializers.push(function(e){let t=e.util;e.initWorker1API=function(){let e=(...e)=>{throw Error(e.join(` `))};globalThis.WorkerGlobalScope instanceof Function||e(`initWorker1API() must be run from a Worker thread.`);let n=this.sqlite3||e(`Missing this.sqlite3 object.`),r=n.oo1.DB,i=function(e){let t=a.idMap.get(e);return t||(t=`db#`+ ++a.idSeq+`:`+Math.floor(Math.random()*1e8)+`:`+Math.floor(Math.random()*1e8),a.idMap.set(e,t),t)},a={dbList:[],idSeq:0,idMap:new WeakMap,xfer:[],open:function(e){let t=new r(e);return this.dbs[i(t)]=t,this.dbList.indexOf(t)<0&&this.dbList.push(t),t},close:function(e,n){if(e){delete this.dbs[i(e)];let r=e.filename,a=t.sqlite3__wasm_db_vfs(e.pointer,0);e.close();let o=this.dbList.indexOf(e);o>=0&&this.dbList.splice(o,1),n&&r&&a&&t.sqlite3__wasm_vfs_unlink(a,r)}},post:function(e,t){t&&t.length?(globalThis.postMessage(e,Array.from(t)),t.length=0):globalThis.postMessage(e)},dbs:Object.create(null),getDb:function(t,n=!0){return this.dbs[t]||(n?e(`Unknown (or closed) DB ID:`,t):void 0)}},o=function(t=a.dbList[0]){return t&&t.pointer?t:e(`DB is not opened.`)},s=function(e,t=!0){let n=a.getDb(e.dbId,!1)||a.dbList[0];return t?o(n):n},c=function(){return a.dbList[0]&&i(a.dbList[0])},l={open:function(t){let r=Object.create(null),o=t.args||Object.create(null);o.simulateError&&e(`Throwing because of simulateError flag.`);let s=Object.create(null);r.vfs=o.vfs,r.filename=o.filename||``;let c=a.open(r);return s.filename=c.filename,s.persistent=!!n.capi.sqlite3_js_db_uses_vfs(c.pointer,`opfs`),s.dbId=i(c),s.vfs=c.dbVfsName(),s},close:function(e){let t=s(e,!1),n={filename:t&&t.filename};if(t){let n=e.args&&typeof e.args==`object`?!!e.args.unlink:!1;a.close(t,n)}return n},exec:function(t){let r=typeof t.args==`string`?{sql:t.args}:t.args||Object.create(null);r.rowMode===`stmt`?e(`Invalid rowMode for 'exec': stmt mode`,`does not work in the Worker API.`):r.sql||e(`'exec' requires input SQL.`);let i=s(t);(r.callback||Array.isArray(r.resultRows))&&(i._blobXfer=a.xfer);let o=r.callback,c=0,l=!!r.columnNames;typeof o==`string`&&(l||(r.columnNames=[]),r.callback=function(e,t){a.post({type:o,columnNames:r.columnNames,rowNumber:++c,row:e},a.xfer)});try{let e=r.countChanges?i.changes(!0,r.countChanges===64):void 0;i.exec(r),e!==void 0&&(r.changeCount=i.changes(!0,r.countChanges===64)-e);let t=r.lastInsertRowId?n.capi.sqlite3_last_insert_rowid(i):void 0;t!==void 0&&(r.lastInsertRowId=t),r.callback instanceof Function&&(r.callback=o,a.post({type:o,columnNames:r.columnNames,rowNumber:null,row:void 0}))}finally{delete i._blobXfer,r.callback&&=o}return r},"config-get":function(){let e=Object.create(null),t=n.config;return[`bigIntEnabled`].forEach(function(n){Object.getOwnPropertyDescriptor(t,n)&&(e[n]=t[n])}),e.version=n.version,e.vfsList=n.capi.sqlite3_js_vfs_list(),e},export:function(e){let t=s(e),r={byteArray:n.capi.sqlite3_js_db_export(t.pointer),filename:t.filename,mimetype:`application/x-sqlite3`};return a.xfer.push(r.byteArray.buffer),r},toss:function(t){e(`Testing worker exception`)}};globalThis.onmessage=async function(t){t=t.data;let n,r=t.dbId,i=t.type,o=performance.now();try{l.hasOwnProperty(i)&&l[i]instanceof Function?n=await l[i](t):e(`Unknown db worker message type:`,t.type)}catch(e){i=`error`,n={operation:t.type,message:e.message,errorClass:e.name,input:t},e.stack&&(n.stack=typeof e.stack==`string`?e.stack.split(/\n\s*/):e.stack)}r||=n.dbId||c(),a.post({type:i,dbId:r,messageId:t.messageId,workerReceivedTime:o,workerRespondTime:performance.now(),departureTime:t.departureTime,result:n},a.xfer)},globalThis.postMessage({type:`sqlite3-api`,result:`worker1-ready`})}.bind({sqlite3:e})}),globalThis.sqlite3ApiBootstrap.initializers.push(function(e){let t=e.wasm,n=e.capi,r=e.util.toss3,i=Object.create(null);e.vfs=i,n.sqlite3_vfs.prototype.registerVfs=function(t=!1){this instanceof e.capi.sqlite3_vfs||r(`Expecting a sqlite3_vfs-type argument.`);let i=n.sqlite3_vfs_register(this,+!!t);return i&&r(`sqlite3_vfs_register(`,this,`) failed with rc`,i),this.pointer!==n.sqlite3_vfs_find(this.$zName)&&r(`BUG: sqlite3_vfs_find(vfs.$zName) failed for just-installed VFS`,this),this},i.installVfs=function(e){let n=0,i=[`io`,`vfs`];for(let r of i){let i=e[r];i&&(++n,i.struct.installMethods(i.methods,!!i.applyArgcCheck),r===`vfs`&&(!i.struct.$zName&&typeof i.name==`string`&&i.struct.addOnDispose(i.struct.$zName=t.allocCString(i.name)),i.struct.registerVfs(!!i.asDefault)))}return n||r(`Misuse: installVfs() options object requires at least`,`one of:`,i),this}}),globalThis.sqlite3ApiBootstrap.initializers.push(function(e){if(!e.wasm.exports.sqlite3_declare_vtab)return;let t=e.wasm,n=e.capi,r=e.util.toss3,i=Object.create(null);e.vtab=i;let a=n.sqlite3_index_info;a.prototype.nthConstraint=function(e,n=!1){if(e<0||e>=this.$nConstraint)return!1;let r=t.ptr.add(this.$aConstraint,a.sqlite3_index_constraint.structInfo.sizeof*e);return n?r:new a.sqlite3_index_constraint(r)},a.prototype.nthConstraintUsage=function(e,n=!1){if(e<0||e>=this.$nConstraint)return!1;let r=t.ptr.add(this.$aConstraintUsage,a.sqlite3_index_constraint_usage.structInfo.sizeof*e);return n?r:new a.sqlite3_index_constraint_usage(r)},a.prototype.nthOrderBy=function(e,n=!1){if(e<0||e>=this.$nOrderBy)return!1;let r=t.ptr.add(this.$aOrderBy,a.sqlite3_index_orderby.structInfo.sizeof*e);return n?r:new a.sqlite3_index_orderby(r)};let o=function(n,r){return function(i,a=!1){if(arguments.length===0&&(i=new r),i instanceof r)return this.set(i.pointer,i),i;t.isPtr(i)||e.SQLite3Error.toss(`Invalid argument to`,n+`()`);let o=this.get(i);return a&&this.delete(i),o}.bind(new Map)},s=function(e,n){let r=o(e,n);return Object.assign(Object.create(null),{StructType:n,create:e=>{let n=r();return t.pokePtr(e,n.pointer),n},get:e=>r(e),unget:e=>r(e,!0),dispose:e=>r(e,!0)?.dispose?.()})};i.xVtab=s(`xVtab`,n.sqlite3_vtab),i.xCursor=s(`xCursor`,n.sqlite3_vtab_cursor),i.xIndexInfo=e=>new n.sqlite3_index_info(e),i.xError=function t(r,i,a){if(t.errorReporter instanceof Function)try{t.errorReporter(`sqlite3_module::`+r+`(): `+i.message)}catch{}let o;return i instanceof e.WasmAllocError?o=n.SQLITE_NOMEM:arguments.length>2?o=a:i instanceof e.SQLite3Error&&(o=i.resultCode),o||n.SQLITE_ERROR},i.xError.errorReporter=e.config.error.bind(e.config),i.xRowid=(e,n)=>t.poke(e,n,`i64`),i.setupModule=function(a){let o=!1,s=this instanceof n.sqlite3_module?this:a.struct||(o=new n.sqlite3_module);try{let n=a.methods||r(`Missing 'methods' object.`);for(let e of Object.entries({xConnect:`xCreate`,xDisconnect:`xDestroy`})){let t=e[0],r=e[1];!0===n[t]?n[t]=n[r]:!0===n[r]&&(n[r]=n[t])}if(a.catchExceptions){let r=function(n,r){return[`xConnect`,`xCreate`].indexOf(n)>=0?function(a,o,s,c,l,u){try{return r(...arguments)||0}catch(r){return r instanceof e.WasmAllocError||(t.dealloc(t.peekPtr(u)),t.pokePtr(u,t.allocCString(r.message))),i.xError(n,r)}}:function(...e){try{return r(...e)||0}catch(e){return i.xError(n,e)}}},a=[`xCreate`,`xConnect`,`xBestIndex`,`xDisconnect`,`xDestroy`,`xOpen`,`xClose`,`xFilter`,`xNext`,`xEof`,`xColumn`,`xRowid`,`xUpdate`,`xBegin`,`xSync`,`xCommit`,`xRollback`,`xFindFunction`,`xRename`,`xSavepoint`,`xRelease`,`xRollbackTo`,`xShadowName`],o=Object.create(null);for(let e of a){let t=n[e];if(t instanceof Function)o[e]=e===`xConnect`&&n.xCreate===t?n.xCreate:e===`xCreate`&&n.xConnect===t?n.xConnect:r(e,t);else continue}s.installMethods(o,!1)}else s.installMethods(n,!!a.applyArgcCheck);if(s.$iVersion===0){let e;e=typeof a.iVersion==`number`?a.iVersion:s.$xIntegrity?4:s.$xShadowName?3:s.$xSavePoint||s.$xRelease||s.$xRollbackTo?2:1,s.$iVersion=e}}catch(e){throw o&&o.dispose(),e}return s},n.sqlite3_module.prototype.setupModule=function(e){return i.setupModule.call(this,e)}}),globalThis.sqlite3ApiBootstrap.initializers.push(function(e){if(e.config.disable?.vfs?.kvvfs)return;let t=e.capi,n=t.sqlite3_kvvfs_methods,r=t.KVVfsFile,i=e.capi.sqlite3_vfs_find(`kvvfs`);if(delete t.sqlite3_kvvfs_methods,delete t.KVVfsFile,!i)return;let a=e.util,o=e.wasm,s=a.toss3,c=new n(o.exports.sqlite3__wasm_kvvfs_methods());a.assert(32<=c.$nKeySize,`unexpected kvvfsMethods.$nKeySize: `+c.$nKeySize);let l=Object.assign(Object.create(null),{rxJournalSuffix:/-journal$/,zKeyJrnl:o.allocCString(`jrnl`),zKeySz:o.allocCString(`sz`),keySize:c.$nKeySize,buffer:Object.assign(Object.create(null),{n:c.$nBufferSize,pool:Object.create(null)})});l.memBuffer=(e=0)=>l.buffer.pool[e]??=o.alloc(l.buffer.n),l.memBufferFree=e=>{let t=l.buffer.pool[e];t&&(o.dealloc(t),delete l.buffer.pool[e])};let u=e.__isUnderTest?(...t)=>e.config.debug?.(`kvvfs:`,...t):()=>{},d=(...t)=>e.config.warn?.(`kvvfs:`,...t),f=(...t)=>e.config.error?.(`kvvfs:`,...t);class p{#e=Object.create(null);#t=null;#n=0;constructor(){this.clear()}#r(){return this.#t??=Object.keys(this.#e)}key(e){return e<0||e>=this.#n?null:this.#r()[e]}getItem(e){return this.#e[e]??null}setItem(e,t){e in this.#e||(++this.#n,this.#t=null),this.#e[e]=``+t}removeItem(e){e in this.#e&&(delete this.#e[e],--this.#n,this.#t=null)}clear(){this.#e=Object.create(null),this.#t=null,this.#n=0}get length(){return this.#n}}let m=e=>e===`local`||e===`session`,h=e=>m(e)?`kvvfs-`+e+`-`:``,g=function(e,n=!1){if(m(e))return;let r=new Blob([e]).size;r||s(t.SQLITE_MISUSE,`Empty name is not permitted.`);let i=l.keySize-1;l.rxJournalSuffix.test(e)?n||s(t.SQLITE_MISUSE,`Storage names may not have a '-journal' suffix.`):[`-wal`,`-shm`].filter(t=>e.endsWith(t)).length?s(t.SQLITE_MISUSE,`Storage names may not have a -wal or -shm suffix.`):i-=8,r>i&&s(t.SQLITE_RANGE,`Storage name is too long. Limit =`,i);let a;for(a=0;a<r;++a){let n=e.codePointAt(a);n<32&&s(t.SQLITE_RANGE,`Illegal character (`+n+`d) in storage name:`,e)}},_=(e,t=void 0)=>Object.assign(Object.create(null),{jzClass:e,refc:1,deleteAtRefc0:!1,storage:t||new p,keyPrefix:h(e),files:[],listeners:void 0}),y=e.kvvfs=Object.create(null);e.__isUnderTest&&(y.log=Object.assign(Object.create(null),{xOpen:!1,xClose:!1,xWrite:!1,xRead:!1,xSync:!1,xAccess:!1,xFileControl:!1,xRcrdRead:!1,xRcrdWrite:!1,xRcrdDelete:!1}));let b=function(t){let n=l.rxJournalSuffix.test(t.jzClass)?t.jzClass.replace(l.rxJournalSuffix,``):t.jzClass+`-journal`;y?.log?.xClose&&u(`cleaning up storage handles [`,t.jzClass,n,`]`,t),delete l.storagePool[t.jzClass],delete l.storagePool[n],e.__isUnderTest||(delete t.storage,delete t.refc)},x=e=>l.storagePool[e.jzClass]=l.storagePool[e.jzClass+`-journal`]=e;l.storagePool=Object.assign(Object.create(null),{".":_(`.`)}),globalThis.Storage&&(globalThis.localStorage instanceof globalThis.Storage&&(l.storagePool.local=_(`local`,globalThis.localStorage)),globalThis.sessionStorage instanceof globalThis.Storage&&(l.storagePool.session=_(`session`,globalThis.sessionStorage))),l.builtinStorageNames=Object.keys(l.storagePool);let S=e=>l.builtinStorageNames.indexOf(e)>-1;for(let e of Object.keys(l.storagePool)){let t=l.storagePool[e];l.storagePool[e+`-journal`]=t}l.setError=(e=void 0,n=t.SQLITE_ERROR)=>e?(l.lastError=e,e.resultCode|0||n):(delete l.lastError,0),l.popError=()=>{let e=l.lastError;return delete l.lastError,e};let C=e=>{d(`kvvfs.listener handler threw:`,e)},w=o.exports.sqlite3__wasm_kvvfs_decode,T=o.exports.sqlite3__wasm_kvvfs_encode,E=async function(e,t,...n){try{t.keyPrefix&&n[0]&&(n[0]=n[0].replace(t.keyPrefix,``));let r,i,a,s;for(let c of t.listeners){let u=Object.create(null);u.storageName=t.jzClass,u.type=e,c.decodePages;let f=c.events[e];if(f){if(!c.includeJournal&&n[0]===`jrnl`)continue;if(e===`write`&&c.decodePages&&+n[0]>0){if(u.data=[n[0]],s?.[n[0]]){u.data[1]=s[n[0]];continue}r??=new TextEncoder(`utf-8`),i??=l.memBuffer(10),a??=l.memBuffer(11);let e=r.encode(n[1]),t=o.heap8u();t.set(e,Number(i)),t[o.ptr.addn(i,e.length)]=0;let c=w(i,a,l.buffer.n);if(c>0)s??=Object.create(null),s[n[0]]=u.data[1]=t.slice(Number(a),o.ptr.addn(a,c));else continue}else u.data=n.length?n.length===1?n[0]:n:void 0;try{f(u)?.catch?.(C)}catch(n){d(`notifyListeners [`,t.jzClass,`]`,e,n)}}}}catch(e){C(e)}},D=e=>typeof e==`string`?l.storagePool[e]:l.storagePool[o.cstrToJs(e)],O=o.exports.sqlite3__wasm_kvvfsMakeKey,A=(e,t,n)=>t&&e.keyPrefix?O(t,n):n,ee=(e,t,n)=>o.cstrToJs(A(e,t,n)),te=e=>+e.storage.getItem(e.keyPrefix+`sz`),j=new Map,M={vfs:Object.create(null),ioDb:Object.create(null),ioJrnl:Object.create(null)},N=new t.sqlite3_vfs(c.$pVfs),P=new t.sqlite3_io_methods(c.$pIoDb),F=new t.sqlite3_io_methods(c.$pIoJrnl),ne=Object.create(null),re=Object.assign(Object.create(null),{pFileHandles:j,cache:l,storageForZClass:D,KVVfsStorage:p,disablePageSizeChange:!0});y.log&&(y.internal=re);let ie={recordHandler:{xRcrdRead:(e,n,r,i)=>{try{let a=o.cstrToJs(e),c=D(a);if(!c)return-1;let u=ee(c,e,n);y?.log?.xRcrdRead&&d(`xRcrdRead`,a,u,i,c);let f=c.storage.getItem(u);if(f===null)return-1;let p=f.length;if(i<=0)return p;if(i===1)return o.poke(r,0),p;i+1<p&&s(t.SQLITE_RANGE,`xRcrdRead()`,a,u,`input buffer is too small: need`,p,`but have`,i);let m=l.memBuffer(0),h=o.heap8(),g;for(g=0;g<p;++g)h[o.ptr.add(m,g)]=f.codePointAt(g)&255;return h.copyWithin(Number(r),Number(m),o.ptr.addn(m,g)),h[o.ptr.add(r,p)]=0,i}catch(e){return f(`kvrecordRead()`,e),l.setError(e),-2}},xRcrdWrite:(e,n,r)=>{try{let t=D(e),i=ee(t,e,n),a=o.cstrToJs(r);return y?.log?.xRcrdWrite&&d(`xRcrdWrite`,i,t),t.storage.setItem(i,a),t.listeners&&E(`write`,t,i,a),0}catch(e){return f(`kvrecordWrite()`,e),l.setError(e,t.SQLITE_IOERR)}},xRcrdDelete:(e,n)=>{try{let t=D(e),r=ee(t,e,n);return y?.log?.xRcrdDelete&&d(`xRcrdDelete`,r,t),t.storage.removeItem(r),t.listeners&&E(`delete`,t,r),0}catch(e){return f(`kvrecordDelete()`,e),l.setError(e,t.SQLITE_IOERR)}}},vfs:{xOpen:function(e,n,i,c,f){l.popError();let p;try{n||=(p=o.allocCString(``+i+`.`+(Math.random()*1e5|0)),p);let d=o.cstrToJs(n);y?.log?.xOpen&&u(`xOpen`,d,`flags =`,c),g(d,!0),c&(t.SQLITE_OPEN_MAIN_DB|t.SQLITE_OPEN_TEMP_DB|t.SQLITE_OPEN_TRANSIENT_DB)&&l.rxJournalSuffix.test(d)&&s(t.SQLITE_ERROR,`DB files may not have a '-journal' suffix.`);let m=D(d);!m&&!(c&t.SQLITE_OPEN_CREATE)&&s(t.SQLITE_ERROR,`Storage not found:`,d);let h=M.vfs.xOpen(e,n,i,c,f);if(h)return h;let b=!!(t.SQLITE_OPEN_DELETEONCLOSE&c);o.isPtr(arguments[1])&&t.sqlite3_uri_boolean(n,`delete-on-close`,0)&&(b=!0);let S=new r(i);if(a.assert(S.$zClass,`Missing f.$zClass`),S.addOnDispose(p),p=void 0,m)++m.refc,m.files.push(S),o.poke32(f,c);else{o.poke32(f,c|t.SQLITE_OPEN_CREATE),a.assert(!S.$isJournal,`Opening a journal before its db? `+d);let e=d.replace(l.rxJournalSuffix,``);m=_(e),x(m),m.files.push(S),m.deleteAtRefc0=b,y?.log?.xOpen&&u(`xOpen installed storage handle [`,e,e+`-journal`,`]`,m)}return j.set(i,{store:m,file:S,jzClass:d}),m.listeners&&E(`open`,m,m.files.length),0}catch(e){return d(`xOpen:`,e),l.setError(e)}finally{p&&o.dealloc(p)}},xDelete:function(e,t,n){l.popError();try{let e=o.cstrToJs(t);return l.rxJournalSuffix.test(e)&&ne.xRcrdDelete(t,l.zKeyJrnl),0}catch(e){return d(`xDelete`,e),l.setError(e)}},xAccess:function(e,t,n,r){l.popError();try{let e=D(t),i=e?.jzClass||o.cstrToJs(t);if(y?.log?.xAccess&&u(`xAccess`,i,`flags =`,n,`*pResOut =`,o.peek32(r),`store =`,e),!e)try{g(i)}catch{return o.poke32(r,0),0}if(e){let t=e.keyPrefix+(l.rxJournalSuffix.test(i)?`jrnl`:`1`),n=+!e.storage.getItem(t);o.poke32(r,n)}else o.poke32(r,0);return 0}catch(e){return f(`xAccess`,e),l.setError(e)}},xRandomness:function(e,t,n){let r=o.heap8u(),i=0,a=Number(n);for(;i<t;++i)r[a+i]=Math.random()*255e3&255;return t},xGetLastError:function(e,n,r){let i=l.popError();if(u(`xGetLastError`,i),i){let e=o.scopedAllocPush();try{let[e,a]=o.scopedAllocCString(i.message,!0);return o.cstrncpy(r,e,n),a>n&&o.poke8(o.ptr.add(r,n,-1),0),u(`set xGetLastError`,i.message),i.resultCode|0||t.SQLITE_IOERR}catch{return t.SQLITE_NOMEM}finally{o.scopedAllocPop(e)}}return 0}},ioDb:{xClose:function(e){l.popError();try{let t=j.get(e);if(y?.log?.xClose&&u(`xClose`,e,t),t){j.delete(e);let n=t.store;n.files=n.files.filter(e=>e!==t.file),--n.refc<=0&&n.deleteAtRefc0&&b(n),M.ioDb.xClose(e),t.file.dispose(),n.listeners&&E(`close`,n,n.files.length)}return 0}catch(e){return f(`xClose`,e),l.setError(e)}},xFileControl:function(e,n,r){l.popError();try{let i=j.get(e);if(a.assert(i,`Missing KVVfsFile handle`),y?.log?.xFileControl&&u(`xFileControl`,i,`op =`,n),n===t.SQLITE_FCNTL_PRAGMA&&re.disablePageSizeChange){let e=o.peekPtr(o.ptr.add(r,o.ptr.size));if(o.cstrToJs(e)===`page_size`){y?.log?.xFileControl&&u(`xFileControl pragma`,o.cstrToJs(e));let t=o.peekPtr(o.ptr.add(r,2*o.ptr.size));if(t)return y?.log?.xFileControl&&d(`xFileControl pragma`,i,`NOT setting page size to`,o.cstrToJs(t)),i.file.$szPage=-1,0;if(i.file.$szPage>0)return y?.log?.xFileControl&&d(`xFileControl`,i,`getting page size`,i.file.$szPage),o.pokePtr(r,o.allocCString(``+i.file.$szPage)),0}}let s=M.ioDb.xFileControl(e,n,r);return s==0&&t.SQLITE_FCNTL_SYNC===n&&i.store.listeners&&E(`sync`,i.store,!1),s}catch(e){return f(`xFileControl`,e),l.setError(e)}},xSync:function(e,t){l.popError();try{let n=j.get(e);y?.log?.xSync&&u(`xSync`,n),a.assert(n,`Missing KVVfsFile handle`);let r=M.ioDb.xSync(e,t);return r==0&&n.store.listeners&&E(`sync`,n.store,!0),r}catch(e){return f(`xSync`,e),l.setError(e)}}},ioJrnl:{xClose:!0}};try{a.assert(l.buffer.n>132096,`Heap buffer is not large enough`);for(let e of Object.entries(ie.recordHandler)){let t=e[0],n=e[1];ne[t]=n,c[c.memberKey(t)]=o.installFunction(c.memberSignature(t),n)}for(let e of Object.entries(ie.vfs)){let t=e[0],n=e[1],r=N.memberKey(t),i=N.structInfo.members[t]||a.toss(`Missing pVfs.structInfo[`,t,`]`);M.vfs[t]=o.functionEntry(N[r]),N[r]=o.installFunction(i.signature,n)}for(let e of Object.entries(ie.ioDb)){let t=e[0],n=e[1],r=P.memberKey(t);M.ioDb[t]=o.functionEntry(P[r])||a.toss(`Missing native pIoDb[`,r,`]`),P[r]=o.installFunction(P.memberSignature(t),n)}for(let e of Object.entries(ie.ioJrnl)){let t=e[0],n=e[1],r=F.memberKey(t);M.ioJrnl[t]=o.functionEntry(F[r])||a.toss(`Missing native pIoJrnl[`,r,`]`),F[r]=!0===n?P[r]||a.toss(`Missing copied pIoDb[`,r,`]`):o.installFunction(F.memberSignature(t),n)}}finally{c.dispose(),N.dispose(),P.dispose(),F.dispose()}let I=function e(n){if(n===``)return e(`local`)+e(`session`);let r=D(n);if(!r)return 0;r.files.length&&(globalThis.localStorage===r.storage||globalThis.sessionStorage===r.storage||s(t.SQLITE_ACCESS,`Cannot clear in-use database storage.`));let i=r.storage,a=[],o,c=i.length;for(o=0;o<c;++o){let e=i.key(o);(!r.keyPrefix||e.startsWith(r.keyPrefix))&&a.push(e)}return a.forEach(e=>i.removeItem(e)),a.length},L=function e(t){if(t===``)return e(`local`)+e(`session`);let n=D(t);if(!n)return 0;let r=n.storage,i,a=0;for(i=0;i<r.length;++i){let e=r.key(i);(!n.keyPrefix||e.startsWith(n.keyPrefix))&&(a+=e.length,a+=r.getItem(e).length)}return a*2},R=function(...e){let n;e.length===1&&typeof e[0]==`object`?n=e[0]:e.length&&(n=Object.assign(Object.create(null),{name:e[0]}));let r=n?D(n.name):null;r||s(t.SQLITE_NOTFOUND,`There is no kvvfs storage named`,n?.name);let i=r.storage,c=Object.assign(Object.create(null),{name:r.jzClass,timestamp:Date.now(),pages:[]}),u=Object.create(null),d=r.keyPrefix,f=d?/^kvvfs-[^-]+-(\w+)/:void 0,p=0,m=i.length;for(;p<m;++p){let e=i.key(p);if(!d||e.startsWith(d)){let r=(d?f.exec(e):void 0)?.[1]??e;switch(r){case`jrnl`:n.includeJournal&&(c.journal=i.getItem(e));break;case`sz`:c.size=+i.getItem(e);break;default:if(r=+r,(!a.isInt32(r)||r<=0)&&s(t.SQLITE_RANGE,`Malformed kvvfs key: `+e),n.decodePages){let t=i.getItem(e),n=t.length,a=l.memBuffer(0),s=l.memBuffer(1),c=o.heap8u(),d=0;for(;d<n;++d)c[o.ptr.add(a,d)]=t.codePointAt(d)&255;c[o.ptr.add(a,d)]=0;let f=w(a,s,l.buffer.n);u[r]=c.slice(Number(s),o.ptr.addn(s,f))}else u[r]=i.getItem(e)}}}return n.decodePages&&l.memBufferFree(1),Object.keys(u).map(e=>+e).sort().forEach(e=>c.pages.push(u[e])),c},z=function(e,n=!1){!e?.timestamp||!e.name||e.size===void 0||!Array.isArray(e.pages)?s(t.SQLITE_MISUSE,`Malformed export object.`):(!e.size||e.size!==(e.size|0)||e.size>=2147483647)&&s(t.SQLITE_RANGE,`Invalid db size: `+e.size),g(e.name);let r=D(e.name),i=!r;r?(n?!r.files||!r.jzClass?s(t.SQLITE_ERROR,`Internal storage object`,e.name,`seems to be malformed.`):r.files.length&&s(t.SQLITE_IOERR_ACCESS,`Cannot import db storage while it is in use.`):s(t.SQLITE_ACCESS,`Storage '`+e.name+`' already exists and`,`overwrite was not specified.`),I(e.name)):r=_(e.name);let c=h(e.name),u;try{let t=r.storage;t.setItem(c+`sz`,e.size),e.journal&&t.setItem(c+`jrnl`,e.journal),e.pages[0]instanceof Uint8Array?e.pages.forEach((e,n)=>{let r=e.length;u??=l.memBuffer(1);let i=l.memBuffer(0),s=o.heap8u();s.set(e,Number(i)),s[o.ptr.addn(i,r)]=0;let d=T(i,r,u);a.assert(d<l.buffer.n,`Impossibly long output - possibly smashed the heap`),a.assert(o.peek8(o.ptr.add(u,d))===0,`Expecting NUL-terminated encoded output`);let f=o.cstrToJs(u);t.setItem(c+(n+1),f)}):e.pages[0]&&e.pages.forEach((e,n)=>t.setItem(c+(n+1),e)),i&&x(r)}catch{if(!i)try{I(e.name)}catch{}}finally{u&&l.memBufferFree(1)}return this},B=function(e){let t=D(e);if(t){++t.refc;return}g(e),x(_(e))},ae=function(e){let t=D(e);return!t||m(t.jzClass)||S(t.jzClass)||l.rxJournalSuffix.test(e)?!1:t.refc>t.files.length||t.files.length===0?(--t.refc<=0&&b(t),!0):!1},V=function(e){(!e||typeof e!=`object`)&&s(t.SQLITE_MISUSE,`Expecting a listener object.`);let n=D(e.storage);n||(e.storage&&e.reserve?(B(e.storage),n=D(e.storage),a.assert(n,`Unexpectedly cannot fetch reserved storage `+e.storage)):s(t.SQLITE_NOTFOUND,`No such storage:`,e.storage)),e.events&&(n.listeners??=[]).push(e)},H=function(e){let t=D(e?.storage);if(t?.listeners&&e.events){let n=t.listeners.length;t.listeners=t.listeners.filter(t=>t!==e);let r=n>t.listeners.length;return t.listeners.length||(t.listeners=void 0),r}return!1};if(e.kvvfs.reserve=B,e.kvvfs.import=z,e.kvvfs.export=R,e.kvvfs.unlink=ae,e.kvvfs.listen=V,e.kvvfs.unlisten=H,e.kvvfs.exists=e=>!!D(e),e.kvvfs.estimateSize=L,e.kvvfs.clear=I,globalThis.Storage&&(t.sqlite3_js_kvvfs_size=(e=``)=>L(e),t.sqlite3_js_kvvfs_clear=(e=``)=>I(e)),e.oo1?.DB){let t=e.oo1.DB;e.oo1.JsStorageDb=function(n=e.oo1.JsStorageDb.defaultStorageName){let r=t.dbCtorHelper.normalizeArgs(...arguments);switch(r.vfs=`kvvfs`,r.filename){case`:sessionStorage:`:r.filename=`session`;break;case`:localStorage:`:r.filename=`local`}let i=/(file:(\/\/)?)([^?]+)/.exec(r.filename);g(i?i[3]:r.filename),t.dbCtorHelper.call(this,r)},e.oo1.JsStorageDb.defaultStorageName=l.storagePool.session?`session`:`.`;let n=e.oo1.JsStorageDb;n.prototype=Object.create(t.prototype),n.clearStorage=I,n.prototype.clearStorage=function(){return n.clearStorage(this.affirmOpen().dbFilename(),!0)},n.storageSize=L,n.prototype.storageSize=function(){return n.storageSize(this.affirmOpen().dbFilename(),!0)}}if(e.__isUnderTest&&e.vtab){let n=Object.assign(Object.create(null),{rowid:{type:`INTEGER`},name:{type:`TEXT`},nRef:{type:`INTEGER`},nOpen:{type:`INTEGER`},isTransient:{type:`INTEGER`},dbSize:{type:`INTEGER`}});Object.keys(n).forEach((e,t)=>n[e].colId=t);let r=e.vtab,i=Object.assign(Object.create(null),{row:function(){return l.storagePool[this.names[this.rowid]]}});Object.assign(Object.create(i),{rowid:0,names:Object.keys(l.storagePool).filter(e=>!l.rxJournalSuffix.test(e))});let s=function(e,n){let a=e instanceof t.sqlite3_vtab_cursor?e:r.xCursor.get(e);return(n||!a.vTabState)&&(a.vTabState=Object.assign(Object.create(i),{rowid:0,names:Object.keys(l.storagePool).filter(e=>!l.rxJournalSuffix.test(e))})),a.vTabState},c=function i(){return i.mod??=new e.capi.sqlite3_module().setupModule({catchExceptions:!0,methods:{xConnect:function(e,i,s,c,l,u){try{let i=[];Object.keys(n).forEach(e=>{i.push(e+` `+n[e].type)});let s=t.sqlite3_declare_vtab(e,`CREATE TABLE ignored(`+i.join(`,`)+`)`);if(s===0){let e=r.xVtab.create(l);a.assert(e===r.xVtab.get(o.peekPtr(l)),`output pointer check failed`)}return s}catch(e){return r.xError(`xConnect`,e,t.SQLITE_ERROR)}},xCreate:o.ptr.null,xDisconnect:function(e){return r.xVtab.dispose(e),0},xOpen:function(e,t){return r.xCursor.create(t),0},xClose:function(e){let t=r.xCursor.unget(e);return delete t.vTabState,t.dispose(),0},xNext:function(e){let t=r.xCursor.get(e);return++s(t).rowid,0},xColumn:function(e,r,i){let o=s(e),c=o.row();switch(a.assert(c,`Unexpected xColumn call`),i){case n.rowid.colId:t.sqlite3_result_int(r,o.rowid);break;case n.name.colId:t.sqlite3_result_text(r,c.jzClass,-1,t.SQLITE_TRANSIENT);break;case n.nRef.colId:t.sqlite3_result_int(r,c.refc);break;case n.nOpen.colId:t.sqlite3_result_int(r,c.files.length);break;case n.isTransient.colId:t.sqlite3_result_int(r,!!c.deleteAtRefc0);break;case n.dbSize.colId:t.sqlite3_result_int(r,te(c));break;default:return t.sqlite3_result_error(r,`Invalid column id: `+i),t.SQLITE_RANGE}return 0},xRowid:function(e,t){let n=s(e);return r.xRowid(t,n.rowid),0},xEof:function(e){let t=s(e);return``+!t.row(),!t.row()},xFilter:function(e,t,n,r,i){return s(e,!0),0},xBestIndex:function(e,n){let r=new t.sqlite3_index_info(n);return r.$estimatedRows=l.storagePool.size,r.$estimatedCost=1,r.dispose(),0}}})};e.kvvfs.create_module=function(e,n=`sqlite_kvvfs`){return t.sqlite3_create_module(e,n,c(),o.ptr.null)}}}),globalThis.sqlite3ApiBootstrap.initializers.push(function(e){if(e.config.disable?.vfs?.opfs&&e.config.disable.vfs[`opfs-vfs`])return;let t=e.util.toss;e.capi;let n=e.util;e.wasm;let r=e.opfs=Object.create(null);r.thisThreadHasOPFS=()=>globalThis.FileSystemHandle&&globalThis.FileSystemDirectoryHandle&&globalThis.FileSystemFileHandle&&globalThis.FileSystemFileHandle.prototype.createSyncAccessHandle&&navigator?.storage?.getDirectory,r.getRootDir=async function e(){return e.promise??=navigator.storage.getDirectory().then(e=>(r.rootDirectory=e,e)).catch(t=>{throw delete e.promise,t})},r.getResolvedPath=function(e,t){let n=new URL(e,`file://irrelevant`).pathname;return t?n.split(`/`).filter(e=>!!e):n},r.getDirForFilename=async function(e,t=!1){let n=r.getResolvedPath(e,!0),i=n.pop(),a=await r.getRootDir();for(let e of n)e&&(a=await a.getDirectoryHandle(e,{create:!!t}));return[a,i]},r.mkdir=async function(e){try{return await r.getDirForFilename(e+`/filepart`,!0),!0}catch{return!1}},r.entryExists=async function(e){try{let[t,n]=await r.getDirForFilename(e);return await t.getFileHandle(n),!0}catch{return!1}},r.randomFilename=function e(t=16){e._chars||(e._chars=`abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ012346789`,e._n=e._chars.length);let n=[],r=0;for(;r<t;++r){let t=Math.random()*(e._n*64)%e._n|0;n[r]=e._chars[t]}return n.join(``)},r.treeList=async function(){let e=async function e(t,n){n.name=t.name,n.dirs=[],n.files=[];for await(let r of t.values())if(r.kind===`directory`){let t=Object.create(null);n.dirs.push(t),await e(r,t)}else n.files.push(r.name)},t=Object.create(null);return await e(await r.getRootDir(),t),t},r.rmfr=async function(){let e=await r.getRootDir(),t={recurse:!0};for await(let n of e.values())e.removeEntry(n.name,t)},r.unlink=async function(e,t=!1,n=!1){try{let[n,i]=await r.getDirForFilename(e,!1);return await n.removeEntry(i,{recursive:t}),!0}catch(e){if(n)throw Error(`unlink(`,arguments[0],`) failed: `+e.message,{cause:e});return!1}},r.traverse=async function(e){let t={recursive:!0,directory:await r.getRootDir()};typeof e==`function`&&(e={callback:e}),e=Object.assign(t,e||{}),(async function t(n,r){for await(let i of n.values())if(!1===e.callback(i,n,r))return!1;else if(e.recursive&&i.kind===`directory`&&!1===await t(i,r+1))break})(e.directory,0)};let i=async function(e,i){let[a,o]=await r.getDirForFilename(e,!0),s=await(await a.getFileHandle(o,{create:!0})).createSyncAccessHandle(),c=0,l,u=!1;try{for(s.truncate(0);(l=await i())!==void 0;)l instanceof ArrayBuffer&&(l=new Uint8Array(l)),!u&&c===0&&l.byteLength>=15&&(n.affirmDbHeader(l),u=!0),s.write(l,{at:c}),c+=l.byteLength;if((c<512||c%512!=0)&&t(`Input size`,c,`is not correct for an SQLite database.`),!u){let e=new Uint8Array(20);s.read(e,{at:0}),n.affirmDbHeader(e)}return s.write(new Uint8Array([1,1]),{at:18}),c}catch(e){throw await s.close(),s=void 0,await a.removeEntry(o).catch(()=>{}),e}finally{s&&await s.close()}};r.importDb=async function(e,a){if(a instanceof Function)return i(e,a);a instanceof ArrayBuffer&&(a=new Uint8Array(a)),n.affirmIsDb(a);let o=a.byteLength,[s,c]=await r.getDirForFilename(e,!0),l,u=0;try{return l=await(await s.getFileHandle(c,{create:!0})).createSyncAccessHandle(),l.truncate(0),u=l.write(a,{at:0}),u!=o&&t(`Expected to write `+o+` bytes but wrote `+u+`.`),l.write(new Uint8Array([1,1]),{at:18}),u}catch(e){throw l&&=(await l.close(),void 0),await s.removeEntry(c).catch(()=>{}),e}finally{l&&await l.close()}},r.vfsInstallationFeatureCheck=function(e){!globalThis.SharedArrayBuffer||!globalThis.Atomics?t(`Cannot install OPFS: Missing SharedArrayBuffer and/or Atomics.`,`The server must emit the COOP/COEP response headers to enable those.`,`See https://sqlite.org/wasm/doc/trunk/persistence.md#coop-coep`):typeof WorkerGlobalScope>`u`?t(`The OPFS sqlite3_vfs cannot run in the main thread`,`because it requires Atomics.wait().`):!globalThis.FileSystemHandle||!globalThis.FileSystemDirectoryHandle||!globalThis.FileSystemFileHandle?.prototype?.createSyncAccessHandle||!navigator?.storage?.getDirectory?t(`Missing required OPFS APIs.`):e===`opfs-wl`&&!globalThis.Atomics.waitAsync&&t(`The`,e,`VFS requires Atomics.waitAsync(), which is not available.`)},r.initOptions=function(t,i){let a=new URL(globalThis.location.href).searchParams;if(!a.has(t+`-disable`)){try{r.vfsInstallationFeatureCheck(t)}catch{return}return i=n.nu(i),i.vfsName=t,i.verbose??=a.has(`opfs-verbose`)?+a.get(`opfs-verbose`):1,i.sanityChecks??=a.has(`opfs-sanity-check`),r.proxyUri||(r.proxyUri=`sqlite3-opfs-async-proxy.js`,e.scriptInfo?.sqlite3Dir&&(r.proxyUri=e.scriptInfo.sqlite3Dir+r.proxyUri)),i.proxyUri??=r.proxyUri,typeof i.proxyUri==`function`&&(i.proxyUri=i.proxyUri()),r.options=i}},r.createVfsState=function(){let i=n.nu(),a=r.options;i.verbose=a.verbose;let o=[e.config.error,e.config.warn,e.config.log],s=a.vfsName||t(`Maintenance required: missing VFS name`),c=(e,...t)=>{i.verbose>e&&o[e](s+`:`,...t)},l=(...e)=>c(2,...e),u=(...e)=>c(1,...e),d=(...e)=>c(0,...e),f=e.capi,p=e.wasm,m=i.vfs=new f.sqlite3_vfs,h=m.ioMethods=new f.sqlite3_io_methods;h.$iVersion=1,m.$iVersion=2,m.$szOsFile=f.sqlite3_file.structInfo.sizeof,m.$mxPathname=1024,m.$zName=p.allocCString(s),m.addOnDispose(`$zName`,m.$zName,h),m.metrics=n.nu({counters:n.nu(),dump:function(){let t,n=0,r=0,a=0;for(t in i.opIds){let e=g[t];n+=e.count,r+=e.time,a+=e.wait,e.avgTime=e.count&&e.time?e.time/e.count:0,e.avgWait=e.count&&e.wait?e.wait/e.count:0}e.config.log(globalThis.location.href,`metrics for`,globalThis.location.href,`:`,g,`
Total of`,n,`op(s) for`,r,`ms (incl. `+a+` ms of waiting on the async side)`),e.config.log(`Serialization metrics:`,m.metrics.counters.s11n),m.worker?.postMessage?.({type:`opfs-async-metrics`})},reset:function(){let e,t=e=>e.count=e.time=e.wait=0,n=m.metrics.counters;for(e in i.opIds)t(n[e]=Object.create(null));let r=n.s11n=Object.create(null);r=r.serialize=Object.create(null),r.count=r.time=0,r=n.s11n.deserialize=Object.create(null),r.count=r.time=0}}),i.asyncIdleWaitTime=150,i.asyncS11nExceptions=1,i.fileBufferSize=65536,i.sabS11nOffset=i.fileBufferSize,i.sabS11nSize=m.$mxPathname*2,i.sabIO=new SharedArrayBuffer(i.fileBufferSize+i.sabS11nSize),i.opIds=Object.create(null);{let e=0;i.opIds.whichOp=e++,i.opIds.rc=e++,i.opIds.xAccess=e++,i.opIds.xClose=e++,i.opIds.xDelete=e++,i.opIds.xDeleteNoWait=e++,i.opIds.xFileSize=e++,i.opIds.xLock=e++,i.opIds.xOpen=e++,i.opIds.xRead=e++,i.opIds.xSleep=e++,i.opIds.xSync=e++,i.opIds.xTruncate=e++,i.opIds.xUnlock=e++,i.opIds.xWrite=e++,i.opIds.mkdir=e++,i.opIds[`opfs-async-metrics`]=e++,i.opIds[`opfs-async-shutdown`]=e++,i.opIds.retry=e++,i.sabOP=new SharedArrayBuffer(e*4)}i.sq3Codes=Object.create(null);for(let e of`SQLITE_ACCESS_EXISTS.SQLITE_ACCESS_READWRITE.SQLITE_BUSY.SQLITE_CANTOPEN.SQLITE_ERROR.SQLITE_IOERR.SQLITE_IOERR_ACCESS.SQLITE_IOERR_CLOSE.SQLITE_IOERR_DELETE.SQLITE_IOERR_FSYNC.SQLITE_IOERR_LOCK.SQLITE_IOERR_READ.SQLITE_IOERR_SHORT_READ.SQLITE_IOERR_TRUNCATE.SQLITE_IOERR_UNLOCK.SQLITE_IOERR_WRITE.SQLITE_LOCK_EXCLUSIVE.SQLITE_LOCK_NONE.SQLITE_LOCK_PENDING.SQLITE_LOCK_RESERVED.SQLITE_LOCK_SHARED.SQLITE_LOCKED.SQLITE_MISUSE.SQLITE_NOTFOUND.SQLITE_OPEN_CREATE.SQLITE_OPEN_DELETEONCLOSE.SQLITE_OPEN_MAIN_DB.SQLITE_OPEN_READONLY.SQLITE_LOCK_NONE.SQLITE_LOCK_SHARED.SQLITE_LOCK_RESERVED.SQLITE_LOCK_PENDING.SQLITE_LOCK_EXCLUSIVE`.split(`.`))i.sq3Codes[e]=f[e]??t(`Maintenance required: not found:`,e);i.opfsFlags=Object.assign(Object.create(null),{OPFS_UNLOCK_ASAP:1,OPFS_UNLINK_BEFORE_OPEN:2,defaultUnlockAsap:!1}),m.metrics.reset();let g=m.metrics.counters,_=m.opRun=(e,...n)=>{let r=i.opIds[e]||t(m.vfsName+`: Invalid op ID:`,e);i.s11n.serialize(...n),Atomics.store(i.sabOPView,i.opIds.rc,-1),Atomics.store(i.sabOPView,i.opIds.whichOp,r),Atomics.notify(i.sabOPView,i.opIds.whichOp);let a=performance.now();for(;Atomics.wait(i.sabOPView,i.opIds.rc,-1)!==`not-equal`;);let o=Atomics.load(i.sabOPView,i.opIds.rc);if(g[e].wait+=performance.now()-a,o&&i.asyncS11nExceptions){let t=i.s11n.deserialize();t&&d(e+`() async error:`,...t)}return o},y=Object.create(null);y.op=void 0,y.start=void 0;let b=m.mTimeStart=e=>{y.start=performance.now(),y.op=e,++g[e].count},x=m.mTimeEnd=()=>g[y.op].time+=performance.now()-y.start,S=m.__openFiles=Object.create(null);m.ioSyncWrappers=n.nu({xCheckReservedLock:function(e,t){return p.poke(t,0,`i32`),0},xClose:function(e){b(`xClose`);let t=0,n=S[e];return n&&(delete S[e],t=_(`xClose`,e),n.sq3File&&n.sq3File.dispose()),x(),t},xDeviceCharacteristics:function(e){return f.SQLITE_IOCAP_UNDELETABLE_WHEN_OPEN},xFileControl:function(e,t,n){return f.SQLITE_NOTFOUND},xFileSize:function(e,t){b(`xFileSize`);let n=_(`xFileSize`,e);if(n==0)try{let e=i.s11n.deserialize()[0];p.poke(t,e,`i64`)}catch(e){d(`Unexpected error reading xFileSize() result:`,e),n=i.sq3Codes.SQLITE_IOERR}return x(),n},xRead:function(e,t,n,r){b(`xRead`);let i=S[e],a;try{a=_(`xRead`,e,n,Number(r)),(a===0||f.SQLITE_IOERR_SHORT_READ===a)&&p.heap8u().set(i.sabView.subarray(0,n),Number(t))}catch(e){d(`xRead(`,arguments,`) failed:`,e,i),a=f.SQLITE_IOERR_READ}return x(),a},xSync:function(e,t){b(`xSync`);let n=_(`xSync`,e,t);return x(),n},xTruncate:function(e,t){b(`xTruncate`);let n=_(`xTruncate`,e,Number(t));return x(),n},xWrite:function(e,t,n,r){b(`xWrite`);let i=S[e],a;try{i.sabView.set(p.heap8u().subarray(Number(t),Number(t)+n)),a=_(`xWrite`,e,n,Number(r))}catch(e){d(`xWrite(`,arguments,`) failed:`,e,i),a=f.SQLITE_IOERR_WRITE}return x(),a}}),m.vfsSyncWrappers={xAccess:function(e,t,n,r){b(`xAccess`);let i=_(`xAccess`,p.cstrToJs(t));return p.poke(r,+!i,`i32`),x(),0},xCurrentTime:function(e,t){return p.poke(t,2440587.5+new Date().getTime()/864e5,`double`),0},xCurrentTimeInt64:function(e,t){return p.poke(t,0xbfc83e532200+new Date().getTime(),`i64`),0},xDelete:function(e,t,n){b(`xDelete`);let r=_(`xDelete`,p.cstrToJs(t),n,!1);return x(),r},xFullPathname:function(e,t,n,r){return p.cstrncpy(r,t,n)<n?0:f.SQLITE_CANTOPEN},xGetLastError:function(t,n,r){return e.config.warn(`OPFS xGetLastError() has nothing sensible to return.`),0},xOpen:function(t,a,o,s,c){b(`xOpen`);let l=0,u,d;if(!a)u=r.randomFilename(),a=d=p.allocCString(u);else if(p.isPtr(a))f.sqlite3_uri_boolean(a,`opfs-unlock-asap`,0)&&(l|=i.opfsFlags.OPFS_UNLOCK_ASAP),f.sqlite3_uri_boolean(a,`delete-before-open`,0)&&(l|=i.opfsFlags.OPFS_UNLINK_BEFORE_OPEN),u=p.cstrToJs(a);else return e.config.error(`Impossible zName value in xOpen?`,a),f.SQLITE_CANTOPEN;let m=n.nu({fid:o,filename:u,sab:new SharedArrayBuffer(i.fileBufferSize),flags:s,readOnly:!(f.SQLITE_OPEN_CREATE&s)&&!!(s&f.SQLITE_OPEN_READONLY)}),g=_(`xOpen`,o,u,s,l);return g?d&&p.dealloc(d):(m.readOnly&&p.poke(c,f.SQLITE_OPEN_READONLY,`i32`),S[o]=m,m.sabView=i.sabFileBufView,m.sq3File=new f.sqlite3_file(o),d&&m.sq3File.addOnDispose(d),m.sq3File.$pMethods=h.pointer,m.lockType=f.SQLITE_LOCK_NONE),x(),g}};let C=f.sqlite3_vfs_find(null);if(C){let e=new f.sqlite3_vfs(C);m.$xRandomness=e.$xRandomness,m.$xSleep=e.$xSleep,e.dispose()}return m.$xRandomness||(m.vfsSyncWrappers.xRandomness=function(e,t,n){let r=p.heap8u(),i=0,a=Number(n);for(;i<t;++i)r[a+i]=Math.random()*255e3&255;return i}),m.$xSleep||(m.vfsSyncWrappers.xSleep=function(e,t){return b(`xSleep`),Atomics.wait(i.sabOPView,i.opIds.xSleep,0,t),x(),0}),m.initS11n=function(){if(i.s11n)return i.s11n;let e=new TextDecoder,n=new TextEncoder(`utf-8`),r=new Uint8Array(i.sabIO,i.sabS11nOffset,i.sabS11nSize),a=new DataView(i.sabIO,i.sabS11nOffset,i.sabS11nSize);i.s11n=Object.create(null);let o=Object.create(null);o.number={id:1,size:8,getter:`getFloat64`,setter:`setFloat64`},o.bigint={id:2,size:8,getter:`getBigInt64`,setter:`setBigInt64`},o.boolean={id:3,size:4,getter:`getInt32`,setter:`setInt32`},o.string={id:4};let s=e=>o[typeof e]||t(`Maintenance required: this value type cannot be serialized.`,e),c=e=>{switch(e){case o.number.id:return o.number;case o.bigint.id:return o.bigint;case o.boolean.id:return o.boolean;case o.string.id:return o.string;default:t(`Invalid type ID:`,e)}};return i.s11n.deserialize=function(t=!1){performance.now();let n=r[0],o=n?[]:null;if(n){let t=[],s=1,l,u,d;for(l=0;l<n;++l,++s)t.push(c(r[s]));for(l=0;l<n;++l){let n=t[l];n.getter?(d=a[n.getter](s,i.littleEndian),s+=n.size):(u=a.getInt32(s,i.littleEndian),s+=4,d=e.decode(r.slice(s,s+u)),s+=u),o.push(d)}}return t&&(r[0]=0),o},i.s11n.serialize=function(...e){if(performance.now(),e.length){let t=[],o=0,c=1;for(r[0]=e.length&255;o<e.length;++o,++c)t.push(s(e[o])),r[c]=t[o].id;for(o=0;o<e.length;++o){let s=t[o];if(s.setter)a[s.setter](c,e[o],i.littleEndian),c+=s.size;else{let t=n.encode(e[o]);a.setInt32(c,t.byteLength,i.littleEndian),c+=4,r.set(t,c),c+=t.byteLength}}}else r[0]=0},i.s11n},m.bindVfs=function(a,o){return Object.assign(m.ioSyncWrappers,a),new Promise(function(a,c){let h,g=e=>(h=!0,m.dispose(),c(e)),_=()=>{try{o(e,m)}catch(e){return g(e)}return h=!1,a(e)},y=r.options;y.proxyUri+(y.proxyUri.indexOf(`?`)<0?`?`:`&`)+s;let b=new URL(`/assets/sqlite3-opfs-async-proxy-D_xnb1D8.js`,``+import.meta.url);b.searchParams.set(`vfs`,s);let x=m.worker=new Worker(b.toString()),S=setTimeout(()=>{h===void 0&&g(Error(`Timeout while waiting for OPFS async proxy worker.`))},4e3);x._originalOnError=x.onerror,x.onerror=function(e){d(`Error initializing OPFS asyncer:`,e),g(Error(`Loading OPFS async Worker failed for unknown reasons.`))},m.opRun;let C=function(){let e=p.scopedAllocPush(),n=new f.sqlite3_file;try{let e=n.pointer,r=f.SQLITE_OPEN_CREATE|f.SQLITE_OPEN_READWRITE|f.SQLITE_OPEN_MAIN_DB,a=p.scopedAlloc(8),o=`/sanity/check/file`+randomFilename(8),s=p.scopedAllocCString(o),c;if(i.s11n.serialize(`This is ä string.`),c=i.s11n.deserialize(),l(`deserialize() says:`,c),c[0]!==`This is ä string.`&&t(`String d13n error.`),m.vfsSyncWrappers.xAccess(m.pointer,s,0,a),c=p.peek(a,`i32`),l(`xAccess(`,o,`) exists ?=`,c),c=m.vfsSyncWrappers.xOpen(m.pointer,s,e,r,a),l(`open rc =`,c,`state.sabOPView[xOpen] =`,i.sabOPView[i.opIds.xOpen]),c!==0){d(`open failed with code`,c);return}m.vfsSyncWrappers.xAccess(m.pointer,s,0,a),c=p.peek(a,`i32`),c||t(`xAccess() failed to detect file.`),c=m.ioSyncWrappers.xSync(n.pointer,0),c&&t(`sync failed w/ rc`,c),c=m.ioSyncWrappers.xTruncate(n.pointer,1024),c&&t(`truncate failed w/ rc`,c),p.poke(a,0,`i64`),c=m.ioSyncWrappers.xFileSize(n.pointer,a),c&&t(`xFileSize failed w/ rc`,c),l(`xFileSize says:`,p.peek(a,`i64`)),c=m.ioSyncWrappers.xWrite(n.pointer,s,10,1),c&&t(`xWrite() failed!`);let h=p.scopedAlloc(16);c=m.ioSyncWrappers.xRead(n.pointer,h,6,2),p.poke(h+6,0);let g=p.cstrToJs(h);l(`xRead() got:`,g),g!==`sanity`&&t(`Unexpected xRead() value.`),m.vfsSyncWrappers.xSleep&&(l(`xSleep()ing before close()ing...`),m.vfsSyncWrappers.xSleep(m.pointer,2e3),l(`waking up from xSleep()`)),c=m.ioSyncWrappers.xClose(e),l(`xClose rc =`,c,`sabOPView =`,i.sabOPView),l(`Deleting file:`,o),m.vfsSyncWrappers.xDelete(m.pointer,s,4660),m.vfsSyncWrappers.xAccess(m.pointer,s,0,a),c=p.peek(a,`i32`),c&&t(`Expecting 0 from xAccess(`,o,`) after xDelete().`),u(`End of OPFS sanity checks.`)}finally{n.dispose(),p.scopedAllocPop(e)}};x.onmessage=function({data:t}){switch(t.type){case`opfs-unavailable`:g(Error(t.payload.join(` `)));break;case`opfs-async-loaded`:delete i.vfs,x.postMessage({type:`opfs-async-init`,args:n.nu(i)});break;case`opfs-async-inited`:if(!0===h)break;clearTimeout(S),S=null;try{e.vfs.installVfs({io:{struct:m.ioMethods,methods:m.ioSyncWrappers},vfs:{struct:m,methods:m.vfsSyncWrappers}}),i.sabOPView=new Int32Array(i.sabOP),i.sabFileBufView=new Uint8Array(i.sabIO,0,i.fileBufferSize),i.sabS11nView=new Uint8Array(i.sabIO,i.sabS11nOffset,i.sabS11nSize),m.initS11n(),delete m.initS11n,y.sanityChecks&&(u(`Running sanity checks because of opfs-sanity-check URL arg...`),C()),r.thisThreadHasOPFS()?r.getRootDir().then(e=>{x.onerror=x._originalOnError,delete x._originalOnError,l(`End of OPFS sqlite3_vfs setup.`,m),_()}).catch(g):_()}catch(e){d(e),g(e)}break;case`debug`:u(`debug message from worker:`,t);break;default:{let e=`Unexpected message from the OPFS async worker: `+JSON.stringify(t);d(e),g(Error(e));break}}}})},i}}),globalThis.sqlite3ApiBootstrap.initializers.push(function(e){if(!e.opfs||e.config.disable?.vfs?.opfs)return;let t=e.util,n=e.opfs||e.util.toss(`Missing sqlite3.opfs`),r=async function(r){if(r=n.initOptions(`opfs`,r),!r)return e;let i=e.capi,a=n.createVfsState().vfs,o=a.metrics.counters,s=a.mTimeStart,c=a.mTimeEnd,l=a.opRun,u=a.__openFiles;return a.bindVfs(t.nu({xLock:function(e,t){s(`xLock`),++o.xLock.count;let n=u[e],r=0;return n.lockType?n.lockType=t:(r=l(`xLock`,e,t),r===0&&(n.lockType=t)),c(),r},xUnlock:function(e,t){s(`xUnlock`),++o.xUnlock.count;let n=u[e],r=0;return i.SQLITE_LOCK_NONE===t&&n.lockType&&(r=l(`xUnlock`,e,t)),r===0&&(n.lockType=t),c(),r}}),function(e,t){if(e.oo1){let r=function(...n){let r=e.oo1.DB.dbCtorHelper.normalizeArgs(...n);r.vfs=t.$zName,e.oo1.DB.dbCtorHelper.call(this,r)};r.prototype=Object.create(e.oo1.DB.prototype),e.oo1.OpfsDb=r,r.importDb=n.importDb,e.oo1.DB.dbCtorHelper.setVfsPostOpenCallback(a.pointer,function(e,t){t.capi.sqlite3_busy_timeout(e,1e4)})}})};globalThis.sqlite3ApiBootstrap.initializersAsync.push(async e=>r().catch(t=>{e.config.warn(`Ignoring inability to install 'opfs' sqlite3_vfs:`,t)}))}),globalThis.sqlite3ApiBootstrap.initializers.push(function(e){if(e.config.disable?.vfs?.[`opfs-sahpool`])return;let t=e.util.toss,n=e.util.toss3,r=Object.create(null),i=e.capi,a=e.util,o=e.wasm,s=4096,c=s,l=i.SQLITE_OPEN_MAIN_DB|i.SQLITE_OPEN_MAIN_JOURNAL|i.SQLITE_OPEN_SUPER_JOURNAL|i.SQLITE_OPEN_WAL,u=i.SQLITE_OPEN_MEMORY,d=`.opaque`,f=()=>Math.random().toString(36).slice(2),p=new TextDecoder,m=new TextEncoder,h=Object.assign(Object.create(null),{name:`opfs-sahpool`,directory:void 0,initialCapacity:6,clearOnInit:!1,verbosity:2,forceReinitIfPreviouslyFailed:!1}),g=[e.config.error,e.config.warn,e.config.log];e.config.log;let _=e.config.warn;e.config.error;let y=new Map,b=e=>y.get(e),x=(e,t)=>{t?y.set(e,t):y.delete(e)},S=new Map,C=e=>S.get(e),w=(e,t)=>{t?S.set(e,t):S.delete(e)},T={xCheckReservedLock:function(e,t){let n=C(e);return n.log(`xCheckReservedLock`),n.storeErr(),o.poke32(t,1),0},xClose:function(e){let t=C(e);t.storeErr();let n=t.getOFileForS3File(e);if(n)try{t.log(`xClose ${n.path}`),t.mapS3FileToOFile(e,!1),n.sah.flush(),n.flags&i.SQLITE_OPEN_DELETEONCLOSE&&t.deletePath(n.path)}catch(e){return t.storeErr(e,i.SQLITE_IOERR)}return 0},xDeviceCharacteristics:function(e){return i.SQLITE_IOCAP_UNDELETABLE_WHEN_OPEN},xFileControl:function(e,t,n){return i.SQLITE_NOTFOUND},xFileSize:function(e,t){let n=C(e);n.log(`xFileSize`);let r=n.getOFileForS3File(e).sah.getSize()-c;return o.poke64(t,BigInt(r)),0},xLock:function(e,t){let n=C(e);n.log(`xLock ${t}`),n.storeErr();let r=n.getOFileForS3File(e);return r.lockType=t,0},xRead:function(e,t,n,r){let a=C(e);a.storeErr();let s=a.getOFileForS3File(e);a.log(`xRead ${s.path} ${n} @ ${r}`);try{let e=s.sah.read(o.heap8u().subarray(Number(t),Number(t)+n),{at:c+Number(r)});return e<n?(o.heap8u().fill(0,Number(t)+e,Number(t)+n),i.SQLITE_IOERR_SHORT_READ):0}catch(e){return a.storeErr(e,i.SQLITE_IOERR)}},xSectorSize:function(e){return s},xSync:function(e,t){let n=C(e);n.log(`xSync ${t}`),n.storeErr();let r=n.getOFileForS3File(e);try{return r.sah.flush(),0}catch(e){return n.storeErr(e,i.SQLITE_IOERR)}},xTruncate:function(e,t){let n=C(e);n.log(`xTruncate ${t}`),n.storeErr();let r=n.getOFileForS3File(e);try{return r.sah.truncate(c+Number(t)),0}catch(e){return n.storeErr(e,i.SQLITE_IOERR)}},xUnlock:function(e,t){let n=C(e);n.log(`xUnlock`);let r=n.getOFileForS3File(e);return r.lockType=t,0},xWrite:function(e,n,r,a){let s=C(e);s.storeErr();let l=s.getOFileForS3File(e);s.log(`xWrite ${l.path} ${r} ${a}`);try{return r===l.sah.write(o.heap8u().subarray(Number(n),Number(n)+r),{at:c+Number(a)})?0:t(`Unknown write() failure.`)}catch(e){return s.storeErr(e,i.SQLITE_IOERR)}}},E=new i.sqlite3_io_methods;E.$iVersion=1,e.vfs.installVfs({io:{struct:E,methods:T}});let D={xAccess:function(e,t,n,r){let i=b(e);i.storeErr();try{let e=i.getPath(t);o.poke32(r,+!!i.hasFilename(e))}catch{o.poke32(r,0)}return 0},xCurrentTime:function(e,t){return o.poke(t,2440587.5+new Date().getTime()/864e5,`double`),0},xCurrentTimeInt64:function(e,t){return o.poke(t,0xbfc83e532200+new Date().getTime(),`i64`),0},xDelete:function(e,t,n){let r=b(e);r.log(`xDelete ${o.cstrToJs(t)}`),r.storeErr();try{return r.deletePath(r.getPath(t)),0}catch(e){return r.storeErr(e),i.SQLITE_IOERR_DELETE}},xFullPathname:function(e,t,n,r){return o.cstrncpy(r,t,n)<n?0:i.SQLITE_CANTOPEN},xGetLastError:function(e,t,n){let r=b(e),a=r.popErr();if(r.log(`xGetLastError ${t} e =`,a),a){let e=o.scopedAllocPush();try{let[e,r]=o.scopedAllocCString(a.message,!0);o.cstrncpy(n,e,t),r>t&&o.poke8(o.ptr.add(n,t,-1),0)}catch{return i.SQLITE_NOMEM}finally{o.scopedAllocPop(e)}}return a?a.sqlite3Rc||i.SQLITE_IOERR:0},xOpen:function(e,n,r,a,s){let c=b(e);try{a&=~u,c.log(`xOpen ${o.cstrToJs(n)} ${a}`);let e=n&&o.peek8(n)?c.getPath(n):f(),l=c.getSAHForPath(e);!l&&a&i.SQLITE_OPEN_CREATE&&(c.getFileCount()<c.getCapacity()?(l=c.nextAvailableSAH(),c.setAssociatedPath(l,e,a)):t(`SAH pool is full. Cannot create file`,e)),l||t(`file not found:`,e);let d={path:e,flags:a,sah:l};c.mapS3FileToOFile(r,d),d.lockType=i.SQLITE_LOCK_NONE;let p=new i.sqlite3_file(r);return p.$pMethods=E.pointer,p.dispose(),o.poke32(s,a),0}catch(e){return c.storeErr(e),i.SQLITE_CANTOPEN}}},O=function(t){e.capi.sqlite3_vfs_find(t)&&n(`VFS name is already registered:`,t);let r=new i.sqlite3_vfs,a=i.sqlite3_vfs_find(null),s=a?new i.sqlite3_vfs(a):null;return r.$iVersion=2,r.$szOsFile=i.sqlite3_file.structInfo.sizeof,r.$mxPathname=512,r.addOnDispose(r.$zName=o.allocCString(t),()=>x(r.pointer,0)),s&&(r.$xRandomness=s.$xRandomness,r.$xSleep=s.$xSleep,s.dispose()),!r.$xRandomness&&!D.xRandomness&&(D.xRandomness=function(e,t,n){let r=o.heap8u(),i=0,a=Number(n);for(;i<t;++i)r[a+i]=Math.random()*255e3&255;return i}),!r.$xSleep&&!D.xSleep&&(D.xSleep=(e,t)=>0),e.vfs.installVfs({vfs:{struct:r,methods:D}}),r};class A{vfsDir;#e;#t;#n;#r=new Map;#i=new Map;#a=new Set;#o=new Map;#s=new Uint8Array(516);#c;#l;#u;constructor(e=Object.create(null)){this.#u=e.verbosity??h.verbosity,this.vfsName=e.name||h.name,this.#l=O(this.vfsName),x(this.#l.pointer,this),this.vfsDir=e.directory||`.`+this.vfsName,this.#c=new DataView(this.#s.buffer,this.#s.byteOffset),this.isReady=this.reset(!!(e.clearOnInit??h.clearOnInit)).then(()=>{if(this.$error)throw this.$error;return this.getCapacity()?Promise.resolve(void 0):this.addCapacity(e.initialCapacity||h.initialCapacity)})}#d(e,...t){this.#u>e&&g[e](this.vfsName+`:`,...t)}log(...e){this.#d(2,...e)}warn(...e){this.#d(1,...e)}error(...e){this.#d(0,...e)}getVfs(){return this.#l}getCapacity(){return this.#r.size}getFileCount(){return this.#i.size}getFileNames(){let e=[];for(let t of this.#i.keys())e.push(t);return e}async addCapacity(e){for(let t=0;t<e;++t){let e=f(),t=await(await this.#t.getFileHandle(e,{create:!0})).createSyncAccessHandle();this.#r.set(t,e),this.setAssociatedPath(t,``,0)}return this.getCapacity()}async reduceCapacity(e){let t=0;for(let n of Array.from(this.#a)){if(t===e||this.getFileCount()===this.getCapacity())break;let r=this.#r.get(n);n.close(),await this.#t.removeEntry(r),this.#r.delete(n),this.#a.delete(n),++t}return t}releaseAccessHandles(){for(let e of this.#r.keys())e.close();this.#r.clear(),this.#i.clear(),this.#a.clear()}async acquireAccessHandles(e=!1){let t=[];for await(let[e,n]of this.#t)n.kind===`file`&&t.push([e,n]);return Promise.all(t.map(async([t,n])=>{try{let r=await n.createSyncAccessHandle();if(this.#r.set(r,t),e)r.truncate(c),this.setAssociatedPath(r,``,0);else{let e=this.getAssociatedPath(r);e?this.#i.set(e,r):this.#a.add(r)}}catch(e){throw this.storeErr(e),this.releaseAccessHandles(),e}}))}getAssociatedPath(e){e.read(this.#s,{at:0});let t=this.#c.getUint32(512);if(this.#s[0]&&(t&i.SQLITE_OPEN_DELETEONCLOSE||(t&l)===0))return _(`Removing file with unexpected flags ${t.toString(16)}`,this.#s),this.setAssociatedPath(e,``,0),``;let n=new Uint32Array(2);e.read(n,{at:516});let r=this.computeDigest(this.#s,t);if(n.every((e,t)=>e===r[t])){let t=this.#s.findIndex(e=>e===0);return t===0&&e.truncate(c),t?p.decode(this.#s.subarray(0,t)):``}return _(`Disassociating file with bad digest.`),this.setAssociatedPath(e,``,0),``}setAssociatedPath(e,n,r){let i=m.encodeInto(n,this.#s);512<=i.written+1&&t(`Path too long:`,n),n&&r&&(r|=u),this.#s.fill(0,i.written,512),this.#c.setUint32(512,r);let a=this.computeDigest(this.#s,r);e.write(this.#s,{at:0}),e.write(a,{at:516}),e.flush(),n?(this.#i.set(n,e),this.#a.delete(e)):(e.truncate(c),this.#a.add(e))}computeDigest(e,t){if(t&u){let t=3735928559,n=1103547991;for(let r of e)t=Math.imul(t^r,2654435761),n=Math.imul(n^r,104729);return new Uint32Array([t>>>0,n>>>0])}return new Uint32Array([0,0])}async reset(e){await this.isReady;let t=await navigator.storage.getDirectory(),n;for(let e of this.vfsDir.split(`/`))e&&(n=t,t=await t.getDirectoryHandle(e,{create:!0}));return this.#e=t,this.#n=n,this.#t=await this.#e.getDirectoryHandle(d,{create:!0}),this.releaseAccessHandles(),this.acquireAccessHandles(e)}getPath(e){return o.isPtr(e)&&(e=o.cstrToJs(e)),(e instanceof URL?e:new URL(e,`file://localhost/`)).pathname}deletePath(e){let t=this.#i.get(e);return t&&(this.#i.delete(e),this.setAssociatedPath(t,``,0)),!!t}storeErr(e,t){return e&&(e.sqlite3Rc=t||i.SQLITE_IOERR,this.error(e)),this.$error=e,t}popErr(){let e=this.$error;return this.$error=void 0,e}nextAvailableSAH(){let[e]=this.#a.keys();return e}getOFileForS3File(e){return this.#o.get(e)}mapS3FileToOFile(e,t){t?(this.#o.set(e,t),w(e,this)):(this.#o.delete(e),w(e,!1))}hasFilename(e){return this.#i.has(e)}getSAHForPath(e){return this.#i.get(e)}async removeVfs(){if(!this.#l.pointer||!this.#t)return!1;i.sqlite3_vfs_unregister(this.#l.pointer),this.#l.dispose(),delete r[this.vfsName];try{this.releaseAccessHandles(),await this.#e.removeEntry(d,{recursive:!0}),this.#t=void 0,await this.#n.removeEntry(this.#e.name,{recursive:!0}),this.#e=this.#n=void 0}catch(t){e.config.error(this.vfsName,`removeVfs() failed with no recovery strategy:`,t)}return!0}pauseVfs(){return this.#o.size>0&&e.SQLite3Error.toss(i.SQLITE_MISUSE,`Cannot pause VFS`,this.vfsName,`because it has opened files.`),this.#r.size>0&&(i.sqlite3_vfs_unregister(this.vfsName),this.releaseAccessHandles()),this}isPaused(){return this.#r.size===0}async unpauseVfs(){return this.#r.size===0?this.acquireAccessHandles(!1).then(()=>i.sqlite3_vfs_register(this.#l,0),this):this}exportFile(e){let n=this.#i.get(e)||t(`File not found:`,e),r=n.getSize()-c,i=new Uint8Array(r>0?r:0);if(r>0){let e=n.read(i,{at:c});e!=r&&t(`Expected to read `+r+` bytes but read `+e+`.`)}return i}async importDbChunked(e,n){let r=this.#i.get(e)||this.nextAvailableSAH()||t(`No available handles to import to.`);r.truncate(0);let o=0,s,l=!1;try{for(;(s=await n())!==void 0;)s instanceof ArrayBuffer&&(s=new Uint8Array(s)),!l&&o===0&&s.byteLength>=15&&(a.affirmDbHeader(s),l=!0),r.write(s,{at:c+o}),o+=s.byteLength;if((o<512||o%512!=0)&&t(`Input size`,o,`is not correct for an SQLite database.`),!l){let e=new Uint8Array(20);r.read(e,{at:0}),a.affirmDbHeader(e)}r.write(new Uint8Array([1,1]),{at:4114})}catch(e){throw this.setAssociatedPath(r,``,0),e}return this.setAssociatedPath(r,e,i.SQLITE_OPEN_MAIN_DB),o}importDb(e,n){if(n instanceof ArrayBuffer)n=new Uint8Array(n);else if(n instanceof Function)return this.importDbChunked(e,n);let r=this.#i.get(e)||this.nextAvailableSAH()||t(`No available handles to import to.`),a=n.byteLength;(a<512||a%512!=0)&&t(`Byte array size is invalid for an SQLite db.`);for(let e=0;e<15;++e)`SQLite format 3`.charCodeAt(e)!==n[e]&&t(`Input does not contain an SQLite database header.`);let o=r.write(n,{at:c});return o==a?(r.write(new Uint8Array([1,1]),{at:4114}),this.setAssociatedPath(r,e,i.SQLITE_OPEN_MAIN_DB)):(this.setAssociatedPath(r,``,0),t(`Expected to write `+a+` bytes but wrote `+o+`.`)),o}}class ee{#e;constructor(e){this.#e=e,this.vfsName=e.vfsName}async addCapacity(e){return this.#e.addCapacity(e)}async reduceCapacity(e){return this.#e.reduceCapacity(e)}getCapacity(){return this.#e.getCapacity(this.#e)}getFileCount(){return this.#e.getFileCount()}getFileNames(){return this.#e.getFileNames()}async reserveMinimumCapacity(e){let t=this.#e.getCapacity();return t<e?this.#e.addCapacity(e-t):t}exportFile(e){return this.#e.exportFile(e)}importDb(e,t){return this.#e.importDb(e,t)}async wipeFiles(){return this.#e.reset(!0)}unlink(e){return this.#e.deletePath(e)}async removeVfs(){return this.#e.removeVfs()}pauseVfs(){return this.#e.pauseVfs(),this}async unpauseVfs(){return this.#e.unpauseVfs().then(()=>this)}isPaused(){return this.#e.isPaused()}}let te=async()=>{let e=await navigator.storage.getDirectory(),n=`.opfs-sahpool-sync-check-`+f(),r=(await(await e.getFileHandle(n,{create:!0})).createSyncAccessHandle()).close();return await r,await e.removeEntry(n),r?.then&&t(`The local OPFS API is too old for opfs-sahpool:`,`it has an async FileSystemSyncAccessHandle.close() method.`),!0};e.installOpfsSAHPoolVfs=async function(t=Object.create(null)){t=Object.assign(Object.create(null),h,t||{});let n=t.name;if(t.$testThrowPhase1)throw t.$testThrowPhase1;if(r[n])try{return await r[n]}catch(e){if(t.forceReinitIfPreviouslyFailed)delete r[n];else throw e}return!globalThis.FileSystemHandle||!globalThis.FileSystemDirectoryHandle||!globalThis.FileSystemFileHandle||!globalThis.FileSystemFileHandle.prototype.createSyncAccessHandle||!navigator?.storage?.getDirectory?r[n]=Promise.reject(Error(`Missing required OPFS APIs.`)):r[n]=te().then(async function(){if(t.$testThrowPhase2)throw t.$testThrowPhase2;let n=new A(t);return n.isReady.then(async()=>{let t=new ee(n);if(e.oo1){let r=e.oo1,i=n.getVfs(),a=function(...e){let t=r.DB.dbCtorHelper.normalizeArgs(...e);t.vfs=i.$zName,r.DB.dbCtorHelper.call(this,t)};a.prototype=Object.create(r.DB.prototype),t.OpfsSAHPoolDb=a}return n.log(`VFS initialized.`),t}).catch(async e=>{throw await n.removeVfs().catch(()=>{}),e})}).catch(e=>r[n]=Promise.reject(e))}}),globalThis.sqlite3ApiBootstrap.initializers.push(function(e){if(!e.opfs||e.config.disable?.vfs?.[`opfs-wl`])return;let t=e.util;e.util.toss;let n=e.opfs,r=`opfs-wl`,i=async function(i){if(i=n.initOptions(r,i),!i)return e;e.capi;let a=n.createVfsState().vfs;a.metrics.counters;let o=a.mTimeStart,s=a.mTimeEnd,c=a.opRun,l=a.__openFiles;return a.bindVfs(t.nu({xLock:function(e,t){o(`xLock`);let n=l[e],r=c(`xLock`,e,t);return r||(n.lockType=t),s(),r},xUnlock:function(e,t){o(`xUnlock`);let n=l[e],r=c(`xUnlock`,e,t);return r||(n.lockType=t),s(),r}}),function(e,t){if(e.oo1){let r=function(...n){let r=e.oo1.DB.dbCtorHelper.normalizeArgs(...n);r.vfs=t.$zName,e.oo1.DB.dbCtorHelper.call(this,r)};r.prototype=Object.create(e.oo1.DB.prototype),e.oo1.OpfsWlDb=r,r.importDb=n.importDb}})};globalThis.sqlite3ApiBootstrap.initializersAsync.push(async e=>i().catch(t=>{e.config.warn(`Ignoring inability to install the`,r,`sqlite3_vfs:`,t)}))});try{let n=Object.assign(Object.create(null),{memory:U===void 0?t.wasmMemory:U,exports:Ft===void 0?Object.prototype.hasOwnProperty.call(t,`wasmExports`)?t.wasmExports:t.asm:Ft},globalThis.sqlite3ApiBootstrap.defaultConfig,globalThis.sqlite3ApiConfig||{});e.debugModule(`Bootstrapping lib config`,n);let r=globalThis.sqlite3ApiBootstrap(n);return delete globalThis.sqlite3ApiBootstrap,r}catch(e){throw console.error(`sqlite3ApiBootstrap() error:`,e),e}},t=_?n:new Promise((e,t)=>{h=e,g=t}),t}e=(function(){let t=e;if(!t)throw Error(`Expecting sqlite3InitModule to be defined by the Emscripten build.`);let n=globalThis.sqlite3InitModuleState=Object.assign(Object.create(null),{moduleScript:globalThis?.document?.currentScript,isWorker:typeof WorkerGlobalScope<`u`,location:globalThis.location,urlParams:globalThis?.location?.href?new URL(globalThis.location.href).searchParams:new URLSearchParams,wasmFilename:`sqlite3.wasm`});if(n.debugModule=n.urlParams.has(`sqlite3.debugModule`)?(...e)=>console.warn(`sqlite3.debugModule:`,...e):()=>{},n.urlParams.has(`sqlite3.dir`))n.sqlite3Dir=n.urlParams.get(`sqlite3.dir`)+`/`;else if(n.moduleScript){let e=n.moduleScript.src.split(`/`);e.pop(),n.sqlite3Dir=e.join(`/`)+`/`}let r=globalThis.sqlite3InitModule=function e(...r){return n.emscriptenLocateFile=r[0]?.locateFile,n.emscriptenInstantiateWasm=r[0]?.instantiateWasm,t(...r).then(t=>{n.debugModule(`sqlite3InitModule() sIMS =`,n),n.debugModule(`sqlite3InitModule() EmscriptenModule =`,t);let r=t.runSQLite3PostLoadInit(n,t,!!e.__isUnderTest);return n.debugModule(`sqlite3InitModule() sqlite3 =`,r),r}).catch(e=>{throw console.error(`Exception loading sqlite3 module:`,e),e})};if(r.ready=t.ready,n.moduleScript){let e=n.moduleScript.src.split(`/`);e.pop(),n.scriptDir=e.join(`/`)+`/`}return n.debugModule(`extern-post-js.c-pp.js sqlite3InitModuleState =`,n),r})();var t=e;const n=[{version:1,label:`lookup values`,sql:`
      CREATE TABLE IF NOT EXISTS lookup_value (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        list        TEXT    NOT NULL,
        name        TEXT    NOT NULL,
        sort_order  INTEGER NOT NULL DEFAULT 0,
        created_at  TEXT    NOT NULL,
        modified_at TEXT    NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_lookup_value_list
        ON lookup_value (list, sort_order, name);
    `},{version:2,label:`layouts`,sql:`
      CREATE TABLE IF NOT EXISTS layout (
        id            INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid          TEXT    NOT NULL UNIQUE,
        name          TEXT    NOT NULL,
        railroad_name TEXT    NOT NULL DEFAULT '',
        notes         TEXT    NOT NULL DEFAULT '',
        sort_order    INTEGER NOT NULL DEFAULT 0,
        created_at    TEXT    NOT NULL,
        modified_at   TEXT    NOT NULL
      );
    `},{version:3,label:`locations and their five child collections`,sql:`
      CREATE TABLE IF NOT EXISTS location (
        id                    INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid                  TEXT    NOT NULL UNIQUE,
        name                  TEXT    NOT NULL,
        location_type_id      INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        description           TEXT    NOT NULL DEFAULT '',
        notes                 TEXT    NOT NULL DEFAULT '',
        turnouts              INTEGER NOT NULL DEFAULT 0,
        dimensions_sq_ft      REAL    NOT NULL DEFAULT 0,
        exclude_from_inventory INTEGER NOT NULL DEFAULT 0,
        sort_order            INTEGER NOT NULL DEFAULT 0,
        created_at            TEXT    NOT NULL,
        modified_at           TEXT    NOT NULL
      );

      CREATE TABLE IF NOT EXISTS location_track (
        id             INTEGER PRIMARY KEY AUTOINCREMENT,
        location_id    INTEGER NOT NULL REFERENCES location (id) ON DELETE CASCADE,
        name           TEXT    NOT NULL,
        track_type_id  INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        length_feet    INTEGER NOT NULL DEFAULT 0,
        length_inches  INTEGER NOT NULL DEFAULT 0,
        power_control  INTEGER NOT NULL DEFAULT 0,
        turnouts       INTEGER NOT NULL DEFAULT 0,
        notes          TEXT    NOT NULL DEFAULT '',
        sort_order     INTEGER NOT NULL DEFAULT 0,
        created_at     TEXT    NOT NULL,
        modified_at    TEXT    NOT NULL
      );

      CREATE TABLE IF NOT EXISTS location_building (
        id               INTEGER PRIMARY KEY AUTOINCREMENT,
        location_id      INTEGER NOT NULL REFERENCES location (id) ON DELETE CASCADE,
        description      TEXT    NOT NULL,
        building_type_id INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        brand            TEXT    NOT NULL DEFAULT '',
        qty              INTEGER NOT NULL DEFAULT 0,
        sort_order       INTEGER NOT NULL DEFAULT 0,
        created_at       TEXT    NOT NULL,
        modified_at      TEXT    NOT NULL
      );

      CREATE TABLE IF NOT EXISTS location_device (
        id             INTEGER PRIMARY KEY AUTOINCREMENT,
        location_id    INTEGER NOT NULL REFERENCES location (id) ON DELETE CASCADE,
        description    TEXT    NOT NULL,
        device_type_id INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        brand          TEXT    NOT NULL DEFAULT '',
        qty            INTEGER NOT NULL DEFAULT 0,
        sort_order     INTEGER NOT NULL DEFAULT 0,
        created_at     TEXT    NOT NULL,
        modified_at    TEXT    NOT NULL
      );

      CREATE TABLE IF NOT EXISTS location_person (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        location_id INTEGER NOT NULL REFERENCES location (id) ON DELETE CASCADE,
        description TEXT    NOT NULL,
        qty         INTEGER NOT NULL DEFAULT 0,
        sort_order  INTEGER NOT NULL DEFAULT 0,
        created_at  TEXT    NOT NULL,
        modified_at TEXT    NOT NULL
      );

      CREATE TABLE IF NOT EXISTS location_vehicle (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        location_id INTEGER NOT NULL REFERENCES location (id) ON DELETE CASCADE,
        description TEXT    NOT NULL,
        qty         INTEGER NOT NULL DEFAULT 0,
        sort_order  INTEGER NOT NULL DEFAULT 0,
        created_at  TEXT    NOT NULL,
        modified_at TEXT    NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_track_location    ON location_track    (location_id, sort_order);
      CREATE INDEX IF NOT EXISTS idx_building_location ON location_building (location_id, sort_order);
      CREATE INDEX IF NOT EXISTS idx_device_location   ON location_device   (location_id, sort_order);
      CREATE INDEX IF NOT EXISTS idx_person_location   ON location_person   (location_id, sort_order);
      CREATE INDEX IF NOT EXISTS idx_vehicle_location  ON location_vehicle  (location_id, sort_order);
    `},{version:4,label:`hierarchical lookups and inventory items`,sql:`
      -- Lookups can now hang off a parent value. The classification
      -- tree needs it: Category -> Type -> Category 3, with Groups also
      -- under Type. Uniqueness is per parent, so the same name under two
      -- parents is two legitimate entries (lookups standard §4).
      ALTER TABLE lookup_value ADD COLUMN parent_id INTEGER
        REFERENCES lookup_value (id) ON DELETE CASCADE;

      CREATE INDEX IF NOT EXISTS idx_lookup_parent
        ON lookup_value (list, parent_id, sort_order);

      CREATE TABLE IF NOT EXISTS inventory_item (
        id                 INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid               TEXT    NOT NULL UNIQUE,
        name               TEXT    NOT NULL,
        part_number        TEXT    NOT NULL DEFAULT '',
        quantity           INTEGER NOT NULL DEFAULT 0,
        category_id        INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        type_id            INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        category3_id       INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        group_id           INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        manufacturer_id    INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        color_id           INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        railroad_id        INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        storage_id         INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        location_id        INTEGER REFERENCES location (id)     ON DELETE SET NULL,
        purchase_date      TEXT    NOT NULL DEFAULT '',
        value_each         REAL    NOT NULL DEFAULT 0,
        reorder_threshold  INTEGER NOT NULL DEFAULT 0,
        sellable           INTEGER NOT NULL DEFAULT 0,
        price              REAL    NOT NULL DEFAULT 0,
        company_name       TEXT    NOT NULL DEFAULT '',
        ebay_order_number  TEXT    NOT NULL DEFAULT '',
        import_source_id   TEXT    NOT NULL DEFAULT '',
        sold               INTEGER NOT NULL DEFAULT 0,
        date_sold          TEXT    NOT NULL DEFAULT '',
        notes              TEXT    NOT NULL DEFAULT '',
        sort_order         INTEGER NOT NULL DEFAULT 0,
        created_at         TEXT    NOT NULL,
        modified_at        TEXT    NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_inventory_name ON inventory_item (name);
      CREATE INDEX IF NOT EXISTS idx_inventory_cat  ON inventory_item (category_id, type_id, category3_id);
    `},{version:5,label:`buildings, people and vehicles link to inventory items`,sql:`
      -- A building, figure or vehicle placed at a location IS an
      -- inventory item — its name and manufacturer are read from that
      -- item rather than typed in again (native app's LocationBuilding).
      -- Removing the item leaves the placement but empties its name,
      -- which is what the native app shows as "(no structure)".
      ALTER TABLE location_building ADD COLUMN inventory_item_id INTEGER
        REFERENCES inventory_item (id) ON DELETE SET NULL;
      ALTER TABLE location_person ADD COLUMN inventory_item_id INTEGER
        REFERENCES inventory_item (id) ON DELETE SET NULL;
      ALTER TABLE location_vehicle ADD COLUMN inventory_item_id INTEGER
        REFERENCES inventory_item (id) ON DELETE SET NULL;
    `},{version:6,label:`location catch-all notes (the Other tab)`,sql:`
      ALTER TABLE location ADD COLUMN other_notes TEXT NOT NULL DEFAULT '';
    `},{version:7,label:`locomotive roster and its documented CVs`,sql:`
      -- Money, CV values and the build year stay TEXT on purpose: the
      -- native record keeps them as text so a blank reads as "unset"
      -- rather than 0, and "$189.99" can be typed the way a person
      -- writes it. Dates are ISO day strings, matching inventory.
      CREATE TABLE IF NOT EXISTS locomotive (
        id                  INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid                TEXT    NOT NULL UNIQUE,
        road_number         TEXT    NOT NULL DEFAULT '',
        name                TEXT    NOT NULL DEFAULT '',
        railroad_id         INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        locomotive_type_id  INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        manufacturer_id     INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        catalog_number      TEXT    NOT NULL DEFAULT '',
        owner               TEXT    NOT NULL DEFAULT '',
        scale_id            INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        era_id              INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        power_type          TEXT    NOT NULL DEFAULT '',
        fuel                TEXT    NOT NULL DEFAULT '',
        build_year          TEXT    NOT NULL DEFAULT '',
        horsepower          TEXT    NOT NULL DEFAULT '',
        wheel_arrangement   TEXT    NOT NULL DEFAULT '',
        is_available        INTEGER NOT NULL DEFAULT 1,

        chip                TEXT    NOT NULL DEFAULT 'DCC',
        dcc_address         TEXT    NOT NULL DEFAULT '',
        has_sound           INTEGER NOT NULL DEFAULT 1,
        sound_card_id       INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        chip_model          TEXT    NOT NULL DEFAULT '',
        stay_alive_status   TEXT    NOT NULL DEFAULT '',
        stay_alive_brand_id INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        install_note        TEXT    NOT NULL DEFAULT '',

        -- F1-F32 labels as a JSON array of 32 strings. A fixed-width
        -- label array on the record, not a collection the user manages,
        -- so it stays on the row rather than becoming a table of 32
        -- rows per locomotive. Empty string means unlabelled.
        function_keys       TEXT    NOT NULL DEFAULT '',

        cv1_address         TEXT    NOT NULL DEFAULT '',
        cv2_start           TEXT    NOT NULL DEFAULT '',
        cv3_accel           TEXT    NOT NULL DEFAULT '',
        cv4_decel           TEXT    NOT NULL DEFAULT '',
        cv5_max             TEXT    NOT NULL DEFAULT '',
        cv29_config         TEXT    NOT NULL DEFAULT '',

        date_acquired       TEXT    NOT NULL DEFAULT '',
        purchased_from      TEXT    NOT NULL DEFAULT '',
        purchase_price      TEXT    NOT NULL DEFAULT '',
        current_value       TEXT    NOT NULL DEFAULT '',
        condition           TEXT    NOT NULL DEFAULT '',
        for_sale            TEXT    NOT NULL DEFAULT 'No',
        sale_price          TEXT    NOT NULL DEFAULT '',
        sale_date           TEXT    NOT NULL DEFAULT '',

        coupler_type_id     INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        coupler_height_ok   INTEGER NOT NULL DEFAULT 0,
        is_weathered        INTEGER NOT NULL DEFAULT 0,
        has_box             INTEGER NOT NULL DEFAULT 0,
        last_serviced       TEXT    NOT NULL DEFAULT '',
        storage_id          INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        notes               TEXT    NOT NULL DEFAULT '',

        sort_order          INTEGER NOT NULL DEFAULT 0,
        created_at          TEXT    NOT NULL,
        modified_at         TEXT    NOT NULL
      );

      -- The extra CVs the owner documents by hand. The six common ones
      -- are fields on the locomotive above; this is only for the rest,
      -- so a decoder reset can be undone from the record.
      CREATE TABLE IF NOT EXISTS locomotive_cv (
        id            INTEGER PRIMARY KEY AUTOINCREMENT,
        locomotive_id INTEGER NOT NULL REFERENCES locomotive (id) ON DELETE CASCADE,
        number        TEXT    NOT NULL DEFAULT '',
        old_value     TEXT    NOT NULL DEFAULT '',
        value         TEXT    NOT NULL DEFAULT '',
        note          TEXT    NOT NULL DEFAULT '',
        sort_order    INTEGER NOT NULL DEFAULT 0,
        created_at    TEXT    NOT NULL,
        modified_at   TEXT    NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_locomotive_road ON locomotive (road_number);
      CREATE INDEX IF NOT EXISTS idx_cv_locomotive   ON locomotive_cv (locomotive_id, sort_order);
    `},{version:8,label:`rolling stock roster`,sql:`
      -- The locomotive roster's sibling, without anything powered: no
      -- decoder, no function keys, no CVs. Weights, lengths and money
      -- stay TEXT for the same reason they do there — blank has to read
      -- as unset rather than zero.
      CREATE TABLE IF NOT EXISTS rolling_stock (
        id                 INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid               TEXT    NOT NULL UNIQUE,
        reporting_mark_id  INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        car_number         TEXT    NOT NULL DEFAULT '',
        railroad_id        INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        car_type_id        INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        quantity           INTEGER NOT NULL DEFAULT 1,
        is_available       INTEGER NOT NULL DEFAULT 1,
        verified           INTEGER NOT NULL DEFAULT 0,

        scale_id           INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        manufacturer_id    INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        catalog_number     TEXT    NOT NULL DEFAULT '',
        car_description    TEXT    NOT NULL DEFAULT '',
        aar_code           TEXT    NOT NULL DEFAULT '',
        color              TEXT    NOT NULL DEFAULT '',
        special_markings   TEXT    NOT NULL DEFAULT '',
        has_load           INTEGER NOT NULL DEFAULT 0,
        load_id            INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        era_id             INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,

        build_year         TEXT    NOT NULL DEFAULT '',
        length_feet        TEXT    NOT NULL DEFAULT '',
        nmra_weight        TEXT    NOT NULL DEFAULT '',
        actual_weight      TEXT    NOT NULL DEFAULT '',
        capacity           TEXT    NOT NULL DEFAULT '',
        capacity_unit      TEXT    NOT NULL DEFAULT '',
        is_weathered       INTEGER NOT NULL DEFAULT 0,
        coupler_type_id    INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        coupler_height_ok  INTEGER NOT NULL DEFAULT 0,
        storage_id         INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        has_box            INTEGER NOT NULL DEFAULT 0,
        notes              TEXT    NOT NULL DEFAULT '',

        purchased_from     TEXT    NOT NULL DEFAULT '',
        date_acquired      TEXT    NOT NULL DEFAULT '',
        purchase_price     TEXT    NOT NULL DEFAULT '',
        current_value      TEXT    NOT NULL DEFAULT '',
        condition          TEXT    NOT NULL DEFAULT '',
        for_sale           TEXT    NOT NULL DEFAULT 'No',
        sale_price         TEXT    NOT NULL DEFAULT '',
        sale_date          TEXT    NOT NULL DEFAULT '',

        sort_order         INTEGER NOT NULL DEFAULT 0,
        created_at         TEXT    NOT NULL,
        modified_at        TEXT    NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_rolling_stock_number
        ON rolling_stock (car_number);
    `},{version:9,label:`todos`,sql:`
      -- A task or problem to track. Small record, five classifications,
      -- all optional. 'screen' records where an idea was captured from;
      -- nothing fills it automatically until screen codes exist here.
      CREATE TABLE IF NOT EXISTS todo (
        id              INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid            TEXT    NOT NULL UNIQUE,
        title           TEXT    NOT NULL,
        description     TEXT    NOT NULL DEFAULT '',
        type_id         INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        category_id     INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        priority_id     INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        status_id       INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        requested_by_id INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        close_comments  TEXT    NOT NULL DEFAULT '',
        notes           TEXT    NOT NULL DEFAULT '',
        screen          TEXT    NOT NULL DEFAULT '',
        sort_order      INTEGER NOT NULL DEFAULT 0,
        created_at      TEXT    NOT NULL,
        modified_at     TEXT    NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_todo_status ON todo (status_id, sort_order);
    `},{version:10,label:`jobs and their ordered steps`,sql:`
      -- A defined operating job made up of ordered steps. Session state
      -- (run state, board lane, run counts), the availability rules and
      -- the track-lock list all belong to the operating-session board
      -- and land with it — they are session concepts, not job identity.
      CREATE TABLE IF NOT EXISTS job (
        id                       INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid                     TEXT    NOT NULL UNIQUE,
        code                     TEXT    NOT NULL DEFAULT '',
        name                     TEXT    NOT NULL,
        description              TEXT    NOT NULL DEFAULT '',
        job_type_id              INTEGER REFERENCES lookup_value (id)  ON DELETE SET NULL,
        locomotive_id            INTEGER REFERENCES locomotive (id)    ON DELETE SET NULL,
        loco_to_use_id           INTEGER REFERENCES locomotive (id)    ON DELETE SET NULL,
        location_start_id        INTEGER REFERENCES location (id)      ON DELETE SET NULL,
        location_end_id          INTEGER REFERENCES location (id)      ON DELETE SET NULL,
        primary_track_id         INTEGER REFERENCES location_track (id) ON DELETE SET NULL,
        start_track_id           INTEGER REFERENCES location_track (id) ON DELETE SET NULL,
        end_track_id             INTEGER REFERENCES location_track (id) ON DELETE SET NULL,
        control_type             TEXT    NOT NULL DEFAULT '',
        estimated_minutes        INTEGER NOT NULL DEFAULT 0,
        is_available             INTEGER NOT NULL DEFAULT 1,
        is_broken                INTEGER NOT NULL DEFAULT 0,
        reviewed                 INTEGER NOT NULL DEFAULT 0,
        finish_action            TEXT    NOT NULL DEFAULT '',
        availability_description TEXT    NOT NULL DEFAULT '',
        alerts                   TEXT    NOT NULL DEFAULT '',
        notes                    TEXT    NOT NULL DEFAULT '',
        sort_order               INTEGER NOT NULL DEFAULT 0,
        created_at               TEXT    NOT NULL,
        modified_at              TEXT    NOT NULL
      );

      -- step_number is REAL so a step can be slotted in at 1.5; the form
      -- re-snaps the survivors to whole numbers afterwards. created_at is
      -- the tiebreaker so two steps momentarily sharing a number never
      -- swap places between renders.
      CREATE TABLE IF NOT EXISTS job_step (
        id             INTEGER PRIMARY KEY AUTOINCREMENT,
        job_id         INTEGER NOT NULL REFERENCES job (id) ON DELETE CASCADE,
        step_number    REAL    NOT NULL DEFAULT 0,
        instructions   TEXT    NOT NULL DEFAULT '',
        alerts         TEXT    NOT NULL DEFAULT '',
        notes          TEXT    NOT NULL DEFAULT '',
        location_id    INTEGER REFERENCES location (id)       ON DELETE SET NULL,
        track_id       INTEGER REFERENCES location_track (id) ON DELETE SET NULL,
        location_to_id INTEGER REFERENCES location (id)       ON DELETE SET NULL,
        track_to_id    INTEGER REFERENCES location_track (id) ON DELETE SET NULL,
        locomotive_id  INTEGER REFERENCES locomotive (id)     ON DELETE SET NULL,
        created_at     TEXT    NOT NULL,
        modified_at    TEXT    NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_job_code  ON job (code);
      CREATE INDEX IF NOT EXISTS idx_step_job  ON job_step (job_id, step_number, created_at);
    `},{version:11,label:`engineers`,sql:`
      -- The people who run jobs. A reusable roster: engineers persist
      -- across sessions, and each session the dispatcher ticks who
      -- turned up. Only the present ones get offered when a job starts.
      -- 'is_present' is therefore session state living on a permanent
      -- record, which is what the native app does too.
      CREATE TABLE IF NOT EXISTS engineer (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid        TEXT    NOT NULL UNIQUE,
        name        TEXT    NOT NULL,
        is_present  INTEGER NOT NULL DEFAULT 0,
        notes       TEXT    NOT NULL DEFAULT '',
        sort_order  INTEGER NOT NULL DEFAULT 0,
        created_at  TEXT    NOT NULL,
        modified_at TEXT    NOT NULL
      );
    `},{version:12,label:`operating session: board state, rules, locks and run history`,sql:`
      -- One row per operating session; the newest row is the current
      -- one. The two limits live here rather than in settings because
      -- they are a property of the evening being run, and a new session
      -- carries the previous evening's values forward.
      CREATE TABLE IF NOT EXISTS session (
        id                 INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid               TEXT    NOT NULL UNIQUE,
        started_at         TEXT    NOT NULL,
        total_active_limit INTEGER NOT NULL DEFAULT 8,
        wifi_active_limit  INTEGER NOT NULL DEFAULT 5,
        created_at         TEXT    NOT NULL,
        modified_at        TEXT    NOT NULL
      );

      -- Per-session state, stored on the job because that is where the
      -- board reads it and there is only ever one live session.
      --   board_lane        unavailable | available | running | finished
      --   board_armed       a finish action re-opened this job, so it may
      --                     run again even though it has already run
      --   session_run_count how many times it has finished this session;
      --                     non-zero makes a job sticky (only a finish
      --                     action moves it, never its own rule)
      --   rule_connector    how its conditions join: and | or
      ALTER TABLE job ADD COLUMN board_lane        TEXT    NOT NULL DEFAULT 'unavailable';
      ALTER TABLE job ADD COLUMN board_armed       INTEGER NOT NULL DEFAULT 0;
      ALTER TABLE job ADD COLUMN session_run_count INTEGER NOT NULL DEFAULT 0;
      ALTER TABLE job ADD COLUMN rule_connector    TEXT    NOT NULL DEFAULT 'and';

      -- "Available when" — one row per test. The native app packs these
      -- into a JSON string on the job and refers to targets by job code;
      -- here they are real rows with real references, so renaming a job
      -- can't break a rule and deleting one takes its references with it.
      -- test is one of: job_finished, job_running, job_not_running,
      -- track_free, track_held.
      CREATE TABLE IF NOT EXISTS job_condition (
        id              INTEGER PRIMARY KEY AUTOINCREMENT,
        job_id          INTEGER NOT NULL REFERENCES job (id)            ON DELETE CASCADE,
        test            TEXT    NOT NULL DEFAULT 'job_finished',
        target_job_id   INTEGER REFERENCES job (id)                     ON DELETE CASCADE,
        target_track_id INTEGER REFERENCES location_track (id)          ON DELETE CASCADE,
        sort_order      INTEGER NOT NULL DEFAULT 0,
        created_at      TEXT    NOT NULL,
        modified_at     TEXT    NOT NULL
      );

      -- "When this job finishes" — set a target job available or
      -- unavailable. is_self targets the finishing job itself, which is
      -- how an out-and-back leg parks itself without naming itself.
      CREATE TABLE IF NOT EXISTS job_finish_move (
        id              INTEGER PRIMARY KEY AUTOINCREMENT,
        job_id          INTEGER NOT NULL REFERENCES job (id) ON DELETE CASCADE,
        is_self         INTEGER NOT NULL DEFAULT 0,
        target_job_id   INTEGER REFERENCES job (id)          ON DELETE CASCADE,
        make_available  INTEGER NOT NULL DEFAULT 1,
        sort_order      INTEGER NOT NULL DEFAULT 0,
        created_at      TEXT    NOT NULL,
        modified_at     TEXT    NOT NULL
      );

      -- The tracks a job holds for the length of its run. Picked from
      -- the tracks the job already references, so the list can't drift
      -- into tracks the job never visits.
      CREATE TABLE IF NOT EXISTS job_locked_track (
        id         INTEGER PRIMARY KEY AUTOINCREMENT,
        job_id     INTEGER NOT NULL REFERENCES job (id)           ON DELETE CASCADE,
        track_id   INTEGER NOT NULL REFERENCES location_track (id) ON DELETE CASCADE,
        created_at TEXT    NOT NULL,
        UNIQUE (job_id, track_id)
      );

      -- One row per time a job is started by an engineer. Deliberately
      -- keeps a copy of the engineer name and the job's code and name:
      -- this is history, and it has to survive a rename or a delete.
      -- The job reference is a convenience for live lookups only.
      CREATE TABLE IF NOT EXISTS job_run_log (
        id            INTEGER PRIMARY KEY AUTOINCREMENT,
        session_id    INTEGER REFERENCES session (id) ON DELETE SET NULL,
        job_id        INTEGER REFERENCES job (id)     ON DELETE SET NULL,
        engineer_name TEXT    NOT NULL DEFAULT '',
        job_code      TEXT    NOT NULL DEFAULT '',
        job_name      TEXT    NOT NULL DEFAULT '',
        started_at    TEXT    NOT NULL,
        finished_at   TEXT,
        created_at    TEXT    NOT NULL
      );

      -- Live only: a track held right now by a running job. Cleared when
      -- the holder finishes, when the dispatcher frees it by hand, or at
      -- the start of a new session.
      CREATE TABLE IF NOT EXISTS track_lock (
        id            INTEGER PRIMARY KEY AUTOINCREMENT,
        session_id    INTEGER NOT NULL REFERENCES session (id)        ON DELETE CASCADE,
        track_id      INTEGER NOT NULL REFERENCES location_track (id) ON DELETE CASCADE,
        job_id        INTEGER REFERENCES job (id)                     ON DELETE CASCADE,
        track_display TEXT    NOT NULL DEFAULT '',
        job_code      TEXT    NOT NULL DEFAULT '',
        job_name      TEXT    NOT NULL DEFAULT '',
        engineer_name TEXT    NOT NULL DEFAULT '',
        started_at    TEXT    NOT NULL,
        created_at    TEXT    NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_condition_job ON job_condition   (job_id, sort_order);
      CREATE INDEX IF NOT EXISTS idx_move_job      ON job_finish_move (job_id, sort_order);
      CREATE INDEX IF NOT EXISTS idx_lock_job      ON job_locked_track (job_id);
      CREATE INDEX IF NOT EXISTS idx_runlog_session ON job_run_log (session_id, started_at);
      CREATE INDEX IF NOT EXISTS idx_tracklock_session ON track_lock (session_id, started_at);
    `},{version:13,label:`app settings, for the backup reminder`,sql:`
      -- A handful of app-level values not worth a table each. It rides
      -- along inside a backup, which is the point: restoring a backup
      -- restores when that backup was made, so the reminder carries on
      -- from the right moment rather than starting over.
      CREATE TABLE IF NOT EXISTS app_setting (
        key         TEXT PRIMARY KEY,
        value       TEXT NOT NULL DEFAULT '',
        modified_at TEXT NOT NULL
      );
    `},{version:14,label:`records belong to a railroad`,sql:`
      -- Every record that belongs to a railroad now says which one.
      -- Child collections are deliberately NOT tagged: a track belongs
      -- to a location, a step to a job, and asking them twice is how
      -- the two answers end up disagreeing.
      --
      -- Run logs and track locks hang off a session, which is tagged,
      -- so they are covered without a column of their own.
      --
      -- The lookup lists are shared across railroads, matching the
      -- native app: one list of manufacturers, not one per railroad.
      --
      -- No ON DELETE rule on purpose. The default refuses to delete a
      -- railroad while records still point at it, which is the right
      -- answer — deleting a railroad should never quietly take a
      -- thousand inventory items with it.
      ALTER TABLE location       ADD COLUMN layout_id INTEGER REFERENCES layout (id);
      ALTER TABLE locomotive     ADD COLUMN layout_id INTEGER REFERENCES layout (id);
      ALTER TABLE rolling_stock  ADD COLUMN layout_id INTEGER REFERENCES layout (id);
      ALTER TABLE inventory_item ADD COLUMN layout_id INTEGER REFERENCES layout (id);
      ALTER TABLE job            ADD COLUMN layout_id INTEGER REFERENCES layout (id);
      ALTER TABLE todo           ADD COLUMN layout_id INTEGER REFERENCES layout (id);
      ALTER TABLE engineer       ADD COLUMN layout_id INTEGER REFERENCES layout (id);
      ALTER TABLE session        ADD COLUMN layout_id INTEGER REFERENCES layout (id);

      -- There has to be one railroad for anything to belong to. A
      -- database that already has one keeps it; an empty one gets a
      -- starter the user can rename.
      INSERT INTO layout (uuid, name, railroad_name, notes, sort_order, created_at, modified_at)
      SELECT upper(
               substr(hex(randomblob(4)), 1, 8) || '-' ||
               substr(hex(randomblob(2)), 1, 4) || '-' ||
               substr(hex(randomblob(2)), 1, 4) || '-' ||
               substr(hex(randomblob(2)), 1, 4) || '-' ||
               substr(hex(randomblob(6)), 1, 12)
             ),
             'My Railroad', '', '', 1,
             strftime('%Y-%m-%dT%H:%M:%fZ', 'now'),
             strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
      WHERE NOT EXISTS (SELECT 1 FROM layout);

      -- Everything already here belongs to the first railroad. It was
      -- entered before there was a choice, so there is only one answer.
      UPDATE location       SET layout_id = (SELECT id FROM layout ORDER BY sort_order, id LIMIT 1) WHERE layout_id IS NULL;
      UPDATE locomotive     SET layout_id = (SELECT id FROM layout ORDER BY sort_order, id LIMIT 1) WHERE layout_id IS NULL;
      UPDATE rolling_stock  SET layout_id = (SELECT id FROM layout ORDER BY sort_order, id LIMIT 1) WHERE layout_id IS NULL;
      UPDATE inventory_item SET layout_id = (SELECT id FROM layout ORDER BY sort_order, id LIMIT 1) WHERE layout_id IS NULL;
      UPDATE job            SET layout_id = (SELECT id FROM layout ORDER BY sort_order, id LIMIT 1) WHERE layout_id IS NULL;
      UPDATE todo           SET layout_id = (SELECT id FROM layout ORDER BY sort_order, id LIMIT 1) WHERE layout_id IS NULL;
      UPDATE engineer       SET layout_id = (SELECT id FROM layout ORDER BY sort_order, id LIMIT 1) WHERE layout_id IS NULL;
      UPDATE session        SET layout_id = (SELECT id FROM layout ORDER BY sort_order, id LIMIT 1) WHERE layout_id IS NULL;

      INSERT INTO app_setting (key, value, modified_at)
      SELECT 'active_layout_id',
             (SELECT CAST(id AS TEXT) FROM layout ORDER BY sort_order, id LIMIT 1),
             strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
      WHERE NOT EXISTS (SELECT 1 FROM app_setting WHERE key = 'active_layout_id');

      CREATE INDEX IF NOT EXISTS idx_location_layout   ON location       (layout_id);
      CREATE INDEX IF NOT EXISTS idx_loco_layout       ON locomotive     (layout_id);
      CREATE INDEX IF NOT EXISTS idx_rolling_layout    ON rolling_stock  (layout_id);
      CREATE INDEX IF NOT EXISTS idx_inventory_layout  ON inventory_item (layout_id);
      CREATE INDEX IF NOT EXISTS idx_job_layout        ON job            (layout_id);
      CREATE INDEX IF NOT EXISTS idx_todo_layout       ON todo           (layout_id);
      CREATE INDEX IF NOT EXISTS idx_engineer_layout   ON engineer       (layout_id);
      CREATE INDEX IF NOT EXISTS idx_session_layout    ON session        (layout_id);
    `},{version:15,label:`the layout write-up`,sql:`
      -- The free-text description of the railroad: what it is, how it is
      -- wired, how a session runs. Its own screen (I01), and the source
      -- of the layout-information report.
      --
      -- Separate from layout.notes on purpose — see the note at the top
      -- of this file.
      ALTER TABLE layout ADD COLUMN info TEXT NOT NULL DEFAULT '';
    `},{version:16,label:`saved column views`,sql:`
      -- A user's own column layout for one list screen: which columns,
      -- in what order, and the sort that goes with it. Scoped by screen
      -- code, so a screen's menu only ever sees its own.
      --
      -- No layout_id on purpose: a view is a way of looking at a list,
      -- not a record of the railroad. One set of views, the same way
      -- the lookup lists are shared.
      --
      -- Widths are not stored. The table draws fixed column widths and
      -- has no resize handle to drag, so a width column would be a
      -- promise the screen cannot keep — it lands with resizing, if
      -- resizing ever lands.
      CREATE TABLE IF NOT EXISTS column_view (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid        TEXT    NOT NULL UNIQUE,
        screen_code TEXT    NOT NULL,
        name        TEXT    NOT NULL,
        columns     TEXT    NOT NULL DEFAULT '',
        sort_key    TEXT    NOT NULL DEFAULT '',
        sort_dir    TEXT    NOT NULL DEFAULT 'asc',
        created_at  TEXT    NOT NULL,
        modified_at TEXT    NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_column_view_screen
        ON column_view (screen_code, name COLLATE NOCASE);
    `},{version:17,label:`turnouts under a track`,sql:`
      -- A turnout on a track, and the DCC accessory decoder that throws
      -- it. Five fields, the same five the native app settled on: label,
      -- accessory address, port, decoder brand, notes.
      --
      -- It hangs off the track rather than the location, because that is
      -- where a turnout physically is, and deleting the track takes its
      -- turnouts with it.
      CREATE TABLE IF NOT EXISTS turnout (
        id                INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid              TEXT    NOT NULL UNIQUE,
        track_id          INTEGER NOT NULL REFERENCES location_track (id) ON DELETE CASCADE,
        label             TEXT    NOT NULL DEFAULT '',
        accessory_address TEXT    NOT NULL DEFAULT '',
        port              TEXT    NOT NULL DEFAULT '',
        decoder_brand_id  INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        notes             TEXT    NOT NULL DEFAULT '',
        sort_order        INTEGER NOT NULL DEFAULT 0,
        created_at        TEXT    NOT NULL,
        modified_at       TEXT    NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_turnout_track ON turnout (track_id, sort_order);
    `},{version:18,label:`jokes`,sql:`
      -- The joke collection. Not railroad data — a joke belongs to the
      -- app, not to a layout, so it carries no layout_id and every
      -- railroad sees the same collection.
      --
      -- Setup and punchline are two fields so the popup can hold the
      -- punchline back until it is asked for. A one-liner leaves the
      -- punchline empty.
      --
      -- last_used and times_used are stamped by whatever tells a joke,
      -- which is what lets the app favour ones it has not told lately.
      CREATE TABLE IF NOT EXISTS joke (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid        TEXT    NOT NULL UNIQUE,
        number      INTEGER NOT NULL DEFAULT 0,
        category_id INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        setup       TEXT    NOT NULL DEFAULT '',
        punchline   TEXT    NOT NULL DEFAULT '',
        source      TEXT    NOT NULL DEFAULT '',
        rating      INTEGER NOT NULL DEFAULT 0,
        is_active   INTEGER NOT NULL DEFAULT 1,
        notes       TEXT    NOT NULL DEFAULT '',
        last_used   TEXT    NOT NULL DEFAULT '',
        times_used  INTEGER NOT NULL DEFAULT 0,
        created_at  TEXT    NOT NULL,
        modified_at TEXT    NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_joke_number ON joke (number);
    `},{version:19,label:`reference library`,sql:`
      -- Manuals and links: a decoder manual, a wiring diagram, a
      -- how-to. Not railroad data — the library belongs to the app, the
      -- same call the jokes make, so no layout tag.
      CREATE TABLE IF NOT EXISTS reference (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid        TEXT    NOT NULL UNIQUE,
        number      INTEGER NOT NULL DEFAULT 0,
        title       TEXT    NOT NULL DEFAULT '',
        -- Superseded by reference_link in migration 20, which copied
        -- what was here into slot 1. Left in place because SQLite would
        -- rather keep a column than drop one; nothing reads it now.
        url         TEXT    NOT NULL DEFAULT '',
        type_id     INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        notes       TEXT    NOT NULL DEFAULT '',
        created_at  TEXT    NOT NULL,
        modified_at TEXT    NOT NULL
      );

      -- The attached file itself, in its own table so a list query never
      -- drags a ten-megabyte manual through memory to draw a title.
      -- One file per reference, which is what the native app allows.
      --
      -- The file lives IN the database on purpose (Fred, 2026-08-17):
      -- the backup is the database, so a manual attached here is in
      -- every backup and readable offline, with no second store to keep
      -- in step. The cost is a bigger backup, said out loud on screen.
      CREATE TABLE IF NOT EXISTS reference_file (
        reference_id INTEGER PRIMARY KEY REFERENCES reference (id) ON DELETE CASCADE,
        filename     TEXT    NOT NULL DEFAULT '',
        mime_type    TEXT    NOT NULL DEFAULT '',
        size_bytes   INTEGER NOT NULL DEFAULT 0,
        added_at     TEXT    NOT NULL,
        bytes        BLOB    NOT NULL
      );
    `},{version:20,label:`five links per reference`,sql:`
      -- A reference holds up to five links, each with the two keyword
      -- fields it was found with — the native app's "buckets".
      --
      -- Rows, not a JSON string on the record (RULES §6.0): the native
      -- app packs these into a blob because SwiftData made child tables
      -- expensive, and here they are cheap.
      CREATE TABLE IF NOT EXISTS reference_link (
        id           INTEGER PRIMARY KEY AUTOINCREMENT,
        reference_id INTEGER NOT NULL REFERENCES reference (id) ON DELETE CASCADE,
        slot         INTEGER NOT NULL,
        keywords1    TEXT    NOT NULL DEFAULT '',
        keywords2    TEXT    NOT NULL DEFAULT '',
        url          TEXT    NOT NULL DEFAULT '',
        UNIQUE (reference_id, slot)
      );

      -- Whatever single link a reference already had becomes its first.
      INSERT INTO reference_link (reference_id, slot, url)
      SELECT id, 1, url FROM reference WHERE TRIM(url) <> '';
    `},{version:21,label:`links captured from the bookmarklet`,sql:`
      -- A page address handed to the app by the bookmarklet, waiting to
      -- be dropped into a reference's link slot.
      --
      -- It is a queue, not a record: rows are consumed and thrown away,
      -- which is why nothing else points at this table.
      CREATE TABLE IF NOT EXISTS captured_link (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        url         TEXT NOT NULL,
        page_title  TEXT NOT NULL DEFAULT '',
        captured_at TEXT NOT NULL
      );
    `},{version:22,label:`photos on locomotives, cars and inventory`,sql:`
      -- One photo per record, in a table of its own so a roster query
      -- never drags a megabyte of picture through memory to draw a road
      -- number — the same shape the reference file uses.
      --
      -- Three tables rather than one polymorphic one, because that is
      -- what lets the database declare the delete rule: scrapping a
      -- locomotive takes its photo with it, said once here instead of
      -- remembered in three places in code.
      CREATE TABLE IF NOT EXISTS locomotive_photo (
        locomotive_id INTEGER PRIMARY KEY REFERENCES locomotive (id) ON DELETE CASCADE,
        mime_type     TEXT    NOT NULL DEFAULT 'image/jpeg',
        size_bytes    INTEGER NOT NULL DEFAULT 0,
        added_at      TEXT    NOT NULL,
        bytes         BLOB    NOT NULL
      );

      CREATE TABLE IF NOT EXISTS rolling_stock_photo (
        rolling_stock_id INTEGER PRIMARY KEY REFERENCES rolling_stock (id) ON DELETE CASCADE,
        mime_type        TEXT    NOT NULL DEFAULT 'image/jpeg',
        size_bytes       INTEGER NOT NULL DEFAULT 0,
        added_at         TEXT    NOT NULL,
        bytes            BLOB    NOT NULL
      );

      CREATE TABLE IF NOT EXISTS inventory_photo (
        inventory_id INTEGER PRIMARY KEY REFERENCES inventory_item (id) ON DELETE CASCADE,
        mime_type    TEXT    NOT NULL DEFAULT 'image/jpeg',
        size_bytes   INTEGER NOT NULL DEFAULT 0,
        added_at     TEXT    NOT NULL,
        bytes        BLOB    NOT NULL
      );
    `},{version:23,label:`column widths on a saved view`,sql:`
      -- Dragged column widths, as "key:px" pairs. A view held which
      -- columns and in what order but not how wide, because until the
      -- header grew a drag handle a stored width was a promise the
      -- screen could not keep (FI-1089).
      --
      -- Kept as text on the view rather than a table of its own: it is
      -- one string read and written with the rest of the view, never
      -- queried across views, and a width for a column that has since
      -- been renamed simply stops matching.
      --
      -- Standard has no row here — it is a sentinel, not a record — so
      -- its widths live in app_setting under view_widths_<screen>_STANDARD.
      ALTER TABLE column_view ADD COLUMN widths TEXT NOT NULL DEFAULT '';
    `},{version:24,label:`wheel arrangements`,sql:`
      -- The first shipped lookup values in the app, and a deliberate
      -- exception rather than a change of policy: everywhere else an
      -- empty list is a list the user has not filled in yet, but a wheel
      -- arrangement is prototype vocabulary, not a personal list — a
      -- pulldown offering nothing would be worse than the plain text box
      -- it replaces. The native app seeds exactly these, so a record
      -- typed in either app reads the same.
      --
      -- Guarded, so a database that somehow already carries one is left
      -- alone rather than gaining a duplicate.
      INSERT INTO lookup_value (list, name, sort_order, created_at, modified_at)
      SELECT v.list, v.name, v.n,
             strftime('%Y-%m-%dT%H:%M:%SZ', 'now'),
             strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
        FROM (
                        SELECT 'wheel-diesel' AS list, 'B-B (4-axle)'                AS name,  1 AS n
              UNION ALL SELECT 'wheel-diesel',         'C-C (6-axle)',                          2
              UNION ALL SELECT 'wheel-diesel',         'A1A-A1A (6-axle, 4 powered)',           3
              UNION ALL SELECT 'wheel-steam',          '0-6-0',                                 1
              UNION ALL SELECT 'wheel-steam',          '2-6-0',                                 2
              UNION ALL SELECT 'wheel-steam',          '2-8-0',                                 3
              UNION ALL SELECT 'wheel-steam',          '2-8-2',                                 4
              UNION ALL SELECT 'wheel-steam',          '4-4-0',                                 5
              UNION ALL SELECT 'wheel-steam',          '4-6-0',                                 6
              UNION ALL SELECT 'wheel-steam',          '4-6-2',                                 7
              UNION ALL SELECT 'wheel-steam',          '4-6-4',                                 8
              UNION ALL SELECT 'wheel-steam',          '4-8-2',                                 9
              UNION ALL SELECT 'wheel-steam',          '4-8-4',                                10
              UNION ALL SELECT 'wheel-steam',          '2-10-2',                               11
             ) v
       WHERE NOT EXISTS (
               SELECT 1 FROM lookup_value x
                WHERE x.list = v.list AND x.name = v.name
             );
    `},{version:25,label:`speed-matched sets`,sql:`
      -- FI-975. Speed matching is a set rather than a pair: if A runs
      -- with B and C is matched to B, all three run together. So the
      -- membership is a group every member points at, and matching two
      -- locomotives means putting them in one group — merging two when
      -- both sides already have one.
      --
      -- The group carries the railroad, matching its members: a set is
      -- made on one railroad, and the bulk mover keeps that true by
      -- moving a whole set or letting the movers leave it.
      CREATE TABLE IF NOT EXISTS speed_match_group (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid        TEXT    NOT NULL,
        layout_id   INTEGER NOT NULL REFERENCES layout (id),
        created_at  TEXT    NOT NULL,
        modified_at TEXT    NOT NULL
      );

      -- Cleared rather than cascaded: dissolving a set must never take
      -- locomotives with it.
      ALTER TABLE locomotive ADD COLUMN speed_match_group_id INTEGER
        REFERENCES speed_match_group (id) ON DELETE SET NULL;
    `},{version:26,label:`F-key sets`,sql:`
      -- A reusable, named set of F1-F32 labels — "ESU Diesel Standard",
      -- "Steam w/ Whistle" — tagged with the hardware it was built for.
      -- Auto-fill on a locomotive's F-Keys tab offers the sets built for
      -- that locomotive's sound card, closest fit first.
      --
      -- The labels are one value on the row for the same reason they are
      -- on the locomotive: the user never adds or removes a key.
      --
      -- Every tag clears rather than cascades. Deleting a manufacturer
      -- should cost a set its label, not the whole set.
      CREATE TABLE IF NOT EXISTS fkey_set (
        id                 INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid               TEXT    NOT NULL,
        number             INTEGER NOT NULL DEFAULT 0,
        title              TEXT    NOT NULL DEFAULT '',
        set_description    TEXT    NOT NULL DEFAULT '',
        power_type         TEXT    NOT NULL DEFAULT '',
        manufacturer_id    INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        locomotive_type_id INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        sound_card_id      INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        function_keys      TEXT    NOT NULL DEFAULT '',
        layout_id          INTEGER NOT NULL REFERENCES layout (id),
        sort_order         INTEGER NOT NULL DEFAULT 0,
        created_at         TEXT    NOT NULL,
        modified_at        TEXT    NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_fkey_set_card
        ON fkey_set (layout_id, sound_card_id);
    `},{version:27,label:`copied from an inventory item`,sql:`
      -- The Copy button on an inventory record makes a locomotive or a
      -- car out of a shelf item. The new record remembers which item it
      -- came from, and that memory is the whole of rule two: a second
      -- press hands back what already exists rather than quietly making
      -- a twin. Without a column there is nothing to ask.
      --
      -- Cleared rather than cascaded, and deliberately: deleting the
      -- shelf item must never take the locomotive with it. They are two
      -- views of one object, not two places it can live — and once the
      -- link is gone, copying again is the right answer.
      ALTER TABLE locomotive ADD COLUMN source_inventory_item_id INTEGER
        REFERENCES inventory_item (id) ON DELETE SET NULL;
      ALTER TABLE rolling_stock ADD COLUMN source_inventory_item_id INTEGER
        REFERENCES inventory_item (id) ON DELETE SET NULL;

      CREATE INDEX IF NOT EXISTS idx_locomotive_source_item
        ON locomotive (source_inventory_item_id);
      CREATE INDEX IF NOT EXISTS idx_rolling_stock_source_item
        ON rolling_stock (source_inventory_item_id);
    `},{version:28,label:`what a manufacturer sells`,sql:`
      -- Which inventory categories a maker sells for, so the shared
      -- Manufacturer pulldown can stop offering scenery and tool
      -- suppliers on a locomotive. The native app has carried these
      -- tags since June 2026 and three of its forms narrow by them;
      -- here the list was offered whole on all three.
      --
      -- Both sides are lookup values — makers on the 'manufacturer'
      -- list, categories on 'inv-category' — so this is one join table
      -- rather than a column on either, and deleting either end takes
      -- the tag with it.
      --
      -- NO TAGS MEANS SELLS EVERYTHING, deliberately and on both sides
      -- of the port: a maker nobody has tagged shows in every pulldown,
      -- so an empty table behaves exactly as the app did before this
      -- migration and a wrong tag can only ever hide a maker somebody
      -- chose to hide.
      CREATE TABLE IF NOT EXISTS manufacturer_category (
        manufacturer_id INTEGER NOT NULL
          REFERENCES lookup_value (id) ON DELETE CASCADE,
        category_id     INTEGER NOT NULL
          REFERENCES lookup_value (id) ON DELETE CASCADE,
        PRIMARY KEY (manufacturer_id, category_id)
      );

      CREATE INDEX IF NOT EXISTS idx_manufacturer_category_maker
        ON manufacturer_category (manufacturer_id);
      CREATE INDEX IF NOT EXISTS idx_manufacturer_category_category
        ON manufacturer_category (category_id);
    `},{version:29,label:`car card formats`,sql:`
      -- How a car card prints (Settings → Car Cards → Card Formats,
      -- D01.25.1), ported from Track Runner 2026-10-31. A format is a
      -- print style, not a railroad record, so it carries no layout_id:
      -- every railroad sees the same formats, the way the lookup lists
      -- are shared, and a format never holds up deleting a layout.
      --
      -- The fields that print are one comma list rather than a column
      -- each, so adding a printable field later is not a migration.
      -- Colours are six hex digits with no '#'. The three starting
      -- formats are seeded by the app, once (carcards/store.ts).
      CREATE TABLE IF NOT EXISTS car_card_format (
        id             INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid           TEXT    NOT NULL UNIQUE,
        name           TEXT    NOT NULL,
        sort_order     INTEGER NOT NULL DEFAULT 0,
        size_key       TEXT    NOT NULL DEFAULT '3x5',
        landscape      INTEGER NOT NULL DEFAULT 0,
        field_keys     TEXT    NOT NULL DEFAULT '',
        aar_badge      INTEGER NOT NULL DEFAULT 0,
        large_print    INTEGER NOT NULL DEFAULT 0,
        band_mode      TEXT    NOT NULL DEFAULT 'none',
        band_hex       TEXT    NOT NULL DEFAULT 'EFE2C2',
        type_colors    TEXT    NOT NULL DEFAULT '',
        pocket_guide   INTEGER NOT NULL DEFAULT 0,
        cut_lines      INTEGER NOT NULL DEFAULT 1,
        band_frame     INTEGER NOT NULL DEFAULT 0,
        fold_pocket    INTEGER NOT NULL DEFAULT 0,
        extra_quarters INTEGER NOT NULL DEFAULT 0,
        is_default     INTEGER NOT NULL DEFAULT 0,
        created_at     TEXT    NOT NULL,
        modified_at    TEXT    NOT NULL
      );
    `},{version:30,label:`car card list`,sql:`
      -- The cars waiting to print as car cards (Settings → Car Cards →
      -- Card List, D01.25.2). Saved, so the list outlives the session.
      --
      -- No layout_id: an entry belongs to the railroad its car belongs
      -- to. Deleting the car takes the entry with it; moving the car to
      -- another railroad takes it off the list (moveCars). One entry per
      -- car — adding a car twice is refused by the unique index.
      CREATE TABLE IF NOT EXISTS car_card_list_entry (
        id               INTEGER PRIMARY KEY AUTOINCREMENT,
        rolling_stock_id INTEGER NOT NULL
          REFERENCES rolling_stock (id) ON DELETE CASCADE,
        is_selected      INTEGER NOT NULL DEFAULT 1,
        copies           INTEGER NOT NULL DEFAULT 1,
        printed_at       TEXT,
        sort_order       INTEGER NOT NULL DEFAULT 0,
        created_at       TEXT    NOT NULL,
        modified_at      TEXT    NOT NULL
      );
      CREATE UNIQUE INDEX IF NOT EXISTS idx_car_card_list_entry_car
        ON car_card_list_entry (rolling_stock_id);
    `},{version:31,label:`commodities`,sql:`
      -- What a car carries — the list waybill lading and an industry's
      -- traffic pick from (Track Runner, 2026-10-29). A lookup list like
      -- any other, shared by every railroad.
      --
      -- Seeded with Track Runner's own starter list, the same exception
      -- the wheel arrangements make (migration 24): commodity names are
      -- railroad vocabulary, and a lading pulldown offering nothing would
      -- send everyone off to type the same twenty words. A migration runs
      -- once, so a commodity somebody deletes stays deleted. Guarded per
      -- name, so nothing already here is doubled.
      INSERT INTO lookup_value (list, name, sort_order, created_at, modified_at)
      SELECT v.list, v.name, v.n,
             strftime('%Y-%m-%dT%H:%M:%SZ', 'now'),
             strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
        FROM (
                        SELECT 'commodity' AS list, 'Corn' AS name, 1 AS n
              UNION ALL SELECT 'commodity', 'Soybeans', 2
              UNION ALL SELECT 'commodity', 'Wheat', 3
              UNION ALL SELECT 'commodity', 'Flour', 4
              UNION ALL SELECT 'commodity', 'Sugar', 5
              UNION ALL SELECT 'commodity', 'Corn Syrup', 6
              UNION ALL SELECT 'commodity', 'Ethanol', 7
              UNION ALL SELECT 'commodity', 'Fertilizer', 8
              UNION ALL SELECT 'commodity', 'Plastic Pellets', 9
              UNION ALL SELECT 'commodity', 'Cement', 10
              UNION ALL SELECT 'commodity', 'Frac Sand', 11
              UNION ALL SELECT 'commodity', 'Coal', 12
              UNION ALL SELECT 'commodity', 'Lumber', 13
              UNION ALL SELECT 'commodity', 'Steel', 14
              UNION ALL SELECT 'commodity', 'Scrap Metal', 15
              UNION ALL SELECT 'commodity', 'Paper', 16
              UNION ALL SELECT 'commodity', 'Chemicals', 17
              UNION ALL SELECT 'commodity', 'Propane', 18
              UNION ALL SELECT 'commodity', 'Merchandise', 19
              UNION ALL SELECT 'commodity', 'Machinery', 20
             ) v
       WHERE NOT EXISTS (
               SELECT 1 FROM lookup_value x
                WHERE x.list = v.list AND x.name = v.name
             );
    `},{version:32,label:`waybills`,sql:`
      -- Paper waybills for car-card-and-waybill operation (Settings →
      -- Your Railroad → Waybills, D01.26), ported from Track Runner
      -- 2026-10-31. Standalone: nothing here touches jobs or sessions.
      --
      -- A waybill belongs to a railroad and is numbered WB-n per railroad,
      -- once. It is for a car type OR one car. Every link clears rather
      -- than cascades and keeps a name snapshot beside it, so a waybill
      -- still reads sensibly after its place, track, type or car goes.
      CREATE TABLE IF NOT EXISTS waybill (
        id               INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid             TEXT    NOT NULL UNIQUE,
        layout_id        INTEGER REFERENCES layout (id),
        number           INTEGER NOT NULL DEFAULT 0,
        for_specific_car INTEGER NOT NULL DEFAULT 0,
        car_type_id      INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        car_type_name    TEXT    NOT NULL DEFAULT '',
        rolling_stock_id INTEGER REFERENCES rolling_stock (id) ON DELETE SET NULL,
        car_label        TEXT    NOT NULL DEFAULT '',
        is_selected      INTEGER NOT NULL DEFAULT 1,
        copies           INTEGER NOT NULL DEFAULT 1,
        printed_at       TEXT,
        notes            TEXT    NOT NULL DEFAULT '',
        sort_order       INTEGER NOT NULL DEFAULT 0,
        created_at       TEXT    NOT NULL,
        modified_at      TEXT    NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_waybill_layout ON waybill (layout_id, number);

      -- One move: shipper → consignee, loaded or empty, with its lading
      -- as text (picked from Commodities). 1–4 per waybill.
      CREATE TABLE IF NOT EXISTS waybill_cycle (
        id                   INTEGER PRIMARY KEY AUTOINCREMENT,
        waybill_id           INTEGER NOT NULL REFERENCES waybill (id) ON DELETE CASCADE,
        position             INTEGER NOT NULL DEFAULT 1,
        shipper_id           INTEGER REFERENCES location (id) ON DELETE SET NULL,
        shipper_name         TEXT    NOT NULL DEFAULT '',
        shipper_track_id     INTEGER REFERENCES location_track (id) ON DELETE SET NULL,
        shipper_track_name   TEXT    NOT NULL DEFAULT '',
        consignee_id         INTEGER REFERENCES location (id) ON DELETE SET NULL,
        consignee_name       TEXT    NOT NULL DEFAULT '',
        consignee_track_id   INTEGER REFERENCES location_track (id) ON DELETE SET NULL,
        consignee_track_name TEXT    NOT NULL DEFAULT '',
        is_loaded            INTEGER NOT NULL DEFAULT 1,
        lading               TEXT    NOT NULL DEFAULT '',
        notes                TEXT    NOT NULL DEFAULT '',
        created_at           TEXT    NOT NULL,
        modified_at          TEXT    NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_waybill_cycle_waybill ON waybill_cycle (waybill_id, position);
    `},{version:33,label:`industry traffic`,sql:`
      -- What each industry receives and ships (a location's Traffic tab),
      -- ported from Track Runner 2026-10-31. Make Waybills from Traffic
      -- (D01.26.3) pairs one place's Ships with another's Receives.
      -- Lines go with their location; a commodity, car type or track that
      -- goes just clears.
      CREATE TABLE IF NOT EXISTS location_traffic (
        id               INTEGER PRIMARY KEY AUTOINCREMENT,
        location_id      INTEGER NOT NULL REFERENCES location (id) ON DELETE CASCADE,
        ships            INTEGER NOT NULL DEFAULT 0,
        commodity_id     INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        car_type_id      INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        cars_per_session INTEGER NOT NULL DEFAULT 1,
        track_id         INTEGER REFERENCES location_track (id) ON DELETE SET NULL,
        sort_order       INTEGER NOT NULL DEFAULT 0,
        created_at       TEXT    NOT NULL,
        modified_at      TEXT    NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_location_traffic_location ON location_traffic (location_id, sort_order);
    `},{version:34,label:`location photo; Other tab retired`,sql:`
      -- A photo on a location (porting Track Runner FI-1157, 2026-11-07).
      -- Its own table like the other three, so the list never drags a
      -- picture through memory and deleting the location takes it along.
      CREATE TABLE IF NOT EXISTS location_photo (
        location_id INTEGER PRIMARY KEY REFERENCES location (id) ON DELETE CASCADE,
        mime_type   TEXT    NOT NULL DEFAULT 'image/jpeg',
        size_bytes  INTEGER NOT NULL DEFAULT 0,
        added_at    TEXT    NOT NULL,
        bytes       BLOB    NOT NULL
      );

      -- The Other tab was a second notes box beside Basic's Notes, and is
      -- retired (Fred, 2026-11-07). Its text goes on the end of Notes after
      -- a blank line, then is cleared. A restore of an older backup comes
      -- through here too, because opening it runs the migrations.
      UPDATE location
         SET notes = CASE
                       WHEN trim(notes) = '' THEN trim(other_notes)
                       ELSE trim(notes) || char(10) || char(10) || trim(other_notes)
                     END,
             other_notes = ''
       WHERE trim(other_notes) <> '';
      UPDATE location SET other_notes = '' WHERE other_notes <> '';
    `},{version:35,label:`car lading`,sql:`
      -- What a car is carrying, as free text (porting Track Runner's car
      -- Lading, 2026-11-09). A record only for now: nothing else reads it.
      ALTER TABLE rolling_stock ADD COLUMN lading TEXT NOT NULL DEFAULT '';
    `},{version:36,label:`sign formats`,sql:`
      -- Saved layout-sign designs (Settings → Your Railroad → Signs,
      -- porting Track Runner FI-1164, 2026-11-15). A print style shared by
      -- every railroad, like car card formats: no layout_id. Sizes in
      -- quarter inches; border 0 none / 1 thin / 2 thick; label_key ''
      -- means plain paper, otherwise the label sheet it prints on. The
      -- starting designs are seeded by the app, once (signs/store.ts).
      CREATE TABLE IF NOT EXISTS sign_format (
        id                     INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid                   TEXT    NOT NULL UNIQUE,
        name                   TEXT    NOT NULL,
        sort_order             INTEGER NOT NULL DEFAULT 0,
        kind                   TEXT    NOT NULL DEFAULT 'sign',
        width_quarters         INTEGER NOT NULL DEFAULT 24,
        height_quarters        INTEGER NOT NULL DEFAULT 6,
        font                   TEXT    NOT NULL DEFAULT 'helvetica',
        bold                   INTEGER NOT NULL DEFAULT 1,
        all_caps               INTEGER NOT NULL DEFAULT 1,
        fit_to_sign            INTEGER NOT NULL DEFAULT 1,
        fixed_points           INTEGER NOT NULL DEFAULT 36,
        show_location_type     INTEGER NOT NULL DEFAULT 0,
        show_track_type        INTEGER NOT NULL DEFAULT 0,
        show_track_length      INTEGER NOT NULL DEFAULT 0,
        show_track_description INTEGER NOT NULL DEFAULT 0,
        show_location_on_tag   INTEGER NOT NULL DEFAULT 1,
        border                 INTEGER NOT NULL DEFAULT 2,
        rounded_corners        INTEGER NOT NULL DEFAULT 0,
        inverted               INTEGER NOT NULL DEFAULT 0,
        cut_lines              INTEGER NOT NULL DEFAULT 1,
        label_key              TEXT    NOT NULL DEFAULT '',
        created_at             TEXT    NOT NULL,
        modified_at            TEXT    NOT NULL
      );
    `},{version:37,label:`car service date; car colours join the Colors list`,sql:`
      -- When the car was last serviced (porting Track Runner FI-1226,
      -- 2026-11-17), the same field the locomotive has. Optional.
      ALTER TABLE rolling_stock ADD COLUMN last_serviced TEXT NOT NULL DEFAULT '';

      -- Car Color is now a pulldown on the shared Colors list: every
      -- colour already typed on a car joins the list once. Same statement
      -- as db/carColors.ts (written out here: a shipped migration is text).
      INSERT INTO lookup_value (list, name, sort_order, created_at, modified_at)
      SELECT 'item-color', name,
             (SELECT COALESCE(MAX(sort_order), 0) FROM lookup_value WHERE list = 'item-color')
               + ROW_NUMBER() OVER (ORDER BY lower(name)),
             strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
        FROM (SELECT MIN(trim(color)) AS name
                FROM rolling_stock
               WHERE trim(color) <> ''
               GROUP BY lower(trim(color))) AS c
       WHERE NOT EXISTS (SELECT 1 FROM lookup_value v
                          WHERE v.list = 'item-color'
                            AND lower(trim(v.name)) = lower(c.name));
    `},{version:38,label:`car location and loaded / empty`,sql:`
      -- Yard Office, round 1 (porting Track Runner's CarPlacement and
      -- CarOpsStatus, 2026-11-21). Where a car sits on the layout — one
      -- row per car, a location and optionally a track — and its operating
      -- state: Loaded / Empty, and "Location unknown" when a train could
      -- not find it. Two tables as in the native app, so its port guides
      -- read across. No row = not placed / Empty.
      -- Deleting the car takes both rows. Deleting a location un-places
      -- its cars; deleting a track leaves them at the location.
      CREATE TABLE IF NOT EXISTS car_placement (
        rolling_stock_id INTEGER PRIMARY KEY REFERENCES rolling_stock (id) ON DELETE CASCADE,
        location_id      INTEGER NOT NULL REFERENCES location (id) ON DELETE CASCADE,
        track_id         INTEGER REFERENCES location_track (id) ON DELETE SET NULL,
        created_at       TEXT    NOT NULL,
        modified_at      TEXT    NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_car_placement_location ON car_placement (location_id);
      CREATE TABLE IF NOT EXISTS car_ops_status (
        rolling_stock_id INTEGER PRIMARY KEY REFERENCES rolling_stock (id) ON DELETE CASCADE,
        is_loaded        INTEGER NOT NULL DEFAULT 0,
        location_unknown INTEGER NOT NULL DEFAULT 0,
        created_at       TEXT    NOT NULL,
        modified_at      TEXT    NOT NULL
      );
    `},{version:39,label:`quick switch lists`,sql:`
      -- Yard Office, round 2 (porting Track Runner's QuickList and
      -- QuickListCar, 2026-11-21). A list of cars to move, each from where
      -- it sits to where it goes; Draft → Out → Done. Numbers per railroad,
      -- never reused (high water in app_setting). Place names are kept
      -- beside the links so history still reads after a place is deleted.
      -- engineer / conductor / locomotive are kept for the native app's
      -- older lists; the screen no longer shows them (a train carries them).
      CREATE TABLE IF NOT EXISTS quick_list (
        id             INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid           TEXT    NOT NULL UNIQUE,
        layout_id      INTEGER REFERENCES layout (id) ON DELETE CASCADE,
        number         INTEGER NOT NULL DEFAULT 0,
        name           TEXT    NOT NULL DEFAULT '',
        status         TEXT    NOT NULL DEFAULT 'Draft',
        locomotive_id  INTEGER REFERENCES locomotive (id) ON DELETE SET NULL,
        engineer_name  TEXT    NOT NULL DEFAULT '',
        conductor_name TEXT    NOT NULL DEFAULT '',
        run_date       TEXT    NOT NULL DEFAULT '',
        out_at         TEXT,
        done_at        TEXT,
        created_at     TEXT    NOT NULL,
        modified_at    TEXT    NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_quick_list_layout ON quick_list (layout_id, number);
      CREATE TABLE IF NOT EXISTS quick_list_car (
        id                  INTEGER PRIMARY KEY AUTOINCREMENT,
        list_id             INTEGER NOT NULL REFERENCES quick_list (id) ON DELETE CASCADE,
        rolling_stock_id    INTEGER NOT NULL REFERENCES rolling_stock (id) ON DELETE CASCADE,
        position            INTEGER NOT NULL DEFAULT 0,
        action              TEXT    NOT NULL DEFAULT 'Move',
        from_location_id    INTEGER REFERENCES location (id) ON DELETE SET NULL,
        from_track_id       INTEGER REFERENCES location_track (id) ON DELETE SET NULL,
        from_name           TEXT    NOT NULL DEFAULT '',
        to_location_id      INTEGER REFERENCES location (id) ON DELETE SET NULL,
        to_track_id         INTEGER REFERENCES location_track (id) ON DELETE SET NULL,
        to_name             TEXT    NOT NULL DEFAULT '',
        result              TEXT    NOT NULL DEFAULT '',
        reason              TEXT    NOT NULL DEFAULT '',
        notes               TEXT    NOT NULL DEFAULT '',
        swapped_for_id      INTEGER REFERENCES rolling_stock (id) ON DELETE SET NULL,
        left_at_location_id INTEGER REFERENCES location (id) ON DELETE SET NULL,
        left_at_track_id    INTEGER REFERENCES location_track (id) ON DELETE SET NULL,
        left_at_name        TEXT    NOT NULL DEFAULT '',
        created_at          TEXT    NOT NULL,
        modified_at         TEXT    NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_quick_list_car_list ON quick_list_car (list_id, position);
    `},{version:40,label:`routes`,sql:`
      -- Yard Office, round 3 (porting Track Runner's Route, RouteStop and
      -- LashupLoco, 2026-11-21). A reusable train run: its Start and End,
      -- the industries it serves in order (each with an optional crew note),
      -- its locos as a lashup (lead first; a loco on one route only), and a
      -- Type from the Job Types list. sort_order is the Routes list's own
      -- order; 0 = never ordered, ties fall back to A–Z.
      -- Deleting a location takes its stops and clears an end it was.
      CREATE TABLE IF NOT EXISTS route (
        id                INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid              TEXT    NOT NULL UNIQUE,
        layout_id         INTEGER REFERENCES layout (id) ON DELETE CASCADE,
        name              TEXT    NOT NULL DEFAULT '',
        job_type_id       INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        start_location_id INTEGER REFERENCES location (id) ON DELETE SET NULL,
        end_location_id   INTEGER REFERENCES location (id) ON DELETE SET NULL,
        notes             TEXT    NOT NULL DEFAULT '',
        sort_order        INTEGER NOT NULL DEFAULT 0,
        created_at        TEXT    NOT NULL,
        modified_at       TEXT    NOT NULL
      );
      CREATE TABLE IF NOT EXISTS route_stop (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        route_id    INTEGER NOT NULL REFERENCES route (id) ON DELETE CASCADE,
        location_id INTEGER NOT NULL REFERENCES location (id) ON DELETE CASCADE,
        position    INTEGER NOT NULL DEFAULT 0,
        note        TEXT    NOT NULL DEFAULT '',
        created_at  TEXT    NOT NULL,
        modified_at TEXT    NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_route_stop_route ON route_stop (route_id, position);
      CREATE TABLE IF NOT EXISTS route_loco (
        route_id      INTEGER NOT NULL REFERENCES route (id) ON DELETE CASCADE,
        locomotive_id INTEGER NOT NULL UNIQUE REFERENCES locomotive (id) ON DELETE CASCADE,
        position      INTEGER NOT NULL DEFAULT 0,
        PRIMARY KEY (route_id, locomotive_id)
      );
    `},{version:41,label:`orders`,sql:`
      -- Yard Office, round 4 (porting Track Runner's CarOrder and
      -- IndustryOrder, 2026-11-21). An order is one industry's one-time
      -- request; each line is a Set Out (cars dropped here), a Pick Up (cars
      -- collected here) or a Move (track to track inside the industry).
      -- destination_id is the line's other place: where a Set Out comes
      -- FROM, where a Pick Up goes TO (Track Runner's field name kept).
      -- track_id is the Spot; pickup_track_id where the train collects it.
      -- A line may name its car, or leave it for the train (count = Qty).
      -- Open → Filled (a train filled every line) or Closed (by hand).
      -- Numbers per railroad, never reused (high_water.order.<layout>).
      CREATE TABLE IF NOT EXISTS car_order (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid        TEXT    NOT NULL UNIQUE,
        layout_id   INTEGER REFERENCES layout (id) ON DELETE CASCADE,
        number      INTEGER NOT NULL DEFAULT 0,
        industry_id INTEGER REFERENCES location (id) ON DELETE CASCADE,
        note        TEXT    NOT NULL DEFAULT '',
        status      TEXT    NOT NULL DEFAULT 'Open',
        filled_at   TEXT,
        closed_at   TEXT,
        created_at  TEXT    NOT NULL,
        modified_at TEXT    NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_car_order_layout ON car_order (layout_id, number);
      CREATE TABLE IF NOT EXISTS order_line (
        id               INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id         INTEGER NOT NULL REFERENCES car_order (id) ON DELETE CASCADE,
        is_inbound       INTEGER NOT NULL DEFAULT 1,
        is_move          INTEGER NOT NULL DEFAULT 0,
        car_type_id      INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        product          TEXT    NOT NULL DEFAULT '',
        destination_id   INTEGER REFERENCES location (id) ON DELETE SET NULL,
        track_id         INTEGER REFERENCES location_track (id) ON DELETE SET NULL,
        pickup_track_id  INTEGER REFERENCES location_track (id) ON DELETE SET NULL,
        rolling_stock_id INTEGER REFERENCES rolling_stock (id) ON DELETE SET NULL,
        count            INTEGER NOT NULL DEFAULT 1,
        is_loaded        INTEGER NOT NULL DEFAULT 0,
        filled_count     INTEGER NOT NULL DEFAULT 0,
        filled_at        TEXT,
        sort_order       INTEGER NOT NULL DEFAULT 0,
        created_at       TEXT    NOT NULL,
        modified_at      TEXT    NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_order_line_order ON order_line (order_id, sort_order);
    `},{version:42,label:`trains`,sql:`
      -- Yard Office, round 5 (porting Track Runner's Train, TrainLine,
      -- TrainCar and a train's LashupLoco, 2026-11-21). A train is one run:
      -- Draft → On the road → Completed. Its lines copy the order lines (or
      -- Quick Switch List cars) it carries, so its history still reads when
      -- the orders change. Each car on a line is a train_car; when the train
      -- goes on the road its pick-up and set-out places are frozen there,
      -- and Dispatch keys in what happened. Numbers per railroad, never
      -- reused (high_water.train.<layout>). 'Built' is the native app's
      -- oldest trains, shown as history.
      CREATE TABLE IF NOT EXISTS train (
        id              INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid            TEXT    NOT NULL UNIQUE,
        layout_id       INTEGER REFERENCES layout (id) ON DELETE CASCADE,
        number          INTEGER NOT NULL DEFAULT 0,
        name            TEXT    NOT NULL DEFAULT '',
        route_id        INTEGER REFERENCES route (id) ON DELETE SET NULL,
        uses_quick_list INTEGER NOT NULL DEFAULT 0,
        quick_list_id   INTEGER REFERENCES quick_list (id) ON DELETE SET NULL,
        engineer_name   TEXT    NOT NULL DEFAULT '',
        conductor_name  TEXT    NOT NULL DEFAULT '',
        status          TEXT    NOT NULL DEFAULT 'Draft',
        on_road_at      TEXT,
        completed_at    TEXT,
        created_at      TEXT    NOT NULL,
        modified_at     TEXT    NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_train_layout ON train (layout_id, number);
      CREATE TABLE IF NOT EXISTS train_loco (
        train_id      INTEGER NOT NULL REFERENCES train (id) ON DELETE CASCADE,
        locomotive_id INTEGER NOT NULL REFERENCES locomotive (id) ON DELETE CASCADE,
        position      INTEGER NOT NULL DEFAULT 0,
        PRIMARY KEY (train_id, locomotive_id)
      );
      CREATE TABLE IF NOT EXISTS train_line (
        id                 INTEGER PRIMARY KEY AUTOINCREMENT,
        train_id           INTEGER NOT NULL REFERENCES train (id) ON DELETE CASCADE,
        order_line_id      INTEGER REFERENCES order_line (id) ON DELETE SET NULL,
        order_id           INTEGER REFERENCES car_order (id) ON DELETE SET NULL,
        order_number       INTEGER NOT NULL DEFAULT 0,
        industry_id        INTEGER REFERENCES location (id) ON DELETE SET NULL,
        industry_name      TEXT    NOT NULL DEFAULT '',
        block_position     INTEGER NOT NULL DEFAULT 0,
        line_position      INTEGER NOT NULL DEFAULT 0,
        is_inbound         INTEGER NOT NULL DEFAULT 1,
        is_move            INTEGER NOT NULL DEFAULT 0,
        count              INTEGER NOT NULL DEFAULT 1,
        is_loaded          INTEGER NOT NULL DEFAULT 0,
        car_type_name      TEXT    NOT NULL DEFAULT '',
        product            TEXT    NOT NULL DEFAULT '',
        destination_id     INTEGER REFERENCES location (id) ON DELETE SET NULL,
        destination_name   TEXT    NOT NULL DEFAULT '',
        spot_track_id      INTEGER REFERENCES location_track (id) ON DELETE SET NULL,
        spot_track_name    TEXT    NOT NULL DEFAULT '',
        pickup_track_id    INTEGER REFERENCES location_track (id) ON DELETE SET NULL,
        pickup_track_name  TEXT    NOT NULL DEFAULT '',
        created_at         TEXT    NOT NULL,
        modified_at        TEXT    NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_train_line_train ON train_line (train_id, block_position, line_position);
      CREATE TABLE IF NOT EXISTS train_car (
        id                  INTEGER PRIMARY KEY AUTOINCREMENT,
        train_id            INTEGER NOT NULL REFERENCES train (id) ON DELETE CASCADE,
        line_id             INTEGER REFERENCES train_line (id) ON DELETE CASCADE,
        rolling_stock_id    INTEGER NOT NULL REFERENCES rolling_stock (id) ON DELETE CASCADE,
        position            INTEGER NOT NULL DEFAULT 0,
        pickup_location_id  INTEGER REFERENCES location (id) ON DELETE SET NULL,
        pickup_track_id     INTEGER REFERENCES location_track (id) ON DELETE SET NULL,
        pickup_name         TEXT    NOT NULL DEFAULT '',
        drop_location_id    INTEGER REFERENCES location (id) ON DELETE SET NULL,
        drop_track_id       INTEGER REFERENCES location_track (id) ON DELETE SET NULL,
        drop_name           TEXT    NOT NULL DEFAULT '',
        result              TEXT    NOT NULL DEFAULT '',
        swapped_for_id      INTEGER REFERENCES rolling_stock (id) ON DELETE SET NULL,
        swap_text           TEXT    NOT NULL DEFAULT '',
        left_at_location_id INTEGER REFERENCES location (id) ON DELETE SET NULL,
        left_at_track_id    INTEGER REFERENCES location_track (id) ON DELETE SET NULL,
        left_at_name        TEXT    NOT NULL DEFAULT '',
        pick_reason         TEXT    NOT NULL DEFAULT '',
        pick_notes          TEXT    NOT NULL DEFAULT '',
        set_reason          TEXT    NOT NULL DEFAULT '',
        set_notes           TEXT    NOT NULL DEFAULT '',
        created_at          TEXT    NOT NULL,
        modified_at         TEXT    NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_train_car_train ON train_car (train_id, position);
    `},{version:43,label:`view filters and second sort`,sql:`
      -- Custom Views catch-up with Track Runner (2026-11-23): a saved view
      -- can carry simple filter rules ("Weathered is Yes") with All / Any,
      -- and a second sort level. Additive — older views have no filter and
      -- no second sort. filters holds the same JSON shape as the native
      -- app's filtersJSON.
      ALTER TABLE column_view ADD COLUMN filters TEXT NOT NULL DEFAULT '[]';
      ALTER TABLE column_view ADD COLUMN filter_match_all INTEGER NOT NULL DEFAULT 1;
      ALTER TABLE column_view ADD COLUMN sort2_key TEXT NOT NULL DEFAULT '';
      ALTER TABLE column_view ADD COLUMN sort2_dir TEXT NOT NULL DEFAULT 'asc';
    `},{version:44,label:`inventory weathered`,sql:`
      -- Weathered / Custom on Inventory, Structures only (porting Track
      -- Runner FI-1226, 2026-11-23). Off on every other category.
      ALTER TABLE inventory_item ADD COLUMN is_weathered INTEGER NOT NULL DEFAULT 0;
    `},{version:45,label:`list updates`,sql:`
      -- List Updates (porting Track Runner FI-1254, 2026-11-23): the
      -- remembered Add / Skip answer for each starter-list line, keyed
      -- the same as the native app's so an import carries them across.
      CREATE TABLE IF NOT EXISTS list_update_answer (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        key         TEXT    NOT NULL UNIQUE,
        added       INTEGER NOT NULL DEFAULT 0,
        created_at  TEXT    NOT NULL,
        modified_at TEXT    NOT NULL
      );
    `},{version:46,label:`ebay purchases`,sql:`
      -- eBay purchase import (porting Track Runner, 2026-11-24): the rows
      -- read from eBay's "Request your eBay data" zip, kept between visits.
      -- order_key = Item Id + purchase time (an Item Id alone repeats).
      CREATE TABLE IF NOT EXISTS ebay_purchase (
        id                INTEGER PRIMARY KEY AUTOINCREMENT,
        order_key         TEXT    NOT NULL UNIQUE,
        item_id           TEXT    NOT NULL DEFAULT '',
        order_date        TEXT    NOT NULL DEFAULT '',
        stamp             TEXT    NOT NULL DEFAULT '',
        title             TEXT    NOT NULL DEFAULT '',
        item_price        REAL,
        quantity          INTEGER,
        shipping_fee      REAL,
        order_total       REAL,
        currency          TEXT    NOT NULL DEFAULT '',
        seller            TEXT    NOT NULL DEFAULT '',
        source_file       TEXT    NOT NULL DEFAULT '',
        rule_category     TEXT    NOT NULL DEFAULT '',
        rule_manufacturer TEXT    NOT NULL DEFAULT '',
        edited            INTEGER NOT NULL DEFAULT 0,
        -- '' / 'done' / 'skipped' / 'deleted': a deleted purchase stays
        -- here, hidden, so loading the zip again doesn't bring it back.
        status            TEXT    NOT NULL DEFAULT '',
        created_at        TEXT    NOT NULL,
        modified_at       TEXT    NOT NULL
      );
    `},{version:47,label:`ebay rules`,sql:`
      -- eBay Rules (porting Track Runner's EbayRule, 2026-11-24): each sets
      -- one field (target) to a value when its conditions match a purchase.
      -- conditions_json = [{field, test, value}]; excluded = order keys the
      -- user took out of this rule's matches, one per line.
      CREATE TABLE IF NOT EXISTS ebay_rule (
        id              INTEGER PRIMARY KEY AUTOINCREMENT,
        sort_order      INTEGER NOT NULL DEFAULT 0,
        is_on           INTEGER NOT NULL DEFAULT 1,
        target          TEXT    NOT NULL DEFAULT 'Category',
        value           TEXT    NOT NULL DEFAULT '',
        match_all       INTEGER NOT NULL DEFAULT 0,
        conditions_json TEXT    NOT NULL DEFAULT '[]',
        excluded        TEXT    NOT NULL DEFAULT '',
        created_at      TEXT    NOT NULL,
        modified_at     TEXT    NOT NULL
      );
      -- What the rules last gave each purchase, shown on the table.
      ALTER TABLE ebay_purchase ADD COLUMN rule_category2 TEXT NOT NULL DEFAULT '';
      ALTER TABLE ebay_purchase ADD COLUMN rule_category3 TEXT NOT NULL DEFAULT '';
      ALTER TABLE ebay_purchase ADD COLUMN rule_id_number TEXT NOT NULL DEFAULT '';
    `},{version:48,label:`ebay import marks`,sql:`
      -- Which Inventory item a purchase became, and in which Accept, so
      -- Undo can take that Accept back out (2026-11-24).
      ALTER TABLE ebay_purchase ADD COLUMN inventory_item_id INTEGER;
      ALTER TABLE ebay_purchase ADD COLUMN import_batch TEXT NOT NULL DEFAULT '';
    `},{version:49,label:`inventory donated`,sql:`
      -- Donated rather than sold (Track Runner FI-1259, 2026-11-24). Always
      -- with sold = 1, so every Sold rule covers it; only the words change.
      ALTER TABLE inventory_item ADD COLUMN donated INTEGER NOT NULL DEFAULT 0;
    `},{version:50,label:`todo close comments into notes`,sql:`
      -- Close Comments folded into Notes (Track Runner, 2026-11-24). Each
      -- todo's close comments go on the end of its notes after a blank
      -- line; nothing is dropped. The column stays (old backups still
      -- restore) but nothing shows or fills it. A restored older backup
      -- comes back through this migration too.
      UPDATE todo
         SET notes = CASE
               WHEN trim(notes) = '' THEN trim(close_comments)
               ELSE trim(notes) || char(10) || char(10) || trim(close_comments)
             END,
             close_comments = ''
       WHERE trim(close_comments) <> '';
    `},{version:51,label:`car card printed`,sql:`
      -- Car Card: the car's card has been printed (Track Runner FI-1283,
      -- 2026-11-26). Set by Car Cards -> Print and the roster's Card Sheet
      -- when "mark printed" is on, and by the car's own Card report;
      -- the switch under the photo flips it by hand.
      ALTER TABLE rolling_stock ADD COLUMN has_car_card INTEGER NOT NULL DEFAULT 0;
    `},{version:52,label:`card line order`,sql:`
      -- The order a card format prints its detail lines in (Track Runner,
      -- 2026-11-26). Comma field keys; '' = the standard order every
      -- format printed before.
      ALTER TABLE car_card_format ADD COLUMN field_order TEXT NOT NULL DEFAULT '';
    `},{version:53,label:`sensors on tracks`,sql:`
      -- A sensor on the layout (Track Runner FI-1307, 2026-12-01) — a block
      -- detector, a fascia button, anything wired to an input. JMRI's user
      -- name, system name, what it detects, and comment.
      --
      -- It sits on a track like a turnout, but deleting the track leaves it
      -- Not placed rather than deleting it, so it carries its railroad
      -- itself: a sensor with no track still belongs to one.
      CREATE TABLE IF NOT EXISTS sensor (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid        TEXT    NOT NULL UNIQUE,
        layout_id   INTEGER REFERENCES layout (id),
        track_id    INTEGER REFERENCES location_track (id) ON DELETE SET NULL,
        name        TEXT    NOT NULL DEFAULT '',
        address     TEXT    NOT NULL DEFAULT '',
        detects     TEXT    NOT NULL DEFAULT '',
        notes       TEXT    NOT NULL DEFAULT '',
        sort_order  INTEGER NOT NULL DEFAULT 0,
        created_at  TEXT    NOT NULL,
        modified_at TEXT    NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_sensor_track ON sensor (track_id, sort_order);
    `},{version:54,label:`sensor types`,sql:`
      -- A sensor's Type — how it senses — from the Sensor Types list
      -- (Track Runner FI-1307, 2026-12-01). Detects stays beside it for
      -- what it watches. Removing a type leaves the sensor, typeless.
      ALTER TABLE sensor ADD COLUMN sensor_type_id INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL;

      -- Track Runner's starter list. A migration runs once, so a type
      -- somebody deletes stays deleted; guarded per name.
      INSERT INTO lookup_value (list, name, sort_order, created_at, modified_at)
      SELECT v.list, v.name, v.n,
             strftime('%Y-%m-%dT%H:%M:%SZ', 'now'),
             strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
        FROM (
                        SELECT 'sensor-type' AS list, 'Block Detector' AS name, 1 AS n
              UNION ALL SELECT 'sensor-type', 'Infrared', 2
              UNION ALL SELECT 'sensor-type', 'Optical', 3
              UNION ALL SELECT 'sensor-type', 'Current Sensing', 4
              UNION ALL SELECT 'sensor-type', 'Reed Switch', 5
              UNION ALL SELECT 'sensor-type', 'Fascia Button', 6
              UNION ALL SELECT 'sensor-type', 'Other', 7
             ) v
       WHERE NOT EXISTS (
         SELECT 1 FROM lookup_value x WHERE x.list = v.list AND x.name = v.name
       );
    `},{version:55,label:`sign continued title`,sql:`
      -- Fascia cards: print the name, "(continued)", on a location's
      -- second and later cards (Track Runner, Fred 2026-12-02). 0 = those
      -- cards are just the track list. Existing designs keep the name.
      ALTER TABLE sign_format ADD COLUMN continued_title INTEGER NOT NULL DEFAULT 1;
    `},{version:56,label:`sign location description`,sql:`
      -- Fascia cards: print the location's Description under its name,
      -- first card only (Track Runner, Fred 2026-12-02). Off by default.
      ALTER TABLE sign_format ADD COLUMN show_location_description INTEGER NOT NULL DEFAULT 0;
    `},{version:57,label:`directional signs`,sql:`
      -- Directional signs (Track Runner, Fred 2026-12-02): the direction at
      -- the top (north / east / south / west), which sides print (four /
      -- leftRight / topBottom) and the look (plain / longArrows / railroad).
      -- The other three sides follow the compass.
      ALTER TABLE sign_format ADD COLUMN dir_top TEXT NOT NULL DEFAULT 'north';
      ALTER TABLE sign_format ADD COLUMN dir_show TEXT NOT NULL DEFAULT 'four';
      ALTER TABLE sign_format ADD COLUMN dir_look TEXT NOT NULL DEFAULT 'plain';
    `},{version:58,label:`directional arrows inside`,sql:`
      -- Directional signs: 0 = arrows at the edges, names inside them;
      -- 1 = names at the edges, arrows inside them (Fred, 2026-12-02).
      ALTER TABLE sign_format ADD COLUMN dir_arrows_inside INTEGER NOT NULL DEFAULT 0;
    `},{version:59,label:`directional arrow size`,sql:`
      -- Directional signs: small / medium / large arrows (Fred, 2026-12-02).
      ALTER TABLE sign_format ADD COLUMN dir_arrow_size TEXT NOT NULL DEFAULT 'medium';
    `},{version:60,label:`directional arrow style`,sql:`
      -- Directional signs, arrow style (Fred, 2026-12-04): arrowhead (solid /
      -- open / pointed), line weight (thin / medium / bold), tail (plain /
      -- bar / feather) and the centre mark (dot / ring / rose / none).
      ALTER TABLE sign_format ADD COLUMN dir_head TEXT NOT NULL DEFAULT 'solid';
      ALTER TABLE sign_format ADD COLUMN dir_weight TEXT NOT NULL DEFAULT 'medium';
      ALTER TABLE sign_format ADD COLUMN dir_tail TEXT NOT NULL DEFAULT 'plain';
      ALTER TABLE sign_format ADD COLUMN dir_center TEXT NOT NULL DEFAULT 'dot';
    `},{version:61,label:`view layouts`,sql:`
      -- Which layouts a saved view is for (Track Runner FI-1279, Fred
      -- 2026-12-04): layout uuids, comma-separated. '' = every layout —
      -- all views made before then.
      ALTER TABLE column_view ADD COLUMN layouts TEXT NOT NULL DEFAULT '';
    `},{version:62,label:`import history`,sql:`
      -- One row per Spreadsheet Import (D01.32, Fred 2026-12-05): what it
      -- brought in, and enough to take it back out. The created items are
      -- listed by uuid as JSON rather than linked, so the record survives
      -- the items being deleted by hand and can still say what it lost.
      CREATE TABLE IF NOT EXISTS import_record (
        id                 INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid               TEXT    NOT NULL UNIQUE,
        file_name          TEXT    NOT NULL DEFAULT '',
        source             TEXT    NOT NULL DEFAULT '',
        layout_id          INTEGER REFERENCES layout (id) ON DELETE SET NULL,
        layout_name        TEXT    NOT NULL DEFAULT '',
        created_count      INTEGER NOT NULL DEFAULT 0,
        updated_count      INTEGER NOT NULL DEFAULT 0,
        created_item_uuids TEXT    NOT NULL DEFAULT '[]',
        undone_at          TEXT    NOT NULL DEFAULT '',
        undone_removed     INTEGER NOT NULL DEFAULT 0,
        undone_missing     INTEGER NOT NULL DEFAULT 0,
        created_at         TEXT    NOT NULL,
        modified_at        TEXT    NOT NULL
      );
    `},{version:63,label:`inventory road number`,sql:`
      -- Road # on Inventory, Locomotive and Rolling Stock only (porting
      -- Track Runner, Fred 2026-12-06). Blank on every other category.
      ALTER TABLE inventory_item ADD COLUMN road_number TEXT NOT NULL DEFAULT '';
    `},{version:64,label:`layout picture`,sql:`
      -- One picture per railroad, top-right on Your Details (porting Track
      -- Runner FI-1353, support #192, 2026-12-07) — a photo of the layout
      -- or a track plan. Same shape and delete rule as the other photo
      -- tables: deleting the railroad takes its picture with it.
      CREATE TABLE IF NOT EXISTS layout_photo (
        layout_id  INTEGER PRIMARY KEY REFERENCES layout (id) ON DELETE CASCADE,
        mime_type  TEXT    NOT NULL DEFAULT 'image/jpeg',
        size_bytes INTEGER NOT NULL DEFAULT 0,
        added_at   TEXT    NOT NULL,
        bytes      BLOB    NOT NULL
      );
    `},{version:65,label:`layout attachments`,sql:`
      -- Files attached to a railroad on Your Details (porting Track Runner
      -- FI-1353 round 2, 2026-12-07) — a track plan file, a wiring
      -- diagram, anything. In the database like the reference files, so
      -- they are in every backup. At most 3 per railroad and 50 MB
      -- together (Fred) — enforced by the screen. Deleting the railroad
      -- takes its files with it.
      CREATE TABLE IF NOT EXISTS layout_file (
        id         INTEGER PRIMARY KEY AUTOINCREMENT,
        layout_id  INTEGER NOT NULL REFERENCES layout (id) ON DELETE CASCADE,
        filename   TEXT    NOT NULL DEFAULT '',
        mime_type  TEXT    NOT NULL DEFAULT '',
        size_bytes INTEGER NOT NULL DEFAULT 0,
        added_at   TEXT    NOT NULL,
        bytes      BLOB    NOT NULL
      );
      CREATE INDEX IF NOT EXISTS layout_file_layout ON layout_file (layout_id);
    `},{version:66,label:`inventory scale and era`,sql:`
      -- Scale and Era on Inventory, from the rosters' shared lists (porting
      -- Track Runner Add from Photo round 3, Fred 2026-12-08). Copy to a
      -- roster carries them.
      ALTER TABLE inventory_item ADD COLUMN scale_id INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL;
      ALTER TABLE inventory_item ADD COLUMN era_id   INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL;
    `},{version:67,label:`inventory have box`,sql:`
      -- Have Box on Inventory, every category (porting Track Runner,
      -- Fred 2026-12-09). Copy to a roster carries it to the roster's own
      -- Have Box.
      ALTER TABLE inventory_item ADD COLUMN has_box INTEGER NOT NULL DEFAULT 0;
    `},{version:68,label:`where for sale`,sql:`
      -- Where for Sale on all three (porting Track Runner FI-1358, Fred
      -- 2026-12-10): free text, shown while For Sale is Yes, kept in step
      -- between a roster record and the Inventory item it came from.
      ALTER TABLE locomotive     ADD COLUMN where_for_sale TEXT NOT NULL DEFAULT '';
      ALTER TABLE rolling_stock  ADD COLUMN where_for_sale TEXT NOT NULL DEFAULT '';
      ALTER TABLE inventory_item ADD COLUMN where_for_sale TEXT NOT NULL DEFAULT '';
    `},{version:69,label:`loco smoke and bluetooth`,sql:`
      -- Smoke and Bluetooth switches beside Decoder Model (porting Track
      -- Runner FI-1357, Fred 2026-12-10). Off by default.
      ALTER TABLE locomotive ADD COLUMN has_smoke     INTEGER NOT NULL DEFAULT 0;
      ALTER TABLE locomotive ADD COLUMN has_bluetooth INTEGER NOT NULL DEFAULT 0;
    `},{version:70,label:`category level names`,sql:`
      -- A Category's own titles for its Category 2 and Category 3 levels,
      -- e.g. Locomotive's "Model" and "Road" (porting Track Runner
      -- FI-1369, Fred 2026-12-11). Used only on 'inv-category' rows;
      -- blank shows "Category 2" / "Category 3".
      ALTER TABLE lookup_value ADD COLUMN level2_name TEXT NOT NULL DEFAULT '';
      ALTER TABLE lookup_value ADD COLUMN level3_name TEXT NOT NULL DEFAULT '';
    `},{version:71,label:`view group by`,sql:`
      -- A saved view can group the list by its Sort by column, a folding
      -- heading per value (porting Track Runner FI-1360, Fred 2026-12-12).
      -- Off on every view made before then.
      ALTER TABLE column_view ADD COLUMN group_by INTEGER NOT NULL DEFAULT 0;
    `},{version:72,label:`locomotive color`,sql:`
      -- Color on a locomotive, by name from the shared Colors list, the
      -- same as a car's (porting Track Runner FI-1390, Fred 2026-12-15).
      ALTER TABLE locomotive ADD COLUMN color TEXT NOT NULL DEFAULT '';
      -- One copied from an Inventory item takes that item's color, once.
      -- One-to-one pairs only, the same rule as inventory/fieldSync.ts.
      UPDATE locomotive SET color = COALESCE((
        SELECT k.name FROM inventory_item i
          JOIN lookup_value k ON k.id = i.color_id
         WHERE i.id = locomotive.source_inventory_item_id AND i.quantity <= 1
           AND (SELECT COUNT(*) FROM locomotive l2 WHERE l2.source_inventory_item_id = i.id)
             + (SELECT COUNT(*) FROM rolling_stock c WHERE c.source_inventory_item_id = i.id) = 1
      ), '')
       WHERE source_inventory_item_id IS NOT NULL;
    `},{version:73,label:`sign names same size`,sql:`
      -- Name size "Same on all": every name in a print at the biggest size
      -- that fits the longest one (porting Track Runner FI-1396, Fred
      -- 2026-12-16). Off on every design made before then.
      ALTER TABLE sign_format ADD COLUMN same_name_size INTEGER NOT NULL DEFAULT 0;
    `},{version:74,label:`turnouts can be not placed`,sql:`
      -- A turnout can wait for its track, like a sensor (Fred, 2026-12-17):
      -- a JMRI import can bring turnouts in before they are placed. With no
      -- track to reach a railroad through, a turnout now carries its own
      -- layout_id. SQLite can't loosen a NOT NULL in place, so the table is
      -- rebuilt; nothing references turnout, so the swap is safe. A track's
      -- delete still takes its turnouts with it, as in Track Runner.
      CREATE TABLE turnout_new (
        id                INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid              TEXT    NOT NULL UNIQUE,
        layout_id         INTEGER REFERENCES layout (id),
        track_id          INTEGER REFERENCES location_track (id) ON DELETE CASCADE,
        label             TEXT    NOT NULL DEFAULT '',
        accessory_address TEXT    NOT NULL DEFAULT '',
        port              TEXT    NOT NULL DEFAULT '',
        decoder_brand_id  INTEGER REFERENCES lookup_value (id) ON DELETE SET NULL,
        notes             TEXT    NOT NULL DEFAULT '',
        sort_order        INTEGER NOT NULL DEFAULT 0,
        created_at        TEXT    NOT NULL,
        modified_at       TEXT    NOT NULL
      );
      INSERT INTO turnout_new
        (id, uuid, layout_id, track_id, label, accessory_address, port,
         decoder_brand_id, notes, sort_order, created_at, modified_at)
      SELECT t.id, t.uuid,
             (SELECT l.layout_id FROM location_track tr
                JOIN location l ON l.id = tr.location_id WHERE tr.id = t.track_id),
             t.track_id, t.label, t.accessory_address, t.port,
             t.decoder_brand_id, t.notes, t.sort_order, t.created_at, t.modified_at
        FROM turnout t;
      DROP TABLE turnout;
      ALTER TABLE turnout_new RENAME TO turnout;
      CREATE INDEX IF NOT EXISTS idx_turnout_track ON turnout (track_id, sort_order);
      CREATE INDEX IF NOT EXISTS idx_turnout_layout ON turnout (layout_id);
    `},{version:75,label:`support tickets`,sql:`
      -- Support Tickets (porting Track Runner D01.2 / D03.1, FI-1414, Fred
      -- 2026-12-19). Contact Support used to keep nothing; now each request
      -- gets a support number and the app keeps its own copy when it hands
      -- the email to the mail program. Machine-wide, not per railroad, the
      -- same as Track Runner's. The screen print, if one was taken, is kept
      -- on the ticket as a JPEG this app made.
      CREATE TABLE IF NOT EXISTS support_ticket (
        id               INTEGER PRIMARY KEY AUTOINCREMENT,
        uuid             TEXT    NOT NULL UNIQUE,
        support_number   INTEGER NOT NULL,
        sent_at          TEXT    NOT NULL,
        issue_type       TEXT    NOT NULL DEFAULT '',
        screen_code      TEXT    NOT NULL DEFAULT '',
        sender_name      TEXT    NOT NULL DEFAULT '',
        sender_email     TEXT    NOT NULL DEFAULT '',
        description      TEXT    NOT NULL DEFAULT '',
        screenshot       BLOB,
        created_at       TEXT    NOT NULL,
        modified_at      TEXT    NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_support_ticket_number ON support_ticket (support_number);
      -- What Support's Status Report said about a ticket: one per ticket,
      -- a newer report replaces it. Goes with the ticket when it's deleted.
      CREATE TABLE IF NOT EXISTS support_ticket_update (
        ticket_id        INTEGER PRIMARY KEY REFERENCES support_ticket (id) ON DELETE CASCADE,
        status           TEXT    NOT NULL DEFAULT '',
        last_reply       TEXT    NOT NULL DEFAULT '',
        last_reply_at    TEXT,
        report_at        TEXT    NOT NULL,
        modified_at      TEXT    NOT NULL
      );
      -- My Notes: the user's own status and notes on a ticket. Nothing is
      -- sent to Support. While a ticket has these, a Status Report leaves
      -- it alone; clearing them hands it back.
      CREATE TABLE IF NOT EXISTS support_ticket_note (
        ticket_id        INTEGER PRIMARY KEY REFERENCES support_ticket (id) ON DELETE CASCADE,
        status           TEXT    NOT NULL DEFAULT '',
        notes            TEXT    NOT NULL DEFAULT '',
        modified_at      TEXT    NOT NULL
      );
    `},{version:76,label:`to get (wish list) todos`,sql:`
      -- A todo is something To Do or something To Get — a wish-list item
      -- (porting Track Runner FI-1395, Fred 2026-12-20). The To Get fields
      -- show only when is_to_get is on; switching back keeps them, hidden.
      -- Price and When are kept as typed.
      ALTER TABLE todo ADD COLUMN is_to_get    INTEGER NOT NULL DEFAULT 0;
      ALTER TABLE todo ADD COLUMN where_to_get TEXT    NOT NULL DEFAULT '';
      ALTER TABLE todo ADD COLUMN link         TEXT    NOT NULL DEFAULT '';
      ALTER TABLE todo ADD COLUMN price        TEXT    NOT NULL DEFAULT '';
      ALTER TABLE todo ADD COLUMN when_to_get  TEXT    NOT NULL DEFAULT '';
      -- Its picture: a photo or a screenshot. Same shape and delete rule as
      -- the other photo tables.
      CREATE TABLE IF NOT EXISTS todo_photo (
        todo_id    INTEGER PRIMARY KEY REFERENCES todo (id) ON DELETE CASCADE,
        mime_type  TEXT    NOT NULL DEFAULT 'image/jpeg',
        size_bytes INTEGER NOT NULL DEFAULT 0,
        added_at   TEXT    NOT NULL,
        bytes      BLOB    NOT NULL
      );
    `},{version:77,label:`support request pictures`,sql:`
      -- Up to three pictures go with a support request, as in Track Runner
      -- (Fred, 2026-12-21). Any single screen print already kept moves
      -- here; support_ticket.screenshot is no longer used.
      CREATE TABLE IF NOT EXISTS support_ticket_picture (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        ticket_id   INTEGER NOT NULL REFERENCES support_ticket (id) ON DELETE CASCADE,
        sort_order  INTEGER NOT NULL DEFAULT 0,
        bytes       BLOB    NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_support_ticket_picture ON support_ticket_picture (ticket_id);
      INSERT INTO support_ticket_picture (ticket_id, sort_order, bytes)
        SELECT id, 1, screenshot FROM support_ticket WHERE screenshot IS NOT NULL;
      UPDATE support_ticket SET screenshot = NULL WHERE screenshot IS NOT NULL;
    `},{version:78,label:`where an empty car returns to`,sql:`
      -- Return To (Track Runner FI-1162, ported 2026-12-23): where a car goes
      -- when it is empty. Both optional; a deleted place or track clears it.
      ALTER TABLE rolling_stock ADD COLUMN return_to_location_id INTEGER REFERENCES location (id) ON DELETE SET NULL;
      ALTER TABLE rolling_stock ADD COLUMN return_to_track_id INTEGER REFERENCES location_track (id) ON DELETE SET NULL;
      -- Its line on the car card, turned on once in every saved format. After
      -- this, off stays off.
      UPDATE car_card_format SET field_keys = field_keys || ',returnTo'
       WHERE ',' || field_keys || ',' NOT LIKE '%,returnTo,%';
      -- A short description on a list value; Job Types show it (FI-1151).
      ALTER TABLE lookup_value ADD COLUMN description TEXT NOT NULL DEFAULT '';
    `},{version:79,label:`ebay item edits and maker spellings`,sql:`
      -- What the user set for a purchase's Inventory item, by field, where it
      -- differs from what the rules and the title give (Track Runner FI-1235).
      -- List entries are kept by name: ids change when a list is replaced.
      ALTER TABLE ebay_purchase ADD COLUMN edits_json TEXT NOT NULL DEFAULT '{}';
      -- Taken off the table by Clear All but remembered, because the user
      -- skipped it or changed it. Loading the file again brings it back.
      ALTER TABLE ebay_purchase ADD COLUMN cleared INTEGER NOT NULL DEFAULT 0;
      -- Other spellings the eBay import reads as this manufacturer (FI-1234).
      ALTER TABLE lookup_value ADD COLUMN also_matches TEXT NOT NULL DEFAULT '';
    `}],r=n.reduce((e,t)=>t.version>e?t.version:e,0),i=e=>typeof e==`object`&&!!e&&`ref`in e,a=e=>typeof e==`object`&&!!e&&`uid`in e;var o=class{view;bytes;constructor(e){this.bytes=e,this.view=new DataView(e.buffer,e.byteOffset,e.byteLength)}int(e,t){if(t===1)return this.view.getUint8(e);if(t===2)return this.view.getUint16(e);if(t===4)return this.view.getUint32(e);if(t===8)return Number(this.view.getBigUint64(e));let n=0;for(let r=0;r<t;r+=1)n=n*256+this.view.getUint8(e+r);return n}ascii(e,t){let n=``;for(let r=0;r<t;r+=1)n+=String.fromCharCode(this.view.getUint8(e+r));return n}utf16(e,t){let n=``;for(let r=0;r<t;r+=1)n+=String.fromCharCode(this.view.getUint16(e+r*2));return n}get length(){return this.bytes.length}};function s(e){let t=new o(e);if(t.length<40||t.ascii(0,8)!==`bplist00`)return null;let n=t.length-32,r=t.int(n+6,1),i=t.int(n+7,1),a=t.int(n+8,8),s=t.int(n+16,8),c=t.int(n+24,8);if(!r||!i||!a)return null;let l=[];for(let e=0;e<a;e+=1)l.push(t.int(c+e*r,r));let u=(e,n)=>{if(n!==15)return{length:n,at:e+1};let r=1<<(t.int(e+1,1)&15);return{length:t.int(e+2,r),at:e+2+r}},d=e=>{let n=l[e];if(n===void 0)return null;let r=t.int(n,1),a=r>>4,o=r&15;switch(a){case 0:return o===8?!1:o===9||null;case 1:return t.int(n+1,1<<o);case 8:return{uid:t.int(n+1,o+1)};case 5:{let{length:e,at:r}=u(n,o);return t.ascii(r,e)}case 6:{let{length:e,at:r}=u(n,o);return t.utf16(r,e)}case 10:case 12:{let{length:e,at:r}=u(n,o),a=[];for(let n=0;n<e;n+=1)a.push({ref:t.int(r+n*i,i)});return a}case 13:{let{length:e,at:r}=u(n,o),a={};for(let n=0;n<e;n+=1){let o=t.int(r+n*i,i),s=t.int(r+e*i+n*i,i),c=d(o);typeof c==`string`&&(a[c]={ref:s})}return a}default:return null}},f=[];for(let e=0;e<a;e+=1)f.push(d(e));return{objects:f,top:s}}function c(e){let t=s(e);if(!t)return null;let{objects:n,top:r}=t,o=e=>e===void 0?null:i(e)?n[e.ref]??null:e,c=e=>e&&typeof e==`object`&&!Array.isArray(e)&&!i(e)&&!a(e)?e:null,l=c(o({ref:r}));if(!l)return null;let u=o(l.$objects);if(!Array.isArray(u))return null;let d=e=>{let t=o(e);return a(t)?o(u[t.uid]):null},f=c(o(l.$top));if(!f)return null;let p=c(d(f.root));if(!p)return null;let m=o(p[`NS.objects`]);if(!Array.isArray(m))return null;let h=[];for(let e of m){let t=d(e);h.push(typeof t==`string`&&t!==`$null`?t:``)}return h}const l=[`is`,`is not`,`contains`,`is blank`,`is not blank`,`is on`,`is before`,`is after`,`is between`];function u(e){if(!e)return[];try{let t=JSON.parse(e);return Array.isArray(t)?t.filter(e=>e&&typeof e.column==`string`).map(e=>({column:String(e.column),test:l.includes(e.test)?e.test:`is`,value:typeof e.value==`string`?e.value:``,...typeof e.value2==`string`?{value2:e.value2}:{}})):[]}catch{return[]}}const d=e=>JSON.stringify(e.map(({column:e,test:t,value:n,value2:r})=>t===`is between`?{column:e,test:t,value:n,value2:r??``}:{column:e,test:t,value:n})),f=e=>e==null?``:String(e),p=e=>{if(e instanceof Uint8Array){let t=c(e);return t?JSON.stringify(t):``}let t=f(e);return t.startsWith(`[`)?t:``},m=e=>{let t=Number(e);return Number.isFinite(t)?t:0},h=e=>+!!m(e),g=e=>{let t=Number(e);return Number.isFinite(t)&&t>0?t:null};function _(e){let t=f(e).trim();if(!t.startsWith(`[`))return[];try{let e=JSON.parse(t);return Array.isArray(e)?e.map(e=>f(e).trim()).filter(Boolean):[]}catch{return[]}}function y(e){let t=f(e).trim();if(!t.startsWith(`{`))return{};try{let e=JSON.parse(t);if(!e||typeof e!=`object`||Array.isArray(e))return{};let n={};for(let[t,r]of Object.entries(e)){let e=Number(r);Number.isFinite(e)&&e>0&&(n[t]=e)}return n}catch{return{}}}const b={S05:{roadNumber:`road`,hasBox:`box`,chipModel:`chipmodel`,dccAddress:`dcc`,soundCard:`soundcard`,stayAlive:`stayalive`,stayBrand:`staybrand`,installNote:`installnote`,powerType:`power`,purchasedFrom:`from`,price:`paid`,forSale:`forsale`,salePrice:`saleprice`,saleDate:`saledate`,whereForSale:`whereforsale`},S17:{hasBox:`box`,couplerHeight:`couplerok`,specialMarkings:`markings`,purchasedFrom:`from`,price:`paid`,forSale:`forsale`,salePrice:`saleprice`,saleDate:`saledate`,whereForSale:`whereforsale`},S11:{cat2:`type`,location:`place`,partNumber:`part`,valueEach:`each`,valueTotal:`total`,purchaseDate:`purchased`,dateSold:`datesold`,hasBox:`box`,whereForSale:`whereforsale`},T01:{requestedBy:`requested`,modified:`changed`}},x={S05:`num.road.name.manufacturer.railroad.model.chip.sound.available.fkeys.photo.dcc.chipmodel.soundcard.stayalive.staybrand.installnote.scale.era.power.fuel.wheels.built.catalog.owner.acquired.from.paid.value.condition.forsale.saleprice.saledate.cv1.cv2.cv3.cv4.cv5.cv29.coupler.storage.weathered.box.serviced.notes.whereforsale.smoke.bluetooth`.split(`.`),S17:`verified.num.marks.number.type.road.manufacturer.description.acquired.quantity.photo.aar.scale.era.color.markings.load.loadtype.built.length.nmra.weight.capacity.coupler.couplerok.weathered.box.available.catalog.from.paid.value.condition.forsale.saleprice.saledate.storage.notes.whereforsale`.split(`.`),S11:[`num`,`name`,`part`,`category`,`type`,`manufacturer`,`photo`,`qty`,`each`,`total`,`cat3`,`place`,`color`,`railroad`,`purchased`,`reorder`,`sellable`,`price`,`company`,`ebay`,`sold`,`datesold`,`notes`,`box`,`whereforsale`],T01:[`num`,`title`,`type`,`category`,`priority`,`status`,`requested`,`screen`,`description`,`closing`,`notes`,`created`,`changed`]};function S(e,t){let n=b[e]?.[t]??t;return x[e]?.includes(n)?n:null}function C(e,t){let n=f(e).trim(),r=null;if(n.startsWith(`[`))try{r=JSON.parse(n)}catch{r=null}let i=[];if(Array.isArray(r)&&r.slice(0,5).forEach((e,t)=>{let n=e??{},r={slot:t+1,keywords1:f(n.keywords1).trim(),keywords2:f(n.keywords2).trim(),url:f(n.url).trim()};(r.keywords1||r.keywords2||r.url)&&i.push(r)}),i.length===0){let e=f(t).trim();e&&i.push({slot:1,keywords1:``,keywords2:``,url:e})}return i}function w(e){let t=t=>e[t];return e.byteLength<12?null:t(0)===255&&t(1)===216&&t(2)===255?`image/jpeg`:t(0)===137&&t(1)===80&&t(2)===78&&t(3)===71?`image/png`:t(0)===82&&t(1)===73&&t(2)===70&&t(3)===70&&t(8)===87&&t(9)===69&&t(10)===66&&t(11)===80?`image/webp`:t(4)===102&&t(5)===116&&t(6)===121&&t(7)===112?`image/heic`:null}function T(e){if(e==null||e===``)return null;let t=Number(e);if(!Number.isFinite(t))return null;let n=new Date((t+978307200)*1e3);return Number.isNaN(n.getTime())?null:n}function E(e,t){let n=T(e);return n?n.toISOString():t}function D(e){let t=T(e);return t?t.toISOString().slice(0,10):``}function O(){return crypto.randomUUID().toUpperCase()}const A=[{table:`ZLOCOMOTIVETYPE`,key:`locomotive-type`},{table:`ZLOCOERA`,key:`loco-era`},{table:`ZLOCOSCALE`,key:`loco-scale`},{table:`ZSOUNDCARD`,key:`sound-card`},{table:`ZSTAYALIVEBRAND`,key:`stay-alive-brand`},{table:`ZCOUPLERTYPE`,key:`coupler-type`},{table:`ZCARTYPE`,key:`car-type`},{table:`ZCARLOAD`,key:`car-load`},{table:`ZCOMMODITY`,key:`commodity`},{table:`ZREPORTINGMARK`,key:`reporting-mark`},{table:`ZLOCATIONTYPE`,key:`location-type`},{table:`ZTRACKTYPE`,key:`track-type`},{table:`ZBUILDINGTYPE`,key:`building-type`},{table:`ZDEVICETYPE`,key:`device-type`},{table:`ZTURNOUTDECODERBRAND`,key:`turnout-decoder`},{table:`ZSENSORTYPE`,key:`sensor-type`},{table:`ZJOBTYPE`,key:`job-type`},{table:`ZREFERENCETYPE`,key:`reference-type`},{table:`ZTODOCATEGORY`,key:`todo-category`},{table:`ZTODOTYPE`,key:`todo-type`},{table:`ZTODOPRIORITY`,key:`todo-priority`},{table:`ZTODOSTATUS`,key:`todo-status`},{table:`ZTODOREQUESTEDBY`,key:`todo-requester`},{table:`ZMANUFACTURER`,key:`manufacturer`},{table:`ZITEMCOLOR`,key:`item-color`},{table:`ZSTORAGELOCATION`,key:`storage`},{table:`ZRAILROAD`,key:`railroad`},{table:`ZINVENTORYCATEGORY`,key:`inv-category`},{table:`ZINVENTORYTYPE`,key:`inv-type`,parentColumn:`ZCATEGORY`,parentKey:`inv-category`},{table:`ZINVENTORYCATEGORY3`,key:`inv-category3`,parentColumn:`ZTYPE`,parentKey:`inv-type`},{table:`ZINVENTORYGROUP`,key:`inv-group`}],ee=`waybill_cycle.waybill.track_lock.job_run_log.session.job_locked_track.job_finish_move.job_condition.job_step.job.location_building.location_person.location_vehicle.location_device.location_traffic.sensor.turnout.location_track.inventory_item.location.locomotive_cv.locomotive.speed_match_group.fkey_set.train_car.train_line.train_loco.train.order_line.car_order.route_loco.route_stop.route.quick_list_car.quick_list.car_placement.car_ops_status.car_card_list_entry.rolling_stock.todo.engineer.layout`.split(`.`),te=e=>{e.run(`DELETE FROM manufacturer_category`),e.run(`DELETE FROM lookup_value WHERE list IN (${A.map(()=>`?`).join(`, `)})`,A.map(e=>e.key))},j=[`ZLOCATION`,`ZLOCOMOTIVE`,`ZJOB`,`ZTRLAYOUT`];function M(e){let t=j.map(()=>`?`).join(`, `),n=e.rows(`SELECT COUNT(*) AS n FROM sqlite_master WHERE type = 'table' AND name IN (${t})`,j);return m(n[0]?.n)===j.length}function N(e,t){let n=new Date().toISOString(),r=[],i={railroads:0,lists:0,locations:0,tracks:0,turnouts:0,sensors:0,buildings:0,devices:0,people:0,vehicles:0,inventory:0,locomotives:0,locomotiveCvs:0,fkeySets:0,references:0,columnViews:0,rollingStock:0,carPlacements:0,quickLists:0,routes:0,orders:0,trains:0,waybills:0,traffic:0,signFormats:0,cardFormats:0,cardList:0,photos:0,todos:0,engineers:0,jobs:0,steps:0,conditions:0,finishMoves:0,lockedTracks:0,makerTags:0,notes:r},a=t=>m(e.rows(`SELECT COUNT(*) AS n FROM sqlite_master WHERE type='table' AND name = ?`,[t])[0]?.n)>0,o=(t,n)=>a(t)&&e.rows(`PRAGMA table_info(${t})`).some(e=>f(e.name).toUpperCase()===n.toUpperCase()),s=(t,n,r=`Z_PK`)=>a(t)?e.rows(`SELECT ${n} FROM ${t} ORDER BY ${r}`):[],c=(e,t,n=`Z_PK`)=>{let r=t.filter(t=>o(e,t));return r.length?s(e,r.join(`, `),n):[]},l=(e,t)=>e==null?t:m(e),b=(e,t)=>e==null?t:f(e),j=()=>m(t.rows(`SELECT last_insert_rowid() AS id`)[0]?.id);for(let e of ee)t.run(`DELETE FROM ${e}`);te(t);let M=new Map,N=new Map;for(let e of s(`ZLAYOUTINFO`,`ZLAYOUTUUID, ZTEXT`))N.set(f(e.ZLAYOUTUUID),f(e.ZTEXT));for(let e of s(`ZTRLAYOUT`,`Z_PK, ZUUID, ZNAME, ZRAILROADNAME, ZSORTORDER, ZCREATEDDATE, ZMODIFIEDDATE`,`ZSORTORDER, Z_PK`))t.run(`INSERT INTO layout (uuid, name, railroad_name, notes, sort_order, created_at, modified_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,[f(e.ZUUID)||O(),f(e.ZNAME),f(e.ZRAILROADNAME),N.get(f(e.ZUUID))??``,m(e.ZSORTORDER),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)]),M.set(f(e.ZUUID),j()),i.railroads++;i.railroads===0&&(t.run(`INSERT INTO layout (uuid, name, railroad_name, notes, sort_order, created_at, modified_at)
       VALUES (?, 'My Railroad', '', '', 1, ?, ?)`,[O(),n,n]),M.set(``,j()),i.railroads=1,r.push(`The backup named no railroad, so everything went onto one called "My Railroad".`));let I=m(t.rows(`SELECT id FROM layout ORDER BY sort_order, id LIMIT 1`)[0]?.id),L=e=>M.get(f(e))??I,R=new Map;for(let e of A){let r=new Map;R.set(e.key,r);let a=[`Z_PK`,`ZNAME`,`ZSORTORDER`,`ZCREATEDDATE`,`ZMODIFIEDDATE`];e.parentColumn&&a.push(e.parentColumn);for(let o of s(e.table,a.join(`, `),`ZSORTORDER, Z_PK`)){let a=e.parentKey?R.get(e.parentKey):void 0,s=e.parentColumn?g(o[e.parentColumn]):null,c=s!==null&&a?a.get(s)??null:null;t.run(`INSERT INTO lookup_value (list, name, parent_id, sort_order, created_at, modified_at)
         VALUES (?, ?, ?, ?, ?, ?)`,[e.key,f(o.ZNAME),c,m(o.ZSORTORDER),E(o.ZCREATEDDATE,n),E(o.ZMODIFIEDDATE,n)]),r.set(m(o.Z_PK),j()),i.lists++}}if(o(`ZINVENTORYCATEGORY`,`ZLEVEL2NAME`)&&o(`ZINVENTORYCATEGORY`,`ZLEVEL3NAME`)){let e=R.get(`inv-category`);for(let n of s(`ZINVENTORYCATEGORY`,`Z_PK, ZLEVEL2NAME, ZLEVEL3NAME`)){let r=e?.get(m(n.Z_PK));r!==void 0&&t.run(`UPDATE lookup_value SET level2_name = ?, level3_name = ? WHERE id = ?`,[f(n.ZLEVEL2NAME),f(n.ZLEVEL3NAME),r])}}let z=(e,t)=>{let n=g(t);return n===null?null:R.get(e)?.get(n)??null},B=new Map,ae=new Map;for(let e of s(`ZLOCATION`,`Z_PK, ZNAME, ZLOCATIONTYPE, ZLOCATIONDESCRIPTION, ZNOTES, ZOTHERNOTES, ZTURNOUTS,
     ZDIMENSIONSSQFT, ZEXCLUDEFROMINVENTORY, ZSORTORDER, ZCREATEDDATE, ZMODIFIEDDATE,
     ZLAYOUTUUID`,`ZSORTORDER, Z_PK`)){let r=f(e.ZNOTES).trim(),a=f(e.ZOTHERNOTES).trim(),o=a===``?f(e.ZNOTES):r===``?a:`${r}\n\n${a}`;t.run(`INSERT INTO location
         (uuid, name, location_type_id, description, notes, other_notes, turnouts,
          dimensions_sq_ft, exclude_from_inventory, layout_id, sort_order,
          created_at, modified_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[O(),f(e.ZNAME),z(`location-type`,e.ZLOCATIONTYPE),f(e.ZLOCATIONDESCRIPTION),o,``,m(e.ZTURNOUTS),m(e.ZDIMENSIONSSQFT),h(e.ZEXCLUDEFROMINVENTORY),L(e.ZLAYOUTUUID),m(e.ZSORTORDER),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)]),B.set(m(e.Z_PK),j()),ae.set(m(e.Z_PK),f(e.ZNAME)),i.locations++}let V=e=>{let t=g(e);return t===null?null:B.get(t)??null},H=new Map,U=new Map;for(let e of s(`ZLOCATIONTRACK`,`Z_PK, ZLOCATION, ZNAME, ZTRACKTYPE, ZLENGTHFEET, ZLENGTHINCHES, ZPOWERCONTROL,
     ZTURNOUTS, ZNOTES, ZSORTORDER, ZCREATEDDATE, ZMODIFIEDDATE`,`ZSORTORDER, Z_PK`)){let r=V(e.ZLOCATION);if(r===null)continue;t.run(`INSERT INTO location_track
         (location_id, name, track_type_id, length_feet, length_inches,
          power_control, turnouts, notes, sort_order, created_at, modified_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[r,f(e.ZNAME),z(`track-type`,e.ZTRACKTYPE),m(e.ZLENGTHFEET),m(e.ZLENGTHINCHES),h(e.ZPOWERCONTROL),m(e.ZTURNOUTS),f(e.ZNOTES),m(e.ZSORTORDER),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)]);let a=j();H.set(m(e.Z_PK),a);let o=ae.get(m(e.ZLOCATION))??``;U.set(`${o}${f(e.ZNAME)}`,a),i.tracks++}let W=e=>{let t=g(e);return t===null?null:H.get(t)??null};for(let e of s(`ZTURNOUT`,`ZTRACK, ZLABEL, ZACCESSORYADDRESS, ZPORT, ZDECODERBRAND, ZNOTES, ZSORTORDER,
     ZLAYOUTUUID, ZCREATEDDATE, ZMODIFIEDDATE`,`ZSORTORDER, Z_PK`))t.run(`INSERT INTO turnout
         (uuid, layout_id, track_id, label, accessory_address, port, decoder_brand_id,
          notes, sort_order, created_at, modified_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[O(),L(e.ZLAYOUTUUID),W(e.ZTRACK),f(e.ZLABEL),f(e.ZACCESSORYADDRESS),f(e.ZPORT),z(`turnout-decoder`,e.ZDECODERBRAND),f(e.ZNOTES),m(e.ZSORTORDER),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)]),i.turnouts++;i.turnouts>0&&t.run(`UPDATE location_track
          SET turnouts = (SELECT COUNT(*) FROM turnout t WHERE t.track_id = location_track.id)
        WHERE EXISTS (SELECT 1 FROM turnout t WHERE t.track_id = location_track.id)`);for(let e of s(`ZSENSOR`,`ZTRACK, ZNAME, ZADDRESS, ZDETECTS, ZNOTES, ZSORTORDER, ZLAYOUTUUID,
     ZSENSORTYPE, ZCREATEDDATE, ZMODIFIEDDATE`,`ZSORTORDER, Z_PK`))t.run(`INSERT INTO sensor
         (uuid, layout_id, track_id, name, address, detects, notes,
          sensor_type_id, sort_order, created_at, modified_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[O(),L(e.ZLAYOUTUUID),W(e.ZTRACK),f(e.ZNAME),f(e.ZADDRESS),f(e.ZDETECTS),f(e.ZNOTES),z(`sensor-type`,e.ZSENSORTYPE),m(e.ZSORTORDER),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)]),i.sensors++;for(let e of s(`ZLOCATIONDEVICE`,`ZLOCATION, ZDEVICEDESCRIPTION, ZDEVICETYPE, ZBRAND, ZQTY, ZSORTORDER,
     ZCREATEDDATE, ZMODIFIEDDATE`,`ZSORTORDER, Z_PK`)){let r=V(e.ZLOCATION);r!==null&&(t.run(`INSERT INTO location_device
         (location_id, description, device_type_id, brand, qty, sort_order,
          created_at, modified_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,[r,f(e.ZDEVICEDESCRIPTION),z(`device-type`,e.ZDEVICETYPE),f(e.ZBRAND),m(e.ZQTY),m(e.ZSORTORDER),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)]),i.devices++)}let oe=e=>{let r=f(e).trim();if(!r)return null;let i=t.rows(`SELECT id FROM lookup_value
        WHERE list = 'item-color' AND lower(trim(name)) = lower(?) LIMIT 1`,[r])[0];return i?m(i.id):(t.run(`INSERT INTO lookup_value (list, name, sort_order, created_at, modified_at)
       VALUES ('item-color', ?,
               (SELECT COALESCE(MAX(sort_order), 0) + 1 FROM lookup_value WHERE list = 'item-color'), ?, ?)`,[r,n,n]),j())},se=new Map,G=o(`ZINVENTORYITEM`,`ZISWEATHERED`),ce=o(`ZINVENTORYITEM`,`ZROADNUMBER`),le=o(`ZINVENTORYITEM`,`ZSCALE`)&&o(`ZINVENTORYITEM`,`ZERA`),K=o(`ZINVENTORYITEM`,`ZHASBOX`),ue=o(`ZINVENTORYITEM`,`ZWHEREFORSALE`);for(let e of s(`ZINVENTORYITEM`,`Z_PK, ZNAME, ZPARTNUMBER, ZQUANTITY, ZCATEGORY, ZTYPE, ZCATEGORY3, ZGROUP,
     ZMANUFACTURER, ZCOLOR, ZRAILROAD, ZLOCATION, ZPURCHASEDATE, ZVALUEEACH,
     ZREORDERTHRESHOLD, ZSELLABLE, ZPRICE, ZCOMPANYNAME, ZEBAYORDERNUMBER,
     ZIMPORTSOURCEID, ZSOLD, ZDATESOLD, ZNOTES, ZSORTORDER, ZCREATEDDATE,
     ZMODIFIEDDATE, ZLAYOUTUUID`+(G?`, ZISWEATHERED`:``)+(ce?`, ZROADNUMBER`:``)+(le?`, ZSCALE, ZERA`:``)+(K?`, ZHASBOX`:``)+(ue?`, ZWHEREFORSALE`:``),`ZSORTORDER, Z_PK`))t.run(`INSERT INTO inventory_item
         (uuid, name, part_number, quantity, category_id, type_id, category3_id,
          group_id, manufacturer_id, color_id, railroad_id, storage_id, location_id,
          purchase_date, value_each, reorder_threshold, sellable, price, company_name,
          ebay_order_number, import_source_id, sold, date_sold, notes, layout_id,
          sort_order, created_at, modified_at, is_weathered, road_number,
          scale_id, era_id, has_box)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
               ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[O(),f(e.ZNAME),f(e.ZPARTNUMBER),m(e.ZQUANTITY),z(`inv-category`,e.ZCATEGORY),z(`inv-type`,e.ZTYPE),z(`inv-category3`,e.ZCATEGORY3),z(`inv-group`,e.ZGROUP),z(`manufacturer`,e.ZMANUFACTURER),oe(e.ZCOLOR),z(`railroad`,e.ZRAILROAD),V(e.ZLOCATION),D(e.ZPURCHASEDATE),m(e.ZVALUEEACH),m(e.ZREORDERTHRESHOLD),h(e.ZSELLABLE),m(e.ZPRICE),f(e.ZCOMPANYNAME),f(e.ZEBAYORDERNUMBER),f(e.ZIMPORTSOURCEID),h(e.ZSOLD),D(e.ZDATESOLD),f(e.ZNOTES),L(e.ZLAYOUTUUID),m(e.ZSORTORDER),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n),G?h(e.ZISWEATHERED):0,ce?f(e.ZROADNUMBER):``,le?z(`loco-scale`,e.ZSCALE):null,le?z(`loco-era`,e.ZERA):null,K?h(e.ZHASBOX):0]),ue&&t.run(`UPDATE inventory_item SET where_for_sale = ? WHERE id = ?`,[f(e.ZWHEREFORSALE),j()]),se.set(m(e.Z_PK),j()),i.inventory++;let q=e=>{let t=g(e);return t===null?null:se.get(t)??null};for(let e of s(`ZLOCATIONBUILDING`,`ZLOCATION, ZBUILDINGDESCRIPTION, ZBUILDINGTYPE, ZBRAND, ZQTY, ZINVENTORYITEM,
     ZSORTORDER, ZCREATEDDATE, ZMODIFIEDDATE`,`ZSORTORDER, Z_PK`)){let r=V(e.ZLOCATION);r!==null&&(t.run(`INSERT INTO location_building
         (location_id, description, building_type_id, brand, qty, inventory_item_id,
          sort_order, created_at, modified_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,[r,f(e.ZBUILDINGDESCRIPTION),z(`building-type`,e.ZBUILDINGTYPE),f(e.ZBRAND),m(e.ZQTY),q(e.ZINVENTORYITEM),m(e.ZSORTORDER),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)]),i.buildings++)}for(let[e,r,a,o]of[[`ZLOCATIONPERSON`,`ZPERSONDESCRIPTION`,`location_person`,`people`],[`ZLOCATIONVEHICLE`,`ZVEHICLEDESCRIPTION`,`location_vehicle`,`vehicles`]])for(let c of s(e,`ZLOCATION, ${r}, ZQTY, ZINVENTORYITEM, ZSORTORDER, ZCREATEDDATE, ZMODIFIEDDATE`,`ZSORTORDER, Z_PK`)){let e=V(c.ZLOCATION);e!==null&&(t.run(`INSERT INTO ${a}
           (location_id, description, qty, inventory_item_id, sort_order,
            created_at, modified_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,[e,f(c[r]),m(c.ZQTY),q(c.ZINVENTORYITEM),m(c.ZSORTORDER),E(c.ZCREATEDDATE,n),E(c.ZMODIFIEDDATE,n)]),i[o]++)}let J=new Map,de=o(`ZLOCOMOTIVE`,`ZWHEREFORSALE`),fe=o(`ZLOCOMOTIVE`,`ZHASSMOKE`)&&o(`ZLOCOMOTIVE`,`ZHASBLUETOOTH`),pe=o(`ZLOCOMOTIVE`,`ZCOLOR`),me=o(`ZLOCOMOTIVE`,`ZSOURCEINVENTORYITEM`);for(let e of s(`ZLOCOMOTIVE`,`Z_PK, ZROADNUMBER, ZNAME, ZRAILROAD, ZLOCOMOTIVETYPE, ZMANUFACTURER,
     ZCATALOGNUMBER, ZOWNER, ZSCALE, ZERA, ZPOWERTYPE, ZFUEL, ZBUILDYEAR,
     ZHORSEPOWER, ZWHEELARRANGEMENT, ZISAVAILABLE, ZCHIP, ZDCCADDRESS, ZHASSOUND,
     ZSOUNDCARDREF, ZCHIPMODEL, ZSTAYALIVESTATUS, ZSTAYALIVEBRAND, ZINSTALLNOTE,
     ZFUNCTIONKEYS, ZCV1ADDRESS, ZCV2START, ZCV3ACCEL, ZCV4DECEL, ZCV5MAX,
     ZCV29CONFIG, ZDATEACQUIRED, ZPURCHASEDFROM, ZPURCHASEPRICE, ZCURRENTVALUE,
     ZCONDITION, ZFORSALE, ZSALEPRICE, ZSALEDATE, ZCOUPLERTYPE, ZCOUPLERHEIGHTOK,
     ZISWEATHERED, ZHASBOX, ZLASTSERVICED, ZSTORAGELOCATIONREF, ZNOTES,
     ZSORTORDER, ZCREATEDDATE, ZMODIFIEDDATE, ZLAYOUTUUID${de?`, ZWHEREFORSALE`:``}${fe?`, ZHASSMOKE, ZHASBLUETOOTH`:``}${pe?`, ZCOLOR`:``}${me?`, ZSOURCEINVENTORYITEM`:``}`,`ZSORTORDER, Z_PK`))t.run(`INSERT INTO locomotive
         (uuid, road_number, name, railroad_id, locomotive_type_id, manufacturer_id,
          catalog_number, owner, scale_id, era_id, power_type, fuel, build_year,
          horsepower, wheel_arrangement, is_available, chip, dcc_address, has_sound,
          sound_card_id, chip_model, stay_alive_status, stay_alive_brand_id,
          install_note, function_keys, cv1_address, cv2_start, cv3_accel, cv4_decel,
          cv5_max, cv29_config, date_acquired, purchased_from, purchase_price,
          current_value, condition, for_sale, sale_price, sale_date, coupler_type_id,
          coupler_height_ok, is_weathered, has_box, last_serviced, storage_id, notes,
          layout_id, sort_order, created_at, modified_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
               ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
               ?, ?, ?, ?)`,[O(),f(e.ZROADNUMBER),f(e.ZNAME),z(`railroad`,e.ZRAILROAD),z(`locomotive-type`,e.ZLOCOMOTIVETYPE),z(`manufacturer`,e.ZMANUFACTURER),f(e.ZCATALOGNUMBER),f(e.ZOWNER),z(`loco-scale`,e.ZSCALE),z(`loco-era`,e.ZERA),f(e.ZPOWERTYPE),f(e.ZFUEL),f(e.ZBUILDYEAR),f(e.ZHORSEPOWER),f(e.ZWHEELARRANGEMENT),h(e.ZISAVAILABLE),f(e.ZCHIP),f(e.ZDCCADDRESS),h(e.ZHASSOUND),z(`sound-card`,e.ZSOUNDCARDREF),f(e.ZCHIPMODEL),f(e.ZSTAYALIVESTATUS),z(`stay-alive-brand`,e.ZSTAYALIVEBRAND),f(e.ZINSTALLNOTE),p(e.ZFUNCTIONKEYS),f(e.ZCV1ADDRESS),f(e.ZCV2START),f(e.ZCV3ACCEL),f(e.ZCV4DECEL),f(e.ZCV5MAX),f(e.ZCV29CONFIG),D(e.ZDATEACQUIRED),f(e.ZPURCHASEDFROM),f(e.ZPURCHASEPRICE),f(e.ZCURRENTVALUE),f(e.ZCONDITION),f(e.ZFORSALE),f(e.ZSALEPRICE),D(e.ZSALEDATE),z(`coupler-type`,e.ZCOUPLERTYPE),h(e.ZCOUPLERHEIGHTOK),h(e.ZISWEATHERED),h(e.ZHASBOX),D(e.ZLASTSERVICED),z(`storage`,e.ZSTORAGELOCATIONREF),f(e.ZNOTES),L(e.ZLAYOUTUUID),m(e.ZSORTORDER),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)]),de&&t.run(`UPDATE locomotive SET where_for_sale = ? WHERE id = ?`,[f(e.ZWHEREFORSALE),j()]),fe&&t.run(`UPDATE locomotive SET has_smoke = ?, has_bluetooth = ? WHERE id = ?`,[h(e.ZHASSMOKE),h(e.ZHASBLUETOOTH),j()]),pe&&t.run(`UPDATE locomotive SET color = ? WHERE id = ?`,[f(e.ZCOLOR).trim(),j()]),me&&t.run(`UPDATE locomotive SET source_inventory_item_id = ? WHERE id = ?`,[q(e.ZSOURCEINVENTORYITEM),j()]),J.set(m(e.Z_PK),j()),i.locomotives++;let he=e=>{let t=g(e);return t===null?null:J.get(t)??null};for(let e of s(`ZLOCOCV`,`ZLOCOMOTIVE, ZNUMBER, ZOLDVALUE, ZVALUE, ZNOTE, ZSORTORDER, ZCREATEDDATE,
     ZMODIFIEDDATE`,`ZSORTORDER, Z_PK`)){let r=he(e.ZLOCOMOTIVE);r!==null&&(t.run(`INSERT INTO locomotive_cv
         (locomotive_id, number, old_value, value, note, sort_order,
          created_at, modified_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,[r,f(e.ZNUMBER),f(e.ZOLDVALUE),f(e.ZVALUE),f(e.ZNOTE),m(e.ZSORTORDER),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)]),i.locomotiveCvs++)}for(let e of s(`ZFKEYSET`,`ZNUMBER, ZTITLE, ZSETDESCRIPTION, ZPOWERTYPE, ZMANUFACTURER, ZLOCOMOTIVETYPE,
     ZSOUNDCARD, ZFUNCTIONKEYS, ZSORTORDER, ZCREATEDDATE, ZMODIFIEDDATE,
     ZLAYOUTUUID`,`ZSORTORDER, Z_PK`))t.run(`INSERT INTO fkey_set
         (uuid, number, title, set_description, power_type, manufacturer_id,
          locomotive_type_id, sound_card_id, function_keys, layout_id, sort_order,
          created_at, modified_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[O(),m(e.ZNUMBER),f(e.ZTITLE),f(e.ZSETDESCRIPTION),f(e.ZPOWERTYPE),z(`manufacturer`,e.ZMANUFACTURER),z(`locomotive-type`,e.ZLOCOMOTIVETYPE),z(`sound-card`,e.ZSOUNDCARD),p(e.ZFUNCTIONKEYS),L(e.ZLAYOUTUUID),m(e.ZSORTORDER),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)]),i.fkeySets++;let Y=new Map,X=o(`ZROLLINGSTOCK`,`ZLASTSERVICED`),ge=o(`ZROLLINGSTOCK`,`ZHASCARCARD`),_e=o(`ZROLLINGSTOCK`,`ZCAPACITYENTRY`),ve=o(`ZROLLINGSTOCK`,`ZWHEREFORSALE`),ye=o(`ZROLLINGSTOCK`,`ZSOURCEINVENTORYITEM`);for(let e of c(`ZMANUFACTURER`,[`Z_PK`,`ZALSOMATCHES`])){let n=z(`manufacturer`,e.Z_PK);n!==null&&f(e.ZALSOMATCHES)&&t.run(`UPDATE lookup_value SET also_matches = ? WHERE id = ?`,[f(e.ZALSOMATCHES),n])}t.run(`DELETE FROM app_setting WHERE key = 'ebay_makers_seeded'`);for(let e of c(`ZJOBTYPEPROFILE`,[`Z_PK`,`ZJOBTYPE`,`ZTYPEDESCRIPTION`])){let n=z(`job-type`,e.ZJOBTYPE);n!==null&&t.run(`UPDATE lookup_value SET description = ? WHERE id = ?`,[f(e.ZTYPEDESCRIPTION),n])}let be=o(`ZROLLINGSTOCK`,`ZRETURNTOLOCATION`)&&o(`ZROLLINGSTOCK`,`ZRETURNTOTRACK`);for(let e of s(`ZROLLINGSTOCK`,`Z_PK, ZREPORTINGMARKREF, ZCARNUMBER, ZRAILROAD, ZCARTYPE, ZQUANTITY, ZISAVAILABLE,
     ZVERIFIED, ZSCALE, ZMANUFACTURER, ZCATALOGNUMBER, ZCARDESCRIPTION, ZAARCODE,
     ZCOLOR, ZSPECIALMARKINGS, ZHASLOAD, ZLOAD, ZERA, ZBUILDYEAR, ZLENGTH,
     ZNMRAWEIGHT, ZACTUALWEIGHT, ZCAPACITY, ZCAPACITYUNIT, ZISWEATHERED,
     ZCOUPLERTYPE, ZCOUPLERHEIGHTOK, ZSTORAGELOCATIONREF, ZHASBOX, ZNOTES,
     ZPURCHASEDFROM, ZDATEACQUIRED, ZPURCHASEPRICE, ZCURRENTVALUE, ZCONDITION,
     ZFORSALE, ZSALEPRICE, ZSALEDATE, ZSORTORDER, ZCREATEDDATE, ZMODIFIEDDATE,
     ZLAYOUTUUID${X?`, ZLASTSERVICED`:``}${ge?`, ZHASCARCARD`:``}${_e?`, ZCAPACITYENTRY`:``}${ve?`, ZWHEREFORSALE`:``}${ye?`, ZSOURCEINVENTORYITEM`:``}${be?`, ZRETURNTOLOCATION, ZRETURNTOTRACK`:``}`,`ZSORTORDER, Z_PK`)){if(t.run(`INSERT INTO rolling_stock
         (uuid, reporting_mark_id, car_number, railroad_id, car_type_id, quantity,
          is_available, verified, scale_id, manufacturer_id, catalog_number,
          car_description, aar_code, color, special_markings, has_load, load_id,
          era_id, build_year, length_feet, nmra_weight, actual_weight, capacity,
          capacity_unit, is_weathered, coupler_type_id, coupler_height_ok, storage_id,
          has_box, notes, purchased_from, date_acquired, purchase_price, current_value,
          condition, for_sale, sale_price, sale_date, layout_id, sort_order,
          created_at, modified_at, last_serviced, has_car_card)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
               ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[O(),z(`reporting-mark`,e.ZREPORTINGMARKREF),f(e.ZCARNUMBER),z(`railroad`,e.ZRAILROAD),z(`car-type`,e.ZCARTYPE),m(e.ZQUANTITY),h(e.ZISAVAILABLE),h(e.ZVERIFIED),z(`loco-scale`,e.ZSCALE),z(`manufacturer`,e.ZMANUFACTURER),f(e.ZCATALOGNUMBER),f(e.ZCARDESCRIPTION),f(e.ZAARCODE),f(e.ZCOLOR),f(e.ZSPECIALMARKINGS),h(e.ZHASLOAD),z(`car-load`,e.ZLOAD),z(`loco-era`,e.ZERA),f(e.ZBUILDYEAR),f(e.ZLENGTH),f(e.ZNMRAWEIGHT),f(e.ZACTUALWEIGHT),_e&&f(e.ZCAPACITYENTRY).trim()||(m(e.ZCAPACITY)?String(m(e.ZCAPACITY)):``),f(e.ZCAPACITYUNIT),h(e.ZISWEATHERED),z(`coupler-type`,e.ZCOUPLERTYPE),h(e.ZCOUPLERHEIGHTOK),z(`storage`,e.ZSTORAGELOCATIONREF),h(e.ZHASBOX),f(e.ZNOTES),f(e.ZPURCHASEDFROM),D(e.ZDATEACQUIRED),f(e.ZPURCHASEPRICE),f(e.ZCURRENTVALUE),f(e.ZCONDITION),f(e.ZFORSALE),f(e.ZSALEPRICE),D(e.ZSALEDATE),L(e.ZLAYOUTUUID),m(e.ZSORTORDER),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n),X?D(e.ZLASTSERVICED):``,ge?h(e.ZHASCARCARD):0]),ve&&t.run(`UPDATE rolling_stock SET where_for_sale = ? WHERE id = ?`,[f(e.ZWHEREFORSALE),j()]),ye&&t.run(`UPDATE rolling_stock SET source_inventory_item_id = ? WHERE id = ?`,[q(e.ZSOURCEINVENTORYITEM),j()]),be&&e.ZRETURNTOLOCATION!=null){let n=B.get(m(e.ZRETURNTOLOCATION))??null,r=n===null||e.ZRETURNTOTRACK==null?null:H.get(m(e.ZRETURNTOTRACK))??null;t.run(`UPDATE rolling_stock SET return_to_location_id = ?, return_to_track_id = ? WHERE id = ?`,[n,r,j()])}Y.set(m(e.Z_PK),j()),i.rollingStock++}t.run(`
  INSERT INTO lookup_value (list, name, sort_order, created_at, modified_at)
  SELECT 'item-color', name,
         (SELECT COALESCE(MAX(sort_order), 0) FROM lookup_value WHERE list = 'item-color')
           + ROW_NUMBER() OVER (ORDER BY lower(name)),
         strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
    FROM (SELECT MIN(trim(color)) AS name
            FROM rolling_stock
           WHERE trim(color) <> ''
           GROUP BY lower(trim(color))) AS c
   WHERE NOT EXISTS (SELECT 1 FROM lookup_value v
                      WHERE v.list = 'item-color'
                        AND lower(trim(v.name)) = lower(c.name));
`);{let e=new Set;for(let r of s(`ZCARPLACEMENT`,`Z_PK, ZROLLINGSTOCK, ZLOCATION, ZTRACK, ZCREATEDDATE, ZMODIFIEDDATE`)){let a=Y.get(m(r.ZROLLINGSTOCK)),o=B.get(m(r.ZLOCATION));if(a===void 0||o===void 0||e.has(a))continue;e.add(a);let s=r.ZTRACK===null||r.ZTRACK===void 0?null:H.get(m(r.ZTRACK))??null;t.run(`INSERT INTO car_placement (rolling_stock_id, location_id, track_id, created_at, modified_at)
         VALUES (?, ?, ?, ?, ?)`,[a,o,s,E(r.ZCREATEDDATE,n),E(r.ZMODIFIEDDATE,n)]),i.carPlacements++}let r=new Set,a=o(`ZCAROPSSTATUS`,`ZLOCATIONUNKNOWN`);for(let e of s(`ZCAROPSSTATUS`,`Z_PK, ZROLLINGSTOCK, ZISLOADED${a?`, ZLOCATIONUNKNOWN`:``}, ZCREATEDDATE, ZMODIFIEDDATE`)){let i=Y.get(m(e.ZROLLINGSTOCK));i===void 0||r.has(i)||(r.add(i),t.run(`INSERT INTO car_ops_status (rolling_stock_id, is_loaded, location_unknown, created_at, modified_at)
         VALUES (?, ?, ?, ?, ?)`,[i,h(e.ZISLOADED),a?h(e.ZLOCATIONUNKNOWN):0,E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)]))}}let Z=new Map,xe=new Map,Se=new Map,Ce=new Map;{let e=Z;for(let r of s(`ZQUICKLIST`,`Z_PK, ZNUMBER, ZNAME, ZSTATUSRAW, ZENGINEERNAME, ZCONDUCTORNAME, ZRUNDATE, ZOUTDATE, ZDONEDATE, ZLAYOUTUUID, ZCREATEDDATE, ZMODIFIEDDATE`)){let i=[`Draft`,`Out`,`Done`].includes(f(r.ZSTATUSRAW))?f(r.ZSTATUSRAW):`Draft`,a=T(r.ZOUTDATE),o=T(r.ZDONEDATE);t.run(`INSERT INTO quick_list (uuid, layout_id, number, name, status, engineer_name, conductor_name,
                                 run_date, out_at, done_at, created_at, modified_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[O(),L(r.ZLAYOUTUUID),m(r.ZNUMBER),f(r.ZNAME),i,f(r.ZENGINEERNAME),f(r.ZCONDUCTORNAME),D(r.ZRUNDATE),a?a.toISOString():null,o?o.toISOString():null,E(r.ZCREATEDDATE,n),E(r.ZMODIFIEDDATE,n)]),e.set(m(r.Z_PK),j())}let r=o(`ZQUICKLISTCAR`,`ZACTIONRAW`),a=e=>e==null?null:B.get(m(e))??null,c=e=>e==null?null:H.get(m(e))??null;for(let i of s(`ZQUICKLISTCAR`,`Z_PK, ZLIST, ZROLLINGSTOCK, ZPOSITION, ZFROMLOCATION, ZFROMTRACK, ZFROMNAME, ZTOLOCATION,
       ZTOTRACK, ZTONAME, ZRESULTRAW, ZREASON, ZNOTES, ZSWAPPEDFOR, ZLEFTAT, ZLEFTATTRACK,
       ZLEFTATNAME, ZCREATEDDATE, ZMODIFIEDDATE${r?`, ZACTIONRAW`:``}`,`ZLIST, ZPOSITION, Z_PK`)){let o=e.get(m(i.ZLIST)),s=Y.get(m(i.ZROLLINGSTOCK));if(o===void 0||s===void 0)continue;let l=r&&[`Set Out`,`Pick Up`,`Move`].includes(f(i.ZACTIONRAW))?f(i.ZACTIONRAW):`Move`,u=i.ZSWAPPEDFOR===null||i.ZSWAPPEDFOR===void 0?null:Y.get(m(i.ZSWAPPEDFOR))??null;t.run(`INSERT INTO quick_list_car (list_id, rolling_stock_id, position, action,
            from_location_id, from_track_id, from_name, to_location_id, to_track_id, to_name,
            result, reason, notes, swapped_for_id, left_at_location_id, left_at_track_id,
            left_at_name, created_at, modified_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[o,s,m(i.ZPOSITION),l,a(i.ZFROMLOCATION),c(i.ZFROMTRACK),f(i.ZFROMNAME),a(i.ZTOLOCATION),c(i.ZTOTRACK),f(i.ZTONAME),f(i.ZRESULTRAW),f(i.ZREASON),f(i.ZNOTES),u,a(i.ZLEFTAT),c(i.ZLEFTATTRACK),f(i.ZLEFTATNAME),E(i.ZCREATEDDATE,n),E(i.ZMODIFIEDDATE,n)])}i.quickLists=e.size,t.run(`DELETE FROM app_setting WHERE key LIKE 'high_water.quick_list.%'`),t.run(`INSERT INTO app_setting (key, value, modified_at)
       SELECT 'high_water.quick_list.' || layout_id, CAST(MAX(number) AS TEXT), ?
         FROM quick_list WHERE layout_id IS NOT NULL GROUP BY layout_id`,[n])}{let e=xe,r=o(`ZROUTE`,`ZJOBTYPE`),a=o(`ZROUTE`,`ZSORTORDER`),c=new Map;for(let o of s(`ZROUTE`,`Z_PK, ZNAME, ZSTARTLOCATION, ZENDLOCATION, ZLOCOMOTIVE, ZNOTES, ZLAYOUTUUID, ZCREATEDDATE,
       ZMODIFIEDDATE${r?`, ZJOBTYPE`:``}${a?`, ZSORTORDER`:``}`)){let s=e=>e==null?null:B.get(m(e))??null;t.run(`INSERT INTO route (uuid, layout_id, name, job_type_id, start_location_id, end_location_id,
                            notes, sort_order, created_at, modified_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[O(),L(o.ZLAYOUTUUID),f(o.ZNAME),r?z(`job-type`,o.ZJOBTYPE):null,s(o.ZSTARTLOCATION),s(o.ZENDLOCATION),f(o.ZNOTES),a?m(o.ZSORTORDER):0,E(o.ZCREATEDDATE,n),E(o.ZMODIFIEDDATE,n)]);let l=j();e.set(m(o.Z_PK),l);let u=o.ZLOCOMOTIVE===null||o.ZLOCOMOTIVE===void 0?void 0:J.get(m(o.ZLOCOMOTIVE));u!==void 0&&c.set(l,u),i.routes++}let l=o(`ZROUTESTOP`,`ZNOTE`);for(let r of s(`ZROUTESTOP`,`Z_PK, ZROUTE, ZLOCATION, ZPOSITION, ZCREATEDDATE, ZMODIFIEDDATE${l?`, ZNOTE`:``}`,`ZROUTE, ZPOSITION, Z_PK`)){let i=e.get(m(r.ZROUTE)),a=B.get(m(r.ZLOCATION));i!==void 0&&a!==void 0&&t.run(`INSERT INTO route_stop (route_id, location_id, position, note, created_at, modified_at)
         VALUES (?, ?, ?, ?, ?, ?)`,[i,a,m(r.ZPOSITION),l?f(r.ZNOTE):``,E(r.ZCREATEDDATE,n),E(r.ZMODIFIEDDATE,n)])}let u=new Set,d=new Set,p=o(`ZLASHUPLOCO`,`ZROUTE`);for(let n of p?s(`ZLASHUPLOCO`,`Z_PK, ZROUTE, ZLOCOMOTIVE, ZPOSITION`,`ZROUTE, ZPOSITION, Z_PK`):[]){if(n.ZROUTE===null||n.ZROUTE===void 0)continue;let r=e.get(m(n.ZROUTE)),i=J.get(m(n.ZLOCOMOTIVE));r===void 0||i===void 0||u.has(i)||(u.add(i),d.add(r),t.run(`INSERT INTO route_loco (route_id, locomotive_id, position) VALUES (?, ?, ?)`,[r,i,m(n.ZPOSITION)]))}for(let[e,n]of c)d.has(e)||u.has(n)||(u.add(n),t.run(`INSERT INTO route_loco (route_id, locomotive_id, position) VALUES (?, ?, 1)`,[e,n]))}{let e=Se,a=e=>e==null?null:B.get(m(e))??null,c=e=>e==null?null:H.get(m(e))??null;for(let r of s(`ZCARORDER`,`Z_PK, ZNUMBER, ZINDUSTRY, ZNOTE, ZSTATUSRAW, ZFILLEDDATE, ZCLOSEDDATE, ZLAYOUTUUID, ZCREATEDDATE, ZMODIFIEDDATE`)){let i=[`Open`,`Filled`,`Closed`].includes(f(r.ZSTATUSRAW))?f(r.ZSTATUSRAW):`Open`,o=T(r.ZFILLEDDATE),s=T(r.ZCLOSEDDATE);t.run(`INSERT INTO car_order (uuid, layout_id, number, industry_id, note, status, filled_at, closed_at,
                                created_at, modified_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[O(),L(r.ZLAYOUTUUID),m(r.ZNUMBER),a(r.ZINDUSTRY),f(r.ZNOTE),i,o?o.toISOString():null,s?s.toISOString():null,E(r.ZCREATEDDATE,n),E(r.ZMODIFIEDDATE,n)]),e.set(m(r.Z_PK),j())}i.orders=e.size;let l=e=>o(`ZINDUSTRYORDER`,e),u=[`ZPICKUPTRACK`,`ZISMOVE`,`ZCAR`].filter(l),d=0;for(let r of l(`ZGROUP`)?s(`ZINDUSTRYORDER`,`Z_PK, ZGROUP, ZTRACK, ZCARTYPE, ZPRODUCT, ZDESTINATION, ZISINBOUND, ZCOUNT, ZISLOADED,
       ZFILLEDCOUNT, ZFILLEDDATE, ZSORTORDER, ZCREATEDDATE, ZMODIFIEDDATE${u.map(e=>`, `+e).join(``)}`,`ZGROUP, ZSORTORDER, Z_PK`):[]){let i=r.ZGROUP===null||r.ZGROUP===void 0?void 0:e.get(m(r.ZGROUP));if(i===void 0){d++;continue}let o=r.ZCAR===null||r.ZCAR===void 0?null:Y.get(m(r.ZCAR))??null,s=T(r.ZFILLEDDATE);t.run(`INSERT INTO order_line (order_id, is_inbound, is_move, car_type_id, product, destination_id,
            track_id, pickup_track_id, rolling_stock_id, count, is_loaded, filled_count, filled_at,
            sort_order, created_at, modified_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[i,h(r.ZISINBOUND),u.includes(`ZISMOVE`)?h(r.ZISMOVE):0,z(`car-type`,r.ZCARTYPE),f(r.ZPRODUCT),a(r.ZDESTINATION),c(r.ZTRACK),u.includes(`ZPICKUPTRACK`)?c(r.ZPICKUPTRACK):null,o,Math.max(1,m(r.ZCOUNT)),h(r.ZISLOADED),m(r.ZFILLEDCOUNT),s?s.toISOString():null,m(r.ZSORTORDER),E(r.ZCREATEDDATE,n),E(r.ZMODIFIEDDATE,n)]),Ce.set(m(r.Z_PK),j())}d>0&&r.push(`${d} order line${d===1?``:`s`} with no order stayed behind — open Track Runner once to gather them into orders, then back up again.`),t.run(`DELETE FROM app_setting WHERE key LIKE 'high_water.order.%'`),t.run(`INSERT INTO app_setting (key, value, modified_at)
       SELECT 'high_water.order.' || layout_id, CAST(MAX(number) AS TEXT), ?
         FROM car_order WHERE layout_id IS NOT NULL GROUP BY layout_id`,[n])}{let e=(e,t)=>t.filter(t=>o(e,t)),r=e=>e==null?null:B.get(m(e))??null,c=e=>e==null?null:H.get(m(e))??null,l=e=>{let t=T(e);return t?t.toISOString():null},u=new Map,d=new Map,p=e(`ZTRAIN`,[`ZNUMBER`,`ZNAME`,`ZROUTE`,`ZUSESQUICKLIST`,`ZQUICKLIST`,`ZENGINEERNAME`,`ZCONDUCTORNAME`,`ZSTATUSRAW`,`ZONROADDATE`,`ZCOMPLETEDDATE`,`ZLOCOMOTIVE`,`ZLAYOUTUUID`,`ZCREATEDDATE`,`ZMODIFIEDDATE`]);for(let e of a(`ZTRAIN`)?s(`ZTRAIN`,[`Z_PK`,...p].join(`, `)):[]){let r=[`Draft`,`On the road`,`Completed`,`Built`].includes(f(e.ZSTATUSRAW))?f(e.ZSTATUSRAW):`Draft`;t.run(`INSERT INTO train (uuid, layout_id, number, name, route_id, uses_quick_list, quick_list_id,
                            engineer_name, conductor_name, status, on_road_at, completed_at, created_at, modified_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[O(),L(e.ZLAYOUTUUID),m(e.ZNUMBER),f(e.ZNAME),e.ZROUTE==null?null:xe.get(m(e.ZROUTE))??null,h(e.ZUSESQUICKLIST),e.ZQUICKLIST==null?null:Z.get(m(e.ZQUICKLIST))??null,f(e.ZENGINEERNAME),f(e.ZCONDUCTORNAME),r,l(e.ZONROADDATE),l(e.ZCOMPLETEDDATE),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)]);let i=j();u.set(m(e.Z_PK),i);let a=e.ZLOCOMOTIVE==null?void 0:J.get(m(e.ZLOCOMOTIVE));a!==void 0&&d.set(i,a)}i.trains=u.size;let g=new Set;if(o(`ZLASHUPLOCO`,`ZTRAIN`))for(let e of s(`ZLASHUPLOCO`,`Z_PK, ZTRAIN, ZLOCOMOTIVE, ZPOSITION`,`ZTRAIN, ZPOSITION, Z_PK`)){if(e.ZTRAIN==null)continue;let n=u.get(m(e.ZTRAIN)),r=J.get(m(e.ZLOCOMOTIVE));n!==void 0&&r!==void 0&&(g.add(n),t.run(`INSERT OR IGNORE INTO train_loco (train_id, locomotive_id, position) VALUES (?, ?, ?)`,[n,r,m(e.ZPOSITION)]))}for(let[e,n]of d)g.has(e)||t.run(`INSERT OR IGNORE INTO train_loco (train_id, locomotive_id, position) VALUES (?, ?, 1)`,[e,n]);let _=new Map,y=e(`ZTRAINLINE`,[`ZTRAIN`,`ZORDER`,`ZCARORDER`,`ZORDERNUMBER`,`ZINDUSTRY`,`ZINDUSTRYNAME`,`ZBLOCKPOSITION`,`ZLINEPOSITION`,`ZISINBOUND`,`ZISMOVE`,`ZCOUNT`,`ZISLOADED`,`ZCARTYPENAME`,`ZPRODUCT`,`ZDESTINATION`,`ZDESTINATIONNAME`,`ZSPOTTRACK`,`ZSPOTTRACKNAME`,`ZPICKUPTRACK`,`ZPICKUPTRACKNAME`,`ZCREATEDDATE`,`ZMODIFIEDDATE`]);for(let e of a(`ZTRAINLINE`)&&y.includes(`ZTRAIN`)?s(`ZTRAINLINE`,[`Z_PK`,...y].join(`, `)):[]){let i=u.get(m(e.ZTRAIN));i!==void 0&&(t.run(`INSERT INTO train_line (train_id, order_line_id, order_id, order_number, industry_id, industry_name,
            block_position, line_position, is_inbound, is_move, count, is_loaded, car_type_name, product,
            destination_id, destination_name, spot_track_id, spot_track_name, pickup_track_id, pickup_track_name,
            created_at, modified_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[i,e.ZORDER==null?null:Ce.get(m(e.ZORDER))??null,e.ZCARORDER==null?null:Se.get(m(e.ZCARORDER))??null,m(e.ZORDERNUMBER),r(e.ZINDUSTRY),f(e.ZINDUSTRYNAME),m(e.ZBLOCKPOSITION),m(e.ZLINEPOSITION),e.ZISINBOUND==null?1:h(e.ZISINBOUND),h(e.ZISMOVE),Math.max(1,m(e.ZCOUNT)),h(e.ZISLOADED),f(e.ZCARTYPENAME),f(e.ZPRODUCT),r(e.ZDESTINATION),f(e.ZDESTINATIONNAME),c(e.ZSPOTTRACK),f(e.ZSPOTTRACKNAME),c(e.ZPICKUPTRACK),f(e.ZPICKUPTRACKNAME),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)]),_.set(m(e.Z_PK),j()))}let b=e(`ZTRAINCAR`,[`ZTRAIN`,`ZROLLINGSTOCK`,`ZPOSITION`,`ZLINE`,`ZPICKUPLOCATION`,`ZPICKUPTRACK`,`ZPICKUPNAME`,`ZDROPLOCATION`,`ZDROPTRACK`,`ZDROPNAME`,`ZRESULTRAW`,`ZSWAPPEDFOR`,`ZSWAPTEXT`,`ZLEFTAT`,`ZLEFTATTRACK`,`ZLEFTATNAME`,`ZPICKREASON`,`ZPICKNOTES`,`ZSETREASON`,`ZSETNOTES`,`ZCREATEDDATE`,`ZMODIFIEDDATE`]);for(let e of a(`ZTRAINCAR`)&&b.includes(`ZTRAIN`)?s(`ZTRAINCAR`,[`Z_PK`,...b].join(`, `)):[]){let i=u.get(m(e.ZTRAIN)),a=Y.get(m(e.ZROLLINGSTOCK));i!==void 0&&a!==void 0&&t.run(`INSERT INTO train_car (train_id, line_id, rolling_stock_id, position, pickup_location_id, pickup_track_id,
            pickup_name, drop_location_id, drop_track_id, drop_name, result, swapped_for_id, swap_text,
            left_at_location_id, left_at_track_id, left_at_name, pick_reason, pick_notes, set_reason, set_notes,
            created_at, modified_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[i,e.ZLINE==null?null:_.get(m(e.ZLINE))??null,a,m(e.ZPOSITION),r(e.ZPICKUPLOCATION),c(e.ZPICKUPTRACK),f(e.ZPICKUPNAME),r(e.ZDROPLOCATION),c(e.ZDROPTRACK),f(e.ZDROPNAME),f(e.ZRESULTRAW),e.ZSWAPPEDFOR==null?null:Y.get(m(e.ZSWAPPEDFOR))??null,f(e.ZSWAPTEXT),r(e.ZLEFTAT),c(e.ZLEFTATTRACK),f(e.ZLEFTATNAME),f(e.ZPICKREASON),f(e.ZPICKNOTES),f(e.ZSETREASON),f(e.ZSETNOTES),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)])}t.run(`DELETE FROM app_setting WHERE key LIKE 'high_water.train.%'`),t.run(`INSERT INTO app_setting (key, value, modified_at)
       SELECT 'high_water.train.' || layout_id, CAST(MAX(number) AS TEXT), ?
         FROM train WHERE layout_id IS NOT NULL GROUP BY layout_id`,[n])}for(let e of c(`ZCARCARDLISTENTRY`,[`Z_PK`,`ZCAR`,`ZISSELECTED`,`ZCOPIES`,`ZPRINTEDDATE`,`ZSORTORDER`,`ZCREATEDDATE`,`ZMODIFIEDDATE`])){let r=Y.get(m(e.ZCAR));r!==void 0&&(t.run(`INSERT INTO car_card_list_entry
         (rolling_stock_id, is_selected, copies, printed_at, sort_order, created_at, modified_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,[r,h(l(e.ZISSELECTED,1)),l(e.ZCOPIES,1),E(e.ZPRINTEDDATE,``)||null,m(e.ZSORTORDER),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)]),i.cardList++)}for(let e of c(`ZLOCATIONTRAFFIC`,[`Z_PK`,`ZLOCATION`,`ZSHIPS`,`ZCOMMODITY`,`ZCARTYPE`,`ZCARSPERSESSION`,`ZTRACK`,`ZSORTORDER`,`ZCREATEDDATE`,`ZMODIFIEDDATE`])){let r=V(e.ZLOCATION);r!==null&&(t.run(`INSERT INTO location_traffic
         (location_id, ships, commodity_id, car_type_id, cars_per_session, track_id,
          sort_order, created_at, modified_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,[r,h(e.ZSHIPS),z(`commodity`,e.ZCOMMODITY),z(`car-type`,e.ZCARTYPE),l(e.ZCARSPERSESSION,1),W(e.ZTRACK),m(e.ZSORTORDER),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)]),i.traffic++)}let we=new Map;for(let e of c(`ZWAYBILL`,[`Z_PK`,`ZLAYOUTUUID`,`ZNUMBER`,`ZFORSPECIFICCAR`,`ZCARTYPE`,`ZCARTYPENAME`,`ZCAR`,`ZCARLABEL`,`ZISSELECTED`,`ZCOPIES`,`ZPRINTEDDATE`,`ZNOTES`,`ZSORTORDER`,`ZCREATEDDATE`,`ZMODIFIEDDATE`]))t.run(`INSERT INTO waybill
         (uuid, layout_id, number, for_specific_car, car_type_id, car_type_name,
          rolling_stock_id, car_label, is_selected, copies, printed_at, notes,
          sort_order, created_at, modified_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[O(),L(e.ZLAYOUTUUID),m(e.ZNUMBER),h(e.ZFORSPECIFICCAR),z(`car-type`,e.ZCARTYPE),f(e.ZCARTYPENAME),Y.get(m(e.ZCAR))??null,f(e.ZCARLABEL),h(l(e.ZISSELECTED,1)),l(e.ZCOPIES,1),E(e.ZPRINTEDDATE,``)||null,f(e.ZNOTES),m(e.ZSORTORDER),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)]),we.set(m(e.Z_PK),j()),i.waybills++;for(let e of c(`ZWAYBILLCYCLE`,[`Z_PK`,`ZWAYBILL`,`ZPOSITION`,`ZSHIPPER`,`ZSHIPPERNAME`,`ZSHIPPERTRACK`,`ZSHIPPERTRACKNAME`,`ZCONSIGNEE`,`ZCONSIGNEENAME`,`ZCONSIGNEETRACK`,`ZCONSIGNEETRACKNAME`,`ZISLOADED`,`ZLADING`,`ZNOTES`,`ZCREATEDDATE`,`ZMODIFIEDDATE`])){let r=we.get(m(e.ZWAYBILL));r!==void 0&&t.run(`INSERT INTO waybill_cycle
         (waybill_id, position, shipper_id, shipper_name, shipper_track_id, shipper_track_name,
          consignee_id, consignee_name, consignee_track_id, consignee_track_name,
          is_loaded, lading, notes, created_at, modified_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[r,l(e.ZPOSITION,1),V(e.ZSHIPPER),f(e.ZSHIPPERNAME),W(e.ZSHIPPERTRACK),f(e.ZSHIPPERTRACKNAME),V(e.ZCONSIGNEE),f(e.ZCONSIGNEENAME),W(e.ZCONSIGNEETRACK),f(e.ZCONSIGNEETRACKNAME),h(l(e.ZISLOADED,1)),f(e.ZLADING),f(e.ZNOTES),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)])}let Te=e=>{for(let r of e)t.run(`INSERT INTO app_setting (key, value, modified_at) VALUES (?, '1', ?)
         ON CONFLICT (key) DO UPDATE SET value = excluded.value, modified_at = excluded.modified_at`,[r,n])},Ee=e=>e.toString(16).toUpperCase().padStart(6,`0`),De=c(`ZCARCARDFORMAT`,[`Z_PK`,`ZNAME`,`ZSORTORDER`,`ZSIZEKEY`,`ZLANDSCAPE`,`ZFIELDKEYS`,`ZAARBADGE`,`ZLARGEPRINT`,`ZBANDMODE`,`ZBANDHEX`,`ZTYPECOLORS`,`ZPOCKETGUIDE`,`ZCUTLINES`,`ZBANDFRAME`,`ZFOLDPOCKET`,`ZEXTRAQUARTERS`,`ZFIELDORDER`,`ZISDEFAULT`,`ZCREATEDDATE`,`ZMODIFIEDDATE`]);if(De.length>0){t.run(`DELETE FROM car_card_format`);for(let e of De){let r=f(e.ZTYPECOLORS).split(`;`).map(e=>{let[t,n]=e.split(`=`);return t&&n?`${t}=${n.toUpperCase().padStart(6,`0`)}`:``}).filter(Boolean).join(`;`);t.run(`INSERT INTO car_card_format
           (uuid, name, sort_order, size_key, landscape, field_keys, aar_badge, large_print,
            band_mode, band_hex, type_colors, pocket_guide, cut_lines, band_frame, fold_pocket,
            extra_quarters, field_order, is_default, created_at, modified_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[O(),f(e.ZNAME),m(e.ZSORTORDER),b(e.ZSIZEKEY,`3x5`),h(e.ZLANDSCAPE),f(e.ZFIELDKEYS),h(e.ZAARBADGE),h(e.ZLARGEPRINT),b(e.ZBANDMODE,`none`),Ee(l(e.ZBANDHEX,15721154)),r,h(e.ZPOCKETGUIDE),h(l(e.ZCUTLINES,1)),h(e.ZBANDFRAME),h(e.ZFOLDPOCKET),m(e.ZEXTRAQUARTERS),f(e.ZFIELDORDER),h(e.ZISDEFAULT),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)]),i.cardFormats++}Te([`car_card_formats_seeded`])}let Oe=c(`ZSIGNFORMAT`,`Z_PK.ZNAME.ZSORTORDER.ZKINDKEY.ZWIDTHQUARTERS.ZHEIGHTQUARTERS.ZFONTKEY.ZBOLD.ZALLCAPS.ZFITTOSIGN.ZFIXEDPOINTS.ZSAMENAMESIZE.ZSHOWLOCATIONTYPE.ZSHOWTRACKTYPE.ZSHOWTRACKLENGTH.ZSHOWTRACKDESCRIPTION.ZSHOWLOCATIONONTAG.ZBORDER.ZROUNDEDCORNERS.ZINVERTED.ZCUTLINES.ZLABELKEY.ZCONTINUEDTITLE.ZSHOWLOCATIONDESCRIPTION.ZDIRTOP.ZDIRSHOW.ZDIRLOOK.ZDIRARROWSINSIDE.ZDIRARROWSIZE.ZDIRHEAD.ZDIRWEIGHT.ZDIRTAIL.ZDIRCENTER.ZCREATEDDATE.ZMODIFIEDDATE`.split(`.`));if(Oe.length>0){t.run(`DELETE FROM sign_format`);for(let e of Oe)t.run(`INSERT INTO sign_format
           (uuid, name, sort_order, kind, width_quarters, height_quarters, font, bold, all_caps,
            fit_to_sign, fixed_points, same_name_size, show_location_type, show_track_type,
            show_track_length, show_track_description, show_location_on_tag, border, rounded_corners,
            inverted, cut_lines, label_key, continued_title, show_location_description, dir_top,
            dir_show, dir_look, dir_arrows_inside, dir_arrow_size, dir_head, dir_weight, dir_tail,
            dir_center, created_at, modified_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[O(),f(e.ZNAME),m(e.ZSORTORDER),b(e.ZKINDKEY,`sign`),l(e.ZWIDTHQUARTERS,24),l(e.ZHEIGHTQUARTERS,6),b(e.ZFONTKEY,`helvetica`),h(l(e.ZBOLD,1)),h(l(e.ZALLCAPS,1)),h(l(e.ZFITTOSIGN,1)),l(e.ZFIXEDPOINTS,36),h(e.ZSAMENAMESIZE),h(e.ZSHOWLOCATIONTYPE),h(e.ZSHOWTRACKTYPE),h(e.ZSHOWTRACKLENGTH),h(e.ZSHOWTRACKDESCRIPTION),h(l(e.ZSHOWLOCATIONONTAG,1)),l(e.ZBORDER,2),h(e.ZROUNDEDCORNERS),h(e.ZINVERTED),h(l(e.ZCUTLINES,1)),f(e.ZLABELKEY),h(l(e.ZCONTINUEDTITLE,1)),h(e.ZSHOWLOCATIONDESCRIPTION),b(e.ZDIRTOP,`north`),b(e.ZDIRSHOW,`four`),b(e.ZDIRLOOK,`plain`),h(e.ZDIRARROWSINSIDE),b(e.ZDIRARROWSIZE,`medium`),b(e.ZDIRHEAD,`solid`),b(e.ZDIRWEIGHT,`medium`),b(e.ZDIRTAIL,`plain`),b(e.ZDIRCENTER,`dot`),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)]),i.signFormats++;Te([`sign_formats_seeded`,`sign_formats_full_page`,`sign_formats_directional`])}let Q=[{table:`ZLOCOMOTIVE`,into:`locomotive_photo`,column:`locomotive_id`,map:J},{table:`ZROLLINGSTOCK`,into:`rolling_stock_photo`,column:`rolling_stock_id`,map:Y},{table:`ZINVENTORYITEM`,into:`inventory_photo`,column:`inventory_id`,map:se},{table:`ZLOCATION`,into:`location_photo`,column:`location_id`,map:B}],ke=0;for(let e of Q)if(o(e.table,`ZIMAGEDATA`))for(let r of s(e.table,`Z_PK, ZIMAGEDATA`)){let a=r.ZIMAGEDATA;if(!(a instanceof Uint8Array)||a.byteLength===0)continue;let o=e.map.get(m(r.Z_PK));if(o===void 0)continue;let s=w(a);if(!s){ke++;continue}t.run(`INSERT INTO ${e.into} (${e.column}, mime_type, size_bytes, added_at, bytes)
         VALUES (?, ?, ?, ?, ?)`,[o,s,a.byteLength,n,a]),i.photos++}if(a(`ZLAYOUTPICTURE`)&&o(`ZLAYOUTPICTURE`,`ZIMAGEDATA`))for(let e of s(`ZLAYOUTPICTURE`,`ZLAYOUTUUID, ZIMAGEDATA`)){let r=e.ZIMAGEDATA;if(!(r instanceof Uint8Array)||r.byteLength===0)continue;let a=M.get(f(e.ZLAYOUTUUID));if(a===void 0)continue;let o=w(r);if(!o){ke++;continue}t.run(`INSERT OR REPLACE INTO layout_photo (layout_id, mime_type, size_bytes, added_at, bytes)
         VALUES (?, ?, ?, ?, ?)`,[a,o,r.byteLength,n,r]),i.photos++}ke>0&&r.push(`${ke} photo${ke===1?``:`s`} stayed behind — the stored bytes are not a picture this app can draw.`);let $=o(`ZTODO`,`ZISTOGET`),Ae=$?`, ZISTOGET, ZWHERETOGET, ZLINK, ZPRICE, ZWHENTOGET`:``,je=new Map;for(let e of s(`ZTODO`,`Z_PK, ZTITLE, ZTODODESCRIPTION, ZTYPE, ZCATEGORY, ZPRIORITY, ZSTATUS, ZREQUESTEDBY,
     ZCLOSECOMMENTS, ZNOTES, ZSCREEN, ZSORTORDER, ZCREATEDDATE, ZMODIFIEDDATE${Ae}`,`ZSORTORDER, Z_PK`))t.run(`INSERT INTO todo
         (uuid, title, description, type_id, category_id, priority_id, status_id,
          requested_by_id, close_comments, notes, screen, layout_id, sort_order,
          created_at, modified_at, is_to_get, where_to_get, link, price, when_to_get)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[O(),f(e.ZTITLE),f(e.ZTODODESCRIPTION),z(`todo-type`,e.ZTYPE),z(`todo-category`,e.ZCATEGORY),z(`todo-priority`,e.ZPRIORITY),z(`todo-status`,e.ZSTATUS),z(`todo-requester`,e.ZREQUESTEDBY),``,ie(f(e.ZNOTES),f(e.ZCLOSECOMMENTS)),f(e.ZSCREEN),I,m(e.ZSORTORDER),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n),$&&m(e.ZISTOGET)?1:0,f(e.ZWHERETOGET),f(e.ZLINK),f(e.ZPRICE),f(e.ZWHENTOGET)]),je.set(m(e.Z_PK),j()),i.todos++;if(o(`ZTODO`,`ZIMAGEDATA`))for(let e of s(`ZTODO`,`Z_PK, ZIMAGEDATA`)){let r=e.ZIMAGEDATA;if(!(r instanceof Uint8Array)||r.byteLength===0)continue;let a=je.get(m(e.Z_PK));if(a===void 0)continue;let o=w(r);o&&(t.run(`INSERT OR REPLACE INTO todo_photo (todo_id, mime_type, size_bytes, added_at, bytes)
         VALUES (?, ?, ?, ?, ?)`,[a,o,r.byteLength,n,r]),i.photos++)}for(let e of s(`ZENGINEER`,`ZNAME, ZSORTORDER, ZCREATEDDATE, ZMODIFIEDDATE, ZLAYOUTUUID`,`ZSORTORDER, Z_PK`))t.run(`INSERT INTO engineer
         (uuid, name, is_present, notes, layout_id, sort_order, created_at, modified_at)
       VALUES (?, ?, 0, '', ?, ?, ?, ?)`,[O(),f(e.ZNAME),L(e.ZLAYOUTUUID),m(e.ZSORTORDER),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)]),i.engineers++;let Me=new Map,Ne=new Map,Pe=[];for(let e of s(`ZJOB`,`Z_PK, ZCODE, ZNAME, ZJOBDESCRIPTION, ZJOBTYPE, ZLOCOMOTIVE, ZLOCOTOUSE,
     ZLOCATIONSTART, ZLOCATIONEND, ZPRIMARYTRACK, ZSTARTTRACK, ZENDTRACK,
     ZCONTROLTYPE, ZESTIMATEDMINUTES, ZISAVAILABLE, ZISBROKEN, ZREVIEWED,
     ZFINISHACTION, ZAVAILABILITYDESCRIPTION, ZALERTS, ZNOTES,
     ZAVAILABILITYRULEDATA, ZFINISHMOVESDATA, ZSORTORDER, ZCREATEDDATE,
     ZMODIFIEDDATE, ZLAYOUTUUID`,`ZSORTORDER, Z_PK`)){let r=L(e.ZLAYOUTUUID),a=f(e.ZAVAILABILITYRULEDATA);t.run(`INSERT INTO job
         (uuid, code, name, description, job_type_id, locomotive_id, loco_to_use_id,
          location_start_id, location_end_id, primary_track_id, start_track_id,
          end_track_id, control_type, estimated_minutes, is_available, is_broken,
          reviewed, finish_action, availability_description, alerts, notes,
          rule_connector, layout_id, sort_order, created_at, modified_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,
               ?, ?, ?)`,[O(),f(e.ZCODE),f(e.ZNAME),f(e.ZJOBDESCRIPTION),z(`job-type`,e.ZJOBTYPE),he(e.ZLOCOMOTIVE),he(e.ZLOCOTOUSE),V(e.ZLOCATIONSTART),V(e.ZLOCATIONEND),W(e.ZPRIMARYTRACK),W(e.ZSTARTTRACK),W(e.ZENDTRACK),f(e.ZCONTROLTYPE),m(e.ZESTIMATEDMINUTES),h(e.ZISAVAILABLE),h(e.ZISBROKEN),h(e.ZREVIEWED),f(e.ZFINISHACTION),f(e.ZAVAILABILITYDESCRIPTION),f(e.ZALERTS),f(e.ZNOTES),ne(a),r,m(e.ZSORTORDER),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)]);let o=j();Ne.set(m(e.Z_PK),o);let s=f(e.ZCODE).trim();s&&Me.set(`${r} ${s}`,o),Pe.push({id:o,layout:r,rule:a,moves:f(e.ZFINISHMOVESDATA)}),i.jobs++}for(let e of s(`ZJOBSTEP`,`ZJOB, ZSTEPNUMBER, ZINSTRUCTIONS, ZALERTS, ZNOTES, ZLOCATION, ZTRACK,
     ZLOCATIONTO, ZTRACKTO, ZLOCOMOTIVE, ZCREATEDDATE, ZMODIFIEDDATE`,`ZJOB, ZSTEPNUMBER, Z_PK`)){let r=Ne.get(m(e.ZJOB));r!==void 0&&(t.run(`INSERT INTO job_step
         (job_id, step_number, instructions, alerts, notes, location_id, track_id,
          location_to_id, track_to_id, locomotive_id, created_at, modified_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[r,m(e.ZSTEPNUMBER),f(e.ZINSTRUCTIONS),f(e.ZALERTS),f(e.ZNOTES),V(e.ZLOCATION),W(e.ZTRACK),V(e.ZLOCATIONTO),W(e.ZTRACKTO),he(e.ZLOCOMOTIVE),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)]),i.steps++)}let Fe=0,Ie=0;for(let e of Pe){let r=0;for(let a of F(e.rule).conditions){let o=P[a.test];if(!o){Fe++;continue}let s=o===`track_free`||o===`track_held`,c=s?U.get(a.targetRef)??null:Me.get(`${e.layout} ${a.targetRef.trim()}`)??null;if(c===null){Fe++;continue}r+=1,t.run(`INSERT INTO job_condition
           (job_id, test, target_job_id, target_track_id, sort_order,
            created_at, modified_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,[e.id,o,s?null:c,s?c:null,r,n,n]),i.conditions++}let a=0;for(let r of re(e.moves)){let o=r.isSelf?null:Me.get(`${e.layout} ${r.targetRef.trim()}`)??null;if(!r.isSelf&&o===null){Ie++;continue}a+=1,t.run(`INSERT INTO job_finish_move
           (job_id, is_self, target_job_id, make_available, sort_order,
            created_at, modified_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,[e.id,+!!r.isSelf,o,+!!r.makeAvailable,a,n,n]),i.finishMoves++}}if(Fe>0&&r.push(`${Fe} availability condition${Fe===1?``:`s`} named a job or track that is not in the backup, so ${Fe===1?`it was`:`they were`} left out.`),Ie>0&&r.push(`${Ie} finish action${Ie===1?``:`s`} named a job that is not in the backup, so ${Ie===1?`it was`:`they were`} left out.`),a(`Z_20LOCKEDTRACKS`))for(let r of e.rows(`SELECT Z_20LOCKINGJOBS AS job, Z_31LOCKEDTRACKS AS track FROM Z_20LOCKEDTRACKS`)){let e=Ne.get(m(r.job)),a=H.get(m(r.track));e!==void 0&&a!==void 0&&(t.run(`INSERT OR IGNORE INTO job_locked_track (job_id, track_id, created_at) VALUES (?, ?, ?)`,[e,a,n]),i.lockedTracks++)}{let n=e.rows(`SELECT name FROM sqlite_master
          WHERE type = 'table' AND name LIKE 'Z\\_%' ESCAPE '\\'`).map(e=>f(e.name)).find(t=>{let n=e.rows(`PRAGMA table_info(${t})`).map(e=>f(e.name).toUpperCase());return n.length===2&&n.some(e=>e.includes(`MANUFACTURER`))&&n.some(e=>e.includes(`CATEGOR`))});if(n){let r=e.rows(`PRAGMA table_info(${n})`).map(e=>f(e.name)),a=r.find(e=>e.toUpperCase().includes(`MANUFACTURER`)),o=r.find(e=>e.toUpperCase().includes(`CATEGOR`));if(a&&o)for(let r of e.rows(`SELECT ${a} AS maker, ${o} AS category FROM ${n}`)){let e=z(`manufacturer`,r.maker),n=z(`inv-category`,r.category);e!==null&&n!==null&&(t.run(`INSERT OR IGNORE INTO manufacturer_category (manufacturer_id, category_id)
             VALUES (?, ?)`,[e,n]),i.makerTags++)}}}if(a(`ZREFERENCE`)){let e=new Set(t.rows(`SELECT uuid FROM reference`).map(e=>f(e.uuid).toUpperCase())),r=new Set(t.rows(`SELECT title FROM reference`).map(e=>f(e.title).trim().toLowerCase())),a=m(t.rows(`SELECT COALESCE(MAX(number), 0) AS n FROM reference`)[0]?.n);for(let o of s(`ZREFERENCE`,`ZUUID, ZTITLE, ZURL, ZNOTES, ZBUCKETSBLOB, ZREFERENCETYPE, ZSORTORDER,
       ZCREATEDDATE, ZMODIFIEDDATE`,`ZSORTORDER, Z_PK`)){let s=f(o.ZUUID).trim().toUpperCase(),c=f(o.ZTITLE).trim();if(s?e.has(s):r.has(c.toLowerCase()))continue;a+=1;let l=s||O();t.run(`INSERT INTO reference
           (uuid, number, title, url, type_id, notes, created_at, modified_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,[l,a,c,``,z(`reference-type`,o.ZREFERENCETYPE),f(o.ZNOTES),E(o.ZCREATEDDATE,n),E(o.ZMODIFIEDDATE,n)]);let u=j();e.add(l.toUpperCase()),r.add(c.toLowerCase()),i.references++;for(let e of C(o.ZBUCKETSBLOB,o.ZURL))t.run(`INSERT INTO reference_link (reference_id, slot, keywords1, keywords2, url)
           VALUES (?, ?, ?, ?, ?)`,[u,e.slot,e.keywords1,e.keywords2,e.url])}}let Le=0;if(a(`ZCOLUMNVIEW`)){let e=new Set(t.rows(`SELECT uuid FROM column_view`).map(e=>f(e.uuid).toUpperCase())),r=new Set(t.rows(`SELECT screen_code, name FROM column_view`).map(e=>`${f(e.screen_code)}\u0001${f(e.name).trim().toLowerCase()}`)),a=o(`ZCOLUMNVIEW`,`ZFILTERSJSON`),c=o(`ZCOLUMNVIEW`,`ZSORT2KEY`),l=o(`ZCOLUMNVIEW`,`ZLAYOUTUUIDSJSON`),p=o(`ZCOLUMNVIEW`,`ZGROUPBY`);for(let o of s(`ZCOLUMNVIEW`,`ZUUID, ZSCREENCODE, ZNAME, ZCOLUMNSJSON, ZWIDTHSJSON, ZSORTCOLUMNKEY,
       ZSORTASCENDING, ZCREATEDDATE, ZMODIFIEDDATE`+(a?`, ZFILTERSJSON, ZFILTERMATCHALL`:``)+(c?`, ZSORT2KEY, ZSORT2ASCENDING`:``)+(l?`, ZLAYOUTUUIDSJSON`:``)+(p?`, ZGROUPBY`:``),`ZSCREENCODE, ZNAME`)){let s=f(o.ZSCREENCODE).trim(),h=f(o.ZNAME).trim(),g=f(o.ZUUID).trim().toUpperCase(),b=`${s}\u0001${h.toLowerCase()}`;if(!x[s]||(g?e.has(g):r.has(b)))continue;let C=_(o.ZCOLUMNSJSON),w=[];for(let e of C){let t=S(s,e);if(t===null){Le++;continue}w.includes(t)||w.push(t)}let T=[];for(let[e,t]of Object.entries(y(o.ZWIDTHSJSON))){let n=S(s,e);n===null||!w.includes(n)||T.push(`${n}:${Math.round(t)}`)}let D=S(s,f(o.ZSORTCOLUMNKEY).trim())??``,A=c?S(s,f(o.ZSORT2KEY).trim())??``:``,ee=a?u(f(o.ZFILTERSJSON)).flatMap(e=>{let t=S(s,e.column);return t?[{...e,column:t}]:[]}):[],te=g||O();t.run(`INSERT INTO column_view
           (uuid, screen_code, name, columns, widths, sort_key, sort_dir,
            filters, filter_match_all, sort2_key, sort2_dir, layouts,
            created_at, modified_at, group_by)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,[te,s,h,w.join(`,`),T.join(`,`),D,m(o.ZSORTASCENDING)?`asc`:`desc`,d(ee),a&&!m(o.ZFILTERMATCHALL)?0:1,A,c&&!m(o.ZSORT2ASCENDING)?`desc`:`asc`,l?_(o.ZLAYOUTUUIDSJSON).join(`,`):``,E(o.ZCREATEDDATE,n),E(o.ZMODIFIEDDATE,n),p&&m(o.ZGROUPBY)?1:0]),e.add(te.toUpperCase()),r.add(b),i.columnViews++}}if(a(`ZLISTUPDATEANSWER`))for(let e of s(`ZLISTUPDATEANSWER`,`ZKEY, ZADDED, ZCREATEDDATE, ZMODIFIEDDATE`)){let r=f(e.ZKEY).trim();r&&t.run(`INSERT OR IGNORE INTO list_update_answer (key, added, created_at, modified_at)
         VALUES (?, ?, ?, ?)`,[r,h(e.ZADDED),E(e.ZCREATEDDATE,n),E(e.ZMODIFIEDDATE,n)])}Le>0&&r.push(`${Le} column${Le===1?``:`s`} in your saved views ${Le===1?`has`:`have`} no counterpart here, so ${Le===1?`it was`:`they were`} left out of the imported views.`);for(let[t,n,i]of[[`ZJOKE`,`jokes`,`jokes are loaded from the joke file on the Jokes screen, and an import deliberately leaves your collection alone`],[`ZSUPPORTTICKET`,`support tickets`,`requests stay with the app they were sent from`],[`ZLAYOUTATTACHMENT`,`layout attachments`,`the files sit beside the database in the backup folder, and the import reads only the database. Add them again under Settings › Your Railroad › General`],[`ZLOCOPHOTOLINK`,`extra photos from the Photos tab`,`they are links to pictures in the photo library on the other device`],[`ZEBAYPURCHASE`,`eBay purchases`,`load the eBay file here to bring them in`]]){let o=a(t)?m(e.rows(`SELECT COUNT(*) AS n FROM ${t}`)[0]?.n):0;o>0&&r.push(`${o} ${n} stayed behind — ${i}.`)}let Re=a(`ZSPEEDMATCHGROUP`)?m(e.rows(`SELECT COUNT(*) AS n FROM ZSPEEDMATCHGROUP`)[0]?.n):0;return Re>0&&r.push(`${Re} speed-matched set${Re===1?``:`s`} stayed behind — the app holds them now, but they are re-made on the locomotive's DCC tab rather than imported.`),r.push(`Sessions, run history and held tracks were not carried across; the board starts fresh.`),i}const P={jobFinished:`job_finished`,jobRunning:`job_running`,jobNotRunning:`job_not_running`,trackFree:`track_free`,trackHeld:`track_held`};function F(e){if(!e)return{connector:`and`,conditions:[]};try{let t=JSON.parse(e);return{connector:t.connector===`or`?`or`:`and`,conditions:(t.conditions??[]).map(e=>({test:String(e.test??``),targetRef:String(e.targetRef??``)}))}}catch{return{connector:`and`,conditions:[]}}}function ne(e){return F(e).connector}function re(e){if(!e)return[];try{return(JSON.parse(e)??[]).map(e=>({isSelf:!!e.isSelf,targetRef:String(e.targetRef??``),makeAvailable:e.makeAvailable!==!1}))}catch{return[]}}function ie(e,t){let n=t.trim();if(!n)return e;let r=e.trim();return r?`${r}\n\n${n}`:n}const I=e=>e?`yes`:`NO`;function L(){try{return I(typeof FileSystemFileHandle<`u`&&`createSyncAccessHandle`in FileSystemFileHandle.prototype)}catch{return`unknown`}}function R(e){return[{label:`Measured on`,value:e},{label:`Secure context`,value:I(globalThis.isSecureContext)},{label:`Private file area (OPFS)`,value:I(typeof navigator?.storage?.getDirectory==`function`)},{label:`Sync file access here`,value:L()},{label:`SharedArrayBuffer`,value:I(typeof SharedArrayBuffer<`u`)},{label:`Web Workers`,value:I(typeof Worker<`u`)}]}const z=`/mrrkeeper.sqlite3`,B=`/mrrkeeper-restore-check.sqlite3`,ae=[`/mrrkeeper-before-restore-a.sqlite3`,`/mrrkeeper-before-restore-b.sqlite3`],V=`restore_undo`,H=[`lookup_value`,`location`,`locomotive`,`job`],U=self;let W=null,oe=null;async function se(){let e=performance.now(),n=await t(),r=performance.now();oe=await n.installOpfsSAHPoolVfs({name:`mrrkeeper`}),W=new oe.OpfsSAHPoolDb(z),W.exec({sql:`PRAGMA foreign_keys = ON`});let i=performance.now(),{from:a,steps:o}=G(W);return{engine:r-e,file:i-r,build:performance.now()-i,steps:o,first:a===0}}function G(e){let t=e.exec({sql:`PRAGMA user_version`,rowMode:`array`,returnValue:`resultRows`}),i=Number(t.length?t[0][0]:0),a=n.filter(e=>e.version>i);if(i===0){e.exec({sql:`BEGIN`});try{for(let t of a)e.exec({sql:t.sql});e.exec({sql:`PRAGMA user_version = ${r}`}),e.exec({sql:`COMMIT`})}catch(t){throw e.exec({sql:`ROLLBACK`}),t}return{from:i,steps:a.length}}for(let t of a){e.exec({sql:`BEGIN`});try{e.exec({sql:t.sql}),e.exec({sql:`PRAGMA user_version = ${t.version}`}),e.exec({sql:`COMMIT`})}catch(t){throw e.exec({sql:`ROLLBACK`}),t}}return{from:i,steps:a.length}}const ce=se().then(e=>U.postMessage({startup:`ready`,schemaVersion:r,timing:e}),e=>U.postMessage({startup:`failed`,error:e instanceof Error?`${e.name}: ${e.message}`:String(e),diagnostics:R(`database thread`)}));function le(){if(!W)throw Error(`The database is not open.`);return W}function K(){if(!oe)throw Error(`The database storage is not available.`);return oe}function ue(e){if(e.length<100)return!1;let t=``;for(let n=0;n<16;n++)t+=String.fromCharCode(e[n]);return t===`SQLite format 3\0`}async function q(e){e.getCapacity()-e.getFileCount()<1&&await e.addCapacity(1)}function J(){let e=le().exec({sql:`SELECT value FROM app_setting WHERE key = ?`,bind:[V],rowMode:`array`,returnValue:`resultRows`});try{let t=JSON.parse(String(e[0]?.[0]??`null`));return t&&K().getFileNames().includes(t.file)?t:null}catch{return null}}function de(e,t){try{e.unlink(t)}catch{}}async function fe(e,t){let n=ae.find(e=>e!==J()?.file);try{return await q(e),await e.importDb(n,t),await q(e),n}catch{throw de(e,n),Error(`There isn’t room to keep what’s here now for Undo Last Restore. Nothing has been changed.`)}}function pe(e,t,n){let r=new Date().toISOString();n?t.exec({sql:`INSERT OR REPLACE INTO app_setting (key, value, modified_at) VALUES (?, ?, ?)`,bind:[V,JSON.stringify({file:n,at:r}),r]}):t.exec({sql:`DELETE FROM app_setting WHERE key = ?`,bind:[V]});let i=e.getFileNames();for(let t of ae)t!==n&&i.includes(t)&&de(e,t)}function me(e){let t=new e.OpfsSAHPoolDb(z);return t.exec({sql:`PRAGMA foreign_keys = ON`}),t}function he(e){{let t=e.exec({sql:`SELECT COUNT(*) FROM sqlite_master WHERE type = 'table' AND name IN (${H.map(()=>`?`).join(`, `)})`,bind:H,rowMode:`array`,returnValue:`resultRows`});if(Number(t[0][0])!==H.length)throw Error(`That file is a database, but not an MRRKeeper backup. Nothing has been changed.`);let n=e.exec({sql:`PRAGMA user_version`,rowMode:`array`,returnValue:`resultRows`}),i=Number(n.length?n[0][0]:0);if(i>r)throw Error(`That backup was made by a newer version of MRRKeeper (its records are version ${i}, this app understands ${r}). Update the app first. Nothing has been changed.`);return i}}function Y(e){let t=new e.OpfsSAHPoolDb(B);try{return he(t)}finally{t.close()}}function X(e,t){let n=new e.OpfsSAHPoolDb(B);try{let e=he(n),r=n.exec({sql:`SELECT name FROM sqlite_master WHERE type = 'table'`,rowMode:`array`,returnValue:`resultRows`}),i=new Set(r.map(e=>String(e[0])));return{version:e,counts:t.map(e=>{if(!i.has(e))return{table:e,n:null};let t=n.exec({sql:`SELECT COUNT(*) FROM "${e}"`,rowMode:`array`,returnValue:`resultRows`});return{table:e,n:Number(t.length?t[0][0]:0)}}),layouts:i.has(`layout`)?n.exec({sql:`SELECT uuid, name, railroad_name FROM layout ORDER BY sort_order, id`,rowMode:`array`,returnValue:`resultRows`}).map(e=>({uuid:String(e[0]??``),name:String(e[1]??``),railroadName:String(e[2]??``)})):null}}finally{n.close()}}async function ge(e,t){let n=K();if(!ue(e))throw Error(`That file is not an MRRKeeper backup.`);await q(n);try{return await n.importDb(B,e),X(n,t)}finally{try{n.unlink(B)}catch{}}}async function _e(e,t){let n=K();if(!ue(e))throw Error(`That file is not an MRRKeeper backup. Pick the file a backup produced. Nothing has been changed.`);await q(n);try{await n.importDb(B,e),Y(n)}finally{try{n.unlink(B)}catch{}}let i=await n.exportFile(z),a=t?await fe(n,i):null;le().close(),W=null;let o=null;try{await n.importDb(z,e),o=me(n),G(o),pe(n,o,a),W=o}catch(e){throw o?.close(),await n.importDb(z,i),W=me(n),a&&de(n,a),Error(`That backup could not be restored, so your records were put back as they were. (${e instanceof Error?e.message:String(e)})`,{cause:e})}return r}function ve(e){return{rows:(t,n=[])=>e.exec({sql:t,bind:n,rowMode:`object`,returnValue:`resultRows`}),run:(t,n=[])=>{e.exec({sql:t,bind:n})}}}async function ye(e){let t=K(),n=le();if(!ue(e))throw Error(`That file is not a Track Runner backup. Open the backup folder, then the store folder inside it, and choose the file there. Nothing has been changed.`);await q(t);let r=null;try{await t.importDb(B,e),r=new t.OpfsSAHPoolDb(B);let i=ve(r);if(!M(i))throw Error(`That is a database, but not a Track Runner backup. Nothing has been changed.`);let a=ve(n),o=await fe(t,await t.exportFile(z)).catch(()=>null);n.exec({sql:`BEGIN`});try{let e=N(i,a);return n.exec({sql:`COMMIT`}),pe(t,n,o),e}catch(e){throw n.exec({sql:`ROLLBACK`}),o&&de(t,o),e}}finally{r?.close();try{t.unlink(B)}catch{}}}function be(e){let t=le();switch(e.op){case`exec`:return t.exec({sql:e.sql}),null;case`run`:return t.exec({sql:e.sql,bind:e.bind}),null;case`all`:return t.exec({sql:e.sql,bind:e.bind,rowMode:`object`,returnValue:`resultRows`});case`scalar`:{let n=t.exec({sql:e.sql,bind:e.bind,rowMode:`array`,returnValue:`resultRows`});return n.length?n[0][0]:void 0}default:throw Error(`Unsupported database operation: ${e.op}`)}}async function Z(e){if(e.op===`export`)return le(),K().exportFile(z);if(e.op===`import`){if(!e.bytes)throw Error(`No file was handed over to restore.`);return _e(e.bytes,Number(e.bind[0])!==0)}if(e.op===`undo-info`)return J()?.at??null;if(e.op===`undo-bytes`){let e=J();if(!e)throw Error(`There is no earlier copy to go back to.`);return K().exportFile(e.file)}if(e.op===`import-track-runner`){if(!e.bytes)throw Error(`No file was handed over to import.`);return ye(e.bytes)}if(e.op===`peek`){if(!e.bytes)throw Error(`No file was handed over to count.`);return ge(e.bytes,e.bind.map(e=>String(e)))}return be(e)}let xe=ce;U.addEventListener(`message`,e=>{let t=e.data;xe=xe.then(async()=>{try{let e=performance.now(),n=await Z(t),r=performance.now()-e;U.postMessage({id:t.id,ok:!0,result:n,...r>=1e3?{slowMs:r}:{}})}catch(e){U.postMessage({id:t.id,ok:!1,error:e instanceof Error?e.message:String(e)})}})});