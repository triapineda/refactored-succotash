export default function Home(){
  return (
    <main style={{display:'grid',placeItems:'center',minHeight:'100vh',background:'#fff',color:'#111',fontFamily:'system-ui'}}>
      <div style={{textAlign:'center'}}>
        <h1 style={{marginBottom:8}}>Notion IG Grid</h1>
        <p><a href="/feed.html" style={{color:'#2563eb',textDecoration:'underline'}}>Open the grid</a></p>
        <p style={{opacity:.7, marginTop:8}}>Set NOTION_TOKEN + NOTION_DATABASE_ID in Vercel → redeploy.</p>
      </div>
    </main>
  );
}
