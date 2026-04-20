import { useState, useMemo } from 'react';

function ipToNum(ip) {
  return ip.split('.').reduce((acc, oct) => (acc << 8) + parseInt(oct), 0) >>> 0;
}
function numToIp(num) {
  return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join('.');
}
function calcSubnet(ip, prefix) {
  const ipNum = ipToNum(ip);
  const mask = prefix === 0 ? 0 : (0xFFFFFFFF << (32 - prefix)) >>> 0;
  const network = (ipNum & mask) >>> 0;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  const hostBits = 32 - prefix;
  const totalHosts = Math.pow(2, hostBits);
  const usableHosts = totalHosts > 2 ? totalHosts - 2 : 0;
  return {
    ip, prefix, mask: numToIp(mask), maskBin: mask.toString(2).padStart(32, '0'),
    network: numToIp(network), broadcast: numToIp(broadcast),
    firstHost: totalHosts > 2 ? numToIp(network + 1) : '-',
    lastHost: totalHosts > 2 ? numToIp(broadcast - 1) : '-',
    totalHosts, usableHosts, hostBits,
    networkBin: network.toString(2).padStart(32, '0'),
  };
}

const CLASSES = [
  { name: 'A', range: '1-126', default_mask: '/8', prefix: 8, private: '10.0.0.0/8' },
  { name: 'B', range: '128-191', default_mask: '/16', prefix: 16, private: '172.16.0.0/12' },
  { name: 'C', range: '192-223', default_mask: '/24', prefix: 24, private: '192.168.0.0/16' },
  { name: 'D', range: '224-239', default_mask: '-', prefix: 0, private: '멀티캐스트' },
  { name: 'E', range: '240-255', default_mask: '-', prefix: 0, private: '예약' },
];

const QUIZ_PROBLEMS = [
  { ip: '192.168.1.130', prefix: 25, q: '네트워크 주소와 사용 가능한 호스트 수는?', ansKey: 'network' },
  { ip: '172.16.50.100', prefix: 20, q: '브로드캐스트 주소와 서브넷 마스크는?', ansKey: 'broadcast' },
  { ip: '10.0.0.45', prefix: 28, q: '이 호스트가 속한 네트워크와 호스트 범위는?', ansKey: 'range' },
  { ip: '192.168.10.0', prefix: 26, q: '서브넷당 사용 가능한 호스트 수는?', ansKey: 'hosts' },
  { ip: '200.100.50.200', prefix: 27, q: '네트워크 주소와 마지막 호스트 주소는?', ansKey: 'network' },
];

export default function SubnetCalc() {
  const [tab, setTab] = useState('calc');
  const [ipInput, setIpInput] = useState('192.168.1.130');
  const [prefix, setPrefix] = useState(25);
  const [qIdx, setQIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const result = useMemo(() => {
    try { return calcSubnet(ipInput, prefix); } catch { return null; }
  }, [ipInput, prefix]);

  const quizProb = QUIZ_PROBLEMS[qIdx];
  const quizResult = useMemo(() => calcSubnet(quizProb.ip, quizProb.prefix), [qIdx]);

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', fontFamily: 'system-ui' }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {[['calc', '서브넷 계산기'], ['quiz', '연습문제'], ['ref', '클래스 참조']].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)}
            style={{ padding: '8px 20px', borderRadius: 8, border: tab === id ? '2px solid #2563eb' : '1px solid #ddd', background: tab === id ? '#eff6ff' : '#fff', cursor: 'pointer', fontSize: 14, fontWeight: tab === id ? 700 : 400 }}>
            {label}
          </button>
        ))}
      </div>

      {tab === 'calc' && (
        <>
          <div style={{ display: 'flex', gap: 8, marginBottom: 16, alignItems: 'center' }}>
            <input value={ipInput} onChange={e => setIpInput(e.target.value)} placeholder="IP 주소"
              style={{ padding: '10px 16px', borderRadius: 8, border: '1px solid #ddd', fontSize: 16, width: 200 }} />
            <span style={{ fontSize: 16, fontWeight: 700 }}>/</span>
            <input type="number" value={prefix} onChange={e => setPrefix(Math.min(32, Math.max(0, Number(e.target.value))))}
              min={0} max={32} style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #ddd', fontSize: 16, width: 70 }} />
            <input type="range" value={prefix} onChange={e => setPrefix(Number(e.target.value))} min={0} max={32}
              style={{ flex: 1 }} />
          </div>

          {result && (
            <div style={{ background: '#fff', borderRadius: 12, padding: 20, border: '1px solid #e5e7eb' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
                {[
                  ['네트워크 주소', result.network, '#2563eb'],
                  ['브로드캐스트', result.broadcast, '#dc2626'],
                  ['서브넷 마스크', result.mask, '#7c3aed'],
                  ['CIDR', `/${result.prefix}`, '#7c3aed'],
                  ['첫 호스트', result.firstHost, '#16a34a'],
                  ['마지막 호스트', result.lastHost, '#16a34a'],
                  ['사용 가능 호스트', result.usableHosts.toLocaleString(), '#d97706'],
                  ['호스트 비트', `${result.hostBits}비트 (2^${result.hostBits} = ${result.totalHosts})`, '#64748b'],
                ].map(([label, val, color]) => (
                  <div key={label} style={{ background: '#f8fafc', borderRadius: 8, padding: 12, border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 2 }}>{label}</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color }}>{val}</div>
                  </div>
                ))}
              </div>

              {/* Binary visualization */}
              <div style={{ background: '#1e293b', borderRadius: 8, padding: 16, fontSize: 13, fontFamily: 'monospace', color: '#e2e8f0' }}>
                <div style={{ marginBottom: 6 }}>
                  <span style={{ color: '#94a3b8', width: 100, display: 'inline-block' }}>IP:</span>
                  <span style={{ color: '#60a5fa' }}>{result.networkBin.slice(0, prefix)}</span>
                  <span style={{ color: '#fbbf24' }}>{result.networkBin.slice(prefix)}</span>
                </div>
                <div style={{ marginBottom: 6 }}>
                  <span style={{ color: '#94a3b8', width: 100, display: 'inline-block' }}>마스크:</span>
                  <span style={{ color: '#60a5fa' }}>{'1'.repeat(prefix)}</span>
                  <span style={{ color: '#475569' }}>{'0'.repeat(32 - prefix)}</span>
                </div>
                <div style={{ fontSize: 11, color: '#64748b', marginTop: 4 }}>
                  <span style={{ color: '#60a5fa' }}>■</span> 네트워크 부분 ({prefix}비트)
                  <span style={{ marginLeft: 16, color: '#fbbf24' }}>■</span> 호스트 부분 ({32 - prefix}비트)
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {tab === 'quiz' && (
        <div style={{ background: '#fff', borderRadius: 12, padding: 24, border: '1px solid #e5e7eb' }}>
          <div style={{ fontSize: 13, color: '#64748b', marginBottom: 8 }}>문제 {qIdx + 1} / {QUIZ_PROBLEMS.length}</div>
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>
            IP: {quizProb.ip}/{quizProb.prefix}
          </div>
          <div style={{ fontSize: 15, marginBottom: 16, color: '#334155' }}>{quizProb.q}</div>

          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            <button onClick={() => setShowAnswer(!showAnswer)}
              style={{ padding: '10px 20px', borderRadius: 8, border: 'none', background: showAnswer ? '#16a34a' : '#2563eb', color: '#fff', cursor: 'pointer', fontSize: 14, fontWeight: 600 }}>
              {showAnswer ? '정답 숨기기' : '정답 보기'}
            </button>
            <button onClick={() => { setQIdx((qIdx + 1) % QUIZ_PROBLEMS.length); setShowAnswer(false); }}
              style={{ padding: '10px 20px', borderRadius: 8, border: '1px solid #ddd', background: '#fff', cursor: 'pointer', fontSize: 14 }}>
              다음 문제 →
            </button>
          </div>

          {showAnswer && (
            <div style={{ background: '#f0fdf4', borderRadius: 10, padding: 16, border: '1px solid #bbf7d0' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 14 }}>
                <div><strong>네트워크:</strong> {quizResult.network}</div>
                <div><strong>브로드캐스트:</strong> {quizResult.broadcast}</div>
                <div><strong>마스크:</strong> {quizResult.mask}</div>
                <div><strong>호스트 수:</strong> {quizResult.usableHosts}</div>
                <div><strong>첫 호스트:</strong> {quizResult.firstHost}</div>
                <div><strong>마지막 호스트:</strong> {quizResult.lastHost}</div>
              </div>
              <div style={{ marginTop: 8, fontSize: 13, color: '#64748b' }}>
                풀이: 호스트비트 = 32 - {quizProb.prefix} = {32 - quizProb.prefix} → 호스트 수 = 2^{32 - quizProb.prefix} - 2 = {quizResult.usableHosts}
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'ref' && (
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: '#f1f5f9' }}>
                {['클래스', '첫 옥텟', '기본 마스크', '사설 IP'].map(h => (
                  <th key={h} style={{ padding: '10px 12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CLASSES.map(c => (
                <tr key={c.name} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '10px 12px', fontWeight: 700, color: '#2563eb' }}>Class {c.name}</td>
                  <td style={{ padding: '10px 12px' }}>{c.range}</td>
                  <td style={{ padding: '10px 12px' }}>{c.default_mask}</td>
                  <td style={{ padding: '10px 12px', fontSize: 12 }}>{c.private}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div style={{ marginTop: 16, background: '#f8fafc', borderRadius: 10, padding: 12, border: '1px solid #e2e8f0', fontSize: 12, color: '#64748b' }}>
        <strong>공식:</strong> 호스트 수 = 2^(32-prefix) - 2 | 네트워크 = IP AND 마스크 | 브로드캐스트 = 네트워크 OR ~마스크<br />
        <strong>시험 팁:</strong> /24 → 256-2=254호스트 | /25 → 128-2=126 | /26 → 64-2=62 | /27 → 32-2=30 | /28 → 16-2=14
      </div>
    </div>
  );
}
