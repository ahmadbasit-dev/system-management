import "./RecentActivity.css";

const RecentActivity = ({
  members,
}) => {

  const activities =
  members.slice(-3);

  return (
    <div className="activity-card">

      <div className="activity-header">

        <h2>Recent Activity</h2>

      </div>

      <div className="activity-list">

        {activities.map((activity) => (

          <div
            className="activity-item"
            key={activity.id}
          >

            <div className="activity-dot"></div>

            <div className="activity-info">

              <h4>{activity.name} joined the gym</h4>

              <p>{activity.workoutTime}</p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default RecentActivity;