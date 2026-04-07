import { useState, useEffect } from 'react';
import { Check, X, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import ConfirmModal from '../../components/admin/ConfirmModal';
import { getToken } from '../../lib/auth';

export default function ManageReservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<number | null>(null);

  const fetchReservations = async () => {
    try {
      const token = getToken();
      const res = await fetch('/api/admin/reservations', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) setReservations(await res.json());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReservations(); }, []);

  const handleStatusChange = async (id: number, status: string) => {
    const token = getToken();
    try {
      const res = await fetch(`/api/admin/reservations/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ status })
      });
      if (res.ok) fetchReservations();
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
      const res = await fetch(`/api/admin/reservations/${itemToDelete}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) fetchReservations();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredReservations = filter === 'All' 
    ? reservations 
    : reservations.filter((r: any) => r.status === filter);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h1 className="text-3xl font-serif font-bold text-foreground">Manage Reservations</h1>
        <div className="flex bg-surface rounded-lg p-1 border border-primary/10">
          {['All', 'Pending', 'Confirmed', 'Rejected', 'Done'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                filter === f ? 'bg-background text-primary shadow-sm' : 'text-foreground/70 hover:text-foreground'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-background rounded-2xl shadow-sm border border-primary/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface border-b border-primary/10">
                <th className="p-4 font-semibold text-foreground/80">Guest</th>
                <th className="p-4 font-semibold text-foreground/80">Date & Time</th>
                <th className="p-4 font-semibold text-foreground/80">Guests</th>
                <th className="p-4 font-semibold text-foreground/80">Status</th>
                <th className="p-4 font-semibold text-foreground/80 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReservations.map((res: any) => (
                <tr key={res.id} className="border-b border-primary/5 hover:bg-surface/50 transition-colors">
                  <td className="p-4">
                    <div className="font-medium">{res.name}</div>
                    <div className="text-sm text-foreground/60">{res.phone}</div>
                    {res.special_requests && (
                      <div className="text-xs text-orange-600 mt-1 max-w-xs truncate" title={res.special_requests}>
                        Note: {res.special_requests}
                      </div>
                    )}
                  </td>
                  <td className="p-4">
                    <div>{format(new Date(res.date), 'MMM d, yyyy')}</div>
                    <div className="text-sm text-foreground/60">{res.time}</div>
                  </td>
                  <td className="p-4">{res.guests}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      res.status === 'Pending' ? 'bg-orange-100 text-orange-700' :
                      res.status === 'Confirmed' ? 'bg-blue-100 text-blue-700' :
                      res.status === 'Done' ? 'bg-green-100 text-green-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {res.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      {res.status === 'Pending' && (
                        <>
                          <button onClick={() => handleStatusChange(res.id, 'Confirmed')} className="p-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-md transition-colors" title="Confirm">
                            <Check className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleStatusChange(res.id, 'Rejected')} className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-md transition-colors" title="Reject">
                            <X className="w-4 h-4" />
                          </button>
                        </>
                      )}
                      {res.status === 'Confirmed' && (
                        <button onClick={() => handleStatusChange(res.id, 'Done')} className="p-1.5 bg-green-50 text-green-600 hover:bg-green-100 rounded-md transition-colors text-xs font-medium px-3" title="Mark as Done">
                          Done
                        </button>
                      )}
                      {(res.status === 'Done' || res.status === 'Rejected') && (
                        <button onClick={() => confirmDelete(res.id)} className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-md transition-colors" title="Delete permanently">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredReservations.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-foreground/50">No reservations found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        isOpen={deleteModalOpen}
        title="Delete Reservation"
        message="Are you sure you want to permanently delete this reservation? This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeleteModalOpen(false)}
      />
    </div>
  );
}
