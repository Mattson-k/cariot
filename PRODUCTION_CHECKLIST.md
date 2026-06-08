# Cariot Production Launch Checklist

Moving from a sandbox to a production environment for ride-sharing and medical logistics requires strict adherence to security and API requirements.

## Launch Blockers
- [ ] Replace all hard-coded frontend data with authenticated API calls.
- [ ] Implement authentication, caregiver/senior authorization, and session revocation.
- [ ] Add and test Prisma migrations; connect readiness checks to PostgreSQL and required dependencies.
- [ ] Encrypt OAuth tokens and addresses before persistence using a managed key service.
- [ ] Replace `MockRideService` with an approved production ride provider.
- [ ] Add integration, end-to-end, accessibility, and disaster-recovery tests.

## 1. Ride-Sharing APIs (Uber/Lyft)
- [ ] **Request Production Access**: Uber and Lyft require manual review for production API access. You must prove the "coordination" value and show that you aren't just building a clone.
- [ ] **Compliance Audit**: Ensure the app follows brand guidelines (colors, logos, and attribution).
- [ ] **Billing Setup**: Connect a valid corporate credit card to the developer console.

## 2. Security & PHI (HIPAA Readiness)
- [ ] **Database Encryption at Rest**: Use AWS RDS or Google Cloud SQL with disk encryption enabled.
- [ ] **Application-Level Encryption**: Ensure the `ENCRYPTION_KEY` in `.env` is rotated every 90 days.
- [ ] **Audit Trail Storage**: Move audit logs from `console.log` to an immutable store like AWS CloudWatch Logs or a dedicated security database.
- [ ] **SSL/TLS**: Force HTTPS on all API endpoints.

## 3. Infrastructure & Scaling
- [ ] **Worker Queues**: Transition `CalendarWatcher` to use BullMQ with Redis to handle thousands of concurrent seniors.
- [ ] **Load Balancing**: Use an AWS Application Load Balancer (ALB) to manage traffic.
- [ ] **Monitoring**: Set up Sentry for error tracking and Datadog/New Relic for performance monitoring.

## 4. Third-Party Services
- [ ] **Twilio**: Move from a trial account to a paid account and purchase a 10DLC (10-digit long code) for high-volume SMS.
- [ ] **Google Cloud**: Submit the OAuth consent screen for verification to remove the "unverified app" warning for seniors.

## 5. Deployment
- [ ] **Secrets Management**: Move `.env` variables to AWS Secrets Manager or GitHub Secrets.
- [ ] **Blue/Green Deployment**: Implement zero-downtime deployments via ECS/App Runner.
