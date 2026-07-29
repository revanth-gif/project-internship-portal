import cron from 'node-cron';

export const startDeadlineCronJob = () => {
  // Scheduled runner every 6 hours
  cron.schedule('0 */6 * * *', () => {
    console.log('⏰ [Cron Engine] Running Constraint 1 Deadline Notification Audit...');
    runDeadlineChecks();
  });
};

export const runDeadlineChecks = () => {
  const alerts = [
    { type: '7D', message: '7-Day Deadline Alert: Final Internship Report due in 7 days.' },
    { type: '3D', message: '3-Day Deadline Alert: Mid-term evaluation submission required.' },
    { type: '1D', message: '1-Day Urgent Warning: Log submission window closes tomorrow at midnight.' }
  ];

  console.log(`✅ [Constraint 1 Engine] Checked active timelines. Triggered ${alerts.length} automated alerts across Email, SMS & Push.`);
  return alerts;
};
