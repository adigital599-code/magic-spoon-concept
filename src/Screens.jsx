// App screens from the canvas, drawn in units of --k so they scale with any phone size
const cl = x => Math.max(0, Math.min(1, x))
const ease = x => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
const money = (n, d = 0) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })
const CATS = [['Groceries', 520, 0.65], ['Dining', 384, 0.8], ['Transport', 210, 0.42], ['Shopping', 728, 0.91]]

function values(i, t) {
  const e = ease(cl(t * (i === 1 ? 1.8 : i === 6 ? 1.4 : 1.6)))
  return {
    balance: '$' + money(12480.5 * e, 2),
    amount: '$' + Math.round(250 * e), sentO: { opacity: cl((t - 0.62) / 0.13) },
    fxFrom: '$' + money(1000 * e, 2), fxTo: '€' + money(921.4 * e, 2),
    vcardStyle: { top: 'calc(50*var(--k))', transform: `translateY(calc(${(1 - e) * 140}*var(--k)))`, opacity: e },
    points: money(Math.round(2480 * e)) + ' pts', pointsBar: { width: 62 * e + '%' },
    saved: '$' + money(3400 * e), saveBar: { width: 68 * e + '%' },
    spent: '$' + money(1842 * e), spentBar: { width: 74 * e + '%' },
    cats: CATS.map(c => ({ name: c[0], amt: '$' + money(c[1] * e), bar: { width: c[2] * e * 100 + '%', background: c[2] > 0.85 ? '#1D1F11' : '#AAD1EE' } })),
    chartDash: 1 - e, chartFill: 0.35 * e,
  }
}
const Home = ({ v }) => (
<div className="scr">
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
<div style={{display:'flex',alignItems:'center',gap:'calc(8*var(--k))'}}><div style={{width:'calc(30*var(--k))',height:'calc(30*var(--k))',borderRadius:'50%',background:'#AAD1EE',fontSize:'calc(11*var(--k))',fontWeight:'700',display:'flex',alignItems:'center',justifyContent:'center'}}>AM</div><span style={{fontSize:'calc(13*var(--k))',fontWeight:'600'}}>Hi, Alex</span></div>
<svg style={{width:'calc(20*var(--k))',height:'calc(20*var(--k))'}} viewBox="0 0 24 24" fill="none" stroke="#1D1F11" strokeWidth="1.8" aria-hidden="true"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path><path d="M10 21h4"></path></svg>
</div>
<div style={{display:'flex',flexDirection:'column',gap:'0'}}><span className="cap" style={{fontSize:'calc(9*var(--k))',color:'#5D5D49'}}>Total balance</span><span style={{fontSize:'calc(36*var(--k))',fontWeight:'800',letterSpacing:'-0.05em'}}>{v.balance}</span></div>
<div style={{display:'flex',gap:'calc(8*var(--k))'}}><span style={{flex:'1',textAlign:'center',padding:'calc(11*var(--k)) 0',borderRadius:'99em',background:'#1D1F11',color:'#FFFFFF',fontSize:'calc(12*var(--k))',fontWeight:'600'}}>Add money</span><span style={{flex:'1',textAlign:'center',padding:'calc(11*var(--k)) 0',borderRadius:'99em',background:'#AAD1EE',fontSize:'calc(12*var(--k))',fontWeight:'600'}}>Send</span></div>
<div style={{position:'relative',height:'calc(146*var(--k))',borderRadius:'calc(14*var(--k))',background:'#AAD1EE',padding:'calc(16*var(--k))',boxSizing:'border-box',display:'flex',flexDirection:'column',justifyContent:'space-between',overflow:'hidden'}}><span style={{position:'relative',fontWeight:'800',fontSize:'calc(18*var(--k))',letterSpacing:'-0.04em'}}>nuvo</span><span style={{position:'relative',fontSize:'calc(12*var(--k))',fontWeight:'600'}}>•••• 4821</span></div>
<span style={{fontSize:'calc(13*var(--k))',fontWeight:'700',marginTop:'calc(2*var(--k))'}}>Recent</span>
<div style={{display:'flex',flexDirection:'column',gap:'calc(10*var(--k))',fontSize:'calc(12*var(--k))'}}>
<div style={{display:'flex',alignItems:'center',gap:'calc(10*var(--k))'}}><div style={{width:'calc(32*var(--k))',height:'calc(32*var(--k))',borderRadius:'50%',background:'#ECEAE1',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'700',fontSize:'calc(11*var(--k))'}}>CL</div><div style={{flex:'1',display:'flex',flexDirection:'column'}}><span style={{fontWeight:'600'}}>Coffee Lab</span><span style={{color:'#5D5D49',fontSize:'calc(10*var(--k))'}}>Today · Food</span></div><span style={{fontWeight:'700'}}>-$4.80</span></div>
<div style={{display:'flex',alignItems:'center',gap:'calc(10*var(--k))'}}><div style={{width:'calc(32*var(--k))',height:'calc(32*var(--k))',borderRadius:'50%',background:'#AAD1EE',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'700',fontSize:'calc(11*var(--k))'}}>SL</div><div style={{flex:'1',display:'flex',flexDirection:'column'}}><span style={{fontWeight:'600'}}>Salary</span><span style={{color:'#5D5D49',fontSize:'calc(10*var(--k))'}}>Yesterday · Income</span></div><span style={{fontWeight:'700'}}>+$3,200.00</span></div>
<div style={{display:'flex',alignItems:'center',gap:'calc(10*var(--k))'}}><div style={{width:'calc(32*var(--k))',height:'calc(32*var(--k))',borderRadius:'50%',background:'#ECEAE1',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'700',fontSize:'calc(11*var(--k))'}}>MT</div><div style={{flex:'1',display:'flex',flexDirection:'column'}}><span style={{fontWeight:'600'}}>Metro card</span><span style={{color:'#5D5D49',fontSize:'calc(10*var(--k))'}}>Mon · Transport</span></div><span style={{fontWeight:'700'}}>-$25.00</span></div>
</div>
</div>
)
const Send = ({ v }) => (
<div className="scr">
<span style={{fontSize:'calc(22*var(--k))',fontWeight:'800',letterSpacing:'-0.04em'}}>Send money</span>
<div style={{display:'flex',justifyContent:'space-between'}}>
<div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'calc(4*var(--k))',fontSize:'calc(10*var(--k))',fontWeight:'600'}}><div style={{width:'calc(44*var(--k))',height:'calc(44*var(--k))',borderRadius:'50%',background:'#AAD1EE',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'700',fontSize:'calc(13*var(--k))',boxShadow:'0 0 0 calc(3*var(--k)) #FFFFFF,0 0 0 calc(5*var(--k)) #1D1F11'}}>SK</div>Sara</div>
<div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'calc(4*var(--k))',fontSize:'calc(10*var(--k))'}}><div style={{width:'calc(44*var(--k))',height:'calc(44*var(--k))',borderRadius:'50%',background:'#ECEAE1',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'700',fontSize:'calc(13*var(--k))'}}>OH</div>Omar</div>
<div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'calc(4*var(--k))',fontSize:'calc(10*var(--k))'}}><div style={{width:'calc(44*var(--k))',height:'calc(44*var(--k))',borderRadius:'50%',background:'#ECEAE1',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'700',fontSize:'calc(13*var(--k))'}}>LN</div>Lina</div>
<div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'calc(4*var(--k))',fontSize:'calc(10*var(--k))'}}><div style={{width:'calc(44*var(--k))',height:'calc(44*var(--k))',borderRadius:'50%',background:'#ECEAE1',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'700',fontSize:'calc(13*var(--k))'}}>AJ</div>Ali</div>
</div>
<div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'calc(6*var(--k))',marginTop:'calc(6*var(--k))'}}><span className="cap" style={{fontSize:'calc(9*var(--k))',color:'#5D5D49'}}>To Sara K.</span><span style={{fontSize:'calc(54*var(--k))',fontWeight:'800',letterSpacing:'-0.06em'}}>{v.amount}</span><span style={{fontSize:'calc(11*var(--k))',fontWeight:'600',padding:'calc(6*var(--k)) calc(12*var(--k))',borderRadius:'99em',background:'#DAD9D2'}}>Dinner split</span></div>
<div style={{display:'grid',gridTemplateColumns:'repeat(3, minmax(0, 1fr))',gap:'calc(4*var(--k))',fontSize:'calc(18*var(--k))',fontWeight:'600',textAlign:'center'}}>
<span style={{padding:'calc(7*var(--k)) 0'}}>1</span><span style={{padding:'calc(7*var(--k)) 0'}}>2</span><span style={{padding:'calc(7*var(--k)) 0'}}>3</span><span style={{padding:'calc(7*var(--k)) 0'}}>4</span><span style={{padding:'calc(7*var(--k)) 0'}}>5</span><span style={{padding:'calc(7*var(--k)) 0'}}>6</span><span style={{padding:'calc(7*var(--k)) 0'}}>7</span><span style={{padding:'calc(7*var(--k)) 0'}}>8</span><span style={{padding:'calc(7*var(--k)) 0'}}>9</span><span style={{padding:'calc(7*var(--k)) 0'}}>.</span><span style={{padding:'calc(7*var(--k)) 0'}}>0</span><span style={{padding:'calc(7*var(--k)) 0'}}>⌫</span>
</div>
<span style={{textAlign:'center',padding:'calc(13*var(--k)) 0',borderRadius:'99em',background:'#1D1F11',color:'#FFFFFF',fontSize:'calc(13*var(--k))',fontWeight:'600'}}>Send now</span>
<div style={{position:'absolute',inset:'0',background:'#AAD1EE',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'calc(12*var(--k))',...v.sentO}}>
<svg style={{width:'calc(72*var(--k))',height:'calc(72*var(--k))',position:'relative'}} viewBox="0 0 24 24" fill="none" stroke="#1D1F11" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M7.5 12.5l3 3 6-6.5"></path></svg>
<span style={{position:'relative',fontSize:'calc(26*var(--k))',fontWeight:'800',letterSpacing:'-0.04em'}}>$250 sent</span>
<span style={{position:'relative',fontSize:'calc(12*var(--k))',fontWeight:'500'}}>Sara got it instantly</span>
</div>
</div>
)
const Exchange = ({ v }) => (
<div className="scr">
<span style={{fontSize:'calc(22*var(--k))',fontWeight:'800',letterSpacing:'-0.04em'}}>Exchange</span>
<div style={{position:'relative',display:'flex',flexDirection:'column',gap:'calc(6*var(--k))'}}>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'calc(14*var(--k))',borderRadius:'calc(14*var(--k))',background:'#ECEAE1'}}><div style={{display:'flex',flexDirection:'column',gap:'calc(2*var(--k))'}}><span className="cap" style={{fontSize:'calc(9*var(--k))',color:'#5D5D49'}}>You send</span><span style={{fontSize:'calc(24*var(--k))',fontWeight:'800',letterSpacing:'-0.04em'}}>{v.fxFrom}</span></div><span style={{fontSize:'calc(12*var(--k))',fontWeight:'700',padding:'calc(6*var(--k)) calc(10*var(--k))',borderRadius:'99em',background:'#FFFFFF'}}>USD</span></div>
<div style={{position:'absolute',left:'50%',top:'50%',width:'calc(32*var(--k))',height:'calc(32*var(--k))',margin:'calc(-16*var(--k)) 0 0 calc(-16*var(--k))',borderRadius:'50%',background:'#1D1F11',display:'flex',alignItems:'center',justifyContent:'center'}}><svg style={{width:'calc(16*var(--k))',height:'calc(16*var(--k))'}} viewBox="0 0 24 24" fill="none" stroke="#AAD1EE" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"></path></svg></div>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'calc(14*var(--k))',borderRadius:'calc(14*var(--k))',background:'#AAD1EE'}}><div style={{display:'flex',flexDirection:'column',gap:'calc(2*var(--k))'}}><span className="cap" style={{fontSize:'calc(9*var(--k))'}}>They get</span><span style={{fontSize:'calc(24*var(--k))',fontWeight:'800',letterSpacing:'-0.04em'}}>{v.fxTo}</span></div><span style={{fontSize:'calc(12*var(--k))',fontWeight:'700',padding:'calc(6*var(--k)) calc(10*var(--k))',borderRadius:'99em',background:'#FFFFFF'}}>EUR</span></div>
</div>
<span style={{fontSize:'calc(11*var(--k))',color:'#5D5D49',textAlign:'center'}}>1 USD = 0.9214 EUR · rate shown before you pay</span>
<span style={{fontSize:'calc(13*var(--k))',fontWeight:'700',marginTop:'calc(4*var(--k))'}}>Your currencies</span>
<div style={{display:'flex',flexDirection:'column',gap:'calc(9*var(--k))',fontSize:'calc(12*var(--k))'}}>
<div style={{display:'flex',alignItems:'center',gap:'calc(10*var(--k))'}}><div style={{width:'calc(30*var(--k))',height:'calc(30*var(--k))',borderRadius:'50%',background:'#ECEAE1',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'700',fontSize:'calc(10*var(--k))'}}>USD</div><span style={{flex:'1',fontWeight:'600'}}>US Dollar</span><span style={{fontWeight:'700'}}>$8,240.10</span></div>
<div style={{display:'flex',alignItems:'center',gap:'calc(10*var(--k))'}}><div style={{width:'calc(30*var(--k))',height:'calc(30*var(--k))',borderRadius:'50%',background:'#AAD1EE',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'700',fontSize:'calc(10*var(--k))'}}>EUR</div><span style={{flex:'1',fontWeight:'600'}}>Euro</span><span style={{fontWeight:'700'}}>€1,512.00</span></div>
<div style={{display:'flex',alignItems:'center',gap:'calc(10*var(--k))'}}><div style={{width:'calc(30*var(--k))',height:'calc(30*var(--k))',borderRadius:'50%',background:'#ECEAE1',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'700',fontSize:'calc(10*var(--k))'}}>GBP</div><span style={{flex:'1',fontWeight:'600'}}>British Pound</span><span style={{fontWeight:'700'}}>£640.25</span></div>
<div style={{display:'flex',alignItems:'center',gap:'calc(10*var(--k))'}}><div style={{width:'calc(30*var(--k))',height:'calc(30*var(--k))',borderRadius:'50%',background:'#ECEAE1',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'700',fontSize:'calc(10*var(--k))'}}>AED</div><span style={{flex:'1',fontWeight:'600'}}>UAE Dirham</span><span style={{fontWeight:'700'}}>AED 920.00</span></div>
</div>
<span style={{textAlign:'center',padding:'calc(13*var(--k)) 0',borderRadius:'99em',background:'#1D1F11',color:'#FFFFFF',fontSize:'calc(13*var(--k))',fontWeight:'600',marginTop:'auto'}}>Exchange now</span>
</div>
)
const Cards = ({ v }) => (
<div className="scr">
<span style={{fontSize:'calc(22*var(--k))',fontWeight:'800',letterSpacing:'-0.04em'}}>Cards</span>
<div style={{position:'relative',height:'calc(200*var(--k))'}}>
<div style={{position:'absolute',left:'calc(14*var(--k))',right:'calc(14*var(--k))',top:'0',height:'calc(150*var(--k))',borderRadius:'calc(14*var(--k))',background:'#1D1F11',color:'#FFFFFF',padding:'calc(14*var(--k))',boxSizing:'border-box',display:'flex',justifyContent:'space-between'}}><span style={{fontWeight:'800',fontSize:'calc(16*var(--k))'}}>nuvo</span><span className="cap" style={{fontSize:'calc(9*var(--k))'}}>Metal</span></div>
<div style={{position:'absolute',left:'0',right:'0',height:'calc(150*var(--k))',borderRadius:'calc(14*var(--k))',background:'#AAD1EE',padding:'calc(14*var(--k))',boxSizing:'border-box',display:'flex',flexDirection:'column',justifyContent:'space-between',overflow:'hidden',...v.vcardStyle}}><div style={{position:'relative',display:'flex',justifyContent:'space-between'}}><span style={{fontWeight:'800',fontSize:'calc(16*var(--k))'}}>nuvo</span><span className="cap" style={{fontSize:'calc(9*var(--k))'}}>Virtual · Online</span></div><span style={{position:'relative',fontSize:'calc(12*var(--k))',fontWeight:'600'}}>•••• 7710</span></div>
</div>
<div style={{display:'flex',gap:'calc(8*var(--k))'}}><span style={{flex:'1',textAlign:'center',padding:'calc(11*var(--k)) 0',borderRadius:'99em',background:'#1D1F11',color:'#FFFFFF',fontSize:'calc(12*var(--k))',fontWeight:'600'}}>Add to Wallet</span><span style={{flex:'1',textAlign:'center',padding:'calc(11*var(--k)) 0',borderRadius:'99em',border:'calc(1.5*var(--k)) dashed #1D1F11',fontSize:'calc(12*var(--k))',fontWeight:'600'}}>+ New virtual</span></div>
<div style={{display:'flex',flexDirection:'column',gap:'calc(8*var(--k))',padding:'calc(14*var(--k))',borderRadius:'calc(14*var(--k))',background:'#ECEAE1'}}>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline'}}><span style={{fontSize:'calc(13*var(--k))',fontWeight:'700'}}>Reward points</span><span style={{fontSize:'calc(20*var(--k))',fontWeight:'800',letterSpacing:'-0.04em'}}>{v.points}</span></div>
<div style={{height:'calc(8*var(--k))',borderRadius:'99em',background:'#D6D4CA',overflow:'hidden'}}><div style={{height:'calc(8*var(--k))',borderRadius:'99em',background:'#1D1F11',...v.pointsBar}}></div></div>
<span style={{fontSize:'calc(10*var(--k))',color:'#5D5D49'}}>Swap points for flights, stays or cashback</span>
</div>
<div style={{display:'flex',justifyContent:'space-between',fontSize:'calc(12*var(--k))',padding:'0 calc(2*var(--k))'}}><span>Disposable card for online shops</span><span style={{fontWeight:'700'}}>On</span></div>
</div>
)
const Savings = ({ v }) => (
<div className="scr">
<span style={{fontSize:'calc(22*var(--k))',fontWeight:'800',letterSpacing:'-0.04em'}}>Savings</span>
<div style={{position:'relative',padding:'calc(16*var(--k))',borderRadius:'calc(16*var(--k))',background:'#AAD1EE',overflow:'hidden',display:'flex',flexDirection:'column',gap:'calc(10*var(--k))'}}>
<span className="cap" style={{position:'relative',fontSize:'calc(9*var(--k))'}}>Goal · Trip to Tokyo</span>
<span style={{position:'relative',fontSize:'calc(32*var(--k))',fontWeight:'800',letterSpacing:'-0.05em'}}>{v.saved}</span>
<span style={{position:'relative',fontSize:'calc(11*var(--k))'}}>of $5,000</span>
<div style={{position:'relative',height:'calc(10*var(--k))',borderRadius:'99em',background:'rgba(255,255,255,.6)',overflow:'hidden'}}><div style={{height:'calc(10*var(--k))',borderRadius:'99em',background:'#1D1F11',...v.saveBar}}></div></div>
</div>
<div style={{display:'flex',flexDirection:'column',borderRadius:'calc(14*var(--k))',background:'#ECEAE1',padding:'calc(4*var(--k)) calc(14*var(--k))',fontSize:'calc(12*var(--k))'}}>
<div style={{display:'flex',justifyContent:'space-between',padding:'calc(11*var(--k)) 0',borderBottom:'calc(1*var(--k)) solid #D6D4CA'}}><span>Round up every purchase</span><span style={{fontWeight:'700'}}>On</span></div>
<div style={{display:'flex',justifyContent:'space-between',padding:'calc(11*var(--k)) 0',borderBottom:'calc(1*var(--k)) solid #D6D4CA'}}><span>Auto-save on payday</span><span style={{fontWeight:'700'}}>$200</span></div>
<div style={{display:'flex',justifyContent:'space-between',padding:'calc(11*var(--k)) 0'}}><span>Interest, paid daily</span><span style={{fontWeight:'700'}}>[RATE]% AER</span></div>
</div>
<div style={{display:'flex',gap:'calc(8*var(--k))'}}>
<div style={{flex:'1',padding:'calc(12*var(--k))',borderRadius:'calc(14*var(--k))',background:'#ECEAE1',display:'flex',flexDirection:'column',gap:'calc(2*var(--k))'}}><span style={{fontSize:'calc(10*var(--k))',color:'#5D5D49'}}>Rainy day</span><span style={{fontSize:'calc(15*var(--k))',fontWeight:'800'}}>$1,250</span></div>
<div style={{flex:'1',padding:'calc(12*var(--k))',borderRadius:'calc(14*var(--k))',background:'#ECEAE1',display:'flex',flexDirection:'column',gap:'calc(2*var(--k))'}}><span style={{fontSize:'calc(10*var(--k))',color:'#5D5D49'}}>New laptop</span><span style={{fontSize:'calc(15*var(--k))',fontWeight:'800'}}>$860</span></div>
</div>
</div>
)
const Budget = ({ v }) => (
<div className="scr">
<span style={{fontSize:'calc(22*var(--k))',fontWeight:'800',letterSpacing:'-0.04em'}}>Budget</span>
<div style={{display:'flex',flexDirection:'column',gap:'calc(6*var(--k))',padding:'calc(16*var(--k))',borderRadius:'calc(16*var(--k))',background:'#1D1F11',color:'#FFFFFF'}}>
<span className="cap" style={{fontSize:'calc(9*var(--k))',color:'#B8B6A3'}}>Spent this month</span>
<span style={{fontSize:'calc(30*var(--k))',fontWeight:'800',letterSpacing:'-0.05em'}}>{v.spent}</span>
<div style={{height:'calc(8*var(--k))',borderRadius:'99em',background:'#2C2E18',overflow:'hidden'}}><div style={{height:'calc(8*var(--k))',borderRadius:'99em',background:'#AAD1EE',...v.spentBar}}></div></div>
<span style={{fontSize:'calc(10*var(--k))',color:'#B8B6A3'}}>$658 left of your $2,500 budget</span>
</div>
<span style={{fontSize:'calc(13*var(--k))',fontWeight:'700'}}>By category</span>
<div style={{display:'flex',flexDirection:'column',gap:'calc(12*var(--k))',fontSize:'calc(12*var(--k))'}}>
{v.cats.map(c => 
<div key={c.name} style={{display:'flex',flexDirection:'column',gap:'calc(5*var(--k))'}}><div style={{display:'flex',justifyContent:'space-between'}}><span style={{fontWeight:'600'}}>{c.name}</span><span style={{fontWeight:'700'}}>{c.amt}</span></div><div style={{height:'calc(6*var(--k))',borderRadius:'99em',background:'#ECEAE1',overflow:'hidden'}}><div style={{height:'calc(6*var(--k))',borderRadius:'99em',...c.bar}}></div></div></div>
)}
</div>
<div style={{display:'flex',alignItems:'center',gap:'calc(8*var(--k))',padding:'calc(10*var(--k)) calc(12*var(--k))',borderRadius:'calc(12*var(--k))',background:'#DAD9D2',fontSize:'calc(11*var(--k))'}}><svg style={{width:'calc(16*var(--k))',height:'calc(16*var(--k))'}} viewBox="0 0 24 24" fill="none" stroke="#1D1F11" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 8v5M12 16h.01"></path></svg>Dining is 80% used with 9 days to go</div>
</div>
)
const Invest = ({ v }) => (
<div className="scr">
<span style={{fontSize:'calc(22*var(--k))',fontWeight:'800',letterSpacing:'-0.04em'}}>Invest</span>
<div style={{display:'flex',flexDirection:'column',gap:'calc(2*var(--k))'}}><span className="cap" style={{fontSize:'calc(9*var(--k))',color:'#5D5D49'}}>Portfolio</span><span style={{fontSize:'calc(32*var(--k))',fontWeight:'800',letterSpacing:'-0.05em'}}>$6,210.44</span><span style={{fontSize:'calc(11*var(--k))',fontWeight:'700'}}>+$146.20 this month</span></div>
<svg style={{width:'calc(264*var(--k))',height:'calc(110*var(--k))'}} viewBox="0 0 264 110" role="img" aria-label="Portfolio value rising over the month"><path d="M0 92 L24 86 L48 90 L72 72 L96 76 L120 58 L144 62 L168 44 L192 50 L216 30 L240 34 L264 14" fill="none" stroke="#1D1F11" strokeWidth="2.5" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset={v.chartDash}></path><path d="M0 92 L24 86 L48 90 L72 72 L96 76 L120 58 L144 62 L168 44 L192 50 L216 30 L240 34 L264 14 L264 110 L0 110 Z" fill="#AAD1EE" opacity={v.chartFill}></path></svg>
<div style={{display:'flex',gap:'calc(6*var(--k))',fontSize:'calc(11*var(--k))',fontWeight:'600'}}><span style={{padding:'calc(5*var(--k)) calc(10*var(--k))',borderRadius:'99em',background:'#1D1F11',color:'#FFFFFF'}}>1M</span><span style={{padding:'calc(5*var(--k)) calc(10*var(--k))',borderRadius:'99em',background:'#ECEAE1'}}>6M</span><span style={{padding:'calc(5*var(--k)) calc(10*var(--k))',borderRadius:'99em',background:'#ECEAE1'}}>1Y</span><span style={{padding:'calc(5*var(--k)) calc(10*var(--k))',borderRadius:'99em',background:'#ECEAE1'}}>All</span></div>
<div style={{display:'flex',flexDirection:'column',gap:'calc(9*var(--k))',fontSize:'calc(12*var(--k))'}}>
<div style={{display:'flex',alignItems:'center',gap:'calc(10*var(--k))'}}><div style={{width:'calc(30*var(--k))',height:'calc(30*var(--k))',borderRadius:'calc(8*var(--k))',background:'#AAD1EE',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'700',fontSize:'calc(9*var(--k))'}}>GLB</div><span style={{flex:'1',fontWeight:'600'}}>Global Index ETF</span><span style={{fontWeight:'700'}}>$3,120</span></div>
<div style={{display:'flex',alignItems:'center',gap:'calc(10*var(--k))'}}><div style={{width:'calc(30*var(--k))',height:'calc(30*var(--k))',borderRadius:'calc(8*var(--k))',background:'#ECEAE1',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'700',fontSize:'calc(9*var(--k))'}}>TEC</div><span style={{flex:'1',fontWeight:'600'}}>Tech Leaders ETF</span><span style={{fontWeight:'700'}}>$2,040</span></div>
<div style={{display:'flex',alignItems:'center',gap:'calc(10*var(--k))'}}><div style={{width:'calc(30*var(--k))',height:'calc(30*var(--k))',borderRadius:'calc(8*var(--k))',background:'#ECEAE1',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'700',fontSize:'calc(9*var(--k))'}}>GRN</div><span style={{flex:'1',fontWeight:'600'}}>Clean Energy ETF</span><span style={{fontWeight:'700'}}>$1,050</span></div>
</div>
<span style={{fontSize:'calc(9*var(--k))',color:'#5D5D49',marginTop:'auto'}}>Capital at risk. Investments can go down as well as up.</span>
</div>
)
const ALL = [Home, Send, Exchange, Cards, Savings, Budget, Invest]
export function Screen({ i, t = 1 }) {
  const S = ALL[i]
  return <S v={values(i, t)} />
}
