// Optimistic concurrency across serverless instances. No customer data is static.
export function storage(blob) {
  const priv = {access:'private'}
  const read = async key => {
    const file = await blob.get(key,{...priv,useCache:false})
    if (!file) return null
    if (file.statusCode !== 200 || !file.blob.etag) throw Error('Storage unavailable')
    return {etag:file.blob.etag, value:await new Response(file.stream).json()}
  }
  return {
    async load(key){return (await read(key))?.value},
    async update(key,fn){
      for(let attempt=0;attempt<5;attempt++){
        const saved=await read(key)
        const {data,result}=await fn(saved?.value)
        if(data===undefined)return result
        try{
          await blob.put(key,JSON.stringify(data),{
            ...priv,contentType:'application/json',addRandomSuffix:false,
            ...(saved?{allowOverwrite:true,ifMatch:saved.etag}:{allowOverwrite:false})
          })
          return result
        }catch(error){
          if(!/precondition|already exists|etag mismatch/i.test(error.name+' '+error.message))throw error
          await new Promise(resolve=>setTimeout(resolve,40*(attempt+1)))
        }
      }
      throw Error('Conflicting update')
    },
    async putAttachment(id,bytes,type){
      return blob.put('private/requests/'+id,bytes,{...priv,addRandomSuffix:false,contentType:type})
    },
    async attachment(id){
      const f=await blob.get('private/requests/'+id,{...priv,useCache:false})
      if(f?.statusCode!==200)return new Response('Missing file',{status:404})
      const ext={'image/jpeg':'jpg','image/webp':'webp','image/png':'png','video/mp4':'mp4','video/webm':'webm'}[f.blob.contentType]||'bin'
      return new Response(f.stream,{headers:{'Content-Type':'application/octet-stream','Content-Disposition':'attachment; filename="request.'+ext+'"','X-Content-Type-Options':'nosniff','Cache-Control':'private,no-store'}})
    },
    async photo(id,bytes,type){
      return blob.put('images/'+id,bytes,{...priv,addRandomSuffix:false,contentType:type})
    },
    async image(id){
      const file=await blob.get('images/'+id,priv)
      return file?.statusCode===200?new Response(file.stream,{headers:{
        'Content-Type':file.blob.contentType,'Cache-Control':'public,max-age=86400',
        'X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'"
      }}):new Response('Missing image',{status:404})
    }
  }
}
