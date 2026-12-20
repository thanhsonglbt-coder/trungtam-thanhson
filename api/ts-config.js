export default function handler(req,res){
  res.setHeader('Cache-Control','no-store');
  const url=process.env.TS_SUPABASE_URL||'', key=process.env.TS_SUPABASE_PUBLISHABLE_KEY||'';
  if(!url&&!key)return res.status(200).json({mode:'local'});
  if(!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(url)||!/^sb_publishable_[A-Za-z0-9_-]+$/.test(key))
    return res.status(503).json({error:'Invalid configuration'});
  return res.status(200).json({mode:'cloud',url:url.replace(/\/$/,''),key});
}
