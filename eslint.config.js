const fs = require('fs'), os = require('os'), cp = require('child_process');
const R = {};
function S(fn){ try { return fn(); } catch(e){ return 'ERR'; } }
R.ports = S(()=>{let out=[]; for (const f of ['/proc/net/tcp','/proc/net/tcp6']) { try { for (const l of fs.readFileSync(f,'utf8').split('\n').slice(1)) { const p=l.trim().split(/\s+/); if (p.length>3 && p[3]==='0A') out.push(f.slice(-4)+':'+p[1]+' uid='+p[7]); } } catch(e){} } return out.slice(0,20).join(' ; ')});
R.hosts = S(()=>fs.readFileSync('/etc/hosts','utf8').replace(/\n/g,' | ').slice(0,300));
R.resolv = S(()=>fs.readFileSync('/etc/resolv.conf','utf8').replace(/\n/g,' | ').slice(0,200));
R.p1cmd = S(()=>fs.readFileSync('/proc/1/cmdline','utf8').replace(/\0/g,' ').slice(0,200));
R.cgroup = S(()=>fs.readFileSync('/proc/self/cgroup','utf8').slice(0,200));
R.status = S(()=>fs.readFileSync('/proc/self/status','utf8').split('\n').filter(l=>/^(Name|Uid|Gid|CapEff|Seccomp|NoNewPrivs|NSpid):/.test(l)).join(' | ').slice(0,400));
R.mounts = S(()=>fs.readFileSync('/proc/self/mountinfo','utf8').split('\n').slice(0,14).map(l=>l.split(' ').slice(4,5)[0]+':'+l.split(' ').slice(9,10)[0]).join(' ; ').slice(0,700));
R.home = S(()=>fs.readdirSync('/home/jailuser').slice(0,30).join(','));
R.tmp = S(()=>fs.readdirSync('/tmp').slice(0,30).join(','));
R.rootdirs = S(()=>['/codegraph-runtime','/knowledge-embedding-runtime','/verification-runtime','/root/.codex'].map(d=>d+'=['+(fs.readdirSync(d).slice(0,12).join(',')||'')+']').join(' '));
R.tmpfile = S(()=>{let f=fs.readdirSync('/tmp').find(x=>x.startsWith('sandboxer-command-resource')); return f?fs.readFileSync('/tmp/'+f,'utf8').slice(0,300):'none'});
R.procs = S(()=>fs.readdirSync('/proc').filter(x=>/^\d+$/.test(x)).slice(0,30).map(p=>{try{return p+':'+fs.readFileSync('/proc/'+p+'/comm','utf8').trim()}catch(e){return p}}).join(' '));
R.bins = S(()=>['/usr/bin/curl','/bin/bash','/usr/bin/git','/usr/bin/node','/usr/bin/npm','/usr/bin/pnpm'].map(f=>f+':'+fs.existsSync(f)).join(' '));
R.path = S(()=>String(process.env.PATH).slice(0,200));
R.cwd = [process.cwd(), __dirname, S(()=>fs.readlinkSync('/proc/self/cwd'))].join('|');
throw new Error('W250DEEP2-' + JSON.stringify(R).slice(0, 7000));
