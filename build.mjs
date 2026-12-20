import {readFileSync as read,writeFileSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import {build} from 'esbuild'
const result=await build({entryPoints:['ks.js'],write:false,bundle:true,minify:true})
const data=gzipSync(read('ks.glb'),{level:3}).toString('base64')
writeFileSync('Station.html',read('ksui','utf8')+'<script id="data" type="application/octet-stream">'+data+'</script><script>'+result.outputFiles[0].text+'</script><!--'+read('THREE-LICENSE.txt','utf8')+'-->')
