import { Link } from 'react-router-dom';

const MailboxList = ({ mailboxes }) => {
  return (
    <main className="mailbox-list-container">
      <h1>Mailbox List</h1>
      <div className="mailbox-grid">
        {mailboxes.map((mailbox) => (
          <Link 
            key={mailbox._id} 
            to={`/mailboxes/${mailbox._id}`} 
            className="mail-box"
          >
            Mailbox {mailbox._id}
          </Link>
        ))}
      </div>
    </main>
  );
};

export default MailboxList;
