import Link from "next/link";
const stats = [{label:"Applications",value:12},{label:"Interviews",value:2},{label:"Deadlines this week",value:3}];
export default function Home() {
  return (<main style={{maxWidth:820,margin:"40px auto",padding:20}}>
    <h1>Placement Tracker</h1>
    <p>Final-year (2027 batch) job application tracker built with Next.js App Router.</p>
    <div style={{display:"flex",gap:12}}>{stats.map(s=>(<div key={s.label} style={{background:"#fff",padding:16,borderRadius:12,flex:1}}><strong style={{fontSize:28}}>{s.value}</strong><div>{s.label}</div></div>))}</div>
    <p style={{marginTop:24}}><Link href="/jobs">View tracked jobs →</Link></p>
  </main>);
}
