
const Skeleton: React.FC = () => (
  <div className="panel post-card anim-cardIn" aria-hidden>
    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8}}>
      <div style={{display:'flex', gap:10, alignItems:'center'}}>
        <div className="skeleton" style={{width:32, height:32, borderRadius:999}} />
        <div>
          <div className="skeleton" style={{width:120, height:12}} />
          <div className="skeleton" style={{width:80, height:10, marginTop:6}} />
        </div>
      </div>
      <div className="skeleton" style={{width:60, height:20, borderRadius:999}} />
    </div>
    <div className="skeleton" style={{height:12}} />
    <div className="skeleton" style={{height:12, width:'70%', marginTop:8}} />
    <div style={{display:'flex', gap:10, marginTop:12}}>
      <div className="skeleton" style={{width:70, height:34}} />
      <div className="skeleton" style={{width:100, height:34}} />
    </div>
  </div>
)
export default Skeleton
