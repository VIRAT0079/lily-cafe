import { useState, useEffect } from 'react';
import { Trash2, MailOpen, Mail } from 'lucide-react';
import { format } from 'date-fns';
import ConfirmModal from '../../components/admin/ConfirmModal';
import { getToken } from '../../lib/auth';

export default function ManageContact() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<number | null>(null);

  const fetchMessages = async () => {
    try {
      const token = getToken();
      const res = await fetch('/api/admin/contact', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) setMessages(await res.json());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchMessages(); }, []);

  const toggleReadStatus = async (id: number, currentStatus: number) => {
    const token = getToken();
    try {
      const res = await fetch(`/api/admin/contact/${id}/read`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ is_read: currentStatus ? 0 : 1 })
      });
      if (res.ok) fetchMessages();
    } catch (err) {
      console.error(err);
    }
  };

  const confirmDelete = (id: number) => {
    setItemToDelete(id);
    setDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    const token = getToken();
    try {
      const res = await fetch(`/api/admin/contact/${itemToDelete}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) fetchMessages();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-serif font-bold text-foreground">Contact Messages</h1>
      </div>

      <div className="bg-background rounded-2xl shadow-sm border border-primary/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface border-b border-primary/10">
                <th className="p-4 font-semibold text-foreground/80 w-12"></th>
                <th className="p-4 font-semibold text-foreground/80">Sender</th>
                <th className="p-4 font-semibold text-foreground/80">Message</th>
                <th className="p-4 font-semibold text-foreground/80">Date</th>
                <th className="p-4 font-semibold text-foreground/80 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((msg: any) => (
                <tr key={msg.id} className={`border-b border-primary/5 hover:bg-surface/50 transition-colors ${!msg.is_read ? 'bg-primary/5' : ''}`}>
                  <td className="p-4 text-center">
                    <button onClick={() => toggleReadStatus(msg.id, msg.is_read)} className="text-foreground/50 hover:text-primary transition-colors" title={msg.is_read ? "Mark as unread" : "Mark as read"}>
                      {msg.is_read ? <MailOpen className="w-5 h-5" /> : <Mail className="w-5 h-5 text-primary" />}
                    </button>
                  </td>
                  <td className="p-4">
                    <div className={`font-medium ${!msg.is_read ? 'text-foreground' : 'text-foreground/80'}`}>{msg.name}</div>
                    <div className="text-sm text-foreground/60">{msg.email}</div>
                    {msg.phone && <div className="text-xs text-foreground/50">{msg.phone}</div>}
                  </td>
                  <td className="p-4">
                    <div className={`text-sm ${!msg.is_read ? 'text-foreground font-medium' : 'text-foreground/70'}`}>
                      {msg.message}
                    </div>
                  </td>
                  <td className="p-4 text-foreground/70 text-sm whitespace-nowrap">
                    {format(new Date(msg.created_at), 'MMM d, yyyy h:mm a')}
                  </td>
                  <td className="p-4 text-right">
                    <button onClick={() => confirmDelete(msg.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {messages.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-foreground/50">No messages found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        isOpen={deleteModalOpen}
        title="Delete Message"
        message="Are you sure you want to permanently delete this message? This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeleteModalOpen(false)}
      />
    </div>
  );
}
