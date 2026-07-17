import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { apiRequest } from "../api/api";
import Loading from "../components/Loading";
import { useAuth } from "../context/AuthContext";

const emptyStats = {
  customers: { total: 0, active: 0, inactive: 0 },
  leads: { total: 0, new: 0, contacted: 0, qualified: 0, converted: 0 },
};

function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(emptyStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest("/dashboard")
      .then((result) => setStats(result.data))
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>Dashboard</h1>
          <p>Here is what is happening in your CRM, {user.name}.</p>
        </div>
        <Link to="/customers" className="primary-button">
          Add customer
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <section className="stats-grid">
        <article className="stat-card stat-blue">
          <div className="stat-icon">C</div>
          <div>
            <span>Total customers</span>
            <strong>{stats.customers.total}</strong>
            <small>{stats.customers.active} active</small>
          </div>
        </article>
        <article className="stat-card stat-purple">
          <div className="stat-icon">L</div>
          <div>
            <span>Total leads</span>
            <strong>{stats.leads.total}</strong>
            <small>{stats.leads.new} new leads</small>
          </div>
        </article>
        <article className="stat-card stat-green">
          <div className="stat-icon">Q</div>
          <div>
            <span>Qualified leads</span>
            <strong>{stats.leads.qualified}</strong>
            <small>Ready for follow-up</small>
          </div>
        </article>
        <article className="stat-card stat-orange">
          <div className="stat-icon">W</div>
          <div>
            <span>Converted leads</span>
            <strong>{stats.leads.converted}</strong>
            <small>Successfully converted</small>
          </div>
        </article>
      </section>

      <section className="dashboard-grid">
        <article className="panel">
          <div className="panel-heading">
            <div>
              <h2>Lead pipeline</h2>
              <p>Current progress across lead stages</p>
            </div>
            <Link to="/leads">View leads</Link>
          </div>

          <div className="pipeline-list">
            {[
              ["New", stats.leads.new],
              ["Contacted", stats.leads.contacted],
              ["Qualified", stats.leads.qualified],
              ["Converted", stats.leads.converted],
            ].map(([label, value]) => {
              const width =
                stats.leads.total === 0
                  ? 0
                  : Math.round((value / stats.leads.total) * 100);

              return (
                <div className="pipeline-item" key={label}>
                  <div>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                  <div className="progress-track">
                    <div
                      className={`progress-bar progress-${label.toLowerCase()}`}
                      style={{ width: `${width}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </article>

        <article className="panel">
          <div className="panel-heading">
            <div>
              <h2>Customer health</h2>
              <p>Active and inactive customers</p>
            </div>
          </div>

          <div className="customer-health">
            <div className="health-circle">
              <strong>{stats.customers.total}</strong>
              <span>Total</span>
            </div>
            <div className="health-list">
              <div>
                <span className="health-dot active-dot" />
                <span>Active</span>
                <strong>{stats.customers.active}</strong>
              </div>
              <div>
                <span className="health-dot inactive-dot" />
                <span>Inactive</span>
                <strong>{stats.customers.inactive}</strong>
              </div>
            </div>
          </div>
        </article>
      </section>

      <section className="quick-actions">
        <h2>Quick actions</h2>
        <div>
          <Link to="/customers">Manage customers</Link>
          <Link to="/leads">Track leads</Link>
          <Link to="/email">Send an email</Link>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
