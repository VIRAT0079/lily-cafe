import sqlite3
import json
from datetime import datetime
import os

def analyze_reservations(db_path):
    """Analyze reservation trends from the SQLite database."""
    if not os.path.exists(db_path):
        print(f"Database not found at {db_path}")
        return

    try:
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()

        # Get total reservations
        cursor.execute("SELECT COUNT(*) FROM reservations")
        total_reservations = cursor.fetchone()[0]

        # Get reservations by status
        cursor.execute("SELECT status, COUNT(*) FROM reservations GROUP BY status")
        status_counts = dict(cursor.fetchall())

        # Get average party size
        cursor.execute("SELECT AVG(guests) FROM reservations")
        avg_guests = cursor.fetchone()[0]
        avg_guests = round(avg_guests, 2) if avg_guests else 0

        # Generate report
        report = {
            "timestamp": datetime.now().isoformat(),
            "total_reservations": total_reservations,
            "status_breakdown": status_counts,
            "average_party_size": avg_guests
        }

        print("--- Lily Cafe Analytics Report ---")
        print(json.dumps(report, indent=2))
        
        # Save report
        os.makedirs("reports", exist_ok=True)
        report_file = f"reports/analytics_{datetime.now().strftime('%Y%m%d')}.json"
        with open(report_file, 'w') as f:
            json.dump(report, f, indent=2)
            
        print(f"Report saved to {report_file}")

    except sqlite3.Error as e:
        print(f"Database error: {e}")
    finally:
        if conn:
            conn.close()

if __name__ == "__main__":
    analyze_reservations("../lilycafe.db")
