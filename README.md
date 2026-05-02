TEAM TASK MANAGER APPLICATION

Project Overview

Team Task Manager is a full-stack web application designed for teams to
manage projects, assign tasks, track progress, and collaborate
efficiently using role-based access control.

There are two main roles: 1. Admin 2. Member

Admins have full control over projects, tasks, users, and reports.
Members can manage assigned tasks, update progress, and collaborate
within assigned projects.

Tech Stack

Frontend: - Next.js 14+ - TypeScript - Tailwind CSS - Shadcn UI - React
Hook Form - Zod - TanStack Query - Axios - Framer Motion

Backend: - Next.js API Routes OR Node.js + Express

Database: - MongoDB with Mongoose

Authentication: - Clerk OR JWT with Secure HttpOnly Cookies

Other Tools: - Cloudinary - Nodemailer / Resend - Vercel Deployment

Main Features

1.  Authentication

-   Register
-   Login
-   Logout
-   Forgot Password
-   Reset Password
-   Email Verification
-   Protected Routes

2.  Role-Based Access Admin:

-   Create/Edit/Delete Projects
-   Assign Tasks
-   Manage Users
-   View Reports
-   Full Dashboard Access

Member: - View Assigned Projects - Update Assigned Tasks - Add
Comments - Profile Management

3.  Project Management

-   Create Projects
-   Set Deadlines
-   Set Priority
-   Assign Members
-   Track Progress
-   Status Management

4.  Task Management

-   Create Tasks
-   Assign Tasks
-   Edit/Delete Tasks
-   Comments
-   Attachments
-   Labels
-   Checklist
-   Activity Logs

5.  Dashboard

-   Analytics Cards
-   Progress Charts
-   Productivity Reports
-   Recent Activities

6.  Notifications

-   Task Assigned
-   Deadline Alerts
-   Status Updates
-   Project Invitations

7.  Search and Filters

-   Search Tasks
-   Search Projects
-   Filter by Status
-   Filter by Priority
-   Sort by Date

8.  Profile Management

-   Update Profile
-   Change Password
-   Upload Profile Image

9.  Admin Panel

-   User Management
-   Role Management
-   System Overview

10. Activity Logs

-   Task Updates
-   Assignment History
-   Status Changes

Installation Steps

1.  Clone the repository

git clone

2.  Enter project folder

cd team-task-manager

3.  Install dependencies

npm install

4.  Create .env.local file

Add required environment variables: - MONGODB_URI - JWT_SECRET -
CLERK_SECRET_KEY (if using Clerk) - NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY -
CLOUDINARY credentials - EMAIL provider credentials

5.  Run development server

npm run dev

6.  Open browser

http://localhost:3000

Git Commands

First Push:

git init git add . git commit -m “Initial commit” git branch -M main git
remote add origin git push -u origin main

Next Push:

git add . git commit -m “updated project” git push

Deployment

Frontend: - Deploy on Vercel

Backend: - Deploy on Render / Railway / VPS

Database: - MongoDB Atlas

Production Best Practices

-   Secure authentication
-   Role-based authorization
-   Input validation
-   API rate limiting
-   Centralized error handling
-   Logging and monitoring
-   Responsive UI
-   Reusable clean code
-   Protected API routes
-   Optimized performance

Project Goal

Build a production-ready SaaS-style team collaboration platform with
clean architecture, scalable code, and professional UI/UX.

This is not a demo project. This is a real-world portfolio-grade
full-stack application.
