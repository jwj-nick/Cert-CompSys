import { useState, useCallback } from 'react';

const OSI_LAYERS = [
  { num: 7, name: '응용', eng: 'Application', pdu: '데이터', devices: ['게이트웨이'], protocols: ['HTTP', 'FTP', 'SMTP', 'DNS', 'SNMP', 'Telnet', 'SSH', 'DHCP'], ports: { HTTP: 80, HTTPS: 443, FTP: 21, SMTP: 25, DNS: 53, Telnet: 23, SSH: 22, DHCP: 67 } },
  { num: 6, name: '표현', eng: 'Presentation', pdu: '데이터', devices: [], protocols: ['JPEG', 'MPEG', 'SSL/TLS', 'ASCII'], ports: {} },
  { num: 5, name: '세션', eng: 'Session', pdu: '데이터', devices: [], protocols: ['NetBIOS', 'RPC', 'SQL'], ports: {} },
  { num: 4, name: '전송', eng: 'Transport', pdu: '세그먼트', devices: ['게이트웨이'], protocols: ['TCP', 'UDP'], ports: {} },
  { num: 3, name: '네트워크', eng: 'Network', pdu: '패킷', devices: ['라우터', 'L3 스위치'], protocols: ['IP', 'ICMP', 'ARP', 'RARP', 'IGMP', 'RIP', 'OSPF', 'BGP'], ports: {} },
  { num: 2, name: '데이터링크', eng: 'Data Link', pdu: '프레임', devices: ['브리지', 'L2 스위치'], protocols: ['Ethernet', 'PPP', 'HDLC', 'Frame Relay'], ports: {} },
  { num: 1, name: '물리', eng: 'Physical', pdu: '비트', devices: ['허브', '리피터', '케이블'], protocols: ['RS-232', 'X.21'], ports: {} },
];

const ALL_PROTOCOLS = OSI_LAYERS.flatMap(l => l.protocols.map(p => ({ protocol: p, layer: l.num, layerName: l.name })));

function generateQuestions() {
  const questions = [];

  // Type 1: Protocol → Layer matching (10 questions)
  const shuffled = [...ALL_PROTOCOLS].sort(() => Math.random() - 0.5).slice(0, 10);
  shuffled.forEach(p => {
    questions.push({
      type: 'proto-layer',
      question: `'${p.protocol}'은(는) OSI 몇 계층?`,
      answer: p.layer,
      answerText: `${p.layer}계층 (${p.layerName})`,
      choices: [1, 2, 3, 4, 5, 6, 7],
    });
  });

  // Type 2: Layer → PDU (3 questions)
  const pduLayers = [1, 2, 3, 4, 7].sort(() => Math.random() - 0.5).slice(0, 3);
  pduLayers.forEach(num => {
    const layer = OSI_LAYERS.find(l => l.num === num);
    questions.push({
      type: 'pdu',
      question: `${layer.num}계층 (${layer.name})의 PDU(데이터 단위)는?`,
      answer: layer.pdu,
      answerText: layer.pdu,
      choices: ['비트', '프레임', '패킷', '세그먼트', '데이터'],
    });
  });

  // Type 3: Port number (4 questions)
  const portProtos = Object.entries(OSI_LAYERS[0].ports).sort(() => Math.random() - 0.5).slice(0, 4);
  portProtos.forEach(([proto, port]) => {
    questions.push({
      type: 'port',
      question: `${proto}의 기본 포트 번호는?`,
      answer: port,
      answerText: String(port),
      choices: null, // free input
    });
  });

  return questions.sort(() => Math.random() - 0.5);
}

export default function OsiProtocol() {
  const [tab, setTab] = useState('reference');
  const [questions, setQuestions] = useState(() => generateQuestions());
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [freeInput, setFreeInput] = useState('');
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [highlight, setHighlight] = useState(null);

  const q = questions[qIdx];

  const check = useCallback((ans) => {
    setSelected(ans);
    const isCorrect = q.type === 'port' ? Number(ans) === q.answer : ans === q.answer;
    setScore(s => ({ correct: s.correct + (isCorrect ? 1 : 0), total: s.total + 1 }));
  }, [q]);

  const next = useCallback(() => {
    if (qIdx + 1 >= questions.length) {
      setQuestions(generateQuestions());
      setQIdx(0);
    } else {
      setQIdx(qIdx + 1);
    }
    setSelected(null);
    setFreeInput('');
  }, [qIdx, questions.length]);

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', fontFamily: 'system-ui' }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {[['reference', 'OSI 참조표'], ['quiz', '퀴즈']].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)}
            style={{ padding: '8px 20px', borderRadius: 8, border: tab === id ? '2px solid #2563eb' : '1px solid #ddd', background: tab === id ? '#eff6ff' : '#fff', cursor: 'pointer', fontSize: 14, fontWeight: tab === id ? 700 : 400 }}>
            {label}
          </button>
        ))}
        {tab === 'quiz' && (
          <div style={{ flex: 1, textAlign: 'right', fontSize: 14, color: '#64748b', alignSelf: 'center' }}>
            {score.correct}/{score.total} 정답
          </div>
        )}
      </div>

      {tab === 'reference' ? (
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: '#f1f5f9' }}>
                {['계층', '이름', 'PDU', '프로토콜', '장비', '주요 포트'].map(h => (
                  <th key={h} style={{ padding: '10px 8px', textAlign: 'left', borderBottom: '2px solid #e2e8f0', fontWeight: 700 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {OSI_LAYERS.map(l => (
                <tr key={l.num}
                  onMouseEnter={() => setHighlight(l.num)} onMouseLeave={() => setHighlight(null)}
                  style={{ background: highlight === l.num ? '#eff6ff' : 'transparent', cursor: 'pointer', transition: 'background 0.15s' }}>
                  <td style={{ padding: '10px 8px', borderBottom: '1px solid #f1f5f9', fontWeight: 700, color: '#2563eb' }}>{l.num}</td>
                  <td style={{ padding: '10px 8px', borderBottom: '1px solid #f1f5f9', fontWeight: 600 }}>{l.name}<br /><span style={{ fontSize: 11, color: '#94a3b8' }}>{l.eng}</span></td>
                  <td style={{ padding: '10px 8px', borderBottom: '1px solid #f1f5f9' }}>{l.pdu}</td>
                  <td style={{ padding: '10px 8px', borderBottom: '1px solid #f1f5f9' }}>{l.protocols.join(', ')}</td>
                  <td style={{ padding: '10px 8px', borderBottom: '1px solid #f1f5f9' }}>{l.devices.join(', ') || '-'}</td>
                  <td style={{ padding: '10px 8px', borderBottom: '1px solid #f1f5f9', fontSize: 12 }}>
                    {Object.entries(l.ports).map(([p, n]) => `${p}:${n}`).join(', ') || '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div style={{ background: '#fff', borderRadius: 12, padding: 24, border: '1px solid #e5e7eb' }}>
          <div style={{ fontSize: 13, color: '#64748b', marginBottom: 8 }}>문제 {qIdx + 1} / {questions.length}</div>
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>{q.question}</div>

          {q.choices ? (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {q.choices.map(c => {
                const isSelected = selected === c;
                const isCorrect = c === q.answer;
                let bg = '#fff', border = '1px solid #ddd', color = '#334155';
                if (selected !== null) {
                  if (isCorrect) { bg = '#f0fdf4'; border = '2px solid #16a34a'; color = '#16a34a'; }
                  else if (isSelected && !isCorrect) { bg = '#fef2f2'; border = '2px solid #dc2626'; color = '#dc2626'; }
                }
                const label = q.type === 'proto-layer' ? `${c}계층` : c;
                return (
                  <button key={c} onClick={() => !selected && check(c)} disabled={selected !== null}
                    style={{ padding: '10px 18px', borderRadius: 8, border, background: bg, color, cursor: selected ? 'default' : 'pointer', fontSize: 14, fontWeight: 600 }}>
                    {label}
                  </button>
                );
              })}
            </div>
          ) : (
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input type="number" value={freeInput} onChange={e => setFreeInput(e.target.value)} disabled={selected !== null}
                placeholder="포트 번호" style={{ padding: '10px 16px', borderRadius: 8, border: '1px solid #ddd', fontSize: 16, width: 140 }}
                onKeyDown={e => e.key === 'Enter' && !selected && freeInput && check(freeInput)} />
              <button onClick={() => check(freeInput)} disabled={selected !== null || !freeInput}
                style={{ padding: '10px 20px', borderRadius: 8, border: 'none', background: '#2563eb', color: '#fff', cursor: 'pointer', fontSize: 14, fontWeight: 600 }}>
                확인
              </button>
            </div>
          )}

          {selected !== null && (
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: (q.type === 'port' ? Number(selected) === q.answer : selected === q.answer) ? '#16a34a' : '#dc2626', marginBottom: 8 }}>
                {(q.type === 'port' ? Number(selected) === q.answer : selected === q.answer) ? '정답!' : `오답. 정답: ${q.answerText}`}
              </div>
              <button onClick={next}
                style={{ padding: '8px 20px', borderRadius: 8, border: 'none', background: '#2563eb', color: '#fff', cursor: 'pointer', fontSize: 14 }}>
                다음 문제 →
              </button>
            </div>
          )}
        </div>
      )}

      <div style={{ marginTop: 16, background: '#f8fafc', borderRadius: 10, padding: 12, border: '1px solid #e2e8f0', fontSize: 12, color: '#64748b' }}>
        <strong>암기 팁:</strong> 물데네전세표응 (물리→응용) | TCP: 신뢰성, 연결지향, 흐름제어 | UDP: 비신뢰, 비연결, 빠름 | ARP: IP→MAC | RARP: MAC→IP
      </div>
    </div>
  );
}
