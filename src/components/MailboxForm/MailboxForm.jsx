import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MailboxForm = ({ addBox }) => {
  const [boxOwner, setBoxOwner] = useState('');
  const [boxSize, setBoxSize] = useState('Small');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newMailbox = {
      boxOwner,
      boxSize
    };
    
    addBox(newMailbox);
    navigate('/mailboxes');
  };

  return (
    <main className="mailbox-form-container">
      <h1>New Mailbox</h1>
      <form onSubmit={handleSubmit} className="mailbox-form">
        <div className="form-group">
          <label htmlFor="boxOwner">Enter a Boxholder:</label>
          <input
            type="text"
            id="boxOwner"
            value={boxOwner}
            onChange={(e) => setBoxOwner(e.target.value)}
            placeholder="Boxholder name"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="boxSize">Select a Box Size:</label>
          <select
            id="boxSize"
            value={boxSize}
            onChange={(e) => setBoxSize(e.target.value)}
          >
            <option value="Small">Small</option>
            <option value="Medium">Medium</option>
            <option value="Large">Large</option>
          </select>
        </div>
        
        <button type="submit" className="submit-button">Submit</button>
      </form>
    </main>
  );
};

export default MailboxForm;
