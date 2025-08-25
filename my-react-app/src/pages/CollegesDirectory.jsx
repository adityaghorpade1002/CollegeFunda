

import React, { useEffect, useMemo, useState } from 'react';
import './CollegesDirectory.css';

// Utility: generate sample data (100 colleges)
function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function generateColleges(n = 100) {
  const cities = ['Mumbai','Pune','Delhi','Bengaluru','Chennai','Hyderabad','Kolkata','Lucknow','Ahmedabad','Nagpur'];
  const prefixes = ['Institute of Technology','College of Engineering','Institute of Engineering & Technology','Academy of Science','College of Management','Government Polytechnic','National Institute','International University','Central College','State University'];
  const arr = [];
  for (let i = 1; i <= n; i++) {
    const city = cities[(i-1) % cities.length];
    const prefix = prefixes[i % prefixes.length];
    const name = `${prefix} — ${city}`;
    const ranking = rand(50,1000);
    const cutoffLow = rand(60,90);
    const cutoffHigh = Math.min(100, cutoffLow + rand(0,8));
    const fee = (rand(20,250) * 1000).toLocaleString('en-IN');
    const month = ((i % 12) + 1).toString().padStart(2,'0');
    const day = (rand(10,28)).toString().padStart(2,'0');
    const deadline = `2025-${month}-${day}`;
    arr.push({
      rank: i,
      name,
      ranking: `NIRF ${ranking}`,
      cutoff: `${cutoffLow}-${cutoffHigh}`,
      cutoffMin: cutoffLow,
      cutoffMax: cutoffHigh,
      deadline,
      fees: fee,
      feesNum: parseInt(fee.replace(/,/g,''),10),
      city
    });
  }
  return arr;
}

export default function CollegesDirectory() {
  const [colleges] = useState(() => generateColleges(100));
  const [query, setQuery] = useState('');
  const [perPage, setPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState({key: 'rank', dir: 'asc'});
  const [viewMode, setViewMode] = useState('auto'); // 'auto' | 'table' | 'cards'

  // responsive viewMode auto-detection
  useEffect(()=>{
    const m = window.matchMedia('(max-width:820px)');
    const onChange = ()=>{
      if(viewMode === 'auto') setViewMode(m.matches ? 'cards' : 'table');
    };
    onChange();
    m.addEventListener('change', onChange);
    return ()=>m.removeEventListener('change', onChange);
  }, [viewMode]);

  // Filtering & Sorting
  const filtered = useMemo(()=>{
    const q = query.trim().toLowerCase();
    let arr = colleges.filter(c => {
      if(!q) return true;
      return (c.name + ' ' + c.city + ' ' + c.ranking).toLowerCase().includes(q);
    });

    // sorting
    arr.sort((a,b)=>{
      const key = sortBy.key;
      let va = a[key]; let vb = b[key];
      if(key === 'fees') { va = a.feesNum; vb = b.feesNum; }
      if(key === 'cutoff') { va = a.cutoffMin; vb = b.cutoffMin; }
      if(key === 'rank') { va = a.rank; vb = b.rank; }
      if(typeof va === 'string') { va = va.toLowerCase(); vb = vb.toLowerCase(); }
      if(va < vb) return sortBy.dir === 'asc' ? -1 : 1;
      if(va > vb) return sortBy.dir === 'asc' ? 1 : -1;
      return 0;
    });
    return arr;
  }, [colleges, query, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  useEffect(()=>{ if(currentPage > totalPages) setCurrentPage(totalPages); }, [totalPages, currentPage]);

  const pageItems = useMemo(()=>{
    const start = (currentPage - 1) * perPage;
    return filtered.slice(start, start + perPage);
  }, [filtered, currentPage, perPage]);

  // smooth scroll to list top when page changes
  useEffect(()=>{ window.scrollTo({ top: 0, behavior: 'smooth' }); }, [currentPage, perPage, query]);

  function toggleSort(key){
    setSortBy(prev => {
      if(prev.key === key) return { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' };
      return { key, dir: 'asc' };
    });
  }

  function makeLogo(name){
    const initials = name.split(' ').slice(0,3).map(w=>w[0]).join('').slice(0,3).toUpperCase();
    const colors = ['#ef4444','#f97316','#f59e0b','#10b981','#3b82f6','#8b5cf6','#ec4899'];
    let sum = 0; for(let i=0;i<name.length;i++) sum += name.charCodeAt(i);
    return { initials, color: colors[sum % colors.length] };
  }

  return (
    <div className="cd-wrap">
      <header className="cd-header">
        <div>
          <h1>College Rankings Directory</h1>
          <p className="lead">100 colleges — responsive, sortable, mobile-first UI</p>
        </div>

        <div className="controls">
          <div className="searchWrap">
            <input value={query} onChange={(e)=>{ setQuery(e.target.value); setCurrentPage(1); }} placeholder="Search college, city or ranking..." />
            <button className="clear" onClick={()=>{ setQuery(''); setCurrentPage(1); }}>✕</button>
          </div>

         

          
        </div>
      </header>

      <section className="cd-list" id="cd-list">
        {/* Desktop table */}
        <div className={`tableWrap ${viewMode==='cards' ? 'hideOnDesktop':''}`}>
          <table className="collegeTable">
            <thead>
              <tr>
                <th onClick={()=>toggleSort('rank')} className="sortable">Rank {sortBy.key==='rank' ? (sortBy.dir==='asc'?'▲':'▼') : ''}</th>
                <th>College</th>
                <th onClick={()=>toggleSort('ranking')} className="sortable">Ranking</th>
                <th onClick={()=>toggleSort('cutoff')} className="sortable">Cutoff (%) {sortBy.key==='cutoff' ? (sortBy.dir==='asc'?'▲':'▼') : ''}</th>
                <th>Application Deadline</th>
                <th onClick={()=>toggleSort('fees')} className="sortable">Fees (₹) {sortBy.key==='fees' ? (sortBy.dir==='asc'?'▲':'▼') : ''}</th>
              </tr>
            </thead>
            <tbody>
              {pageItems.map(c => (
                <tr key={c.rank} className="fadeIn">
                  <td><strong>#{c.rank}</strong></td>
                  <td>
                    <div className="colName">
                      <div className="logo" style={{ background: makeLogo(c.name).color }}>{makeLogo(c.name).initials}</div>
                      <div className="meta">
                        <div className="title">{c.name}</div>
                        <div className="sub">{c.city}</div>
                      </div>
                    </div>
                  </td>
                  <td>{c.ranking}</td>
                  <td>{c.cutoff}</td>
                  <td>{c.deadline}</td>
                  <td>₹ {c.fees}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className={`cardsWrap ${viewMode==='table' ? 'hideOnMobile':''}`}>
          {pageItems.map(c => (
            <article className="card" key={c.rank}>
              <div className="cardLeft">
                <div className="logoLarge" style={{ background: makeLogo(c.name).color }}>{makeLogo(c.name).initials}</div>
              </div>
              <div className="cardMid">
                <h3>#{c.rank} — {c.name}</h3>
                <p className="small">{c.ranking} • <strong>{c.city}</strong></p>
                <div className="stats">
                  <div><span className="statLabel">Cutoff</span><strong>{c.cutoff}%</strong></div>
                  <div><span className="statLabel">Deadline</span><span className="muted">{c.deadline}</span></div>
                  <div><span className="statLabel">Fees</span><strong>₹ {c.fees}</strong></div>
                </div>
              </div>
              <div className="cardRight">
                <button className="btn primary" onClick={()=>alert('Apply: '+c.name)}>Apply</button>
                <button className="btn ghost" onClick={()=>alert('Details: '+c.name)}>Details</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Pagination: sticky on mobile */}
      <nav className="cd-pager" aria-label="Pagination">
        <button className="pageBtn" disabled={currentPage===1} onClick={()=>setCurrentPage(p=>Math.max(1,p-1))}>Prev</button>

        {/* numeric pages (smart range) */}
        {(() => {
          const pages = [];
          const total = totalPages;
          let start = Math.max(1, currentPage - 3);
          let end = Math.min(total, currentPage + 3);
          if (currentPage <= 4) { start = 1; end = Math.min(7, total); }
          if (currentPage > total - 4) { end = total; start = Math.max(1, total - 6); }
          if (start > 1) { pages.push(1); if (start > 2) pages.push('dots-start'); }
          for (let p = start; p <= end; p++) pages.push(p);
          if (end < total) { if (end < total - 1) pages.push('dots-end'); pages.push(total); }
          return pages.map((p, idx) => {
            if (p === 'dots-start' || p === 'dots-end') return <span key={p + idx} className="dots">...</span>;
            return <button key={p} onClick={()=>setCurrentPage(p)} className={`pageBtn ${p===currentPage ? 'active':''}`}>{p}</button>;
          });
        })()}

        <button className="pageBtn" disabled={currentPage===totalPages} onClick={()=>setCurrentPage(p=>Math.min(totalPages,p+1))}>Next</button>
      </nav>
    </div>
  );
}

