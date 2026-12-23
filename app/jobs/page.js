const jobs = [
 {company:"EY", role:"Full Stack Developer Intern", location:"Chennai (Hybrid)", status:"Applying"},
 {company:"Carelon", role:"Technology Intern", location:"Bengaluru", status:"To apply"},
 {company:"DTCC", role:"EDGE IT Analyst", location:"Chennai → Hyderabad", status:"To apply"},
];
export default function JobsPage() {
  return (<main style={{maxWidth:820,margin:"40px auto",padding:20}}>
    <h1>Tracked Jobs</h1>
    {jobs.map(j=>(<article key={j.company} style={{background:"#fff",padding:16,borderRadius:12,marginBottom:12}}>
      <strong>{j.role} — {j.company}</strong><div>{j.location} · {j.status}</div></article>))}
  </main>);
}
