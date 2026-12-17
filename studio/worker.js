'use strict'
const base=new URL('./',self.location.href)
const report=self.postMessage.bind(self)
const phase=status=>report({status})
let last=-1
async function python(src){
 phase('Loading Python…')
 importScripts('python/pyodide.js')
 const py=await loadPyodide({indexURL:new URL('python/',base).href})
 py.globals.set('_source',src)
 py.runPython(`
import io, sys, traceback
_code = compile(_source, 'solution.py', 'exec')
class _Output(io.StringIO):
    def write(self, text):
        if self.tell() + len(text) > 65536:
            raise ValueError('Output exceeds 64 KB')
        return super().write(text)
def _run(text):
    streams = sys.stdin, sys.stdout, sys.stderr
    sys.stdin, sys.stdout, sys.stderr = io.StringIO(text), _Output(), _Output()
    try:
        try:
            exec(_code, {'__name__':'__main__', '__file__':'solution.py'})
        except SystemExit as exc:
            if exc.code not in (None, 0):
                raise RuntimeError('Exit code: ' + str(exc.code))
        return [sys.stdout.getvalue(),sys.stderr.getvalue(),False]
    except BaseException:
        return ['',traceback.format_exc(),True]
    finally:
        sys.stdin, sys.stdout, sys.stderr = streams
`)
 const run=py.globals.get('_run')
 return input=>{
  const result=run(input)
  try{let [out,err,failed]=result.toJs();return {out,err,failed}}finally{result.destroy()}
 }
}
async function clang(lang,src){
 phase('Loading Clang…')
 importScripts('clang.js')
 const compiler=await self.clangWasm.createCompiler(lang,{baseUrl:new URL('clang/',base).href,std:lang==='cpp'?'gnu++17':'gnu11',compileArgs:['-O0'],onProgress:f=>{let v=Math.floor(f*100);if(v>last){last=v;phase('Loading Clang · '+v+'%')}}})
 return async input=>{
   const r=await compiler.run(src,input)
   if(r.exitCode===null||r.errors.length)throw Error(r.errors.join('\n')||'Compilation failed')
   return {out:r.stdout,err:r.stderr,failed:r.exitCode!==0}
 }
}
self.onmessage=async({data:{src,inputs,lang,submit}})=>{
 try{
  const run=lang==='py'?await python(src):await clang(lang,src)
  const results=[]
  for(const input of inputs){
   phase(submit?'Running hidden case '+(results.length+1)+' of '+inputs.length+'…':'Running custom input…')
   let result=await run(input)
   if(!submit){report({custom:(result.out+result.err).slice(0,65536),failed:result.failed});return}
   results.push(result.failed?null:result.out.trim().slice(0,128))
  }
  report({results})
 }catch(e){report({error:String(e.message||e).slice(0,5000)})}
}
