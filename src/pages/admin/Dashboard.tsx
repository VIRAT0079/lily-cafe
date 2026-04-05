import { useState, useEffect } from 'react';
import { CalendarDays, Coffee, FileText, MessageSquare } from 'lucide-react';
import { getToken } from '../../lib/auth';

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = getToken();
        const res = await fetch('/api/admin/stats', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;
  if (!stats) return <div>Failed to load stats.</div>;

  const pendingReservations = stats.reservations.find((r: any) => r.status === 'Pending')?.count || 0;
  const confirmedReservations = stats.reservations.find((r: any) => r.status === 'Confirmed')?.count || 0;

  const statCards = [
    { title: 'Pending Reservations', value: pendingReservations, icon: CalendarDays, color: 'text-orange-500', bg: 'bg-orange-100' },
    { title: 'Confirmed Reservations', value: confirmedReservations, icon: CalendarDays, color: 'text-green-500', bg: 'bg-green-100' },
    { title: 'Menu Items', value: stats.menuItems.count, icon: Coffee, color: 'text-blue-500', bg: 'bg-blue-100' },
    { title: 'Blog Posts', value: stats.blogPosts.count, icon: FileText, color: 'text-purple-500', bg: 'bg-purple-100' },
    { title: 'Unread Messages', value: stats.unreadMessages.count, icon: MessageSquare, color: 'text-red-500', bg: 'bg-red-100' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-serif font-bold text-foreground mb-8">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-background p-6 rounded-2xl shadow-sm border border-primary/10 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${stat.bg}`}>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm text-foreground/70 font-medium mb-1">{stat.title}</p>
                <h3 className="text-2xl font-bold text-foreground">{stat.value}</h3>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
