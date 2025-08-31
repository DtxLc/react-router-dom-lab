import { useParams } from 'react-router-dom';

const MailboxDetails = ({ mailboxes }) => {
  const { mailboxId } = useParams();
  const selectedBox = mailboxes.find(
    (mailbox) => mailbox._id === Number(mailboxId)
  );

  if (!selectedBox) {
    return (
      <main className="mailbox-details-container">
        <h1>Mailbox Not Found!</h1>
      </main>
    );
  }

  return (
    <main className="mailbox-details-container">
      <h1>Mailbox {selectedBox._id}</h1>
      <div className="details-section">
        <h2>Details</h2>
        <p><strong>Boxholder:</strong> {selectedBox.boxOwner}</p>
        <p><strong>Box Size:</strong> {selectedBox.boxSize}</p>
      </div>
    </main>
  );
};

export default MailboxDetails;
