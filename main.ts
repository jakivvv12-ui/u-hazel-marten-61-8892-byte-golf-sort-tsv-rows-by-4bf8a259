import fs from'fs'
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
let f=fs.readdirSync(I)[0],r=(fs.readFileSync(I+'/'+f)+'').split('\n'),K=s=>s.split('\t')[1].replace(/\d+/g,d=>d.padStart(99,0))
r.pop()
r.sort((a,b)=>(a=K(a))<(b=K(b))?-1:a>b)
fs.mkdirSync(O,{recursive:!0})
fs.writeFileSync(O+'/'+f.slice(0,-2)+'out',r.join('\n')+'\n')
