import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import './App.css';

const socket = io('http://localhost:8000');

function App() {
  const [status, setStatus] = useState('Menghubungkan...');
  const [qrCode, setQrCode] = useState('');
  const [messages, setMessages] = useState([]);
  const [phone, setPhone] = useState('');
  const [messageText, setMessageText] = useState('');
  const [sendStatus, setSendStatus] = useState('');

  useEffect(() => {
    // Listen untuk status
    socket.on('status', (statusMsg) => {
      setStatus(statusMsg);
    });

    // Listen untuk QR Code
    socket.on('qr', (qrData) => {
      setQrCode(qrData);
    });

    // Listen untuk bot ready
    socket.on('ready', (msg) => {
      setStatus(msg);
      setQrCode('');
    });

    // Listen untuk pesan baru
    socket.on('message', (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    // Listen untuk history pesan
    socket.on('messageHistory', (history) => {
      setMessages(history);
    });

    // Listen untuk status pengiriman
    socket.on('messageSent', (result) => {
      if (result.success) {
        setSendStatus('✓ Pesan berhasil dikirim');
        setMessageText('');
        setPhone('');
      } else {
        setSendStatus('✗ Gagal: ' + result.error);
      }
      setTimeout(() => setSendStatus(''), 3000);
    });

    return () => {
      socket.off('status');
      socket.off('qr');
      socket.off('ready');
      socket.off('message');
      socket.off('messageHistory');
      socket.off('messageSent');
    };
  }, []);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (phone && messageText) {
      socket.emit('sendMessage', { phone, message: messageText });
      setSendStatus('Mengirim...');
    }
  };

  const formatPhone = (number) => {
    // Format nomor telepon untuk tampilan
    return number.replace('@c.us', '');
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('id-ID', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🤖 Dashboard Bot WhatsApp</h1>
        <div className={`status ${status === 'Terhubung' ? 'connected' : ''}`}>
          Status: {status}
        </div>
      </header>

      <div className="container">
        {qrCode && (
          <div className="qr-section">
            <h2>Scan QR Code untuk Login</h2>
            <img src={qrCode} alt="QR Code" className="qr-code" />
            <p>Buka WhatsApp di HP → Pengaturan → Perangkat Tertaut → Tautkan Perangkat</p>
          </div>
        )}

        {status === 'Terhubung' && (
          <>
            <div className="send-section">
              <h2>Kirim Pesan</h2>
              <form onSubmit={handleSendMessage}>
                <input
                  type="text"
                  placeholder="Nomor telepon (contoh: 628123456789)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="input-field"
                />
                <textarea
                  placeholder="Ketik pesan..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  className="textarea-field"
                  rows="3"
                />
                <button type="submit" className="send-button">
                  Kirim Pesan
                </button>
              </form>
              {sendStatus && (
                <div className={`send-status ${sendStatus.includes('✓') ? 'success' : 'error'}`}>
                  {sendStatus}
                </div>
              )}
            </div>

            <div className="messages-section">
              <h2>Riwayat Pesan ({messages.length})</h2>
              <div className="messages-list">
                {messages.length === 0 ? (
                  <p className="no-messages">Belum ada pesan</p>
                ) : (
                  messages.map((msg, index) => (
                    <div 
                      key={index} 
                      className={`message-item ${msg.fromMe ? 'sent' : 'received'}`}
                    >
                      <div className="message-header">
                        <span className="message-from">
                          {msg.fromMe ? 'Bot' : formatPhone(msg.from)}
                        </span>
                        <span className="message-time">
                          {formatTime(msg.timestamp)}
                        </span>
                      </div>
                      <div className="message-body">{msg.body}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
